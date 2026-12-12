# 📝 Góc nhỏ của Eri

![Node.js >= 20](https://img.shields.io/badge/node.js-%3E%3D20-brightgreen)
![pnpm >= 9](https://img.shields.io/badge/pnpm-%3E%3D9-blue)

Personal blog of Eri, built with [Astro](https://astro.build) and based on the [Fuwari](https://github.com/saicaca/fuwari) template.

[**🖥️ Visit the blog**](https://blog.eridev.asia)

## 🧱 Stack & Third-party Services

Quick map of everything the blog depends on. Check here first when something breaks.

| Service | Purpose | Where to manage | Notes |
|:--|:--|:--|:--|
| **Astro 5** + Tailwind + Svelte | Static site generator, UI | This repo | Template: [Fuwari](https://github.com/saicaca/fuwari) (forked) |
| **Vercel** | Hosting and auto deploy on every push to `main` | Vercel dashboard → project `fuwari-blog` | Env vars live in Project Settings → Environment Variables |
| **Domain** `blog.eridev.asia` | Custom domain | Vercel → Settings → Domains, DNS at the domain registrar | Site URL is controlled by `SITE_URL` |
| **Supabase** | Database for the comment system (`comments` table) | Supabase dashboard | Free tier pauses after about 7 days of inactivity |
| **GitHub Actions** | `Keep Supabase Alive` workflow queries Supabase every 2 days | Repo → Actions | Needs repo secrets (see below). Scheduled runs can be delayed or skipped |
| **UptimeRobot** | Pings `https://blog.eridev.asia/` every 5 minutes (uptime + keeps site warm) | uptimerobot.com | Free plan, 1 HTTP monitor |
| **Pagefind** | Static search index, generated during build | Build step | No account needed |

## 🔐 Environment Variables

Copy `env.example` to `.env` for local development. On Vercel set them in Project Settings → Environment Variables, then redeploy.

| Variable                    | Where used          | Description                                                        |
|:----------------------------|:--------------------|:-------------------------------------------------------------------|
| `SITE_URL`                  | `astro.config.mjs`  | Site domain, default `https://blog.eridev.asia/`. Change when the domain changes |
| `PUBLIC_SUPABASE_URL`       | Comment system      | Supabase project URL                                               |
| `PUBLIC_SUPABASE_ANON_KEY`  | Comment system      | Supabase anon key                                                  |

GitHub repository secrets (Settings → Secrets and variables → Actions), used by `Keep Supabase Alive`:
- `PUBLIC_SUPABASE_URL`
- `PUBLIC_SUPABASE_ANON_KEY`

## ✍️ Writing a New Post

Posts are written in any editor (Zed, VS Code...) and previewed with the dev server. Every post is a folder with an English file (default) and an optional Vietnamese file:

```
src/content/posts/<slug>/index.md      # English (default, served at /posts/<slug>/)
src/content/posts/<slug>/index.vi.md   # Vietnamese (served at /vi/posts/<slug>/)
```

1. `pnpm new-post <slug> "Post title"` creates the folder, both files and the frontmatter (`draft: true`).
2. Write the post, put images in the same folder.
3. Ask Claude Code to translate / review the tone (see [`docs/WRITING.md`](docs/WRITING.md) for the full guide, prompts and Markdown syntax cheat sheet).
4. Preview with `pnpm dev` (drafts are visible in dev only), then set `draft: false`, commit and push. Vercel deploys automatically.

## 🚀 Local Development

1. Install [pnpm](https://pnpm.io) if you haven't: `npm install -g pnpm`
2. `pnpm install`
3. Copy `env.example` to `.env` and fill in the values.
4. `pnpm dev` and open `localhost:4321`.

## ⚡ Commands

| Command                    | Action                                           |
|:---------------------------|:-------------------------------------------------|
| `pnpm install`             | Installs dependencies                            |
| `pnpm dev`                 | Starts local dev server at `localhost:4321`      |
| `pnpm build`               | Builds the production site to `./dist/`          |
| `pnpm preview`             | Previews the build locally                       |
| `pnpm check`               | Runs checks for errors in the code               |
| `pnpm format`              | Formats the code using Biome                     |
| `pnpm new-post <slug> ["Title"]` | Creates `<slug>/index.md` + `index.vi.md` (add `--no-vi` for English only) |

## 🛠️ Troubleshooting

| Symptom | Likely cause | Fix |
|:--|:--|:--|
| Comments fail to load or save | Supabase project paused | Restore it in the Supabase dashboard, check that `Keep Supabase Alive` runs and its secrets exist |
| Scheduled GitHub Action does not run | GitHub skips or delays cron on forks and busy periods | Use UptimeRobot for anything time-critical |
| Draft post not visible online | Expected: drafts are hidden in production | Set `draft: false` |

## 🙏 Credits

Based on [Fuwari](https://github.com/saicaca/fuwari) by [saicaca](https://github.com/saicaca), licensed under the MIT License.

## 📄 License

This project is licensed under the MIT License.
