# History page design guidelines (per season)

How to build a season detail page at `history/<year>/index.html`. The 2024 page (`history/2024/index.html`, ARTEMIS) is the reference. Copy it, then replace the content. Keep the structure, classes and order below. Use only the tokens and rules in `css/site.css` and the Design rules in `README.md`.

## 1. Page skeleton

Every season page uses the same document shell, copied unchanged from 2024:

- `<html lang="en">`, UTF-8 charset, viewport meta.
- `<title>` in the form `<YEAR> <ROBOT NAME> | The Spartabots`.
- `meta description` (one sentence: robot, FIRST game, key results).
- `theme-color` `#070908`; `link rel="canonical"` to `https://spartabots.org/history/<year>/`.
- Favicon, apple-touch-icon and manifest links.
- Open Graph: `og:type` is `article`, `og:site_name` is "The Spartabots", and `og:title`, `og:description`, `og:url` and `og:image` (the robot image, `/img/<robot>.webp`) match the page. Twitter card is `summary_large_image`.
- Font preloads for `barlow-condensed-900-italic.woff2` and `figtree-400.woff2`.
- The inline theme script in `<head>` (light/dark from `localStorage` or system), then `/css/site.css`.
- Header, nav and theme toggle exactly as on the other pages. The History link in the nav is not marked `aria-current` on detail pages, to match 2024.
- Footer exactly as on the other pages, with `<script src="/js/site.js" defer>` at the end of `<body>`.

Only the `<main>` content changes between seasons.

## 2. Page head

```html
<main id="main">
<div class="container page-head">
  <a class="back" href="/history/">&larr; All seasons</a>
  <h1>ROBOT NAME</h1>
  <p class="lead">YEAR. Short robot name meaning or tagline.</p>
</div>
```

- `.back` link always goes to `/history/` with the text "All seasons".
- `h1` is the robot name in capitals.
- `.lead` is the year, a full stop, then a short tagline (2024: "The Goddess of the Hunt.").

## 3. Hero image

```html
<div class="container"><img class="page-image" src="/img/<robot>.webp" alt="<Robot>, the Spartabots&rsquo; YEAR robot" fetchpriority="high"></div>
```

- Image is 21:9 on desktop and 4:3 below 720px (handled by CSS). Export at about 1280px wide, WebP, in `img/`.
- Always write alt text. Use `&rsquo;` for possessives.

## 4. The robot section

A two-column block: heading on the left (4fr), text on the right (8fr) from 840px wide.

```html
<section class="section"><div class="container"><div class="split">
  <h2>The robot</h2><div><p class="lead" style="color:var(--text)">One or two sentences: what the robot was, its key design features, and its best event results.</p></div>
</div></div></section>
```

- The lead paragraph uses `style="color:var(--text)"` so it is full-strength cream rather than muted. This is the only place that inline style is used on the page.

## 5. The game section (band)

A green band (`.band`) with the game name and rules, plus the game video.

```html
<section class="band section"><div class="container">
  <div class="split" style="margin-bottom:var(--s-6)"><div><h2>GAME NAME</h2></div><p class="lead">Plain-language summary of the game rules: how points are scored and how the endgame works. Two to four sentences. Use &ldquo; &rdquo; for quoted game terms.</p></div>
  <div class="video" data-video-id="YOUTUBE_ID" data-title="GAME NAME game animation">
    <button class="video__poster" type="button" aria-label="Play video: GAME NAME game animation">
      <img src="/img/<robot>.webp" alt="" loading="lazy"><span class="video__play"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15l13-7.5z"/></svg><span>Play video</span></span>
    </button>
  </div>
</div></section>
```

- Background is `--ink` (forest green). Text uses the on-ink colours automatically.
- The video is click-to-load: `js/site.js` swaps the poster for the YouTube embed. Use the game's official animation ID. If there is no video, remove the whole `.video` block rather than leave a dead poster.
- Poster `alt` is empty because the button label describes it.

## 6. Performance section

Three cards in a row (desktop), stacked on mobile. Each card is one result.

```html
<section class="section"><div class="container">
  <div class="section-head"><h2>Performance</h2></div>
  <div class="panels panels--3">
<article class="panel"><img src="/img/<photo>.webp" alt="Description of the photo" loading="lazy" width="1280" height="853"><h3>Result title</h3><p>Two to three sentences about the result: event, alliance partners, and how far the team went.</p></article>
<article class="panel"><img src="/img/<photo>.webp" alt="..." loading="lazy" width="1280" height="853"><h3>Award title</h3><p>...</p></article>
<article class="panel"><img src="/img/<photo>.webp" alt="..." loading="lazy" width="1280" height="853"><h3>Event title</h3><p>...</p></article>
  </div>
</div></section>
```

