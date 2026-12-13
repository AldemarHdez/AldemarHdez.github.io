# portfolio

Source of the personal site <https://aldemarhdez.github.io> (remote `AldemarHdez/AldemarHdez.github.io`). It is static HTML, CSS and one JavaScript file: no build step, no dependencies, no tests.

## Run

Open `index.html` in a browser, or serve the folder:

```bash
python -m http.server 8000
```

Publishing is a push to the default branch of the GitHub Pages repo; `.nojekyll` turns off Jekyll processing. Fonts load from Google Fonts at runtime.

## Layout

- `index.html`: the home page.
- `styles.css`: styles for the home page, the blog and its posts.
- `app.js`: English/Spanish text (the `translations` object, applied to elements with `data-i18n`; the choice is kept in `localStorage` under `aldemar_portfolio_lang`), the Madrid clock, hero parallax, scroll reveal, copy-email button and footer year.
- `blog/`: `index.html` (post list) and one HTML file per post. Posts are English only and do not load `app.js`.
- `assets/`: images. `assets/brochure/brochure.html` is the source of `aldemar-hernandez-ai-agents-brochure.pdf` (Chromium `page.pdf`, Letter, background on); the PDF is linked from the home page.
- `CV_Aldemar_Hernandez_AI_Engineering_Lead_EN_2026-12-07.pdf`: the CV linked from the contact section.
- `fotos/` is in `.gitignore`: raw source photos kept out of the repo.

## Edit

- Home page text: change it in `index.html` and, for the Spanish version, in the `es` block of `translations` in `app.js`.
- New post: copy an existing file in `blog/`, then add its entry to `blog/index.html` and, if it should appear on the home page, to the blog section of `index.html`.
- New brochure or CV: replace the PDF and update its link (the CV file name carries its date).
