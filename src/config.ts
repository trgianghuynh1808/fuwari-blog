import type {
	ExpressiveCodeConfig,
	LicenseConfig,
	NavBarConfig,
	ProfileConfig,
	SiteConfig,
} from "./types/config";
import { LinkPreset } from "./types/config";

export const siteConfig: SiteConfig = {
	title: "Eri's Little Corner",
	subtitle: "Brew a cup of tea, sit and read for a while",
	lang: "en", // Default language (served at "/"); other languages live under "/<lang>/", see src/i18n Language code, e.g. 'en', 'zh_CN', 'ja', etc.
	themeColor: {
		hue: 250, // Default hue for the theme color, from 0 to 360. e.g. red: 0, teal: 200, cyan: 250, pink: 345
		fixed: false, // Hide the theme color picker for visitors
	},
	banner: {
		enable: true,
		src: "assets/images/banner.jpeg", // Relative to the /src directory. Relative to the /public directory if it starts with '/'
		video: "/header-bg.mp4", // Looping muted video banner, served from /public. Remove to use the image only
		position: "50% 90%", // Equivalent to object-position, only supports 'top', 'center', 'bottom'. 'center' by default
		credit: {
			enable: false, // Display the credit text of the banner image
			text: "", // Credit text to be displayed
			url: "", // (Optional) URL link to the original artwork or artist's page
		},
	},
	toc: {
		enable: true, // Display the table of contents on the right side of the post
		depth: 2, // Maximum heading depth to show in the table, from 1 to 3
	},
	favicon: [
		{
			src: "/favicon/favicon.png",
			theme: "dark",
			sizes: "32x32",
		},
		{
			src: "/favicon/favicon.png",
			theme: "dark",
			sizes: "128x128",
		},
		{
			src: "/favicon/favicon.png",
			theme: "dark",
			sizes: "180x180",
		},
		{
			src: "/favicon/favicon.png",
			theme: "dark",
			sizes: "192x192",
		},

		{
			src: "/favicon/favicon.png",
			theme: "light",
			sizes: "32x32",
		},
		{
			src: "/favicon/favicon.png",
			theme: "light",
			sizes: "128x128",
		},
		{
			src: "/favicon/favicon.png",
			theme: "light",
			sizes: "180x180",
		},
		{
			src: "/favicon/favicon.png",
			theme: "light",
			sizes: "192x192",
		},
		// Leave this array empty to use the default favicon
		// {
		//   src: '/favicon/icon.png',    // Path of the favicon, relative to the /public directory
		//   theme: 'light',              // (Optional) Either 'light' or 'dark', set only if you have different favicons for light and dark mode
		//   sizes: '32x32',              // (Optional) Size of the favicon, set only if you have favicons of different sizes
		// }
	],
};

// Site texts per language. Anything missing falls back to siteConfig / profileConfig (English).
export const localizedTexts: {
	[lang: string]: { title: string; subtitle: string; bio: string };
} = {
	en: {
		title: siteConfig.title,
		subtitle: siteConfig.subtitle,
		bio: "Rain on the porch, a book open \n ☕ ~",
	},
	vi: {
		title: "Góc nhỏ của Eri",
		subtitle: "Pha ly trà, ngồi đọc một chút",
		bio: "Mưa rơi ngoài hiên, trang sách mở ra \n ☕ ~",
	},
};

export function getSiteTexts(lang: string) {
	return localizedTexts[lang] ?? localizedTexts.en;
}

export const navBarConfig: NavBarConfig = {
	links: [
		LinkPreset.Home,
		LinkPreset.Archive,
		LinkPreset.About,
	],
};

export const profileConfig: ProfileConfig = {
	avatar: "assets/images/avatar.png", // Relative to the /src directory. Relative to the /public directory if it starts with '/'
	name: "Eri",
	bio: "Rain on the porch, a book open \n ☕ ~",
	links: [
		// {
		// 	name: "Twitter",
		// 	icon: "fa6-brands:twitter", // Visit https://icones.js.org/ for icon codes
		// 	// You will need to install the corresponding icon set if it's not already included
		// 	// `pnpm add @iconify-json/<icon-set-name>`
		// 	url: "https://twitter.com",
		// },
		// {
		// 	name: "Steam",
		// 	icon: "fa6-brands:steam",
		// 	url: "https://store.steampowered.com",
		// },
		{
			name: "GitHub",
			icon: "fa6-brands:github",
			url: "https://github.com/trgianghuynh1808",
		},
	],
};

export const licenseConfig: LicenseConfig = {
	enable: true,
	name: "CC BY-NC-SA 4.0",
	url: "https://creativecommons.org/licenses/by-nc-sa/4.0/",
};

export const expressiveCodeConfig: ExpressiveCodeConfig = {
	// Note: Some styles (such as background color) are being overridden, see the astro.config.mjs file.
	// Please select a dark theme, as this blog theme currently only supports dark background color
	theme: "github-dark",
};
