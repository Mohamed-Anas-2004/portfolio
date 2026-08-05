# Mohamed Anas M — Portfolio

Personal portfolio for recruiters: warm, research-inspired design with plain-language storytelling.

## Live locally

```bash
# unzip, then:
cd anas-portfolio
npm install
npm run dev
```

Open **http://localhost:3000**

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Full portfolio (hero → contact) |
| `/work/hs-transtcn` | Case study of the published forecasting paper |

## Edit content

All copy, experience, projects, and contact details live in one file:

[`src/data/content.ts`](src/data/content.ts)

Assets:

- Headshot → `public/images/headshot.jpg`
- Résumé → `public/resume/Mohamed_Anas_M_Data_Analyst_Resume.pdf`

## Stack

- Next.js 16 (App Router) + TypeScript
- Tailwind CSS v4
- Fonts: Newsreader · Inter · IBM Plex Mono
- No animation library — CSS + IntersectionObserver (respects `prefers-reduced-motion`)

## Production build

```bash
npm run build
npm start
```
