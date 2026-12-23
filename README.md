# Jobs I qualify for — a Handshake prototype

> Prototype with made-up data. Not affiliated with Handshake. Every student, requirement, description and date is invented; only the company names are real.

**Live:** https://handshake-prototype-flax.vercel.app

## What it does

Searching Handshake for internships, many of my results were jobs I couldn't apply to: the wrong major, a school year I'm not in, or a graduation rule I only found after opening the posting and reading the whole description. This prototype changes the student Jobs page in three places:

1. **Every result card says whether you qualify** — "You qualify", or the reason you don't ("Major not listed", "Grad window Dec 2026 – Dec 2027").
2. **A "Jobs I qualify for" shortcut** hides the jobs you can't apply to, and says how many it hid, with a "Show them" link so nothing disappears silently. (Handshake has a similar filter under Filters → Qualifications, but it is the seventh section of a long panel.)
3. **The "What they're looking for" card checks each requirement on its own line** and says plainly which one you miss. It adds a graduation check read from the job description, quotes the sentence it came from, and links to it in the text. When the posting's own fields and its description disagree, it says so instead of guessing.

It also adds the verdict near the top of the job page, because on the real page the card sits below the whole description.

## Run it

```bash
npm install
npm run dev     # http://localhost:5173
npm test        # tests for the matching logic
npm run build
```

## How I worked with AI

I came up with the idea myself after months of using Handshake to search for internships. Once I'd planned it, I used Claude to refine the design and write the code. I tested it myself and asked for changes, like removing the orange warning text, then had Claude double-check the work and test the final build.

My rules when working with an agent:

- I pick the problem and make the product decisions; the agent writes code I can explain line by line.
- I review every change in the browser before keeping it.
- No real people or real data go into prompts or the prototype.

**One AI output I changed:** the first version marked warnings in orange text. Handshake doesn't use orange anywhere, so it stood out from the rest of the page. I had it changed to dark text with only a small warning icon.

## One choice in the code

All matching lives in one pure function, `evaluate(student, job)` in `src/eligibility.ts`. It returns one result per job — a list of checks, a verdict and the short line for the card — and the result card, the shortcut and the job page all read from that same result, so they can never disagree. Because it is a plain function with no UI in it, it is easy to test (`src/eligibility.test.ts`).

## Assumptions

- **Reading the description is faked.** In a real version a model would pull graduation rules out of the description text. Here those results are hard-coded per job in `src/data.ts`, with the exact sentence they came from.
- **Seasons become months:** "Spring 2028" means January–June 2028, "Summer 2028" ends in August, and a bare year means January–December.
- **A list of majors means any one of them** is enough.
- **When the posting's fields and description disagree, the job isn't hidden**; it is marked "Check graduation date", because hiding a job the student may qualify for is worse than showing one extra.
- **A job with no requirements is open to everyone.**
- **The student is one invented profile:** a Computer Science junior, Bachelor's, graduating May 2028.

## Built with

React, TypeScript, Vite, Vitest and lucide-react icons. Deployed on Vercel.
