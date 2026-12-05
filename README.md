# The CodeBreakers Club (TCB) — Achievements Page

Neobrutalist, Genshin-character-select-inspired Hall of Fame for **The CodeBreakers Club**, Ramdeobaba University, Nagpur (`/achievements`, with `/` redirecting to `/achievements`).

## Stack

- **Next.js (App Router)** + **TypeScript** (strict mode)
- **Three.js** (vanilla, client-only via `next/dynamic` with `ssr: false`)
- **CSS Modules** + CSS custom properties (`Teal` and `Ink + Gold` themes via `data-theme`)
- **next/font** (`Space Grotesk`, `Archivo Black`, `JetBrains Mono`) & **next/image**

## Development

```bash
npm run dev
npm run lint
npm run build
```

## Adding a New Member or Achievement

All roster and achievement data lives in [`src/lib/achievements/data.ts`](src/lib/achievements/data.ts):

1. **Add an achievement to an existing member**: Find the member object in `MEMBERS` and append an entry to their `achievements` array:
   ```ts
   {
     title: "Smart India Hackathon 2025 Winner",
     rank: "1st", // optional: "1st", "2nd", "3rd", "Finalist", etc.
     category: "Hackathon", // "Hackathon" | "Competition" | "Placement" | "Event podium" | "Other"
     org: "SIH 2025",
     year: 2025,
     ctc: "12 LPA", // optional, for Placement entries
   }
   ```
2. **Add a new member**: Add a new `Member` object to `MEMBERS` with a unique `slug` (kebab-case), `name`, `role`, optional `domain`, `photo` (`https://thecodebreakers2k25.vercel.app/team/<First_Last>.webp` or omit for an automatic initials avatar), `github`, `linkedin`, and `achievements`.
3. `wins` and category counts are derived automatically from `achievements.length`.
