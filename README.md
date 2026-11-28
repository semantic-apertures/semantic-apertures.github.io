# Semantic Apertures — Project Website

A static, responsive research website built with HTML, CSS and vanilla JavaScript. No build step, external fonts, JavaScript libraries, API keys, tracking scripts or backend are required.

## Local preview

Open `index.html` in a browser, or run this from the project directory:

```sh
python3 -m http.server 8000
```

Open `http://localhost:8000/`. The server option is preferable for testing clipboard access.

## Deploy on GitHub Pages

The planned site address is `https://semantic-apertures.github.io/` (not yet confirmed). Create a project organization named `semantic-apertures` if available, then create a public repository named `semantic-apertures.github.io` in that organization. Upload the **contents** of this directory at the repository root, including `.nojekyll` and `assets/`.

In the repository, go to **Settings → Pages → Build and deployment → Deploy from a branch**, select `main` and `/ (root)`, and save. GitHub Pages will publish the static website.

If you use a different organization or repository, replace every occurrence of `https://semantic-apertures.github.io/` in `index.html`, `robots.txt` and `sitemap.xml` with the actual public address, including the trailing slash. All CSS, JS and figure paths are relative, so a repository subpath is also supported.

## Before publishing

- Confirm all authors approve the public website and their names, order, affiliations, and contact emails.
- Verify that the public dataset contains the intended release and that public distribution of the selected images and figures is authorized. The page distinguishes the full experimental benchmark from the available repository files.
- After the public arXiv record exists, replace the unavailable Paper label (`id="paper-link"`) in `index.html` with an actual link:

  ```html
  <a class="btn" id="paper-link" href="https://arxiv.org/abs/ACTUAL_ID">Paper ↗</a>
  ```

- Add `citation_pdf_url` and `citation_publication_date` to the document head, using the real public PDF URL and date, e.g. `<meta name="citation_pdf_url" content="https://arxiv.org/pdf/ACTUAL_ID">`. Use the actual arXiv year and identifier in BibTeX, and remove the provisional citation notice. Update the `ScholarlyArticle` JSON-LD with the verified public identifier and `sameAs` arXiv URL; do not invent a DOI or venue.
- If research code is released, replace the forthcoming notices with the real repository link.
- Review all desktop and mobile layouts and test the native figure links, keyboard navigation, and optional copy controls in a regular browser.

## Search visibility

The page includes a descriptive title and meta description, Open Graph and Twitter metadata, author and citation tags, `ScholarlyArticle` and `Dataset` JSON-LD, sitemap, robots.txt, a favicon and a social preview. All substantive content is present in static HTML, including the five construction stages, all eight checkpoint results with confidence intervals, and full abstract. JavaScript is optional. No meta-keyword stuffing is used.

Once the real site is live, add its URL-prefix property in Google Search Console, verify ownership, submit the actual sitemap URL and inspect the home page. Validate the structured data with Google's Rich Results Test or Schema.org Validator. Indexing and search rankings are not guaranteed. The arXiv record should be treated as the authoritative paper record.

## Files

- `index.html`: visible content, links and structured metadata
- `styles.css`: Optical Signal visual system and responsive layouts
- `script.js`: optional clipboard convenience only
- `assets/figures/`: figures 1–4 extracted from the final manuscript
- `assets/samples/`: original stimuli from figures 1 and 2
- `assets/social-preview.png`: 1200 × 630 link-preview graphic
- `robots.txt`, `sitemap.xml`, `.nojekyll`: static hosting and crawling configuration

The static matched-ladder results use the reported point estimates and intervals in Table 9. Native recognition uses Table 1. The representation and human/VLM summaries use Sections 7–8 and Tables 12 and 26. Images are unaltered in content, cropped from the manuscript and encoded as lossless WebP. The example selection is illustrative rather than representative of all categories. No individual-stimulus model predictions are inferred from aggregate results.
