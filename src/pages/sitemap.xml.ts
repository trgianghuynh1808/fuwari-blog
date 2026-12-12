import { getPostSlug, getSortedPosts } from "@utils/content-utils";
import { SUPPORTED_LANGS } from "@i18n/translation";
import { PAGE_SIZE } from "@constants/constants";
import type { APIContext } from "astro";

export async function GET(context: APIContext) {
	const site = context.site ?? "https://blog.eridev.asia/";

	// Language prefix: default language (en) has none
	const prefix = (lang: string) => (lang === "en" ? "" : `${lang}/`);

	// Generate sitemap entries
	const sitemapEntries = [];

	// Priority levels:
	// 1.0 = Homepage (most important)
	// 0.8 = Main content pages (posts, about, archive)
	// 0.6 = Paginated pages (less important)

	// Change frequency:
	// daily = Homepage (updated frequently)
	// weekly = Archive and paginated pages
	// monthly = About page and blog posts

		// Helper function to ensure clean URLs with trailing slashes
	const cleanUrl = (path: string) => {
		const siteUrl = typeof site === 'string' ? site : site.href;
		const baseUrl = siteUrl.endsWith('/') ? siteUrl.slice(0, -1) : siteUrl;

		// Handle homepage case - ensure it ends with trailing slash
		if (path === '') {
			return `${baseUrl}/`;
		}

		const cleanPath = path.startsWith('/') ? path.slice(1) : path;
		return `${baseUrl}/${cleanPath}`;
	};

	// Helper function to format date as YYYY-MM-DD
	const formatDate = (date: Date) => {
		const year = date.getFullYear();
		const month = String(date.getMonth() + 1).padStart(2, '0');
		const day = String(date.getDate()).padStart(2, '0');
		return `${year}-${month}-${day}`;
	};

	const currentDate = formatDate(new Date());

	for (const lang of SUPPORTED_LANGS) {
	const posts = await getSortedPosts(lang);
	const totalPages = Math.ceil(posts.length / PAGE_SIZE);
	const p = prefix(lang);

	// Homepage (highest priority)
	sitemapEntries.push({
		loc: cleanUrl(p),
		lastmod: currentDate,
		priority: "1.0",
		changefreq: "daily"
	});

	// About page
	sitemapEntries.push({
		loc: cleanUrl(`${p}about/`),
		lastmod: currentDate,
		priority: "0.8",
		changefreq: "monthly"
	});

	// Archive page
	sitemapEntries.push({
		loc: cleanUrl(`${p}archive/`),
		lastmod: currentDate,
		priority: "0.8",
		changefreq: "weekly"
	});

	// Blog posts (high priority for content)
	posts.forEach((post) => {
		sitemapEntries.push({
			loc: cleanUrl(`${p}posts/${getPostSlug(post)}/`),
			lastmod: post.data.updated
				? formatDate(new Date(post.data.updated))
				: formatDate(new Date(post.data.published)),
			priority: "0.8",
			changefreq: "monthly"
		});
	});

	// Paginated pages (lower priority)
	for (let page = 2; page <= totalPages; page++) {
		sitemapEntries.push({
			loc: cleanUrl(`${p}${page}/`),
			lastmod: currentDate,
			priority: "0.6",
			changefreq: "weekly"
		});
	}

	}

	// Generate XML with proper formatting
	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapEntries.map(entry => `  <url>
    <loc>${entry.loc}</loc>
    <lastmod>${entry.lastmod}</lastmod>
    <priority>${entry.priority}</priority>
    <changefreq>${entry.changefreq}</changefreq>
  </url>`).join('\n')}
</urlset>`;



	return new Response(xml, {
		headers: {
			'Content-Type': 'application/xml; charset=utf-8',
			'Cache-Control': 'public, max-age=3600', // Cache for 1 hour
		},
	});
}
