# Ralph Escosio | Portfolio

Personal portfolio for Ralph Steven M. Escosio, hosted with GitHub Pages.

## Local development

Install Node.js 22 or later, then install dependencies and start Vite:

```sh
npm ci
npm run dev
```

Run `npm run typecheck` to check the TypeScript or `npm run build` to generate the production site in `dist/`.

## Deployment

The site uses HTML, CSS, and TypeScript, which Vite builds into static files. For the first deployment, enable **GitHub Actions** as the source under **Settings > Pages**. After that, the workflow installs dependencies, builds the site, and deploys it whenever changes are pushed to `main`. The site is served at `https://ralphescosio10.github.io/`.
