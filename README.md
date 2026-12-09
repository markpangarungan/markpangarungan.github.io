# Pangarungan Digital Heritage

Starter scaffold for a custom static website built with Eleventy, Nunjucks, Markdown, CSS, and vanilla JavaScript.

## Requirements
- Node.js 20 or later (an active LTS release is recommended)
- npm (included with Node.js)
- LocalWP installed for local preview, if desired

## 1. Install dependencies
Open PowerShell in this project folder and run:

```powershell
npm install
```

## 2. Preview locally

```powershell
npm start
```

Eleventy will print a local preview address, usually `http://localhost:8080/`.

## 3. Build the static website

```powershell
npm run build
```

Generated files will be placed in `_site`. Do not edit files in `_site`; edit the source files in `src` instead.

## 4. Preview through LocalWP
1. Create a blank LocalWP site, for example `Pangarungan-Heritage`.
2. Start the site and locate its site folder using LocalWP's site-folder option.
3. Open the site's `app\public` directory.
4. Back up the existing contents of `app\public` before replacing anything.
5. Copy the *contents* of this project's `_site` folder into `app\public`.
6. Open the LocalWP site in a browser. Static HTML files will be served by LocalWP's web server; WordPress is not used by this project.
7. After each build, copy the new `_site` contents into `app\public` again.

Keep the Eleventy source project outside the LocalWP `app\public` folder. Do not place `src`, `node_modules`, or `.eleventy.js` inside the public web root.

## 5. GitHub Pages account and repository
For a new GitHub account with username `markpangarungan`, create a repository named exactly:

`markpangarungan.github.io`

Push the contents of this project (including `.github`) to the repository's `main` branch. In GitHub, open **Settings → Pages** and select **GitHub Actions** as the build and deployment source. The included workflow builds the site and deploys `_site` after pushes to `main`.

The resulting account website address will be `https://markpangarungan.github.io/`.

## Content editing
- Add article Markdown files in `src/writings/`.
- Add family-history pages in `src/family-history/`.
- Add approved family profiles in `src/family-profiles/`.
- Put images in `src/assets/images/` and reference them as `/assets/images/filename.jpg`.
- Each content page should have front matter such as `title`, `date`, `category`, `excerpt`, and `layout: base.njk`.

## Before public launch
- Replace all sample and placeholder text.
- Confirm historical facts, names, titles, dates, and genealogical relationships with appropriate sources.
- Obtain permission for photographs, documents, and personal information.
- Finalize privacy, editorial, and archival policies.
- Add a real contact method and configure search functionality.
- Review canonical URLs and sitemap after the final domain and deployment arrangement are confirmed.

## Important
This is a starter scaffold, not a finished public website. The search form is currently a visual placeholder and does not yet perform a search. The sample article is explicitly marked as a placeholder and must not be published as Mark Pangarungan's writing.


## Writings archive and PostCards

The homepage displays up to 12 latest published writings in an editorial PostCard grid. The `/writings/` archive is paginated at 12 items per page. Each item is a Markdown file in `src/writings/`; see `POST-CONTENT-GUIDE.md` for the required Facebook source date, 30–40-word excerpt, thumbnail, and source URL fields. Items marked `draft: true` are excluded from the public collection.
