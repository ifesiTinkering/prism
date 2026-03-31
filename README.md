# Prism

**A new interface for AI** — where responses are visual components on an infinite canvas, not walls of text.

One question goes in, and the AI refracts it into the best visual format — a table, a chart, a timeline, a checklist. Like light through a prism.

## Demo

https://github.com/user-attachments/assets/demo.mov

> Replace the URL above with your actual video link after pushing to GitHub. GitHub will host the `.mov` when you drag it into a release, issue, or PR description — then copy that URL here.

## What It Does

Type a prompt. The AI picks the best visual format and renders it as an interactive component on an infinite canvas.

| Prompt | Visual Output |
|--------|--------------|
| "Compare Tokyo, Kyoto, and Osaka" | Comparison table |
| "Average temperatures in Tokyo by month" | Interactive line chart |
| "What to pack for Japan in spring" | Checklist with checkboxes |
| "Timeline of AI breakthroughs" | Timeline component |
| "Write a debounce hook" | Syntax-highlighted code block |

Every card is interactive:
- **Charts** — hover for rich tooltips, click any data point to ask a follow-up question. The AI answers right inside the card.
- **Checklists** — check/uncheck items
- **Code blocks** — one-click copy
- **Notes** — annotate any card with personal sticky notes

## Privacy

- **BYOK** — bring your own API key, stored in your browser only
- **No backend** — API calls go directly from your browser to OpenAI/Anthropic
- **Forget Everything** — one click deletes all data. Nothing was ever on a server.

## Design

Follows [Sigma Design System](https://www.thesigma.co/designsystem) principles — translucent glass surfaces, warm palette, simplicity with depth.

## Tech Stack

Next.js 16 / TypeScript / React Flow / Tailwind + shadcn/ui / Vercel AI SDK / Zustand / Framer Motion / Recharts

## Run It

```bash
npm install
npm run dev
```

Open [localhost:3000](http://localhost:3000), add your API key, start asking.

## Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/YOUR_USERNAME/prism)

---

Inspired by reading about what [the team at monogram.ai](https://monogram.ai) is building.
