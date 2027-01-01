# koine-editor.github.io

Source of the Koine website: <https://koine-editor.github.io/>.

Static HTML, CSS and a small theme/language script, published directly from
the `main` branch with GitHub Pages. No build step is required.

## Layout

- `index.html` - English page
- `zh-CN.html` - Simplified Chinese page
- `whats-new.html` - English release highlights
- `whats-new-zh-CN.html` - Simplified Chinese release highlights
- `assets/style.css` - site styles and CMU font faces
- `assets/site.js` - light/dark/system theme menu and language-link anchors
- `assets/fonts/` - bundled Computer Modern Unicode fonts (`OFL.txt`, `FONT-NOTICE.md`)
- `assets/img/` - Koine icon and application screenshots

## Editing

Open `index.html` or `zh-CN.html` directly, or serve the directory:

```sh
python3 -m http.server 8000
```

Keep the section ids (`features`, `themes`, `plugins`, `get-koine`,
`ecosystem`) identical in both language pages so the language switch preserves
the current section. Application source strings live in the main
[`koine`](https://github.com/koine-editor/koine) repository; this repository only
contains the public website.
