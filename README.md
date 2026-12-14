# Grace Chinese Church of Frederick — 費德列恩典華人教會

React (Vite) version of the church website.

## Run it

```bash
npm install
npm run dev      # local preview at http://localhost:5173
npm run build    # production files go to dist/
```

Upload the contents of `dist/` to the web host. Because the site uses clean URLs
(`/en`, `/media`), the host must serve `index.html` for unknown paths
(Netlify/Vercel/Cloudflare Pages do this with a one-line "SPA fallback" setting).

## Pages

| URL         | Page                    |
|-------------|-------------------------|
| `/`         | Chinese home page       |
| `/zhTw`     | Traditional home page   |
| `/en`       | English home page       |
| `/media`    | Photo gallery (Chinese) |
| `/en/media` | Photo gallery (English) |

## Editing content

- **All text** (both languages): `src/content.js`
- **Event announcement**: set `event.show: true` in `src/content.js` (for `zh` and `en`)
- **Gallery photos**: put a `.jpg` in `public/img/gallery/` and add it to `gallery` in `src/content.js`
- **Styles**: `src/styles.css`
