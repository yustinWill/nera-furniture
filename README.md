# Nera — Shopify theme prototype

Static HTML/CSS/JS prototype of the Nera office-furniture storefront (target: a Shopify custom theme, go-live January 2027).
Products, prices, promotions, manuals and collection names are **demo data**; photos are hotlinked from Unsplash.

- Live: https://yustinwill.github.io/nera-furniture/ — `.github/workflows/pages.yml` publishes only `proto/` on every push to `main`.
- `proto/` — the site. View it with `python3 -m http.server 4747 --bind 127.0.0.1 --directory proto` and open http://127.0.0.1:4747
- `tools/pages/` — page sources; `tools/_header.html` / `_footer.html` replace `{{HEADER}}` / `{{FOOTER}}`. Rebuild a page from `tools/`:
  ```
  python3 -I -c "import sys,pathlib; h=pathlib.Path('_header.html').read_text(); ft=pathlib.Path('_footer.html').read_text(); pathlib.Path('../proto/'+pathlib.Path(sys.argv[1]).name).write_text(pathlib.Path(sys.argv[1]).read_text().replace('{{HEADER}}',h).replace('{{FOOTER}}',ft))" pages/index.html
  ```
- `docs/PLAN.md` — plan, decisions and change log; `docs/research-*.md` — reference-site research.
