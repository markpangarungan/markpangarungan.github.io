# Adding Mark Pangarungan's Facebook posts

Each published item should be a Markdown file inside `src/writings/`. Use this front matter:

```yaml
---
layout: base.njk
title: "Original post title or approved editorial title"
date: 2026-12-08
facebookDate: 2026-12-08
category: Opinion
excerpt: "A manually reviewed summary of 30–40 words. Keep the meaning faithful to the original post."
featuredImage: /assets/images/posts/descriptive-image-name.jpg
imageAlt: "Accurate description of the thumbnail image"
facebookUrl: https://www.facebook.com/...
---

Full article text goes here in Markdown.
```

- `facebookDate` is the date the post appeared on Facebook. Keep it distinct from the date the item is added to this archive.
- `excerpt` should contain 30–40 words, manually reviewed for accuracy.
- `featuredImage` should point to an image copied into `src/assets/images/posts/` with permission to republish.
- `facebookUrl` should point to the original public post when a stable link is available.
- Do not publish private, restricted, or deleted posts without permission. Do not invent dates, titles, or excerpts.
- The sample file `first-article.md` is marked `draft: true` and will not appear in the public writings listing.

The homepage displays up to 12 latest published items. The `/writings/` archive is paginated at 12 items per page.
