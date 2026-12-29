---
title: "FileSure company story project"
exported: "Dec 29, 2026, 2:48 PM"
url: "https://claude.ai/chat/71c4bd79-7bfc-3a2c-8d45-c9090704e049"
messages: 9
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

## Human (Dec 29, 2026, 2:40 PM):

I have uploaded the JSON file for my FileSure assignment. Analyse the data and build a complete website called "A Company's Story" using React, Vite and Tailwind CSS. It should show year-wise company performance, revenue, profit/loss, interactive charts, filing history and potential red flags. Make the UI modern, professional and responsive. Use actual JSON data, not dummy data. Give me the complete code for every file along with the folder structure. Don't skip any code.

---

## Claude:

I'll check your uploaded JSON, then build the React project around it and test that it compiles.1	---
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
    71{"returncode":1,"stdout":"total 4\ndrwxr-xr-x 1 claude 1000    0 Dec 29 09:10 .\ndrwxr-xr-x 5 root   root 4096 Dec 29 09:10 ..\n","stderr":"head: cannot open '/mnt/user-data/uploads/*.json' for reading: No such file or directory\n"}Your upload didn't come through, as the folder is empty. I'll use the data I read from the FileSure link you shared, so compare `filings.json` with your copy before submitting.{"returncode":0,"stdout":"npm notice To update run: npm install -g npm@12.2.3\nnpm notice\n\nfound 0 vulnerabilities\ndist/assets/index-sAZjiV61.js   643.89 kB │ gzip: 188.65 kB\n\n[plugin builtin:vite-reporter] \n(!) Some chunks are larger than 500 kB after minification. Consider:\n- Using dynamic import() to code-split the application\n- Use build.rolldownOptions.output.codeSplitting to improve chunking: https://rolldown.rs/reference/OutputOptions.codeSplitting\n- Adjust chunk size limit for this warning via build.chunkSizeWarningLimit.\n✓ built in 457ms\n./vite.config.js\n./src/components/RedFlags.jsx\n./src/components/Timeline.jsx\n./src/components/Charts.jsx\n./src/components/History.jsx\n./src/index.css\n./src/App.jsx\n./src/main.jsx\n./src/filings.json\n./src/data.js\n./README.md\n./ai-chats/.gitkeep\n./index.html\n./.gitignore\n./package-lock.json\n./package.json\n","stderr":""}Files copied:
Copied /home/claude/company-story/src/data.js to /mnt/user-data/outputs/data.js
Copied /home/claude/company-story/src/App.jsx to /mnt/user-data/outputs/App.jsx
Copied /home/claude/company-story/src/components/Charts.jsx to /mnt/user-data/outputs/Charts.jsx
Copied /home/claude/company-story/src/components/Timeline.jsx to /mnt/user-data/outputs/Timeline.jsx
Copied /home/claude/company-story/src/components/RedFlags.jsx to /mnt/user-data/outputs/RedFlags.jsx
Copied /home/claude/company-story/src/components/History.jsx to /mnt/user-data/outputs/History.jsx
Copied /home/claude/company-story/src/main.jsx to /mnt/user-data/outputs/main.jsx
Copied /home/claude/company-story/src/index.css to /mnt/user-data/outputs/index.css
Copied /home/claude/company-story/src/filings.json to /mnt/user-data/outputs/filings.json
Copied /home/claude/company-story/index.html to /mnt/user-data/outputs/index.html
Copied /home/claude/company-story/vite.config.js to /mnt/user-data/outputs/vite.config.js
Copied /home/claude/company-story/package.json to /mnt/user-data/outputs/package.json
Copied /home/claude/company-story/README.md to /mnt/user-data/outputs/README.md

The file cards appear with your reply, and where they sit relative to its text depends on the app the user is reading in; finish the reply with text, and refer to a file by its name, never as above or below.Your React project is in `company-story.zip`, and the main files are also attached individually so you can read the code. It passes a production build; I haven't checked the layout or clicks in a browser.

```
company-story/
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── README.md
├── .gitignore
├── ai-chats/.gitkeep
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    ├── data.js
    ├── filings.json
    └── components/
        ├── Charts.jsx
        ├── Timeline.jsx
        ├── RedFlags.jsx
        └── History.jsx
```

**Run it:** unzip, then run `npm install` and `npm run dev` inside the folder.

**Put it online:** push to a public GitHub repo, import that repo in Vercel and keep the default settings.

**Check these before submitting**
- **Data:** your upload was empty, so I typed `filings.json` from the copy at FileSure's link. Replace `src/filings.json` with your download.
- **Hardcoded text:** replacing the JSON updates the charts, but the red flags, some event amounts and the headline's "loss along the way" are written by hand.
- **The 2023-24 figure:** reading it as crores is a judgement call. There's a checkbox to switch it off, so be ready to explain it in your video.
- **Your phone:** open the live link and try the charts, the filing filter and each red flag.
- **AI chats:** export this conversation unedited into `ai-chats/`.

