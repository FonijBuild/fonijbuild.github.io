// @ts-check

import sitemap from "@astrojs/sitemap";
import starlight from "@astrojs/starlight";
import { defineConfig } from "astro/config";

// https://astro.build/config
export default defineConfig({
	// TODO : Add your site URL here, if you have one. This is used for generating sitemaps and RSS feeds.
	site: "https://fonijbuild.github.io",
	// TODO : Add your base URL here, if you are deploying to a subdirectory.
	// Use your github repository name if you are deploying to GitHub Pages.
	base: "/easy-starlight-doc-starter",
	integrations: [
		starlight({
			// If you need to customize the title for each locale,
			// else just use: title: 'Your Title'
			title: {
				en: "Easy Docs",
				fa: "مستندات آسان",
			},
			description:
				"Astro Starlight foundation for Markdown-first documentation and knowledge sites.",
			logo: {
				src: "./src/assets/yourlogo.svg",
				alt: "Fonijbuild Logo",
				// Uncomment below line if your logo has the title inside
				// replacesTitle: true,

				// In case you have separate dark/light logo
				// light: './src/assets/light-logo.svg',
				// dark: './src/assets/dark-logo.svg',
			},
			favicon: "/favicon.svg",
			// Set English as the default language for this site.
			defaultLocale: "root",
			locales: {
				root: {
					label: "English",
					lang: "en",
				},
				fa: {
					label: "فارسی",
					lang: "fa",
					dir: "rtl",
				},
			},
			customCss: ["./src/styles/global.css"],
			// Override default component here
			components: {
				Footer: "./src/components/starlight/Footer.astro",
				ThemeSelect: "./src/components/starlight/ThemeToggle.astro",
			},

			social: [
				{
					icon: "github",
					label: "GitHub repository",
					href: "https://github.com/FonijBuild/easy-starlight-doc-starter",
				},
			],
		}),
		sitemap(),
	],
});
