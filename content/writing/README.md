# Writing an article

1. Copy `how-these-pages-work.md` and rename it. The file name becomes the address:
   `my-new-essay.md` is published at `/writing/my-new-essay`. Use lowercase letters, numbers and hyphens.
2. Fill in the top of the file:

   ```yaml
   title: My new essay
   dek: One or two sentences that make someone want to read it.
   date: 2027-01-15
   topic: Research        # optional
   draft: true            # delete this line to publish
   ```

   Optional extras:

   ```yaml
   updated: 2027-02-01
   fullTitle: 2026, a year in review   # if the title is too short to stand alone in search and RSS
   description: What Google shows      # if the dek is too vague for search; about 150 characters
   original: { name: Medium, url: "https://..." }   # if it first appeared elsewhere
   related: { label: The paper, title: When Retrieval Hurts, note: A line about it, href: /research/when-retrieval-hurts }
   ```

   A piece with its own hand-made design, like `2026.md`, sets `page: true` and `minutes`,
   and its content lives in `pages/writing/<name>.js`.

3. Write below the second `---`. Put pictures in `public/images/writing/`.
4. Preview with `npm run dev`. Drafts show there and never appear on the live site.

The share image, sitemap, RSS feed and `llms.txt` update themselves on the next build.
The Writing link appears in the menu once at least one article is published.