Read `data.js` first, since it holds all the cleaning decisions. Then change the wording and design where you'd do it differently, so you can explain the work as your own.

---

## Claude:

I'll swap your file into the project, compare it with the copy I typed, and rebuild.{"returncode":0,"stdout":"SAME\n- Use build.rolldownOptions.output.codeSplitting to improve chunking: https://rolldown.rs/reference/OutputOptions.codeSplitting\n- Adjust chunk size limit for this warning via build.chunkSizeWarningLimit.\n✓ built in 461ms\n","stderr":""}The file cards appear with your reply, and where they sit relative to its text depends on the app the user is reading in; finish the reply with text, and refer to a file by its name, never as above or below.Your file matches the copy I used, so **no figures or code needed to change**. The project now contains your upload, it still builds, and `company-story.zip` is updated.

What's left:
1. Unzip, run `npm install`, then `npm run dev`, and check it in your browser.
2. Push to a public GitHub repo and deploy on Vercel.
3. Test the live link on your phone.
4. Add your unedited AI chats to `ai-chats/`.
5. Record the 5–10 minute video and submit, ideally by Wednesday, 30 December.

---

## Human (Dec 29, 2026, 2:41 PM):

Now review the entire project and check for bugs, missing files, incorrect calculations and broken components. Make sure all features work properly and the website runs without errors. Give me the complete corrected code wherever changes are needed.

---

## Claude:

I'll run the site in a headless browser and recheck every figure against your JSON.{"returncode":2,"stdout":"[plugin builtin:vite-reporter] \n✓ built in 465ms\nPW\n","stderr":""}The command exceeded the execution time limit (300 seconds for a single command) and was stopped; none of its output was captured, and files it was writing may be incomplete. Try breaking the work into smaller steps, writing intermediate results to a file so progress is not lost, or adding a shorter timeout to the command itself.{"returncode":0,"stdout":"0\nerror when starting preview server:\n  Plugin: vite:command-lock\n  Error: Found another Vite preview process for this project at http://localhost:4173/ (PID 582).\n  Pass --bypass-lock to bypass this check.\n      at scanCommandLocks (file:///home/claude/company-story/node_modules/vite/dist/node/cli.js:751:9)\n      at async Object.publish (file:///home/claude/company-story/node_modules/vite/dist/node/cli.js:818:4)\n      at async BasicMinimalPluginContext.configureServer (file:///home/claude/company-story/node_modules/vite/dist/node/cli.js:862:3)\n      at async preview (file:///home/claude/company-story/node_modules/vite/dist/node/chunks/node.js:37205:92)\n      at async CAC.<anonymous> (file:///home/claude/company-story/node_modules/vite/dist/node/cli.js:1076:18) {\n    plugin: 'vite:command-lock',\n    hook: 'configurePreviewServer'\n  }\n360 overflow 0 bars 8\n2016-17\n\nProfit / loss : −₹3.1 L\n8.9 L shown True\naccount rows 9\nopen 1\nerrors ['Failed to load resource: net::ERR_NAME_NOT_RESOLVED']\n1280 overflow 0 bars 8\n2016-17\n\nProfit / loss : −₹3.1 L\n8.9 L shown True\naccount rows 9\nopen 1\nerrors ['Failed to load resource: net::ERR_NAME_NOT_RESOLVED']\n","stderr":""}{"returncode":-1,"stdout":"","stderr":""}{"returncode":0,"stdout":"{\"2016-17\":[18.400000000000002,-3.1],\"2017-18\":[96.4,4.1],\"2018-19\":[214.7,18.2],\"2019-20\":[198.3,-22.6],\"2021-22\":[412.9,29.8],\"2022-23\":[638,54],\"2023-24\":[8.91,0.77],\"2024-25\":[1124.6,102.3]}\n-rw-r--r-- 1 claude 1000 22682 Dec 29 09:17 /mnt/user-data/outputs/company-story.zip\n","stderr":""}Files copied:
Copied /home/claude/company-story/src/data.js to /mnt/user-data/outputs/data.js
Copied /home/claude/company-story/src/components/Timeline.jsx to /mnt/user-data/outputs/Timeline.jsx
Copied /home/claude/company-story/src/components/Charts.jsx to /mnt/user-data/outputs/Charts.jsx
Copied /home/claude/company-story/src/App.jsx to /mnt/user-data/outputs/App.jsx
Copied /home/claude/company-story/package.json to /mnt/user-data/outputs/package.json

The file cards appear with your reply, and where they sit relative to its text depends on the app the user is reading in; finish the reply with text, and refer to a file by its name, never as above or below.I found a few real problems and fixed them. The corrected files are attached, and `company-story.zip` is updated.

