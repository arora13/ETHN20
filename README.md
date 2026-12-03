# ETHN 20

A class site for Intro to Latino Studies on economic justice for Latin communities.

The site has three sections, each with three subsections, and a Sustain page for donations, citations, and ways to keep supporting the topic. The pages are intentionally short. Fill them in before you present.

## Add your writing

Edit [`src/content/site.ts`](src/content/site.ts). That file holds every public sentence.

- Section paragraphs live in `sections[].subsections[].paragraphs`. Add another string to add another paragraph.
- Donation cards live in `sustain.give`. Change the name, the line, and the link.
- Citations live in `sustain.sources`. Paste a citation into `citation`, and add `href` if it should be a link.
- “Stay with it” notes live in `sustain.stay`.

## Run it locally

```bash
npm install
npm run dev
```

Open the URL printed in the terminal.

```bash
npm run build
npm start
```

## Deploy on Vercel

This is a standard Next.js app. Vercel detects the framework on its own. No environment variables are required.

1. Push the project to a Git repository.
2. In [Vercel](https://vercel.com/new), import that repository.
3. Leave the preset on Next.js. The build command is `npm run build`.
4. Deploy.

From the project folder, the Vercel CLI does the same thing:

```bash
npx vercel
```

Use `npx vercel --prod` when you want the production deployment.
