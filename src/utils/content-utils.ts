import { type CollectionEntry, getCollection } from "astro:content";
import I18nKey from "@i18n/i18nKey";
import { DEFAULT_LANG, i18n, isSupportedLang } from "@i18n/translation";
import { getCategoryUrl } from "@utils/url-utils.ts";

type PostEntry = CollectionEntry<"posts">;

/**
 * Posts live in `src/content/posts/<slug>/index.md` (default language, English)
 * and `src/content/posts/<slug>/index.<lang>.md` (translations, e.g. index.vi.md).
 * These helpers derive the language and the shared slug from the entry id.
 */
export function parseEntryId(id: string): { slug: string; lang: string } {
	const noExt = id.replace(/\.(md|mdx)$/i, "");
	const m = noExt.match(/^(.*)\.([a-z]{2}(?:[-_][A-Za-z]{2})?)$/);
	const hasLang = !!m && isSupportedLang(m[2]);
	const base = hasLang ? (m as RegExpMatchArray)[1] : noExt;
	return {
		slug: base.replace(/\/index$/, ""),
		lang: hasLang ? (m as RegExpMatchArray)[2] : DEFAULT_LANG,
	};
}

export function getPostLang(entry: { id: string }): string {
	return parseEntryId(entry.id).lang;
}

/** Slug shared by all translations of a post */
export function getPostSlug(entry: { id: string }): string {
	return parseEntryId(entry.id).slug;
}

// Retrieve posts of one language and sort them by publication date
async function getRawSortedPosts(lang: string = DEFAULT_LANG) {
	const allBlogPosts = await getCollection("posts", ({ id, data }) => {
		if (getPostLang({ id }) !== lang) return false;
		return import.meta.env.PROD ? data.draft !== true : true;
	});

	const sorted = allBlogPosts.sort((a, b) => {
		const dateA = new Date(a.data.published);
		const dateB = new Date(b.data.published);
		return dateA > dateB ? -1 : 1;
	});
	return sorted;
}

export async function getSortedPosts(lang: string = DEFAULT_LANG) {
	const sorted = await getRawSortedPosts(lang);

	for (let i = 1; i < sorted.length; i++) {
		sorted[i].data.nextSlug = getPostSlug(sorted[i - 1]);
		sorted[i].data.nextTitle = sorted[i - 1].data.title;
	}
	for (let i = 0; i < sorted.length - 1; i++) {
		sorted[i].data.prevSlug = getPostSlug(sorted[i + 1]);
		sorted[i].data.prevTitle = sorted[i + 1].data.title;
	}

	return sorted;
}

/** Does the post (by shared slug) exist in the given language? */
export async function hasPostTranslation(slug: string, lang: string) {
	const posts = await getRawSortedPosts(lang);
	return posts.some((p) => getPostSlug(p) === slug);
}

export type PostForList = {
	slug: string;
	lang: string;
	data: CollectionEntry<"posts">["data"];
};
export async function getSortedPostsList(
	lang: string = DEFAULT_LANG,
): Promise<PostForList[]> {
	const sortedFullPosts = await getRawSortedPosts(lang);

	// delete post.body
	return sortedFullPosts.map((post) => ({
		slug: getPostSlug(post),
		lang,
		data: post.data,
	}));
}
export type Tag = {
	name: string;
	count: number;
};

export async function getTagList(lang: string = DEFAULT_LANG): Promise<Tag[]> {
	const allBlogPosts = await getRawSortedPosts(lang);

	const countMap: { [key: string]: number } = {};
	allBlogPosts.map((post: { data: { tags: string[] } }) => {
		post.data.tags.map((tag: string) => {
			if (!countMap[tag]) countMap[tag] = 0;
			countMap[tag]++;
		});
	});

	// sort tags
	const keys: string[] = Object.keys(countMap).sort((a, b) => {
		return a.toLowerCase().localeCompare(b.toLowerCase());
	});

	return keys.map((key) => ({ name: key, count: countMap[key] }));
}

export type Category = {
	name: string;
	count: number;
	url: string;
};

export async function getCategoryList(
	lang: string = DEFAULT_LANG,
): Promise<Category[]> {
	const allBlogPosts: PostEntry[] = await getRawSortedPosts(lang);
	const count: { [key: string]: number } = {};
	allBlogPosts.map((post: { data: { category?: string | null } }) => {
		if (!post.data.category) {
			const ucKey = i18n(I18nKey.uncategorized, lang);
			count[ucKey] = count[ucKey] ? count[ucKey] + 1 : 1;
			return;
		}

		const categoryName =
			typeof post.data.category === "string"
				? post.data.category.trim()
				: String(post.data.category).trim();

		count[categoryName] = count[categoryName] ? count[categoryName] + 1 : 1;
	});

	const lst = Object.keys(count).sort((a, b) => {
		return a.toLowerCase().localeCompare(b.toLowerCase());
	});

	const ret: Category[] = [];
	for (const c of lst) {
		ret.push({
			name: c,
			count: count[c],
			url: getCategoryUrl(c, lang),
		});
	}
	return ret;
}
