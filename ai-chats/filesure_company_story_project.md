---
title: "FileSure company story project"
exported: "Dec 28, 2026, 11:14 PM"
url: "https://claude.ai/chat/71c4bd79-7bfc-3a2c-8d45-c9090704e049"
messages: 2
---

# FileSure company story project

## Human (Dec 28, 2026, 11:13 PM):

A company’s story
Thank you for applying to FileSure. This is your take-home project: one task, about 3 hours.

FileSure (filesure.in) holds the official records of every Indian company and LLP: master data, directors, financials, filings and the original MCA documents. A small team builds it with the best AI tools available.

Use AI. We expect it. Claude, ChatGPT, Cursor, Copilot, anything you like. We are not testing whether you can work without AI. We are testing how well you work with it: how you prompt it, how you check it, and what you make with it.

There is one task. It takes about 3 hours. Send everything from the [Send your work](https://careers.filesure.in/project/send) tab by Thursday, 31 December at 11:59 pm India time.

The task: tell a company’s story
Companies file forms every year, and the raw list is hard to read. Build a page that turns one made-up company’s filings into a story a business owner understands in a minute. It should:

Show what happened to the company, year by year
Show how revenue and profit changed
Find the problems hidden in the data, and tell the reader how you handled them
Make it work as well on a phone as on a laptop
[Download the filings (JSON)](https://careers.filesure.in/public/data/filings.json)

Then put the page online on any free host (GitHub Pages, Vercel, Netlify, …).

step by step guide to complete the task within time

---

## Claude:

I'll look at the actual filings first, so the plan fits the data.[updated: 2026-12-28T06:31:58.289923+00:00] [size: 605 of 49152 bytes — 48547 free] [version: ed82933c6357] (pass as if_version on your next write or edit of this path)
---
name: filesure-takehome
description: FileSure take-home: one-page company filings story (Tarangini Packaging data), due Thu 31 Dec 2026
sources: [chat]
aliases: [FileSure, FileSure project, company's story task]
---

- [stated] Has to build the FileSure (filesure.in) take-home: a phone-friendly page turning a made-up company's filings JSON into a year-by-year story, handling hidden data problems; asked for step-by-step guidance
- [stated] Per the brief: due Thu 31 Dec 2026, 11:59 pm IST; needs live link, public GitHub repo, unedited AI chats as .md in ai-chats/, and a 5-10 min unscripted videoYou have until Thursday night, so aim to **submit on Wednesday**. The page is about 3 hours of work; keep another hour for the video and upload.

## The problems I found in the data

Check each one against the JSON yourself, since they want to see how you verify AI.

| Problem | Suggested handling |
|---|---|
| Money is in rupees, lakhs and crores | Convert everything to one unit |
| `S1081` appears twice, with two date formats | Keep one |
| FY 2021-22 accounts were revised | Use the revision (₹412.9L revenue, ₹29.8L profit) and mention the original |
| FY 2020-21 accounts are missing | Show a visible gap, not zero |
| FY 2023-24 says 8.91 **lakhs**, between ₹6.38 Cr and ₹11.25 Cr | Treat as likely crores, and label it as your assumption |
| Loan repaid (June 2019) is dated before it was registered (Jan 2020) | Flag the date as suspect; don't silently fix it |
| FY 2016-17 starts at incorporation in July 2016 | Mark it as a part year |
| Annual returns are missing for several years | Note it under data gaps |

## Step by step (about 3 hours)

1. **0:00–0:20, plan.** Write the headline in your own words, something like "From ₹18 lakh to ₹11 crore, with a loss along the way". Sketch the order: headline, revenue and profit charts, year-by-year timeline, data problems.
2. **0:20–0:40, setup.** Create a public repo with `index.html`, `style.css`, `script.js`, `filings.json` and `ai-chats/`. Plain HTML and JS is enough.
3. **0:40–1:20, clean the data.** Do the fixes in code, not by editing the JSON. Attach a flag to each affected year.
4. **1:20–2:10, build.** Design for a narrow phone screen first. Draw profit around a zero line so losses are obvious, and put a small warning on each assumed figure.
5. **2:10–2:35, write the story.** One or two plain sentences per year. Don't claim the loan or director change caused the loss, because the filings don't say that.
6. **2:35–3:00, deploy and test.** Use GitHub Pages or Vercel. Open the live link on your own phone and check every number against the JSON.

## Before you submit
- **AI chats:** save them unedited as `.md` files in `ai-chats/`, including this one if you use it.
- **Video (5–10 min, unscripted):** show the page, explain two or three judgement calls, and say where you checked or corrected the AI.
- **Send:** the live link, repo and video. Open the links in a private window first.

## A starting prompt
> Read filings.json. Write plain JavaScript that removes duplicate filings, converts all money to lakhs, uses revised accounts over originals, and lists missing years and suspicious values or dates. Don't silently correct anything: return a flag with the reason for each. Show me the cleaned table before building any UI.

Start with step 1 now, and send me your headline and page sketch if you'd like a critique.

---

