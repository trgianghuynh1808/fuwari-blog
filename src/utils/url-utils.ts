import I18nKey from "@i18n/i18nKey";
import { DEFAULT_LANG, i18n } from "@i18n/translation";

export function pathsEqual(path1: string, path2: string) {
	const normalizedPath1 = path1.replace(/^\/|\/$/g, "").toLowerCase();
	const normalizedPath2 = path2.replace(/^\/|\/$/g, "").toLowerCase();
	return normalizedPath1 === normalizedPath2;
}

function joinUrl(...parts: string[]): string {
	const joined = parts.join("/");
	return joined.replace(/\/+/g, "/");
}

/** Prefix a path with the language segment (default language has no prefix) */
export function localizedUrl(path: string, lang: string = DEFAULT_LANG): string {
	const clean = path.startsWith("/") ? path : `/${path}`;
	return url(lang === DEFAULT_LANG ? clean : `/${lang}${clean}`);
}

/** Strip a leading "/vi" so the remaining path can be re-localized */
export function stripLangPrefix(pathname: string): string {
	return pathname.replace(/^\/vi(?=\/|$)/, "") || "/";
}

export function getPostUrlBySlug(slug: string, lang: string = DEFAULT_LANG): string {
	return localizedUrl(`/posts/${slug}/`, lang);
}

export function getTagUrl(tag: string, lang: string = DEFAULT_LANG): string {
	if (!tag) return localizedUrl("/archive/", lang);
	return localizedUrl(`/archive/?tag=${encodeURIComponent(tag.trim())}`, lang);
}

export function getCategoryUrl(
	category: string | null,
	lang: string = DEFAULT_LANG,
): string {
	if (
		!category ||
		category.trim() === "" ||
		category.trim().toLowerCase() ===
			i18n(I18nKey.uncategorized, lang).toLowerCase()
	)
		return localizedUrl("/archive/?uncategorized=true", lang);
	return localizedUrl(
		`/archive/?category=${encodeURIComponent(category.trim())}`,
		lang,
	);
}
export function getDir(path: string): string {
	const lastSlashIndex = path.lastIndexOf("/");
	if (lastSlashIndex < 0) {
		return "/";
	}
	return path.substring(0, lastSlashIndex + 1);
}

export function url(path: string) {
	return joinUrl("", import.meta.env.BASE_URL, path);
}
