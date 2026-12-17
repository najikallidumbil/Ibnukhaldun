# Ibn Khaldun – Digital Encyclopedia (1332–1406)
**ابن خلدون | ഇബ്നു ഖൽദൂൻ**

A comprehensive, research-oriented, multilingual (Malayalam default, English, Arabic with RTL) digital encyclopedia dedicated to Ibn Khaldun, designed for academic exhibitions, seminars, students, and researchers.

---

## Project Structure

```text
├── public/
│   ├── images/          # Museum-grade historical illustrations (portrait, manuscript, courtyard)
│   ├── materials/       # Place custom PDF & PPTX study files here
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── config/site.ts   # Production URL, AI documentary video URL & subtitles config
│   ├── content/         # Modular, easily editable trilingual content files
│   │   ├── biography/
│   │   ├── books/
│   │   ├── education/
│   │   ├── gallery/
│   │   ├── learn/
│   │   ├── materials/
│   │   ├── relevance/
│   │   ├── research/
│   │   ├── theories/
│   │   ├── timeline/
│   │   ├── translations/
│   │   ├── videos/
│   │   ├── documentaryData.ts
│   │   └── travelMapData.ts
│   ├── context/         # Language (ml/en/ar + RTL), Theme (light/dark), Study (bookmarks/progress)
│   ├── components/      # Navbar, Footer, Layout, InteractiveDiagrams, PageHead
│   ├── pages/           # All encyclopedia pages
│   └── utils/           # Multilingual global search index
└── .github/workflows/   # Automated GitHub Pages deployment
```

---

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

---

## Content Management Guide

### 1. Configure Production URL & Generate Final QR Code
1. Open `src/config/site.ts` and verify `productionUrl` (default: `https://najikallidumbil.github.io/Ibnukhaldun/`).
2. Never use `localhost` for printed exhibition QR codes.
3. Navigate to `/#/qr` in the live or preview app to download the **PNG** or **SVG** QR code or print the **A4 Exhibition Poster**.

### 2. Add the 2.5-Minute Malayalam AI Documentary
1. Place your `.mp4` file in `public/videos/` (or host it externally).
2. In `src/config/site.ts`, update `documentary`:
   - Set `videoUrl: './videos/your-documentary.mp4'`
   - Set `status: 'available'`
   - Optionally add `.vtt` subtitle paths under `subtitles.en` and `subtitles.ar`.

### 3. Upload PDF & PPTX Study Materials
1. Place your `.pdf` or `.pptx` files in `public/materials/`.
2. Open `src/content/materials/materialsData.ts`, set `fileUrl: './materials/your-file.pdf'`, and change `status: 'available'`.

### 4. Add Videos, Books, or Research Papers
- **Videos**: Add verified YouTube entries to `src/content/videos/videosData.ts`.
- **Books**: Add verified public-domain or library entries to `src/content/books/booksData.ts`.
- **Research Papers**: Add peer-reviewed entries to `src/content/research/researchData.ts`.

---

## GitHub Pages Deployment Instructions

1. Push this repository to the `main` branch on GitHub:
   ```bash
   git add .
   git commit -m "Build Ibn Khaldun Digital Encyclopedia"
   git push -u origin main
   ```
2. On GitHub, go to **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. The workflow in `.github/workflows/deploy.yml` will automatically build and deploy the site to `https://najikallidumbil.github.io/Ibnukhaldun/`.

This static build is also directly compatible with **Vercel** and **Netlify** (Build command: `npm run build`, Output directory: `dist`).
