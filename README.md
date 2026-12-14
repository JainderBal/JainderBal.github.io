# Jainder Bal's portfolio

Live at **https://jainderbal.github.io**

One page: my two hackathon wins, four projects (each with a link to its code, and a pitch video where there is one), a short about with the road so far, and what I do off the clock.

## How it's built

- [Astro](https://astro.build), a static site generator. The page is `src/pages/index.astro`.
- One stylesheet, `src/styles/global.css`. The layout rules are in [DESIGN.md](DESIGN.md).
- GitHub Actions builds the site and publishes it to GitHub Pages on every push to `main` ([deploy.yml](.github/workflows/deploy.yml)).

## Edit the content

All the text, links and image paths are in `src/data/site.ts`. Images go in `public/img/`.

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:4321.
