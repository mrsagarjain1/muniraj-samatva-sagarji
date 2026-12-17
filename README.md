# Wonderful Jainism · Muniraj Shri 108 Samatva Sagar Ji Maharaj

A calm, editorial website for the **Wonderful Jainism** initiative and **Muniraj Shri 108 Samatva Sagar Ji Maharaj**, a Digambar Jain muni who gives daily live pravachan. It puts the pravachan archive, the Jigyasa Samadhan questions and answers, devotional readers, a Jain granth library and a directory in one searchable place.

Site address: **samatvasagar.com**. Built with Next.js 16, React 19, TypeScript, Tailwind CSS 4 and Framer Motion, and hosted on Cloudflare Workers.

> **This is not his own site.** Digambar munis keep no worldly belongings or digital accounts. The site is maintained by devotees and draws on the Wonderful Jainism portal ([wonderfuljainism.com](https://wonderfuljainism.com)).

## Pages

- `/`: the home page, in eight chapters (hero, About Samatva, Discourses, Life Journey, Devotion, Scriptures, Galleries, Community and Seva)
- `/samatva-sagar-ji-maharaj`: who he is, what the name means, what he teaches and where to listen, as questions and answers (the same list is sent to search engines as FAQ data)
- `/discourses`: searchable pravachan archive: 390 Brihad Dravya Sangrah episodes, 45 Vishapahar talks, Seasons 01–05, special talks and Digital Pathshala decks
- `/samadhan`: searchable list of all 223 Jigyasa Samadhan questions, each linked to its video answer
- `/devotion`: a quiet reader (with Devanagari size controls) for Sanskrit stotras, bhajans, the six aartis, Muni Shri Poojan and the bhajans of Dr. Abhay Kumar Ji Jain
- `/library`: 9 pramukh granths, 33 granth PDFs, the Acharya Vishuddha Sagar Ji archive and its 64 books, 10 Sahitya essays, 10 symposiums, *Glory of Jainism* and the Aahar Charya guide
- `/directory`: Sampoorna Jain Dharma directory across 13 categories (357 entries)
- `/archive`: map of the 58 source pages, with their links and where each came from
- `Ctrl+K` or `⌘K`: search across all 1,100+ indexed records from any page

## Run locally

Needs Node.js 22.19 or newer. There is no `.env` file to create: the site is static, every piece of text lives in the code, and nothing reads a secret.

```bash
git clone https://github.com/mrsagarjain1/muniraj-samatva-sagarji.git
cd muniraj-samatva-sagarji
npm install
npm run dev
```

Open <http://localhost:3000>.

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start the development server |
| `npm run build` | Production build and static page generation |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |
| `npm run test:run` | Run the Vitest suite once |
| `npm run preview` | Build for Cloudflare and run it locally in the Workers runtime |
| `npm run deploy` | Build for Cloudflare and deploy (run `npx wrangler login` once first) |
| `npm run upload` | Build for Cloudflare and upload a new version without making it live |

## Project layout

```text
app/
  page.tsx, layout.tsx            home page, fonts, site-wide metadata, navigation, footer
  samatva-sagar-ji-maharaj/       the page about the muni
  discourses/ samadhan/ devotion/ library/ directory/ archive/    one folder per page
  components/                     navigation, search, footer, buttons, home page sections
  lib/content.ts                  site name and address, navigation, hero, life journey, SEO text
  lib/seo.ts                      page titles, link previews, structured data, sitemap date
  lib/datasets/                   one small module per dataset
  data/*.json                     the extracted archive listings
public/                           images and llms.txt
wrangler.jsonc, open-next.config.ts    Cloudflare Workers setup
```

Where to change things:

- Text, navigation, hero, life journey and the home page title and description: `app/lib/content.ts`
- Listings (discourses, questions, devotion, library, directory, source pages): `app/data/*.json`
- Page titles, descriptions, link previews and structured data: `app/lib/seo.ts` and the `page` constant at the top of each page file
- Colours, fonts and animation: `app/globals.css`
- The site address: `site.url` in `app/lib/content.ts`

## Tests

`npm run test:run` checks data completeness, navigation, the SEO metadata of every page, the search box, the tab title, and a guard that keeps the large archive data out of the first page load. A component marked `"use client"` must import the one dataset it needs from `app/lib/datasets/`. It must never import `app/lib/archive-data.ts`, which loads every dataset (over 1 MB) and is meant for server pages and tests.

## Content sources

The listings in `app/data` were captured with REA (a reverse-engineering tool) from 58 pages, and each entry keeps the address of the page it came from.

| Source | Pages captured | What it supplies |
| :--- | :---: | :--- |
| `wonderfuljainism.com` | **37** | 15 pravachan series, 390 Brihad Dravya Sangrah episodes, 45 Vishapahar and practical talks, Seasons 01–05 (74 episodes), 223 Jigyasa Samadhan questions, 9 Digital Pathshala decks, bhajan and stotra lyrics, aartis, 9 pramukh granths, 33 granth PDFs, the Acharya Vishuddha Sagar Ji archive, the Aahar Charya guide, directories (Acharyas, doctors, scholars, vaiyavritti, panchang, printers, samagri) and galleries |
| Sister link hubs on `taplink.cc` | **8** | 64 books of Acharya Vishuddha Sagar Ji, channels of 36 Munirajs and 7 Aryika Matajis, 22 bhajans by Dr. Abhay Kumar Ji Jain, Jain temples, a kids section and Jain Android apps |
| `wonderfuljainism.in` | **13** | the life journey as the portal publishes it, Sangh Parichay, Muni Shri Poojan, 5 aartis, 10 Sahitya essays, 10 national symposiums, 9 chapters of *Glory of Wonderful Jainism*, the documentary and volunteer information |

## Deploy to Cloudflare Workers

The site runs on Cloudflare Workers through OpenNext (`@opennextjs/cloudflare`). Every page is prerendered at build time, so no R2 bucket, queue or database is needed. The caching setup is in `open-next.config.ts`.

- **Images:** `next/image` resizes pictures through the `IMAGES` binding declared in `wrangler.jsonc`. Remote hosts allowed in `next.config.ts` are respected.
- **Worker name:** `muniraj-samatva-sagarji` in `wrangler.jsonc`. Workers Builds names the Worker after the GitHub repo, and the name in the file must equal the name shown in the Cloudflare dashboard. If you change it, change the `service` name under `services` too. Builds replace `name` with the dashboard name but not `service`, and a wrong `service` stops the deploy with error 10143.
- **Deploy from GitHub (Workers Builds):** in the Worker's Settings, Build, set the **Build command** to `npx opennextjs-cloudflare build` and keep the default **Deploy command**, `npx wrangler deploy` (Wrangler detects OpenNext and hands over to `opennextjs-cloudflare deploy`). A plain `npm run build` as the build command is not enough: it only runs `next build`, and the deploy stops with "Could not find compiled Open Next config". Another way that works: leave the build command empty and set the deploy command to `npm run deploy`. No build variables are needed because the site reads no environment variables. The Worker name in the dashboard must equal `name` in `wrangler.jsonc`. Wrangler needs Node 22.19 or newer, and Cloudflare's build image already provides it.
- **Size limit:** the compressed Worker is about 2.2 MiB. The free plan allows 3 MiB and the paid plan 10 MiB. Check it with `npx wrangler deploy --dry-run` after adding large dependencies.
- **Windows:** OpenNext prints a warning that Windows is not fully supported. The build and preview work there, and the Cloudflare build runs on Linux.

## Search engines and AI answers (SEO and GEO)

The site address is `site.url` in `app/lib/content.ts`. Every canonical address, sitemap line and structured-data block is built from it.

- **Titles and descriptions:** each page file sets its own with `pageMetadata()` from `app/lib/seo.ts`. The home page uses `seo` in `content.ts`. Keep titles under about 60 characters and descriptions near 150. `app/lib/seo.test.ts` fails when one is too long, repeated, or has no canonical address.
- **Structured data (JSON-LD):** the home page carries `WebSite` (the site name Google shows), the `Person` for the muni and the page itself. The page about him carries FAQ data built from the same list as the visible questions, so the two cannot drift apart.
- **Facts about him:** the `Person` and the FAQ hold only verified facts or facts the Wonderful Jainism portal publishes, and his earlier life is told as "according to the book description". Add a birth date, school, guru, or the date and place of diksha only after the sangh confirms it in writing. A test blocks the usual ones from the FAQ text.
- **Sitemap dates:** `siteUpdated` in `app/lib/seo.ts` is the date reported to search engines. Change it when you change page content, not on every build.
- **AI tools:** `app/robots.ts` allows every crawler. `public/llms.txt` summarizes the site for AI tools that read it. Google says it does not use `llms.txt`, so treat it as a courtesy and not a ranking lever.

### After the domain goes live

1. Cloudflare dashboard, your domain, **Security, Settings**, filter **Bot traffic**, **AI Crawler and Agent access policies**: leave Search and Agent on Allow (Training is your choice). Then open **AI Crawl Control, Crawlers** and make sure no crawler you want is set to Block. Cloudflare adds its own lines to `robots.txt` only when Bot Preference Sync is on and one of those policies is set to Block.
2. Add a redirect from `www.samatvasagar.com` to `samatvasagar.com` (Rules, Redirect Rules), so only one address is indexed.
3. When the custom domain works, set `"workers_dev": false` in `wrangler.jsonc` and deploy again, so the `workers.dev` copy of the site is not indexed beside the real one.
4. [Search Console](https://search.google.com/search-console): add the domain, verify it with the DNS TXT record Google gives you (Cloudflare, DNS), submit `https://samatvasagar.com/sitemap.xml`, then use URL Inspection and Request indexing on the home page and on `/samatva-sagar-ji-maharaj`.
5. In Search Console, Settings, **Search generative AI**: keep "Include my site's links and content" (the default) so the site can appear in AI Overviews and AI Mode.
6. Do the same in Bing Webmaster Tools (it can import the site from Search Console). Bing is the search engine behind Microsoft Copilot.
7. Ask the people who run the official channels (YouTube, Instagram, wonderfuljainism.com) to link to `https://samatvasagar.com`. Links from places that already rank for his name are the strongest signal a new site can get.

## Credits

Developed by Sagar Jain, Agra ([mrsagarjain.com](https://mrsagarjain.com)). Text, photographs and recordings come from the Wonderful Jainism portal and belong to their owners. This repository holds the website code and the listings extracted for it.
Invited Tanmay Jain.