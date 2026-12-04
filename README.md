# Amanda Design Studio

An editorial portfolio showcasing Amanda Kanjanda's graphic design, web design,
and creative brand strategy.

## Development

You need Node.js and npm to work on the project locally.

```sh
npm install
npm run dev
```

Run `npm run build` to create a production build and `npm test` to run the test
suite.

## Vercel deployment

The same portfolio supports both Lovable and Vercel without changing page content.
Vercel builds select Nitro's `vercel` preset and its standard `.vercel/output`
server/static output. Other builds keep Lovable's `dist` output and asset copy.

1. Import the connected GitHub repository into Vercel, using the repository root.
2. Framework Preset: **TanStack Start** (also declared in `vercel.json`).
3. Build Command: **npm run build**. Turn off any Output Directory override,
   especially an old `dist` override; Nitro supplies Vercel's Build Output API.
4. Redeploy the latest GitHub commit to Production.
5. Check the homepage, images, project dialogs and CV download at the assigned
   Vercel URL. A code change here does not itself publish or redeploy Vercel.
