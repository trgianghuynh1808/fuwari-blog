/*
 * Create a new post folder with an English (index.md) and a Vietnamese (index.vi.md) file.
 *
 * Usage:
 *   pnpm new-post <slug> ["Post title"] [--no-vi]
 *
 * Example:
 *   pnpm new-post my-first-post "My First Post"
 *   -> src/content/posts/my-first-post/index.md
 *   -> src/content/posts/my-first-post/index.vi.md
 */

import fs from "node:fs"
import path from "node:path"

const POSTS_DIR = "./src/content/posts"

function getDate() {
  const today = new Date()
  const year = today.getFullYear()
  const month = String(today.getMonth() + 1).padStart(2, "0")
  const day = String(today.getDate()).padStart(2, "0")
  return `${year}-${month}-${day}`
}

function fail(message) {
  console.error(`Error: ${message}`)
  process.exit(1)
}

const args = process.argv.slice(2)
const withVi = !args.includes("--no-vi")
const positional = args.filter((a) => !a.startsWith("--"))

if (positional.length === 0) {
  fail(`No slug provided
Usage: pnpm new-post <slug> ["Post title"] [--no-vi]`)
}

const slug = positional[0].trim()
if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
  fail(`Invalid slug "${slug}". Use lowercase letters, digits and hyphens only (e.g. my-first-post)`)
}

const title =
  positional[1]?.trim() ||
  slug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ")

const postDir = path.join(POSTS_DIR, slug)
if (fs.existsSync(postDir)) {
  fail(`${postDir} already exists`)
}

const frontmatter = `---
title: "${title.replace(/"/g, '\\"')}"
published: ${getDate()}
description: ""
image: ""
tags: []
category: ""
draft: true
---

`

fs.mkdirSync(postDir, { recursive: true })
fs.writeFileSync(path.join(postDir, "index.md"), frontmatter)
console.log(`Created ${path.join(postDir, "index.md")}  (English, default)`)

if (withVi) {
  fs.writeFileSync(path.join(postDir, "index.vi.md"), frontmatter)
  console.log(`Created ${path.join(postDir, "index.vi.md")}  (Vietnamese)`)
}

console.log(`
Next: write the post, put images in ${postDir}/, and see docs/WRITING.md
Preview: pnpm dev -> http://localhost:4321/posts/${slug}/ (drafts show in dev only)`)
