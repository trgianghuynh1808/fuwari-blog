import type I18nKey from "./i18nKey";
import { en } from "./languages/en";
import { vi } from "./languages/vi";

export type Translation = {
	[K in I18nKey]: string;
};

const defaultTranslation = en;

const map: { [key: string]: Translation } = {
	en: en,
	en_us: en,
	en_gb: en,
	en_au: en,
	vi: vi,
	vi_vn: vi,
};

export function getTranslation(lang: string): Translation {
	return map[lang.toLowerCase()] || defaultTranslation;
}

export const DEFAULT_LANG = "en";
export const SUPPORTED_LANGS = ["en", "vi"] as const;
export type SiteLang = (typeof SUPPORTED_LANGS)[number];

export function isSupportedLang(lang: string | undefined | null): lang is SiteLang {
	return !!lang && (SUPPORTED_LANGS as readonly string[]).includes(lang);
}

/** "/vi/archive/" -> "vi", everything else -> default language */
export function getLangFromPath(pathname: string): SiteLang {
	const first = pathname.split("/").filter(Boolean)[0];
	return isSupportedLang(first) && first !== DEFAULT_LANG ? first : DEFAULT_LANG;
}

export function getLangFromUrl(url: URL): SiteLang {
	return getLangFromPath(url.pathname);
}

/**
 * Translate a UI string. In the browser the language is read from <html lang>,
 * on the server pass it explicitly (see useTranslations).
 */
export function i18n(key: I18nKey, lang?: string): string {
	let l = lang;
	if (!l && typeof document !== "undefined") {
		l = document.documentElement.lang;
	}
	return getTranslation(l || DEFAULT_LANG)[key];
}

/** For .astro files: const i18n = useTranslations(Astro.url) */
export function useTranslations(url: URL) {
	const lang = getLangFromUrl(url);
	return (key: I18nKey) => i18n(key, lang);
}
