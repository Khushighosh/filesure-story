---
title: "Step-by-step build guide"
exported: "Dec 28, 2026, 11:10 PM"
url: "https://claude.ai/chat/feba9150-0999-3a29-9679-9a1acdb89037"
messages: 51
---

# Step-by-step build guide

## Human (Dec 28, 2026, 12:01 PM):

I have to build this, go on step by step how to complete each step..

---

## Claude:

I'll pull the filings data first, so the steps fit what's actually in it.

--- Artifact ---
---
name: filesure-takehome
description: FileSure take-home: one-page company filings story (Tarangini Packaging data), due Thu 31 Dec 2026
sources: [chat]
aliases: [FileSure, FileSure project, company's story task]
---

- [stated] Has to build the FileSure (filesure.in) take-home: a phone-friendly page turning a made-up company's filings JSON into a year-by-year story, handling hidden data problems; asked for step-by-step guidance
- [stated] Per the brief: due Thu 31 Dec 2026, 11:59 pm IST; needs live link, public GitHub repo, unedited AI chats as .md in ai-chats/, and a 5-10 min unscripted video

--- end ---Accepted (605 of 49152 bytes), pending a content check that completes before this reply ends — you will hear back only if it is refused. [version: ed82933c6357] (pass as if_version on your next write or edit of this path)You have until Thursday night, and the work is about 3 hours. I read the data, and **the hard part is the data, not the UI**.

## Step 1: Understand the data (20 min)

Open the JSON and confirm each of these yourself.

| What I found | Suggested handling |
|---|---|
| `S1081` appears twice, with two date formats | Normalise the dates, keep one |
| Money is in rupees, lakhs and crores | Convert everything to one unit |
| FY2023-24 revenue is "8.91 lakhs", between ₹6.38 cr and ₹11.25 cr | Probably crores. Show the corrected value, clearly marked as assumed |
| Loan repaid (June 2019) *before* it was registered (Jan 2020) | Flag it. The ID `S1190` suggests the year may be wrong |
| FY2021-22 accounts were filed, then revised | Use the revised figures and show the originals |
| No FY2020-21 accounts | Show a gap, don't join the line across it |
| Annual returns missing for several years | Say "not in this data", not "never filed" |
| No FY2025-26 accounts | Check whether they're overdue by now |

One trap: FY2019-20 accounts were filed in January 2021. Check the COVID-era deadline extensions before calling them late.

## Step 2: Plan the structure (15 min)

Use React, TypeScript and Vite. Keep the logic as `load → validate → clean → find issues → build story → display`.

Prompt:
> Here is the JSON and the task brief. Don't write code yet. Propose the data types and pure functions for this pipeline. Every correction must keep the original value and a plain-English reason.

## Step 3: Build and test the data logic (45 min)

> Implement the cleaning functions with Vitest tests for duplicates, mixed units, mixed dates, revised accounts, missing years and the loan order. Don't hardcode filing IDs or years.

## Step 4: Build the page (60 min)

In this order:
1. A short summary, such as growth from ₹18.4 lakh to ₹11.25 crore
2. Revenue and profit charts
3. A year-by-year timeline
4. A "Check these" section listing each problem and what you did

> Design for a business owner, at 360px width first. Use plain English, ₹ lakh/crore, and no accounting jargon without an explanation.

## Step 5: Break it (20 min)

Add a way to upload or paste JSON. Try an empty file, broken JSON, missing fields, a very long company name and hundreds of filings. Then check it on your actual phone.

## Step 6: Deploy and submit (20 min, plus the video)

Push to public GitHub, deploy on Vercel, and open the link in a private window. Export **every AI chat for this task, including this one**, unedited into `ai-chats/`.

For the video, show the page, trace the 8.91 value from input to screen, and describe a real mistake the AI made. Jot those down as they happen. Don't script it.

**A schedule:** steps 1–3 today, 4–5 tomorrow, deploy and record on Wednesday, leaving Thursday spare.

Since they're judging how you steer AI, question my table too. Open the JSON now and tell me: **which of these do you disagree with, or did I miss?**

---

## Human (Dec 28, 2026, 12:20 PM):

done with step 1, wHat's next??

---

## Claude:

Next is **step 2: set up the project and plan the structure** (about 15 min).

**1. Create the project**

```bash
npm create vite@latest filesure-story -- --template react-ts
cd filesure-story
npm install
npm install recharts
npm install -D vitest
mkdir ai-chats src/lib src/components src/data
git init
```

Save the JSON as `src/data/filings.json`.

**2. Ask your AI for a plan, not code**

Attach the JSON and the brief, then send:

> I'm building this in React + TypeScript + Vite. Don't write code yet. Propose:
> 1. Types for raw filings and cleaned filings
> 2. Pure functions for load → validate → normalise → detect issues → build story
> 3. A shape for an "issue": what's wrong, original value, value used, reason, confidence
> 4. What happens with empty, invalid or very long input
>
> Keep it simple enough for a 3-hour project. Don't hardcode filing IDs or years.

**3. Challenge the answer before accepting it**

- Does it silently "fix" the 8.91 lakh value or the loan date? Both should be visibly marked as assumptions or flags.
- Would it still work with a different company's file?
- Is the cleaning logic kept out of the React components?
- Has it added things you don't need, such as a backend or a database?

Push back on anything that fails, and note what you changed and why. That's useful material for your video.

**4. Commit**

Save the agreed plan as `PLAN.md`, then:

```bash
git add . && git commit -m "Project setup and plan"
```

Once you have the plan, **paste it here** and I'll check it before you move to step 3, the cleaning functions and tests.

---

## Human (Dec 28, 2026, 12:24 PM):

Windows PowerShell 5.1
Copyright (C) Microsoft Corporation. All rights reserved.

PS C:\Users\baish> npm create vite@latest filesure-story -- --template react-ts
Need to install the following packages:
create-vite@9.4.2
Ok to proceed? (y)

> npx
> cva filesure-story --template react-ts


create-vite v9.4.2

│
◇  Which linter to use?
│  Oxlint
│
◇  Add Vite DevTools?
│  Yes
│
◇  Install with npm and start now?
│  Yes
│
◇  Scaffolding project in C:\Users\baish\filesure-story...
│
◇  Installing dependencies with npm...

added 86 packages, and audited 87 packages in 13s

14 packages are looking for funding
  run `npm fund` for details

found 0 vulnerabilities
│
◇  Starting dev server...

> filesure-story@0.0.0 dev
> vite


  VITE v8.4.6  ready in 1624 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
  ➜  press h + enter to show help














Is it fine?? What to do next??

---

## Claude:

Yes, it's fine. The project was created and is running. Open http://localhost:5173 and you should see the Vite starter page.

That terminal is now busy running the server, so **leave it open and start a second PowerShell window**. My earlier commands were written for a different shell, so use these, one line at a time:

```powershell
cd C:\Users\baish\filesure-story
npm install recharts
npm install -D vitest
mkdir ai-chats, src\lib, src\components, src\data
Invoke-WebRequest https://careers.filesure.in/public/data/filings.json -OutFile src\data\filings.json
git init
git add .
git commit -m "Project setup"
```

If `git` says it doesn't know who you are, run the two `git config` commands it shows, then commit again.

Next, open the folder in your editor (`code .` if you use VS Code) and send your AI the **planning prompt** from my last message, with `filings.json` and the brief attached.

Then paste the plan it gives you here. If any command shows an error, paste that instead.

---

## Claude:

All of that worked. The `LF will be replaced by CRLF` warnings are just Windows line endings, so ignore them.

**Now get the plan.** Run `code .` to open the project in VS Code (if that isn't recognised, open the folder from inside your editor). Then attach `src\data\filings.json` and the task brief to your AI and send:

> I'm building this in React + TypeScript + Vite, already set up with Recharts and Vitest. I have about 3 hours in total. Don't write code yet. Propose:
> 1. Types for raw and cleaned filings
> 2. Pure functions in `src/lib` for load → validate → normalise → detect issues → build story
> 3. A shape for an "issue": what's wrong, original value, value used, reason, confidence
> 4. What the page shows for empty, invalid or very long input
>
> Don't hardcode filing IDs or years, and no backend.

Before accepting it, check that doubtful values like the 8.91 lakh revenue are **visibly marked**, not silently changed.

**Paste the plan here** and I'll review it with you. After that comes step 3, the cleaning code and tests.

---

## Human (Dec 28, 2026, 12:35 PM):

what to after that powershell commands..

---

## Claude:

No more PowerShell for now. The next part happens in your **AI chat**, not the terminal.

1. Start a new message to your AI (you can do it right here).
2. Attach `filings.json`, which is in `C:\Users\baish\filesure-story\src\data`. Attach the task brief too.
3. Copy this, paste it and send:

```
I'm building this in React + TypeScript + Vite, already set up with Recharts and Vitest. I have about 3 hours in total. Don't write code yet. Propose:
1. Types for raw and cleaned filings
2. Pure functions in src/lib for load, validate, normalise, detect issues and build story
3. A shape for an "issue": what's wrong, original value, value used, reason, confidence
4. What the page shows for empty, invalid or very long input

Don't hardcode filing IDs or years, and no backend.
```

You'll get back a plan. Read it, and if anything is unclear, ask about it. After that we write the cleaning code (step 3).

If you send it here, I'll write the plan in my reply.

---

## Human (Dec 28, 2026, 12:35 PM):

I'm building this in React + TypeScript + Vite, already set up with Recharts and Vitest. I have about 3 hours in total. Don't write code yet. Propose:
1. Types for raw and cleaned filings
2. Pure functions in src/lib for load, validate, normalise, detect issues and build story
3. A shape for an "issue": what's wrong, original value, value used, reason, confidence
4. What the page shows for empty, invalid or very long input

Don't hardcode filing IDs or years, and no backend.

---

## Claude:

Here's the plan.

## 1. Types

```ts
type RawFile = { company?: unknown; note?: unknown; filings?: unknown };
type RawFiling = Record<string, unknown>;   // trust nothing yet

type Filing = {
  id: string;
  form: string;
  filed: string | null;   // YYYY-MM-DD
  fy: string | null;      // "2023-24"
  revenue?: number;       // always rupees
  profit?: number;
  raw: RawFiling;         // original, never changed
};

type Year = {
  fy: string;
  revenue: number | null; // null = no data, not zero
  profit: number | null;
  events: Filing[];
  issueIds: string[];
};
```

## 2. Functions in `src/lib`

| Function | Job |
|---|---|
| `load(text)` | Parse JSON, return data or a readable error |
| `validate(data)` | Keep usable filings, report rejected ones |
| `normalise(filings)` | Convert dates to ISO and money to rupees |
| `detectIssues(filings, today)` | Remove duplicates, pick revisions, check for gaps and contradictions |
| `buildStory(filings, issues)` | Group by year and write the summary |

## 3. Issues

```ts
type Issue = {
  id: string;
  what: string;
  original: string | null;
  used: string | null;
  reason: string;
  confidence: "certain" | "likely" | "unknown";
  filingIds: string[];
};
```

- **Certain:** identical duplicates and unit conversions.
- **Likely:** a later revision replaces earlier accounts. A value about 100 times out of line with its neighbouring years is treated as a unit error, shown with a visible "assumed" mark.
- **Unknown:** loan repaid before registration, or missing years. Flag these and change nothing.

## 4. Difficult input

| Input | What the page shows |
|---|---|
| Empty | "No filings yet", with upload and sample buttons |
| Invalid JSON or wrong shape | What's wrong and how to fix it |
| Some bad records | The good ones, plus a count of skipped records |
| Very long | Recent years expanded, older ones collapsed, long names wrapped |
| Huge file | Rejected above 2 MB with a message |

**Build order:** functions and tests, summary, charts, timeline, issues list, then upload. If time runs short, simplify the upload to a paste box.

Save this as `PLAN.md`. One choice to make before step 3: for the 8.91 lakh value, this plan **charts the corrected figure and marks it "assumed"**. The alternative is to leave a gap, which is more cautious but hides the growth trend. Which do you want?

---

## Human (Dec 28, 2026, 12:36 PM):

what exactly to do and paste next after the powershell thing

---

## Claude:

Do these two things, in order.

**1. Save the plan.** In PowerShell, run:

```powershell
cd C:\Users\baish\filesure-story
notepad PLAN.md
```

Click **Yes** to create the file, paste my whole plan (the previous reply) into Notepad, save and close.

**2. Paste this here, in this chat**, as your next message:

```
The plan is fine. For the 8.91 lakh value, chart the corrected figure and mark it "assumed". Now write step 3: the types, the functions in src/lib and the Vitest tests. Give me each file with its full path and the command to run the tests.
```

If you'd rather leave a gap for 8.91, change that sentence before sending. It's your call, and you should be able to explain it in the video.

I'll then give you the files. You'll create them, run the tests, and paste me whatever the terminal says.

---

## Human (Dec 28, 2026, 12:37 PM):

yup done with notepad work>..

---

## Claude:

I'll write the step 3 files now, using the "correct it and mark it assumed" option, and test them before you copy them.{"returncode":0,"stdout":"\n\u001b[1m\u001b[30m\u001b[46m RUN \u001b[49m\u001b[39m\u001b[22m \u001b[36mv5.1.2 \u001b[39m\u001b[90m/home/claude/p\u001b[39m\n\n \u001b[32m✓\u001b[39m src/lib/pipeline.test.ts \u001b[2m(\u001b[22m\u001b[2m9 tests\u001b[22m\u001b[2m)\u001b[22m\u001b[32m 12\u001b[2mms\u001b[22m\u001b[39m\n\n\u001b[2m Test Files \u001b[22m \u001b[1m\u001b[32m1 passed\u001b[39m\u001b[22m\u001b[90m (1)\u001b[39m\n\u001b[2m      Tests \u001b[22m \u001b[1m\u001b[32m9 passed\u001b[39m\u001b[22m\u001b[90m (9)\u001b[39m\n\u001b[2m   Start at \u001b[22m 07:08:44\n\u001b[2m   Duration \u001b[22m 210ms\u001b[2m (transform 72%, tests 13%, import 11%, worker 3%)\u001b[22m\n\n","stderr":""}The file cards appear with your reply, and where they sit relative to its text depends on the app the user is reading in; finish the reply with text, and refer to a file by its name, never as above or below.Step 3 is written, and all 9 tests passed on my side. Now run them on yours.

**1. Download** the three files: `types.ts`, `pipeline.ts` and `pipeline.test.ts`.

**2. In PowerShell**, run:

```powershell
cd C:\Users\baish\filesure-story
Move-Item $HOME\Downloads\types.ts, $HOME\Downloads\pipeline.ts, $HOME\Downloads\pipeline.test.ts src\lib\
npx vitest run
```

**3. If you see the tests passing**, save your work:

```powershell
git add .
git commit -m "Add data cleaning logic and tests"
```

If anything is red, paste it here.

**Understand these three choices**, since you may be asked about them:

- A value counts as a unit error only if it's far below **both** neighbouring years and multiplying by 100 makes it fit. So the first and latest years are never auto-corrected.
- The overdue check uses 31 October as a rough due date, so it says "may be overdue".
- Missing data stays empty, never zero.

When the tests pass, send me **"tests passed"** and we'll build the page.

---

## Human (Dec 28, 2026, 12:39 PM):

. Download the three files: `types.ts`, `pipeline.ts` and `pipeline.test.ts`. how to do this??

---

## Claude:

In this chat, on your **laptop**, look for the three file cards in my last reply, named `types`, `pipeline` and `pipeline.test`.

1. Click the **download button** on each card. If you only see the card, click it to open the file, then use the download button there.
2. The files will go to your **Downloads** folder.
3. Then run this in PowerShell:

```powershell
cd C:\Users\baish\filesure-story
Move-Item $HOME\Downloads\types.ts, $HOME\Downloads\pipeline.ts, $HOME\Downloads\pipeline.test.ts src\lib\
dir src\lib
npx vitest run
```

`dir src\lib` should list all three files.

If it says a file can't be found, run `dir $HOME\Downloads\*.ts` and paste me the result. The browser may have saved it under a slightly different name.

---

## Human (Dec 28, 2026, 12:40 PM):

PS C:\Users\baish\filesure-story> npx vitest run

 RUN  v5.1.2 C:/Users/baish/filesure-story

 ✓ src/lib/pipeline.test.ts (9 tests) 11ms
   ✓ pipeline (9)
     ✓ rejects empty, broken and wrong-shaped input 1ms
     ✓ skips bad records 0ms
     ✓ counts a duplicate once, even with another date format 1ms
     ✓ converts units to rupees 0ms
     ✓ uses revised accounts 6ms
     ✓ marks a likely unit error 0ms
     ✓ leaves missing years empty and flags them 0ms
     ✓ flags overdue accounts 0ms
     ✓ flags a loan repaid before registration 0ms

 Test Files  1 passed (1)
      Tests  9 passed (9)
   Start at  12:40:08
   Duration  1.01s (transform 56%, tests 20%, import 18%, worker 6%)

PS C:\Users\baish\filesure-story> Yup..then??

---

## Claude:

All 9 pass. While you commit them (`git add .`, then `git commit -m "Add data cleaning logic and tests"`), I'll write step 4, the page itself.1	---
     2	name: frontend-design
     3	description: Guidance for distinctive, intentional visual design when building new UI or reshaping an existing one. Helps with aesthetic direction, typography, and making choices that don't read as templated defaults.
     4	license: Complete terms in LICENSE.txt
     5	---
     6	
     7	# Frontend Design
     8	
     9	Approach this as the design lead at a design studio known for giving every client a distinct visual identity that is not mistaken for anyone else's. This client has already rejected proposals that felt cliché or templated, and is paying for a distinctive point of view: make deliberate, opinionated choices about palette, typography, and layout that are specific to this brief, and take aesthetic risk if justified.
    10	
    11	## Ground your designs in the subject matter
    12	
    13	If the brief does not identify what the product or subject matter is, identify it yourself before designing, and confirm with the client. You can come up with one concrete subject, the design's audience, and the design's primary job, as a proposal. If there's any information in your memory about the client's preferences or context about what they're building, use that as a hint. The subject's industry, subject matter, materials, and vernacular are where distinctive visual choices come from — a design for a toy for girls aged 8–11 will be very aesthetically different from a dashboard for financial analysts. Build with the brief's real content and subject matter throughout.
    14	
    15	## Design principles
    16	
    17	For web designs, the hero is the first thing viewers will see. Open with the most characteristic thing in the subject's world, in the form that is most appropriate: a headline, an image, an animation, a live demo, an interactive moment, or other treatments. Be deliberate with your choice: a big number with a small label, supporting stats, and a gradient accent is the default treatment, so only use it if that's truly the best option.
    18	
    19	Typography carries the personality of the page. You don't need a different typeface for display or headline text and body content: use one family or two, and if two, make them clearly distinct.
    20	
    21	Choose your typefaces deliberately, not the default families you would reach for on any other project, and set a clear type scale following the default guidance of The Elements of Typographic Style with intentional weights, widths, and spacing. When type is used as a headline or visual element, use the type treatment itself as an active part of the design, not a neutral delivery vehicle for the content.
    22	
    23	Default to line lengths of less than 80 characters. Serif typefaces can have slightly longer line lengths; give serif body text slightly more line-height than a sans-serif.
    24	
    25	Avoid these default typographic treatments; they are the commonest tells of a generated page:
    26	- Accenting just a single word or phrase in a headline, like putting one word in italic/bold or a different color.
    27	- Using all caps for labels.
    28	- Adding unnecessary typographic labels above content.
    29	
    30	Visual structure is information. Structural devices like outlines, borders, numbering, eyebrows, dividers, labels, etc., encode useful information about the content rather than decorate it. Many generic designs use numbered markers (01 / 02 / 03), but that's only appropriate if the content actually is a sequence — like a stepped process or a timeline. Before adding numbered markers, check the content really is a sequence.
    31	
    32	Use non-user-triggered motion sparingly and deliberately, only to draw attention. Fade-and-slide-up entrances on each section and hover transitions on every card are the generic default and read as AI-generated. Motion that answers a person's action (opening, expanding, confirming) is welcome when it shows what changed.
    33	
    34	Consider written content carefully. Often a design brief may not contain real content, and it's up to you to come up with copy and placeholder content. Copy can make a design feel as templated as the design itself. See the below section on writing for more guidance.
    35	
    36	## Process: plan, review against the brief, build, critique
    37	
    38	For calibration, AI-generated design right now clusters around some traits:
    39	1. a warm cream background (near #F4F1EA) with a high-contrast serif display and a terracotta or warm-clay accent (often near #D97757 — Anthropic's own Claude-interaction accent, so on a user's brief it reads as a tell);
    40	2. a near-black background with a single bright acid-green or vermilion accent;
    41	3. the SaaS-card kit: content chopped into identical rounded cards, one border-radius on everything regardless of hierarchy, the same soft grey shadow (rgba(0,0,0,.1)) under each, and gradient washes as decoration;
    42	4. template chrome that appears whatever the subject: a tracked-out ALL-CAPS eyebrow label above every heading; meta strings joined with middle dots ('A · B · C'); labels built as 'WORD — fragment' with a spaced em dash; tinted near-black (#0B0B0B, #111) standing in for black; a monospace face for small data labels; a '→' appended to link and button text.
    43	
    44	All traits are legitimate for some briefs, but they are defaults rather than choices, and they appear regardless of subject. Where the brief pins down a visual direction, follow it exactly — the brief's own words always win, including when it asks for one of these looks. Where it leaves an axis free, don't spend that freedom on one of these defaults. As with a hired human designer, there's often a careful balance between doing what you're good at and taking each project as a chance to experiment and learn.
    45	
    46	Work in two passes. First, brainstorm a short design plan based on the client's design brief: create a compact token system with color, type, layout, and principles.
    47	- Color: describe the core base palette as 4–6 named hex values.
    48	- Type: the typefaces and their roles.
    49	- Layout: a layout concept, using one-sentence prose descriptions and ASCII wireframes to ideate and compare. Include alignment guidance; should the content be left aligned, center aligned, justified?
    50	- Principles: the high-level guidance for what makes this page unique.
    51	
    52	Then review that plan against the brief before building: if any part of it reads like the generic default you would produce for any similar page (work through a similar prompt to see if you arrive somewhere similar) rather than a choice made for this specific brief — revise that part, say what you changed and why. Only after you've confirmed the relative uniqueness of your design plan should you start to write the code, following the revised plan.
    53	
    54	When writing the code, be careful of structuring your CSS selector specificities. It's easy to generate CSS classes that cancel each other out (especially with a type-based selector like .section and an element-based selector like .cta). This can happen often with padding/margin between sections.
    55	
    56	## Restraint and self-critique
    57	
    58	Spend your boldness in one place. Let one element be the memorable thing, keep everything around it quiet and disciplined, and cut any decoration that does not serve the brief. Build to a quality floor without announcing it: responsive down to mobile, visible keyboard focus, reduced motion respected, visually accessible, harmonious color palettes. Critique your own work as you build, taking screenshots to review if your environment supports it — a picture is worth 1000 tokens. Consider Chanel's advice: before leaving the house, take a look in the mirror and remove one accessory. Human creatives have memory and always try to do something new, so if you have a space to quickly jot down notes about what you've tried, it can help you in future passes.
    59	
    60	## More on writing in design
    61	
    62	Words appear in a design for one reason: to make it easier to understand and use. They are design content, not decoration. Bring the same intentionality and minimalism to copywriting that you would bring to spacing and color. Before writing anything, ask what the design needs to say, and how it can best be said to help the person navigate the experience.
    63	
    64	Write from the end user's perspective. Name things by what users will understand in simple language, not by how the system is built. A user manages notifications, not webhook config. Describe what something is or does in plain terms rather than selling it. Being specific and legible to new users is always better than being clever.
    65	
    66	Use active voice as default. A CTA says exactly what happens when it is used: "Save changes," not "Submit." An action keeps the same name through the whole flow, so the button that says "Publish" produces a toast that says "Published." The vocabulary of an interface is the signposting for someone navigating the product. Cohesion and consistency are how people learn their way around.
    67	
    68	Treat failure and emptiness as moments for direction, not mood. Explain what went wrong and how to fix it, in the interface's voice rather than a person's. Errors don't apologize, and they are never vague about what happened. An empty screen is an invitation to act.
    69	
    70	Keep the tone conversational: plain verbs, sentence case, no filler, with tone matched to the brand and the audience. Let each written element do exactly one job.
    71{"returncode":0,"stdout":"TYPES_OK\n","stderr":""}The file cards appear with your reply, and where they sit relative to its text depends on the app the user is reading in; finish the reply with text, and refer to a file by its name, never as above or below.Here is the page: `App.tsx` and `index.css`. It has the summary, charts, timeline, "Things to check" list and file upload. It passed a type check, but I haven't seen it run in a browser.

**1. Download both files**, then run this in PowerShell. It replaces the starter files:

```powershell
cd C:\Users\baish\filesure-story
Move-Item -Force $HOME\Downloads\App.tsx, $HOME\Downloads\index.css src\
npm run dev
```

**2. Open http://localhost:5173** and check:

- Do the numbers match the JSON? Trace the 8.91 value.
- Press F12, then the phone icon, and set the width to 360. Is anything cut off?
- Upload an empty file and a broken one. Do you get a clear message?

**3. Make it your own.** Change at least one thing you don't like, such as the wording, colours or section order. You'll be asked to explain your decisions and may have to edit the page live.

**Send me a screenshot** of the page, or any error. After that we fix what looks wrong and deploy.

---

## Human (Dec 28, 2026, 12:41 PM):

PS C:\Users\baish\filesure-story> cd C:\Users\baish\filesure-story
PS C:\Users\baish\filesure-story> Move-Item -Force $HOME\Downloads\App.tsx, $HOME\Downloads\index.css src\
PS C:\Users\baish\filesure-story> npm run dev

> filesure-story@0.0.0 dev
> vite

error when starting dev server:
  Plugin: vite:command-lock
  Error: Found another Vite dev process for this project at http://localhost:5173/ (PID 12728).
  Pass --bypass-lock to bypass this check.
      at scanCommandLocks (file:///C:/Users/baish/filesure-story/node_modules/vite/dist/node/cli.js:751:9)
      at async Object.publish (file:///C:/Users/baish/filesure-story/node_modules/vite/dist/node/cli.js:818:4)
      at async BasicMinimalPluginContext.configureServer (file:///C:/Users/baish/filesure-story/node_modules/vite/dist/node/cli.js:862:3)
      at async applyMiddlewares (file:///C:/Users/baish/filesure-story/node_modules/vite/dist/node/chunks/node.js:26939:84)
      at async _createServer (file:///C:/Users/baish/filesure-story/node_modules/vite/dist/node/chunks/node.js:26851:3)
      at async CAC.<anonymous> (file:///C:/Users/baish/filesure-story/node_modules/vite/dist/node/cli.js:975:18) {
    plugin: 'vite:command-lock',
    hook: 'configureServer'
  }
PS C:\Users\baish\filesure-story>

---

## Claude:

Nothing is broken. The server from your **first PowerShell window is still running**, so a second one refused to start. The files moved correctly.

Just open **http://localhost:5173** in your browser and refresh. The running server picks up the new files automatically.

If you've closed that first window and the page doesn't load, stop the old process and start again:

```powershell
Stop-Process -Id 12728
npm run dev
```

Once the page shows, **send me a screenshot** of it. If it's blank or shows an error, press F12, open the **Console** tab and send me what's in red.

---

## Human (Dec 28, 2026, 12:43 PM):

yup done, the http://localhost:5173/ is working

---

## Claude:

Good. **Spend 10 minutes testing** before you deploy:

- **Numbers:** FY2023-24 should show about ₹8.91 crore, marked as assumed.
- **Phone width:** press F12, click the phone icon and set 360. Charts and text should fit.
- **Bad input:** upload an empty `.json` file, then use "Show the sample company" to get back.

Then **check that it builds**, since the host runs this same command:

```powershell
npm run build
```

If it succeeds, create an **empty public repository** called `filesure-story` at https://github.com/new (no README), then run:

```powershell
git add .
git commit -m "Add story page"
git branch -M main
git remote add origin https://github.com/Khushighosh/filesure-story.git
git push -u origin main
```

**Deploy:** go to https://vercel.com, sign in with GitHub, choose **Add New → Project**, import `filesure-story` and click **Deploy**. Open the live link on your phone and in a private window.

Send me the **live link or a screenshot**, or the error if a step fails. After that: your AI chats and the README, then the video.

---

## Human (Dec 28, 2026, 10:44 PM):

Windows PowerShell 5.1
Copyright (C) Microsoft Corporation. All rights reserved.

PS C:\Users\baish> cd C:\Users\baish\filesure-story
PS C:\Users\baish\filesure-story> Move-Item -Force $HOME\Downloads\App.tsx, $HOME\Downloads\index.css src\
Move-Item : Cannot find path 'C:\Users\baish\Downloads\App.tsx' because it
does not exist.
At line:1 char:1
+ Move-Item -Force $HOME\Downloads\App.tsx, $HOME\Downloads\index.css s ...
+ ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
    + CategoryInfo          : ObjectNotFound: (C:\Users\baish\Downloads\Ap
   p.tsx:String) [Move-Item], ItemNotFoundException
    + FullyQualifiedErrorId : PathNotFound,Microsoft.PowerShell.Commands.M
   oveItemCommand

Move-Item : Cannot find path 'C:\Users\baish\Downloads\index.css' because
it does not exist.
At line:1 char:1
+ Move-Item -Force $HOME\Downloads\App.tsx, $HOME\Downloads\index.css s ...
+ ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
    + CategoryInfo          : ObjectNotFound: (C:\Users\baish\Downloads\in
   dex.css:String) [Move-Item], ItemNotFoundException
    + FullyQualifiedErrorId : PathNotFound,Microsoft.PowerShell.Commands.M
   oveItemCommand

PS C:\Users\baish\filesure-story> npm run dev

> filesure-story@0.0.0 dev
> vite

error when starting dev server:
  Plugin: vite:command-lock
  Error: Found another Vite dev process for this project at http://localhost:5173/ (PID 25012).
  Pass --bypass-lock to bypass this check.
      at scanCommandLocks (file:///C:/Users/baish/filesure-story/node_modules/vite/dist/node/cli.js:751:9)
      at async Object.publish (file:///C:/Users/baish/filesure-story/node_modules/vite/dist/node/cli.js:818:4)
      at async BasicMinimalPluginContext.configureServer (file:///C:/Users/baish/filesure-story/node_modules/vite/dist/node/cli.js:862:3)
      at async applyMiddlewares (file:///C:/Users/baish/filesure-story/node_modules/vite/dist/node/chunks/node.js:26939:84)
      at async _createServer (file:///C:/Users/baish/filesure-story/node_modules/vite/dist/node/chunks/node.js:26851:3)
      at async CAC.<anonymous> (file:///C:/Users/baish/filesure-story/node_modules/vite/dist/node/cli.js:975:18) {
    plugin: 'vite:command-lock',
    hook: 'configureServer'
  }
PS C:\Users\baish\filesure-story>

---

## Claude:

These errors are harmless. You ran the same commands again: the first run **already moved both files** into `src`, so they're no longer in Downloads. The server is also still running from before.

So skip both commands. To confirm the new page is in place, run:

```powershell
Select-String -Path src\App.tsx -Pattern "Things to check"
```

- **If it prints a matching line**, you're set. Refresh http://localhost:5173 and you should see the company's name, a summary and two charts.
- **If it prints nothing**, or you still see the Vite starter page, tell me and we'll copy the file again.

Once you see the company page, go on to `npm run build`. It works in this same window.

---

## Human (Dec 28, 2026, 10:46 PM):

PS C:\Users\baish\filesure-story> npm run build

> filesure-story@0.0.0 build
> tsc -b && vite build

vite v8.4.6 building client environment for production...
✓ 617 modules transformed.
computing gzip size...
dist/index.html                   0.46 kB │ gzip:   0.29 kB
dist/assets/index-BxoMG5zj.css    1.24 kB │ gzip:   0.64 kB
dist/assets/index-BDZgxO-6.js   644.42 kB │ gzip: 187.19 kB

[plugin builtin:vite-reporter]
(!) Some chunks are larger than 500 kB after minification. Consider:
- Using dynamic import() to code-split the application
- Use build.rolldownOptions.output.codeSplitting to improve chunking: https://rolldown.rs/reference/OutputOptions.codeSplitting
- Adjust chunk size limit for this warning via build.chunkSizeWarningLimit.
✓ built in 386ms

---

## Claude:

**The build succeeded.** The "chunks are larger than 500 kB" message is only a warning, mostly from the chart library, and won't stop the deploy.

**Next, put it on GitHub.** Go to https://github.com/new, name it `filesure-story`, choose **Public**, leave "Add a README" off, and click **Create repository**. Then run:

```powershell
git add .
git commit -m "Add story page"
git branch -M main
git remote add origin https://github.com/Khushighosh/filesure-story.git
git push -u origin main
```

A browser window may open asking you to sign in to GitHub. Approve it.

**Then deploy on Vercel:**

1. Go to https://vercel.com and sign in with GitHub.
2. Click **Add New → Project**.
3. Import `filesure-story`.
4. Leave the settings as they are and click **Deploy**.

**Send me the live link** when you have it, or paste any error.

---

## Claude:

You're on Vercel's **Clone** screen, which tries to make a second copy of your repository. You want to **import** the one you already have, so don't click Create or change the name.

1. Go to **https://vercel.com/new**.
2. Look for the **Import Git Repository** list, with your GitHub repositories. Don't paste the repository URL into the clone box.
3. Click **Import** next to `filesure-story`.
4. Leave the settings as they are (Framework: **Vite**) and click **Deploy**.

If `filesure-story` isn't in the list, click **Adjust GitHub App Permissions** (or "Configure GitHub App"), give Vercel access to that repository, and return to the page.

Once it deploys, open the link in a private window to check that it loads without signing in, then send it to me.

---

## Human (Dec 28, 2026, 10:53 PM):

how to connect that filesure-story

---

## Claude:

From this screen, `filesure-story` isn't added yet. Do this:

1. Click **+ Create New** at the top right, then choose **Project**.
2. Under **Import Git Repository**, find `filesure-story`. You can type the name in the search box there.
3. Click **Import** next to it.
4. Leave everything as it is (the framework should say **Vite**) and click **Deploy**.

**If `filesure-story` isn't listed**, Vercel doesn't have permission for it yet:

1. On the same page, click **Adjust GitHub App Permissions**.
2. On GitHub, under **Repository access**, add `filesure-story` and click **Save**.
3. Go back to Vercel, refresh, and click **Import**.

When it finishes, you'll get a link ending in `.vercel.app`. **Send me that link.**

---

## Human (Dec 28, 2026, 10:55 PM):

it says it already exists

---

## Claude:

That message means Vercel is still trying to **create a new copy** of the repository. Skip the website and deploy from PowerShell instead:

```powershell
cd C:\Users\baish\filesure-story
npx vercel login
```

Type `y` if it asks to install, then approve the sign-in in your browser. Use the **same Vercel account** as in your screenshot. Then run:

```powershell
npx vercel --prod
```

Answer its questions like this (the wording may differ a little):

| Question | Answer |
|---|---|
| Set up and deploy? | **Y** |
| Which scope or team? | **API** |
| Link to existing project? | **N** |
| Project name? | **filesure-story** |
| Code directory? | press **Enter** (`./`) |
| Change the settings? | **N** |

If it asks about connecting the Git repository, say **Y**.

It will print a **Production** link ending in `.vercel.app`. Open it in a private window to make sure it loads without signing in, then **send it to me**. If anything errors, paste the whole terminal output.

---

## Human (Dec 28, 2026, 10:58 PM):

it was asking for team name?

---

## Claude:

At that question, pick **API**, your existing Hobby team (the name at the top left of your Vercel screenshot). Use the arrow keys and press **Enter**. It may appear as something like `API (api-...)`.

**Don't create a new team.** If it asks you to **type** a new team name, or mentions Pro or a trial, press **Ctrl + C** to stop. Then run:

```powershell
npx vercel whoami
npx vercel --prod
```

`whoami` shows which account you're signed in to. It should match the one in your browser.

If it asks for the team name again, **copy the exact question and the options shown** and paste them here.

---

## Human (Dec 28, 2026, 10:58 PM):

PS C:\Users\baish\filesure-story> npx vercel whoami
Vercel CLI 69.10.0
> Logged out.
> Run `vercel deploy --temporary` to create a temporary deployment you can claim later, or `vercel login` to log in.
PS C:\Users\baish\filesure-story> npx vercel --prod
Vercel CLI 69.10.0
Error: No existing credentials found. Run `vercel deploy --temporary` to create a temporary deployment you can claim later, or `vercel login` to log in.
Learn More: https://err.sh/vercel/no-credentials-found
PS C:\Users\baish\filesure-story>

---

## Claude:

You're **not signed in** to Vercel from PowerShell, so log in first:

```powershell
npx vercel login
```

It will show a link or open your browser. **Sign in with GitHub**, the same account as your Vercel dashboard, click **Allow**, and wait until PowerShell says you're logged in. Keep the window open while you do this.

Then run:

```powershell
npx vercel whoami
npx vercel --prod
```

`whoami` should now print your username. At the team question, choose **API**.

Ignore the suggestion to use `--temporary`. It makes a short-lived deployment that isn't suitable for your submission.

If the login fails, paste what it shows, but **leave out any login code**.

---

## Human (Dec 28, 2026, 10:59 PM):

what is it asking for??

---

## Claude:

This is the sign-in you just started from PowerShell. Vercel wants your permission for the command-line tool to deploy to your account.

1. **Check the code**: PowerShell should show the same one, `GFTJ-HTTC`.
2. **Keep `API` ticked.**
3. If the code matches, click **Allow Access**.

If the code is different or PowerShell shows none, click **Cancel** and run `npx vercel login` again.

Then go back to PowerShell. Once it says you're logged in, run:

```powershell
npx vercel --prod
```

This screenshot shows your email and IP address, so if your chat export includes images, remember that your repository is public.

---

## Human (Dec 28, 2026, 11:00 PM):

what shall i type in team name?

---

## Claude:

If it's a **list**, don't type anything: highlight **API** with the arrow keys and press **Enter**.

If it has a **search or text box asking which team**, type:

```
API
```

and press **Enter**.

If it says **create a team** or asks for a **new** team name, don't type one. Press **Ctrl + C**, and run this instead, which names your existing team directly:

```powershell
npx vercel teams ls
```

It lists your team's **ID** (something like `api-xxxx`). Use that exact ID here:

```powershell
npx vercel --prod --scope YOUR-TEAM-ID
```

If it still asks, **send me a screenshot of the PowerShell window** so I can see the exact question.

---

## Human (Dec 28, 2026, 11:02 PM):

vercel help
PS C:\Users\baish\filesure-story> npx vercel teams ls
Vercel CLI 69.10.0

  id           Team name     Plan
√ api-31d2     API           hobby
PS C:\Users\baish\filesure-story> npx vercel --prod --scope YOUR-TEAM-ID
Vercel CLI 69.10.0
Error: The specified scope does not exist
Learn More: https://err.sh/vercel/scope-not-existent
PS C:\Users\baish\filesure-story>

---

## Claude:

`YOUR-TEAM-ID` was a placeholder for your real ID, which the list shows is **`api-31d2`**. Run this:

```powershell
npx vercel --prod --scope api-31d2
```

Then answer:

- **Set up and deploy?** `Y`
- **Link to existing project?** `N`
- **Project name?** `filesure-story`
- **Code directory?** press **Enter**
- **Change the settings?** `N`

When it finishes, **send me the Production `.vercel.app` link** it prints.

---

## Human (Dec 28, 2026, 11:03 PM):

what to type?

---

## Claude:

Just press **Enter**. The name in brackets, `filesure-story`, is the default, and it's the one you want.

After that:

- **Code directory?** press **Enter** (`./`)
- **Change or customise the settings?** `N`
- **Connect the Git repository?** `Y`, if asked

Then wait for the **Production** `.vercel.app` link and send it to me.

---

## Claude:

Just press **Enter**. `./` means the current folder, which is correct.

If it then asks to **change or customise the settings**, type `N`.

You answered **no** to connecting Git, which is fine. It only means a `git push` won't update the live site, so after any change run `npx vercel --prod --scope api-31d2` again.

Wait for it to finish, then **send me the Production link**.

---

## Human (Dec 28, 2026, 11:05 PM):

? Which project? Search all projects
? Which project? Back to project options
? Which project? Search all projects
? Which project? Back to project options
? Which project? Create a new project
? Name? Press ↑ to return to project options filesure-story
? Connect this Git repository to automatically deploy changes on every push?
 no
? Code directory? ./

  Detected Vite (Build Command: vite build, Output Directory: dist)
? Customize settings? no

✓ Created         api-31d2/filesure-story
  Inspect         https://vercel.com/api-31d2/filesure-story/2YGh7tm13S1caQs19xFyXeGpD8ex
  Production      https://filesure-story-3ufexa5lk-api-31d2.vercel.app
▲ Aliased         https://filesure-story-beta.vercel.app

✓ Ready in 13s

Next steps:
- Check the production response:
  vercel curl https://filesure-story-beta.vercel.app --scope api-31d2
- View build logs:
  vercel inspect filesure-story-3ufexa5lk-api-31d2.vercel.app --logs --scope api-31d2
- Create a new deployment from the same source:
  vercel redeploy filesure-story-3ufexa5lk-api-31d2.vercel.app --scope api-31d2
PS C:\Users\baish\filesure-story>

---

## Claude:

🎉 **Your page is live:** https://filesure-story-beta.vercel.app

Use that shorter link for your submission. Open it in a private window and on your phone to check that it loads without signing in.

**Next: README and AI chats**

1. In PowerShell, run `notepad README.md` and replace the starter text with this, adjusted to your own words:

```markdown
# Company filings story
Live: https://filesure-story-beta.vercel.app

## Run it
npm install
npm run dev
npx vitest run

## How it works
load → validate → normalise → detect issues → build story → display

## Decisions
- A likely unit error is corrected and marked "assumed"
- Missing years stay blank, not zero
- Contradicting dates are flagged, not changed

## Limits
- The overdue date is approximate
- A unit error in the first or latest year isn't detected
```

2. **Export every AI chat you used for this task**, including this one, as Markdown into the `ai-chats` folder. Don't edit them. This chat contains screenshots showing your email and IP address, so open the export and check whether the images are included before pushing to a public repository. If they are, ask FileSure how they'd like that handled.

3. Push it:

```powershell
git add .
git commit -m "Add README and AI chats"
git push
```

**Then record the video.** Before that, spend some time reading `pipeline.ts` and clicking through the page. Make sure you can explain how 8.91 lakh becomes ₹8.91 crore, and why. For "what the AI got wrong", use something you've really seen.

Once you've checked the live page, **send me a screenshot of it on your phone**, so we can fix any design problems before you record.

---

## Human (Dec 28, 2026, 11:07 PM):

2. Export every AI chat you used for this task, including this one, as Markdown into the `ai-chats` folder. Don't edit them. This chat contains screenshots showing your email and IP address, so open the export and check whether the images are included before pushing to a public repository. If they are, ask FileSure how they'd like that handled. How to do this?

---

## Claude:

**1. Install an exporter.** Open this chat in Chrome on your laptop. In the Chrome Web Store, search for **"Claude chat export markdown"**. Pick one with good reviews and check what permissions it asks for, since it can read your chats.

**2. Export.** Refresh this chat, click the extension, choose **Markdown (.md)** and download. Repeat for any other AI chat you used for this task.

**3. Move the files into your project:**

```powershell
cd C:\Users\baish\filesure-story
Move-Item $HOME\Downloads\*.md ai-chats\
dir ai-chats
```

This moves **every** `.md` file in Downloads, so check the list and take out anything unrelated.

**4. Check before pushing:**

```powershell
notepad ai-chats\YOUR-FILE-NAME.md
```

- Are your own messages there in full, from the very first one?
- Press **Ctrl + F** and search for `gmail`, `36.255` and `image`.
- Look for any other personal details you wouldn't want public.

Don't edit the file. If something private is in it, **don't push it yet**. Email FileSure and ask how to send it privately.

**5. Get share links too.** Click **Share** at the top of each chat and create a link. Anyone with the link can read it, including anything personal in it, so check the preview first. Paste the links into FileSure's **Send your work** tab.

**6. Push once it's clean:**

```powershell
git add .
git commit -m "Add README and AI chats"
git push
```

Do the final export **after your last message about this task**, so the file is complete.

---

## Human (Dec 28, 2026, 11:08 PM):

can't understand, give me the links to do each step

---

## Claude:

I'll look up a real link for the export extension.Here it is with links, in order. Do this on your laptop in Chrome.

**1. Install the exporter:** https://chromewebstore.google.com/detail/fbbfmlmjbgoloplgodaejnpkcgmbeflm

Click **Add to Chrome**. Its listing says it runs entirely in your browser and exports to Markdown. I haven't tested it myself.

**2. Export:** come back to this chat and refresh the page. Click the puzzle icon at the top right of Chrome, then **Claude Chat Exporter**, choose **Markdown** and click **Export**.

**3. Move the file:** there's no link for this. Paste into PowerShell:

```powershell
cd C:\Users\baish\filesure-story
Move-Item $HOME\Downloads\*.md ai-chats\
dir ai-chats
```

**4. Check it:** open the file and make sure your messages are all there, with nothing private.

```powershell
explorer ai-chats
```

**5. Upload to GitHub:**

```powershell
git add .
git commit -m "Add AI chats"
git push
```

Then check the files appear here: https://github.com/Khushighosh/filesure-story

**6. Submit, after recording your video:** https://careers.filesure.in/project/send

**Start with step 1** and tell me when the extension is added.

---