- Use `panels--3` for three cards, `panels--2` for two. Don't use more than three.
- Order: the main event result first, then awards, then the other event.
- Each card has a 4:3 photo (CSS crops it), a 28px `h3` title that is 2-4 words, and a muted paragraph.
- Each photo has `loading="lazy"` and the `width`/`height` attributes (1280 x 853) to avoid layout shift.
- Mention alliance partners by team number and name, as the 2024 page does.

## 7. Layout and spacing

- Use only the spacing scale: `--s-1` (4px) to `--s-9` (128px). Section padding is `--s-7` on mobile and `--s-8` from 840px (automatic on `.section`).
- Use the container classes: `.container` for content width, `.section` for vertical rhythm, `.split` for two columns, `.panels--2`/`--3` for cards.
- Do not add new classes or CSS for a single season page. If a layout is needed twice, add it to `css/site.css` using the existing tokens.

## 8. Typography

- `h1` is the robot name (56-104px). `h2` is section titles (36-48px). `h3` is card titles (28px).
- `.lead` is 22px, muted, and up to 52ch wide. Use it for the tagline and short intro paragraphs.
- Body text is 18px with muted colour in cards (`.panel p`).
- Headings are uppercase, Barlow Condensed Black Italic. Do not change this per page.
- Links inside text use `.link` (Montserrat, bold).

## 9. Colour

- Use the existing tokens only. Dark page: black background, cream text, orange accent, forest green for bands and video poster. Light theme is handled by CSS variables. Do not hard-code colours except the one-off cream lead in section 4.
- The orange accent (`--accent`) is used for the top border on cards and for the video play button. Don't use it for body text.

## 10. Images

- Format: WebP, about 1280px wide, saved in `img/`. File name: the robot name in lowercase (`artemis.webp`, `zeus.webp`), plus `-<detail>` for extra photos (`artemis-in-game.webp`, `artemis-intake.webp`). Shared photos (`awards.webp`) are allowed.
- Every image needs `alt` text. Decorative images (the video poster) use `alt=""`.
- Hero images use `fetchpriority="high"`. All other images use `loading="lazy"`.

## 11. Content rules

- Write in the past tense about the team's own season ("Artemis was our robot...").
- First paragraph: the robot's role and its best results in one or two sentences.
- Use the official FIRST game name in capitals (CRESCENDO, CHARGED UP).
- Name events as they are published (Auburn District Event, Sammamish District Event). Give results as placings or stages (Finalist, Semi-Finalist, Quarter-Finalist, Creativity Award). Don't give scores unless they are the team's own record.
- Keep each season to one hero, one robot section, one game section and one to three performance cards.

## 12. Adding the season to the index

After creating `history/<year>/index.html`, add or update the season card in `history/index.html`:

```html
<article class="season"><div class="season__year">YEAR</div><div><h3><a href="/history/YEAR/" style="text-decoration:none">ROBOT NAME</a></h3><p class="small">FIRST GAME</p><p>One-sentence summary. <a class="link" href="/history/YEAR/">Season details</a></p></div><img src="/img/<robot>.webp" alt="ROBOT NAME, our YEAR robot" loading="lazy" width="1280" height="853"></article>
```

- Seasons are listed newest first. Seasons with no detail page use `<span></span>` in place of the image and no link.
- Add the new URL to `sitemap.xml`.

## 13. Checklist

- [ ] Copied from `history/2024/index.html`, shell and head meta unchanged except for the season.
- [ ] `title`, `description`, `canonical`, `og:*` all name the correct year and robot.
- [ ] `h1` robot name, `.lead` year and tagline, `.back` link to `/history/`.
- [ ] Hero image and all images exist in `img/`, are WebP, and have alt text.
- [ ] Game section has the correct video ID and title, or the video block is removed.
- [ ] Performance cards: 1-3 cards, correct `panels--N` class, photos with `width`/`height`.
- [ ] No new colours, radii, fonts, shadows or spacing values.
- [ ] Checked in both dark and light themes, and at mobile and desktop widths.
- [ ] Season card added to `history/index.html` and URL added to `sitemap.xml`.