**Fixed**
- **Wrong story:** the headline and red flags mentioned one loss, but there are two (₹3.1 L in 2016-17 and ₹22.6 L in 2019-20).
- **Misleading percentages:** with the 2023-24 unit correction switched off, sales growth was calculated against the suspect figure. Those percentages are now hidden.
- **Missing information:** shareholder counts (2, then 5) weren't in the year-by-year story, and 2016-17 wasn't marked as a part year there.
- **Hardcoded amounts:** capital, share money and loan amounts in the timeline now come from the JSON.
- **Chart labels:** the axis and tooltip now use clearer money and metric names.
- **Setup:** `package.json` now states the Node version needed (20.19 or newer).
- **Extra flag:** the 2019-20 accounts were filed in January, later in the cycle than other years.

**Tested** in headless Chromium at phone (360px) and laptop (1280px) widths. The chart toggle, tooltip, unit checkbox, filing filter and red flag panels worked, with no sideways scrolling or JavaScript errors. The one console error was a resource that couldn't load, most likely Google Fonts, since my test environment has no access to it. I recalculated the yearly revenue and profit from your JSON, and checked the timeline's growth figures against them.

**Still for you**
- Check the fonts and tapping the chart on your real phone, ideally in the live version.
- The red flag descriptions are still written by hand, so they won't update if the data changes.
- Add your AI chats to `ai-chats/`, which is still empty.
- In the video, you can mention the two-loss mistake as an example of checking AI output, since the first version got it wrong.

---

## Human (Dec 29, 2026, 2:47 PM):

Now help me deploy this project on Vercel for free. Explain every step from running it locally to uploading it to GitHub and connecting it to Vercel. Give me the exact terminal commands and help me fix any deployment errors. I need a working public deployment link for submission.

---

## Claude:

Before writing the steps, I'll check one thing that often breaks Vercel installs.{"returncode":0,"stdout":"    110 \"resolved\": \"https://registry.npmjs.org\n","stderr":""}Your lock file points to the public npm registry, so installing on Vercel shouldn't trip on that. Here's the whole path, which you can do on the free Hobby plan.

## 1. Run it locally
Install [Node.js](https://nodejs.org) (the LTS version) and [Git](https://git-scm.com). Extract `company-story.zip` into a folder called `company-story`, open a terminal **inside that folder**, then run:

```bash
node -v          # must be 20.19 or higher; use the current LTS
npm install
npm run dev
```
Open the `http://localhost:5173` link it prints. Press `Ctrl+C` to stop, then test the production build:

```bash
npm run build
npm run preview
```

## 2. Add your AI chats
Put your unedited chats in `ai-chats/` as `.md` files. The repo is public, so read them for passwords or personal details first, and ask FileSure how to handle anything private.

## 3. Upload to GitHub
On github.com, choose **New repository**, name it `company-story`, set it to **Public**, and don't add a README or `.gitignore`. Then run:

```bash
git init
git add .
git commit -m "Add company story site"
git branch -M main
git remote add origin https://github.com/Khushighosh/company-story.git
git push -u origin main
```

## 4. Deploy on Vercel
1. Go to [vercel.com](https://vercel.com), sign up with GitHub and pick **Hobby**.
2. Choose **Add New → Project** and import `company-story`. If it isn't listed, give Vercel's GitHub app access to that repo.
3. Check the settings: Framework **Vite**, Build Command `npm run build`, Output Directory `dist`, and Root Directory `./`. No environment variables are needed.
4. Click **Deploy**.

## 5. Get the right link
Submit the **production domain** shown on the project page, usually something like `company-story.vercel.app`. The longer deployment-specific links [can ask visitors to log in](https://vercel.com/docs/deployment-protection). Open your link in a private window and on your phone.

## If something fails

| Error | Fix |
|---|---|
| `npm: command not found` | Install Node.js, then reopen the terminal |
| `Could not read package.json` | You're in the wrong folder. On Vercel, check Root Directory |
| `remote origin already exists` | `git remote set-url origin https://github.com/Khushighosh/company-story.git` |
| `Author identity unknown` | `git config --global user.name "Your Name"` and `git config --global user.email "you@example.com"`, then commit again |
| Push says authentication failed | Sign in through the browser prompt, or use a GitHub access token instead of your password |
| `Could not resolve "./components/..."` | Match the file name's capital letters exactly |
| Node version error on Vercel | In project Settings, set Node.js to 22.x or newer and redeploy |

After any change, this redeploys automatically:

```bash
git add .
git commit -m "Describe your change"
git push
```

If anything else fails, paste me the **first error** in the log with a few lines around it, and I'll help you fix it. I can't deploy from your account, so the link will be created when you complete step 4.

---

