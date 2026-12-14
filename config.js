/**
 * ============================================================
 * THE PLANNING COMPANION — SITE CONFIGURATION
 * ============================================================
 * Generated December 14, 2026 for Evan & Auburn's wedding guide (SpiderWeb aura theme).
 *
 * HOW TO USE:
 *   1. Save this file as config.js next to index.html and admin.html (repo root)
 *   2. Keep the files/ folder beside it: files/*.pdf, files/binder/ (page viewer,
 *      page images, single-page PDFs) and files/tools/ (calculators)
 *   3. Commit and push; GitHub Pages serves it all as static files
 * ============================================================
 */

const SITE_CONFIG = {
  "firmName": "The Planning Companion",
  "tagline": "Evan & Auburn · June 3, 2028",
  "preloaderTagline": "Evan & Auburn · 06.03.2028",
  "copyrightText": "Made for Evan & Auburn · June 3, 2028",
  "splashMode": "once",
  "colors": {
    "navy": "#2E382F",
    "navyLight": "#3A463B",
    "gold": "#C9D6C3",
    "goldLight": "#DCE5D7",
    "goldPale": "#EEF2EC",
    "warmWhite": "#FFFFFF",
    "cream": "#F4F6F2",
    "chrome": "#5F7360",
    "accentInk": "#5F7360"
  },
  "fontColors": {
    "heading": "#23231F",
    "body": "#4A4A44",
    "onDark": "#FFFFFF",
    "onDarkMuted": "#E7ECE5"
  },
  "fontDisplay": "Cormorant Garamond",
  "fontBody": "Jost",
  "metaDescription": "The Planning Companion: a step-by-step guide to planning Evan & Auburn's wedding, from today to June 3, 2028, and how to use the Wedding Planner Binder.",
  "metaKeywords": "wedding planning guide, wedding timeline, wedding binder, wedding checklist",
  "pageTitles": {
    "home": "The Planning Companion · Evan & Auburn"
  },
  "heroBg": {
    "type": "color",
    "bgColor": "#5F7360",
    "overlayColor": "#2E382F",
    "overlayOpacity": 0.2
  },
  "heroHeadline": "Plan it like a pro, enjoy it like a guest",
  "heroSubline": "The Planning Companion for Evan & Auburn: a step-by-step guide from today to June 3, 2028, and how to use your Wedding Planner Binder.",
  "heroPrimaryLabel": "Start here",
  "heroPrimaryLinkType": "internal",
  "heroPrimaryLinkUrl": "think-like-a-planner",
  "heroSecondaryLabel": "Planning tools",
  "heroSecondaryLinkType": "internal",
  "heroSecondaryLinkUrl": "tools",
  "heroTrustBullets": [
    "The binder is the record",
    "Every step tied to a binder page",
    "Tools that do the math"
  ],
  "stats": [
    {
      "num": "18",
      "label": "Months to plan"
    },
    {
      "num": "11",
      "label": "Phases"
    },
    {
      "num": "101",
      "label": "Checklist tasks"
    },
    {
      "num": "161",
      "label": "Binder pages"
    }
  ],
  "ctaLabel": "Download PDF",
  "ctaLinkType": "file",
  "ctaLinkUrl": "files/planning-companion.pdf",
  "pageToggles": {
    "home": true,
    "about": false,
    "contact": false
  },
  "homeToggles": {
    "hero": true,
    "stats": true,
    "testimonials": false
  },
  "homeSections": [
    {
      "type": "text",
      "label": "Welcome",
      "heading": "How this guide works",
      "body": "<p>Wedding planners have a system. This guide teaches it to you one phase at a time and, at every step, tells you where to write the result in your <strong>Wedding Planner Binder</strong>.</p><p>Read Part One now. Read each phase of the timeline as you reach it. Keep the playbooks for when you need a deeper explanation of a topic. A page reference like <strong>Budget Guide</strong><a href=\"files/binder/page.html?p=38\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 38</a> means: open the binder to that page.</p>",
      "background": "light"
    },
    {
      "type": "feature-cards",
      "label": "Four parts",
      "heading": "Where to go",
      "background": "light",
      "maxCols": 3,
      "items": [
        {
          "num": "01",
          "title": "Think Like a Planner",
          "body": "<p>The habits professionals use, how your tools fit together, and setting up your binder in one evening.</p>",
          "linkType": "internal",
          "linkUrl": "think-like-a-planner",
          "linkLabel": "Start here"
        },
        {
          "num": "02",
          "title": "The Timeline",
          "body": "<p>Eleven phases from December 2026 to June 3, 2028: steps, tips, warnings and binder pages for each.</p>",
          "linkType": "internal",
          "linkUrl": "timeline",
          "linkLabel": "See the phases"
        },
        {
          "num": "03",
          "title": "Playbooks",
          "body": "<p>Deeper how-tos: budget, guests, vendors, the outdoor weather plan, family, ceremony, reception, mail, the day itself, paperwork.</p>",
          "linkType": "internal",
          "linkUrl": "playbooks",
          "linkLabel": "Open playbooks"
        },
        {
          "num": "04",
          "title": "Tools",
          "body": "<p>Calculators that do the math: budget split, headcount, quotes, bar, tent size, seating, day-of timeline, key dates and tips.</p>",
          "linkType": "internal",
          "linkUrl": "tools",
          "linkLabel": "Open the tools"
        },
        {
          "num": "05",
          "title": "Binder Pages",
          "body": "<p>Preview any of the 161 binder pages, or print a fresh copy of just the page you need.</p>",
          "linkType": "file",
          "linkUrl": "files/binder/page.html",
          "linkLabel": "Browse pages"
        },
        {
          "num": "06",
          "title": "Reference",
          "body": "<p>Every binder page by tab, official links and a glossary of planner terms.</p>",
          "linkType": "internal",
          "linkUrl": "binder-index",
          "linkLabel": "Binder index"
        }
      ]
    },
    {
      "type": "events-list",
      "label": "Coming up",
      "heading": "Next on the list",
      "background": "alt",
      "evLimit": 4,
      "evLayout": "cards",
      "pastDays": "0",
      "evCats": [],
      "emptyText": "Nothing coming up."
    },
    {
      "type": "button",
      "primary_linkLabel": "Open the full calendar",
      "primary_linkType": "internal",
      "primary_linkUrl": "calendar",
      "background": "inherit"
    },
    {
      "type": "table",
      "label": "The system",
      "heading": "Your four tools",
      "subtitle": "",
      "background": "alt",
      "cols": 3,
      "col1Label": "Tool",
      "col2Label": "Its job",
      "col1Style": "bold",
      "firstColHeader": false,
      "mobileStack": true,
      "items": [
        {
          "cell1": "The Binder",
          "cell2": "The record of decisions",
          "cell3": "Printed and handwritten. Once something is decided, it goes here: contracts, names, numbers, dates. It's the place everyone trusts."
        },
        {
          "cell1": "The Companion Website",
          "cell2": "Answers &amp; calculators",
          "cell3": "On any phone or computer. This guide online, plus tools that do the math: budget split, headcount, quotes, bar, tent size, seating, timeline, key dates and tips. It holds no wedding records; results get copied into the binder."
        },
        {
          "cell1": "The Spreadsheet",
          "cell2": "Long lists to print",
          "cell3": "Optional. Handy for the guest list and budget lines when typing beats handwriting. Print it and file it in the binder, and use it to import guests into the Seating Organizer."
        },
        {
          "cell1": "This Guide",
          "cell2": "The how-to",
          "cell3": "Read each phase as you reach it. It tells you what to do, in what order, and where to write it down."
        }
      ],
      "col3Label": "How to use it"
    },
    {
      "type": "bullets",
      "label": "Legend",
      "heading": "How each phase is laid out",
      "background": "light",
      "fullWidth": true,
      "items": [
        {
          "icon": "1",
          "title": "The steps",
          "desc": "<p>Do these in order. Each step names the binder page where the result goes.</p>"
        },
        {
          "icon": "✦",
          "title": "Planner tips",
          "desc": "<p>Advice from how professional planners run a wedding.</p>"
        },
        {
          "icon": "⚠️",
          "title": "Watch out",
          "desc": "<p>Common, costly mistakes and how to avoid them.</p>"
        },
        {
          "icon": "✓",
          "title": "Write it down",
          "desc": "<p>The binder pages to fill in during this phase, plus a checkpoint before you move on.</p>"
        },
        {
          "icon": "🧮",
          "title": "On the website",
          "desc": "<p>The calculator that does the math for that phase. Copy its answer into the binder.</p>"
        }
      ]
    },
    {
      "type": "timeline",
      "label": "From today to June 3, 2028",
      "heading": "The phases",
      "background": "light",
      "items": [
        {
          "dot": "1",
          "date": "Dec 2026 – Feb 2027 · 18–15 months out",
          "title": "Getting Started",
          "body": "<p>Lock in the foundation: a signed venue contract, a real budget, a first headcount, and agreement between the two of you on what matters.</p>",
          "linkType": "internal",
          "linkUrl": "phase-1",
          "linkLabel": "Open this phase"
        },
        {
          "dot": "2",
          "date": "Mar – Jun 2027 · 15–12 months out",
          "title": "Book the Big Pieces",
          "body": "<p>Book the vendors with the most demand for your date: photographer, caterer, music, officiant, and the tent or confirmed rain space.</p>",
          "linkType": "internal",
          "linkUrl": "phase-2",
          "linkLabel": "Open this phase"
        },
        {
          "dot": "3",
          "date": "Jun – Sep 2027 · 12–9 months out",
          "title": "Style &amp; Details",
          "body": "<p>Give the day its look: colors, flowers, rentals and attire. Also take care of your guests: hotel rooms and save-the-dates.</p>",
          "linkType": "internal",
          "linkUrl": "phase-3",
          "linkLabel": "Open this phase"
        },
        {
          "dot": "4",
          "date": "Sep – Dec 2027 · 9–6 months out",
          "title": "Save the Date",
          "body": "<p>Tell guests the date, get the wedding party dressed, and design the invitation.</p>",
          "linkType": "internal",
          "linkUrl": "phase-4",
          "linkLabel": "Open this phase"
        },
        {
          "dot": "5",
          "date": "Dec 2027 – Feb 2028 · 6–4 months out",
          "title": "Lock It In",
          "body": "<p>Settle the menu, the rings and the shape of the reception, and order invitations.</p>",
          "linkType": "internal",
          "linkUrl": "phase-5",
          "linkLabel": "Open this phase"
        },
        {
          "dot": "6",
          "date": "Feb – Apr 2028 · 4–2 months out",
          "title": "Fine-Tuning",
          "body": "<p>Fittings, vows, music and paperwork. This is the detail work that makes the day go smoothly.</p>",
          "linkType": "internal",
          "linkUrl": "phase-6",
          "linkLabel": "Open this phase"
        },
        {
          "dot": "7",
          "date": "Apr – early May 2028 · 8–4 weeks out",
          "title": "Invitations Out",
          "body": "<p>Invitations in the mail, the photo plan written, and the wedding-day timeline drafted.</p>",
          "linkType": "internal",
          "linkUrl": "phase-7",
          "linkLabel": "Open this phase"
        },
        {
          "dot": "8",
          "date": "May 6 – May 27, 2028 · 4 weeks – 1 week out",
          "title": "The Final Month",
          "body": "<p>Turn RSVPs into final numbers, seat everyone, pay everyone, and give every job to a named person.</p>",
          "linkType": "internal",
          "linkUrl": "phase-8",
          "linkLabel": "Open this phase"
        },
        {
          "dot": "9",
          "date": "May 28 – Jun 2, 2028 · The last 7 days",
          "title": "Wedding Week",
          "body": "<p>Make the weather call, deliver everything, rehearse, then hand everything over to your point person and rest.</p>",
          "linkType": "internal",
          "linkUrl": "phase-9",
          "linkLabel": "Open this phase"
        },
        {
          "dot": "10",
          "date": "Saturday, June 3, 2028 · The day",
          "title": "The Wedding Day",
          "body": "<p>You've planned it so that today, others carry out the plan and the two of you can enjoy it.</p>",
          "linkType": "internal",
          "linkUrl": "phase-10",
          "linkLabel": "Open this phase"
        },
        {
          "dot": "11",
          "date": "Jun – Sep 2028 · The first 3 months",
          "title": "After the Wedding",
          "body": "<p>Close out the budget, the returns, the thank-yous and the paperwork.</p>",
          "linkType": "internal",
          "linkUrl": "phase-11",
          "linkLabel": "Open this phase"
        }
      ]
    },
    {
      "type": "cta",
      "label": "",
      "heading": "Take it with you",
      "body": "<p>The same guide as a 49-page PDF in the binder's style. Three-hole punch it and keep it at the front of the binder.</p>",
      "background": "dark",
      "cta_primary_linkLabel": "Download the guide (PDF)",
      "cta_primary_linkType": "file",
      "cta_primary_linkUrl": "files/planning-companion.pdf",
      "cta_secondary_linkLabel": "Download the binder (PDF)",
      "cta_secondary_linkType": "file",
      "cta_secondary_linkUrl": "files/wedding-planner-binder.pdf"
    }
  ],
  "homeJumpNav": {
    "enabled": false
  },
  "customPages": [
    {
      "slug": "think-like-a-planner",
      "navLabel": "Think Like a Planner",
      "enabled": true,
      "sections": [
        {
          "type": "text",
          "label": "Part One",
          "heading": "Think Like a Planner",
          "body": "<p>A professional wedding planner isn't magic. They follow a system, keep a calendar, put everything in writing, and make decisions in the right order. These three chapters teach that system and show you how to set up your binder to run it.</p>",
          "background": "light"
        },
        {
          "type": "text",
          "label": "Chapter 1",
          "heading": "The Planner's Mindset",
          "body": "<p>Planners repeat a short list of habits on every wedding. Learn these and the rest of the guide is just applying them.</p>",
          "background": "alt",
          "anchorId": "mindset"
        },
        {
          "type": "feature-cards",
          "heading": "",
          "background": "light",
          "maxCols": 2,
          "items": [
            {
              "num": "01",
              "title": "Decide the big three first",
              "body": "<p>Date, place and guest count shape every other decision. You already have the venue and a tentative date, so the guest count is your next big decision.</p>"
            },
            {
              "num": "02",
              "title": "Priorities before purchases",
              "body": "<p>Agree on your top three priorities before you shop. When choices compete, the priorities decide, not the salesperson. Record them on <strong>Our Vision</strong><a href=\"files/binder/page.html?p=7\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 7</a>.</p>"
            },
            {
              "num": "03",
              "title": "Book in order of scarcity",
              "body": "<p>Book the vendors who can only work one wedding per day first: photographer, band or DJ, caterer, officiant. Things that can be bought or rented in bulk come later.</p>"
            },
            {
              "num": "04",
              "title": "If it isn't written, it isn't real",
              "body": "<p>Every promise, price and time goes into a contract or an email, and then into the binder. Verbal agreements tend to be forgotten.</p>"
            },
            {
              "num": "05",
              "title": "Every task has one owner",
              "body": "<p>\"We'll handle it\" usually means nobody does. Each task gets one name: Evan, Auburn or a family member.</p>"
            },
            {
              "num": "06",
              "title": "Plan the money before you spend it",
              "body": "<p>Assign a dollar amount to each category, then track every payment on the day you make it. Keep a 5–10% cushion for surprises.</p>"
            },
            {
              "num": "07",
              "title": "Protect the relationship",
              "body": "<p>Hold a weekly check-in so the wedding doesn't leak into every dinner. Schedule nights that are not about the wedding at all.</p>"
            }
          ]
        },
        {
          "type": "bullets",
          "label": "From the pros",
          "heading": "Planner tips",
          "background": "alt",
          "fullWidth": true,
          "items": [
            {
              "icon": "✦",
              "title": "",
              "desc": "<p>Planners use a \"decision deadline\" for every open question. When you put something off, write down when you'll decide it on the <strong>Decisions Log</strong><a href=\"files/binder/page.html?p=10\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 10</a>. Open questions with no deadline tend to stay open.</p>"
            }
          ]
        },
        {
          "type": "text",
          "label": "Chapter 2",
          "heading": "Your Planning System",
          "body": "<p>You have four tools that work together. Each one has a job. Knowing which tool to reach for keeps you from keeping the same information in five places.</p>",
          "background": "alt",
          "anchorId": "system"
        },
        {
          "type": "table",
          "label": "",
          "heading": "",
          "subtitle": "",
          "background": "light",
          "cols": 3,
          "col1Label": "Tool",
          "col2Label": "Its job",
          "col1Style": "bold",
          "firstColHeader": false,
          "mobileStack": true,
          "items": [
            {
              "cell1": "The Binder",
              "cell2": "The record of decisions",
              "cell3": "Printed and handwritten. Once something is decided, it goes here: contracts, names, numbers, dates. It's the place everyone trusts."
            },
            {
              "cell1": "The Companion Website",
              "cell2": "Answers &amp; calculators",
              "cell3": "On any phone or computer. This guide online, plus tools that do the math: budget split, headcount, quotes, bar, tent size, seating, timeline, key dates and tips. It holds no wedding records; results get copied into the binder."
            },
            {
              "cell1": "The Spreadsheet",
              "cell2": "Long lists to print",
              "cell3": "Optional. Handy for the guest list and budget lines when typing beats handwriting. Print it and file it in the binder, and use it to import guests into the Seating Organizer."
            },
            {
              "cell1": "This Guide",
              "cell2": "The how-to",
              "cell3": "Read each phase as you reach it. It tells you what to do, in what order, and where to write it down."
            }
          ],
          "col3Label": "How to use it"
        },
        {
          "type": "text",
          "label": "",
          "heading": "",
          "body": "<p><strong>The golden rule:</strong> ideas and research can live anywhere. Once something is <strong>decided</strong>, it goes into the binder. The binder is the one place everyone trusts, so nothing official lives anywhere else.</p>",
          "background": "light"
        },
        {
          "type": "steps",
          "label": "",
          "heading": "The weekly check-in (20 minutes)",
          "subtitle": "",
          "background": "light",
          "items": [
            {
              "title": "Open the Planning Checklist",
              "body": "<p>Tick off what's done in <strong>Planning Checklist</strong><a href=\"files/binder/page.html?p=12\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">pp. 12–16</a> and circle anything overdue.</p>"
            },
            {
              "title": "Review money",
              "body": "<p>Log any payment made this week on the <strong>Payment Schedule</strong><a href=\"files/binder/page.html?p=45\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">pp. 45–46</a>.</p>"
            },
            {
              "title": "Pick three tasks",
              "body": "<p>Choose the next three tasks, assign each one an owner, and set a target date.</p>"
            },
            {
              "title": "Note decisions",
              "body": "<p>Add anything you decided to the <strong>Decisions Log</strong><a href=\"files/binder/page.html?p=10\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 10</a>.</p>"
            }
          ]
        },
        {
          "type": "steps",
          "label": "",
          "heading": "The monthly planning date (1 hour)",
          "subtitle": "",
          "background": "light",
          "items": [
            {
              "title": "Turn to this month's calendar page",
              "body": "<p>Each month from Dec 2026 to Jul 2028 has its own page in <strong>Section 02 · Master Timeline</strong><a href=\"files/binder/page.html?p=11\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 11</a>. Write appointments and payment due dates in the right-hand box.</p>"
            },
            {
              "title": "Read the next phase of this guide",
              "body": "<p>Know what's coming at least a month ahead, especially booking deadlines.</p>"
            },
            {
              "title": "Budget review",
              "body": "<p>Compare actual to estimated on the <strong>Budget Overview</strong><a href=\"files/binder/page.html?p=39\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 39</a>. Agree on adjustments before you overspend, not after.</p>"
            },
            {
              "title": "Plan something fun",
              "body": "<p>Plan one thing for the month that's just for the two of you.</p>"
            }
          ]
        },
        {
          "type": "jurisdiction",
          "icon": "🧮",
          "title": "On the website",
          "body": "<p>When a step needs numbers, use the tools on the companion website: <a onclick=\"showPage('tool-budget')\" style=\"cursor:pointer;text-decoration:underline;font-weight:500;\">Budget Splitter</a>, <a onclick=\"showPage('tool-headcount')\" style=\"cursor:pointer;text-decoration:underline;font-weight:500;\">Headcount &amp; Cost Estimator</a>, <a onclick=\"showPage('tool-dates')\" style=\"cursor:pointer;text-decoration:underline;font-weight:500;\">Key Dates Calculator</a> and more. They remember what you typed on that device, but the binder is still where the answer goes.</p>",
          "background": "inherit"
        },
        {
          "type": "text",
          "label": "Chapter 3",
          "heading": "Setting Up Your Binder",
          "body": "<p>This takes one evening. Afterward the binder is ready to work.</p>",
          "background": "alt",
          "anchorId": "setup"
        },
        {
          "type": "steps",
          "label": "",
          "heading": "Step by step",
          "subtitle": "",
          "background": "light",
          "items": [
            {
              "title": "Gather supplies",
              "body": "<p>You'll need a 2\" view binder with a clear front pocket, a 15-tab divider set, a 3-hole punch (or pre-punched paper), a zip pouch, and sheet protectors for contracts.</p>"
            },
            {
              "title": "Print",
              "body": "<p>Print at 100% (\"Actual size\"), one-sided, on letter paper. The <strong>Contents</strong><a href=\"files/binder/page.html?p=4\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 4</a> page lists the page range of each section if you'd like to print in stages. The cover and section dividers look best on light cardstock.</p>"
            },
            {
              "title": "Assemble",
              "body": "<p>Slide the cover into the front pocket and the spine label that fits your binder into the spine (<strong>Spine Inserts</strong><a href=\"files/binder/page.html?p=2\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 2</a>). Put a divider before each section page and label the tabs 01–15.</p>"
            },
            {
              "title": "Fill in At a Glance together",
              "body": "<p>Do this at your first planning date: <strong>Wedding at a Glance</strong><a href=\"files/binder/page.html?p=6\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 6</a>, then <strong>Our Vision</strong><a href=\"files/binder/page.html?p=7\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 7</a>. These two pages anchor every later decision.</p>"
            },
            {
              "title": "Start the contact list",
              "body": "<p>Add the venue coordinator and both sets of parents to <strong>Key Contacts</strong><a href=\"files/binder/page.html?p=8\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 8</a> now, and add each vendor the day you book them.</p>"
            },
            {
              "title": "Add the key dates",
              "body": "<p>The <strong>Important Dates</strong><a href=\"files/binder/page.html?p=9\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 9</a> page already lists the wedding, rehearsal, mailing and RSVP target dates. Add the ones you know, like the engagement party and hotel block cutoff.</p>"
            },
            {
              "title": "Bookmark the companion website",
              "body": "<p>Save it to both phones' home screens. It has this guide, every binder page ready to view or print, and the planning tools.</p>"
            },
            {
              "title": "Put the pouch in the back",
              "body": "<p>The zip pouch holds business cards, receipts, fabric swatches and paint chips. Planners never leave a vendor meeting without the vendor's card.</p>"
            }
          ]
        },
        {
          "type": "bullets",
          "label": "From the pros",
          "heading": "Planner tips",
          "background": "alt",
          "fullWidth": true,
          "items": [
            {
              "icon": "✦",
              "title": "",
              "desc": "<p>Write in pencil on the seating chart, the budget estimates and the Day-of Timeline. These change many times. Use pen for anything signed or paid.</p>"
            }
          ]
        },
        {
          "type": "jurisdiction",
          "icon": "⚠️",
          "title": "Watch out",
          "body": "<p>Don't let the binder become a scrapbook. Inspiration photos belong on a phone album or Pinterest board, and the binder holds decisions. A binder thick with clippings is slow to find things in when you need them.</p>",
          "background": "light"
        },
        {
          "type": "cta",
          "label": "",
          "heading": "Ready for Phase 1?",
          "body": "<p>Once your binder is set up, begin with Getting Started, the first phase of the timeline.</p>",
          "background": "dark",
          "cta_primary_linkLabel": "Go to Phase 1",
          "cta_primary_linkType": "internal",
          "cta_primary_linkUrl": "phase-1",
          "cta_secondary_linkLabel": "See the whole timeline",
          "cta_secondary_linkType": "internal",
          "cta_secondary_linkUrl": "timeline"
        }
      ],
      "jumpNav": {
        "enabled": true,
        "label": "Chapters",
        "background": "light"
      }
    },
    {
      "slug": "timeline",
      "navLabel": "The Timeline",
      "enabled": true,
      "sections": [
        {
          "type": "text",
          "label": "Part Two",
          "heading": "The Timeline",
          "body": "<p>Eleven phases take you from today to June 3, 2028 and beyond. They match the eleven groups in the binder's Planning Checklist (<strong>Planning Checklist</strong><a href=\"files/binder/page.html?p=12\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">pp. 12–16</a>) and the planner app's Checklist screen. Open each phase as you reach it.</p>",
          "background": "light"
        },
        {
          "type": "timeline",
          "label": "18 months",
          "heading": "The plan at a glance",
          "background": "light",
          "items": [
            {
              "dot": "1",
              "date": "Dec 2026 – Feb 2027 · 18–15 months out",
              "title": "Getting Started",
              "body": "<p>Lock in the foundation: a signed venue contract, a real budget, a first headcount, and agreement between the two of you on what matters.</p>",
              "linkType": "internal",
              "linkUrl": "phase-1",
              "linkLabel": "Open this phase"
            },
            {
              "dot": "2",
              "date": "Mar – Jun 2027 · 15–12 months out",
              "title": "Book the Big Pieces",
              "body": "<p>Book the vendors with the most demand for your date: photographer, caterer, music, officiant, and the tent or confirmed rain space.</p>",
              "linkType": "internal",
              "linkUrl": "phase-2",
              "linkLabel": "Open this phase"
            },
            {
              "dot": "3",
              "date": "Jun – Sep 2027 · 12–9 months out",
              "title": "Style &amp; Details",
              "body": "<p>Give the day its look: colors, flowers, rentals and attire. Also take care of your guests: hotel rooms and save-the-dates.</p>",
              "linkType": "internal",
              "linkUrl": "phase-3",
              "linkLabel": "Open this phase"
            },
            {
              "dot": "4",
              "date": "Sep – Dec 2027 · 9–6 months out",
              "title": "Save the Date",
              "body": "<p>Tell guests the date, get the wedding party dressed, and design the invitation.</p>",
              "linkType": "internal",
              "linkUrl": "phase-4",
              "linkLabel": "Open this phase"
            },
            {
              "dot": "5",
              "date": "Dec 2027 – Feb 2028 · 6–4 months out",
              "title": "Lock It In",
              "body": "<p>Settle the menu, the rings and the shape of the reception, and order invitations.</p>",
              "linkType": "internal",
              "linkUrl": "phase-5",
              "linkLabel": "Open this phase"
            },
            {
              "dot": "6",
              "date": "Feb – Apr 2028 · 4–2 months out",
              "title": "Fine-Tuning",
              "body": "<p>Fittings, vows, music and paperwork. This is the detail work that makes the day go smoothly.</p>",
              "linkType": "internal",
              "linkUrl": "phase-6",
              "linkLabel": "Open this phase"
            },
            {
              "dot": "7",
              "date": "Apr – early May 2028 · 8–4 weeks out",
              "title": "Invitations Out",
              "body": "<p>Invitations in the mail, the photo plan written, and the wedding-day timeline drafted.</p>",
              "linkType": "internal",
              "linkUrl": "phase-7",
              "linkLabel": "Open this phase"
            },
            {
              "dot": "8",
              "date": "May 6 – May 27, 2028 · 4 weeks – 1 week out",
              "title": "The Final Month",
              "body": "<p>Turn RSVPs into final numbers, seat everyone, pay everyone, and give every job to a named person.</p>",
              "linkType": "internal",
              "linkUrl": "phase-8",
              "linkLabel": "Open this phase"
            },
            {
              "dot": "9",
              "date": "May 28 – Jun 2, 2028 · The last 7 days",
              "title": "Wedding Week",
              "body": "<p>Make the weather call, deliver everything, rehearse, then hand everything over to your point person and rest.</p>",
              "linkType": "internal",
              "linkUrl": "phase-9",
              "linkLabel": "Open this phase"
            },
            {
              "dot": "10",
              "date": "Saturday, June 3, 2028 · The day",
              "title": "The Wedding Day",
              "body": "<p>You've planned it so that today, others carry out the plan and the two of you can enjoy it.</p>",
              "linkType": "internal",
              "linkUrl": "phase-10",
              "linkLabel": "Open this phase"
            },
            {
              "dot": "11",
              "date": "Jun – Sep 2028 · The first 3 months",
              "title": "After the Wedding",
              "body": "<p>Close out the budget, the returns, the thank-yous and the paperwork.</p>",
              "linkType": "internal",
              "linkUrl": "phase-11",
              "linkLabel": "Open this phase"
            }
          ]
        },
        {
          "type": "jurisdiction",
          "icon": "🕰️",
          "title": "Pace check",
          "body": "<p>A few weeks ahead of these phases is ideal and a few weeks behind is fine. If you fall a whole phase behind on bookings, that's the time to catch up.</p>",
          "background": "inherit"
        }
      ]
    },
    {
      "slug": "phase-1",
      "parent": "timeline",
      "navLabel": "1 · Getting Started",
      "enabled": true,
      "sections": [
        {
          "type": "text",
          "label": "Phase 1 of 11 · Dec 2026 – Feb 2027",
          "heading": "Getting Started",
          "body": "<p>Lock in the foundation: a signed venue contract, a real budget, a first headcount, and agreement between the two of you on what matters.</p>",
          "background": "light"
        },
        {
          "type": "steps",
          "label": "18–15 months out",
          "heading": "The steps",
          "subtitle": "",
          "background": "light",
          "items": [
            {
              "title": "Sign the venue contract",
              "body": "<p>Your venue and date are tentative until the contract is signed and the deposit is paid. Ask for June 3, 2028 in writing. Copy the venue's key details into <strong>Venue Details &amp; Rain Plan</strong><a href=\"files/binder/page.html?p=65\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 65</a> and file the contract in a sheet protector.</p>"
            },
            {
              "title": "Read the venue rules",
              "body": "<p>Before you shop for anything else, find out what the venue requires. Do you have to use certain caterers? Is a tent required? What time does music have to stop? Do you need event insurance? These answers change your budget and your vendor list. Write them on <strong>Venue — booked</strong><a href=\"files/binder/page.html?p=68\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 68</a>.</p>"
            },
            {
              "title": "Have the money conversation",
              "body": "<p>Sit down with both families. Ask who would like to contribute and roughly how much, and whether any money comes with expectations. Write the pledges on <strong>Budget Overview</strong><a href=\"files/binder/page.html?p=39\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 39</a>. The family pages start at <strong>Section 06 · Family</strong><a href=\"files/binder/page.html?p=91\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 91</a>.</p>"
            },
            {
              "title": "Set the total budget",
              "body": "<p>Add up your savings, what you can set aside monthly until June 2028, and the family pledges. Hold back 5–10% as a cushion. Write the total in the box on the <strong>Budget Guide</strong><a href=\"files/binder/page.html?p=38\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 38</a> and work out a starting estimate for each category.</p>"
            },
            {
              "title": "Agree on your priorities",
              "body": "<p>Separately, each of you writes your top three things. Compare. Where you overlap, spend. Record the result on <strong>Our Vision</strong><a href=\"files/binder/page.html?p=7\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 7</a>.</p>"
            },
            {
              "title": "Draft the guest list",
              "body": "<p>Use the <strong>Headcount Planner</strong><a href=\"files/binder/page.html?p=49\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 49</a> to give each family and friend group a number before anyone writes names. Then list households on the <strong>Guest Tracker</strong><a href=\"files/binder/page.html?p=50\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">pp. 50–54</a>.</p>"
            },
            {
              "title": "Check the count against the venue",
              "body": "<p>Make sure the guest count fits the venue's capacity, the rain-plan space and the tent size. The rain plan is often the smallest of the three.</p>"
            },
            {
              "title": "Set up your system",
              "body": "<p>Follow Chapter 3. Set up the shared wedding email, the binder, and a bookmark to the companion website.</p>"
            }
          ],
          "anchorId": "steps"
        },
        {
          "type": "bullets",
          "label": "From the pros",
          "heading": "Planner tips",
          "background": "alt",
          "fullWidth": true,
          "items": [
            {
              "icon": "✦",
              "title": "",
              "desc": "<p>Make a shared wedding email address (for example evanandauburn2028@…) and use it for every vendor inquiry. Then nothing important gets lost in one person's inbox.</p>"
            },
            {
              "icon": "✦",
              "title": "",
              "desc": "<p>Ask the venue for a list of vendors who have worked there before. They'll know the load-in route, the power outlets and the rain plan.</p>"
            },
            {
              "icon": "✦",
              "title": "",
              "desc": "<p>Get the engagement ring appraised and added to your insurance now.</p>"
            }
          ]
        },
        {
          "type": "jurisdiction",
          "icon": "⚠️",
          "title": "Watch out",
          "body": "<ul><li>Don't book any other vendor before the venue contract is signed. Every other vendor booking depends on the date being certain.</li><li>Every guest you add costs money: food, drinks, chairs, linens, an invitation, a favor. A rough rule is that guest count drives about half of the budget.</li></ul>",
          "background": "light"
        },
        {
          "type": "checklist",
          "label": "Your binder",
          "heading": "Write it down",
          "background": "light",
          "subtitle": "Page numbers match the footer of your printed Wedding Planner Binder.",
          "categories": [
            {
              "title": "Open these binder pages",
              "items": [
                "<a href=\"files/binder/page.html?p=6\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\">Wedding at a Glance</a> — Tab 01, p. 6",
                "<a href=\"files/binder/page.html?p=7\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\">Our Vision</a> — Tab 01, p. 7",
                "<a href=\"files/binder/page.html?p=38\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\">Budget Guide</a> — Tab 03, p. 38",
                "<a href=\"files/binder/page.html?p=39\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\">Budget Overview</a> — Tab 03, p. 39",
                "<a href=\"files/binder/page.html?p=49\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\">Headcount Planner</a> — Tab 04, p. 49",
                "<a href=\"files/binder/page.html?p=65\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\">Venue Details &amp; Rain Plan</a> — Tab 05, p. 65",
                "<a href=\"files/binder/page.html?p=68\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\">Venue — booked</a> — Tab 05, p. 68",
                "<a href=\"files/binder/page.html?p=92\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\">Our Families</a> — Tab 06, p. 92"
              ]
            },
            {
              "title": "Before you move on",
              "items": [
                "Venue contract signed and deposit logged",
                "Total budget agreed and written down",
                "First guest count within venue capacity",
                "Top three priorities recorded"
              ]
            }
          ],
          "anchorId": "binder"
        },
        {
          "type": "jurisdiction",
          "icon": "🧮",
          "title": "On the website",
          "body": "<p>Use <a onclick=\"showPage('tool-budget')\" style=\"cursor:pointer;text-decoration:underline;font-weight:500;\">Budget Splitter</a> to turn your total into category estimates, <a onclick=\"showPage('tool-headcount')\" style=\"cursor:pointer;text-decoration:underline;font-weight:500;\">Headcount &amp; Cost Estimator</a> to test guest counts against cost, and <a onclick=\"showPage('tool-dates')\" style=\"cursor:pointer;text-decoration:underline;font-weight:500;\">Key Dates Calculator</a> to see every deadline from today to June 3, 2028.</p>",
          "background": "inherit"
        },
        {
          "type": "cta",
          "label": "",
          "heading": "Next: Book the Big Pieces",
          "body": "<p>Phase 2 · Mar – Jun 2027. Book the vendors with the most demand for your date: photographer, caterer, music, officiant, and the tent or confirmed rain space.</p>",
          "background": "dark",
          "cta_primary_linkLabel": "Go to Phase 2",
          "cta_primary_linkType": "internal",
          "cta_primary_linkUrl": "phase-2",
          "cta_secondary_linkLabel": "All phases",
          "cta_secondary_linkType": "internal",
          "cta_secondary_linkUrl": "timeline"
        }
      ]
    },
    {
      "slug": "phase-2",
      "parent": "timeline",
      "navLabel": "2 · Book the Big Pieces",
      "enabled": true,
      "sections": [
        {
          "type": "text",
          "label": "Phase 2 of 11 · Mar – Jun 2027",
          "heading": "Book the Big Pieces",
          "body": "<p>Book the vendors with the most demand for your date: photographer, caterer, music, officiant, and the tent or confirmed rain space.</p>",
          "background": "light"
        },
        {
          "type": "steps",
          "label": "15–12 months out",
          "heading": "The steps",
          "subtitle": "",
          "background": "light",
          "items": [
            {
              "title": "Research three of each",
              "body": "<p>For each vendor type, find three candidates. Use the venue's list, recent couples' recommendations and reviews. Write them in the Compare Options grid on that vendor's questions page, for example <strong>Photographer — questions</strong><a href=\"files/binder/page.html?p=69\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 69</a>.</p>"
            },
            {
              "title": "Interview with the question list",
              "body": "<p>Bring the binder to every call or meeting and work through the printed questions. Tick each one as it's answered and write the answers in the grid.</p>"
            },
            {
              "title": "Compare by value, not price",
              "body": "<p>Compare what each quote includes: hours, staff, setup, overtime, delivery. A lower price that leaves things out can cost more in the end.</p>"
            },
            {
              "title": "Run the contract check",
              "body": "<p>Before signing anything, go through <strong>Before You Sign</strong><a href=\"files/binder/page.html?p=64\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 64</a> line by line.</p>"
            },
            {
              "title": "Book and record",
              "body": "<p>Fill in the vendor's \"booked\" page, add their deposit and payment dates to the <strong>Payment Schedule</strong><a href=\"files/binder/page.html?p=45\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">pp. 45–46</a>, and add them to <strong>Key Contacts</strong><a href=\"files/binder/page.html?p=8\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 8</a> and the <strong>Vendor Booking Tracker</strong><a href=\"files/binder/page.html?p=63\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 63</a>.</p>"
            },
            {
              "title": "Reserve the tent or confirm the rain plan",
              "body": "<p>This is the most important decision for an outdoor wedding. Use <strong>Rentals &amp; Tent — questions</strong><a href=\"files/binder/page.html?p=81\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 81</a> and <a onclick=\"showPage('weather-playbook')\" style=\"cursor:pointer;text-decoration:underline;font-style:italic;\">The Outdoor Weather Plan</a> playbook in Part Three.</p>"
            },
            {
              "title": "Ask your wedding party",
              "body": "<p>Ask in person if you can. Record names on the <strong>Wedding Party Roster</strong><a href=\"files/binder/page.html?p=97\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 97</a>.</p>"
            },
            {
              "title": "Start attire shopping",
              "body": "<p>Many gowns take six months or more to arrive, plus time for alterations. Start Auburn's search this season, and record shops and options on <strong>Auburn's Attire</strong><a href=\"files/binder/page.html?p=98\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 98</a>.</p>"
            }
          ],
          "anchorId": "steps"
        },
        {
          "type": "bullets",
          "label": "From the pros",
          "heading": "Planner tips",
          "background": "alt",
          "fullWidth": true,
          "items": [
            {
              "icon": "✦",
              "title": "",
              "desc": "<p>Ask photographers to show two or three complete weddings, not their highlights. A full gallery shows how they handle family photos, dim light and harsh sun.</p>"
            },
            {
              "icon": "✦",
              "title": "",
              "desc": "<p>Book the officiant early if you want someone specific. Ask whether they attend the rehearsal and who files the license.</p>"
            },
            {
              "icon": "✦",
              "title": "",
              "desc": "<p>Launch a simple wedding website with the date and city. It saves you answering the same questions a hundred times.</p>"
            }
          ]
        },
        {
          "type": "jurisdiction",
          "icon": "⚠️",
          "title": "Watch out",
          "body": "<ul><li>Never pay a deposit without a signed contract that names the date, the services, the total price and the cancellation terms.</li><li>Read the overtime clause. If the reception runs late and the band and photographer are both paid by the hour, a late night can cost hundreds of dollars.</li></ul>",
          "background": "light"
        },
        {
          "type": "checklist",
          "label": "Your binder",
          "heading": "Write it down",
          "background": "light",
          "subtitle": "Page numbers match the footer of your printed Wedding Planner Binder.",
          "categories": [
            {
              "title": "Open these binder pages",
              "items": [
                "<a href=\"files/binder/page.html?p=63\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\">Vendor Booking Tracker</a> — Tab 05, p. 63",
                "<a href=\"files/binder/page.html?p=64\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\">Before You Sign</a> — Tab 05, p. 64",
                "<a href=\"files/binder/page.html?p=69\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\">Photographer — questions</a> — Tab 05, p. 69",
                "<a href=\"files/binder/page.html?p=73\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\">Caterer &amp; Bar — questions</a> — Tab 05, p. 73",
                "<a href=\"files/binder/page.html?p=75\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\">DJ / Band — questions</a> — Tab 05, p. 75",
                "<a href=\"files/binder/page.html?p=77\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\">Officiant — questions</a> — Tab 05, p. 77",
                "<a href=\"files/binder/page.html?p=81\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\">Rentals &amp; Tent — questions</a> — Tab 05, p. 81",
                "<a href=\"files/binder/page.html?p=45\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\">Payment Schedule</a> — Tab 03, pp. 45–46",
                "<a href=\"files/binder/page.html?p=97\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\">Wedding Party Roster</a> — Tab 07, p. 97"
              ]
            },
            {
              "title": "Before you move on",
              "items": [
                "Photographer, caterer, music and officiant booked",
                "Tent reserved or rain plan confirmed",
                "Wedding party asked",
                "Every deposit logged with its next due date"
              ]
            }
          ],
          "anchorId": "binder"
        },
        {
          "type": "jurisdiction",
          "icon": "🧮",
          "title": "On the website",
          "body": "<p>Use <a onclick=\"showPage('tool-quotes')\" style=\"cursor:pointer;text-decoration:underline;font-weight:500;\">Quote Comparer</a> to turn different-looking quotes into true all-in prices, and <a onclick=\"showPage('tool-space')\" style=\"cursor:pointer;text-decoration:underline;font-weight:500;\">Tent &amp; Space Planner</a> to size the tent before you call rental companies.</p>",
          "background": "inherit"
        },
        {
          "type": "cta",
          "label": "",
          "heading": "Next: Style & Details",
          "body": "<p>Phase 3 · Jun – Sep 2027. Give the day its look: colors, flowers, rentals and attire. Also take care of your guests: hotel rooms and save-the-dates.</p>",
          "background": "dark",
          "cta_primary_linkLabel": "Go to Phase 3",
          "cta_primary_linkType": "internal",
          "cta_primary_linkUrl": "phase-3",
          "cta_secondary_linkLabel": "Back to Phase 1",
          "cta_secondary_linkType": "internal",
          "cta_secondary_linkUrl": "phase-1"
        }
      ]
    },
    {
      "slug": "phase-3",
      "parent": "timeline",
      "navLabel": "3 · Style & Details",
      "enabled": true,
      "sections": [
        {
          "type": "text",
          "label": "Phase 3 of 11 · Jun – Sep 2027",
          "heading": "Style & Details",
          "body": "<p>Give the day its look: colors, flowers, rentals and attire. Also take care of your guests: hotel rooms and save-the-dates.</p>",
          "background": "light"
        },
        {
          "type": "steps",
          "label": "12–9 months out",
          "heading": "The steps",
          "subtitle": "",
          "background": "light",
          "items": [
            {
              "title": "Choose colors and style",
              "body": "<p>Bring fabric and paper swatches to a planning date and tape your favorites onto <strong>Palette &amp; Style</strong><a href=\"files/binder/page.html?p=120\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 120</a>. Every later choice gets checked against this page.</p>"
            },
            {
              "title": "Order Auburn's dress",
              "body": "<p>Record the order date, size and expected arrival on <strong>Auburn's Attire</strong><a href=\"files/binder/page.html?p=98\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 98</a>, and put the arrival date on the calendar.</p>"
            },
            {
              "title": "Book the florist",
              "body": "<p>Ask which flowers are in season in early June and how they hold up outdoors in heat. Start the <strong>Flower Order</strong><a href=\"files/binder/page.html?p=121\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 121</a> list.</p>"
            },
            {
              "title": "Book rentals",
              "body": "<p>Tables, chairs, linens, lighting, restrooms and power. Write quantities on <strong>Rentals &amp; Tent — booked</strong><a href=\"files/binder/page.html?p=82\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 82</a> and draw a first sketch on the <strong>Site Layout</strong><a href=\"files/binder/page.html?p=66\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 66</a>.</p>"
            },
            {
              "title": "Book hair &amp; makeup and the baker",
              "body": "<p>Schedule tastings and trials, and add them to <strong>Fittings &amp; Appointments</strong><a href=\"files/binder/page.html?p=101\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 101</a>.</p>"
            },
            {
              "title": "Reserve hotel blocks",
              "body": "<p>Reserve one or two hotels near the venue. Write the rate, booking code and <strong>cutoff date</strong> on <strong>Hotel Blocks</strong><a href=\"files/binder/page.html?p=131\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 131</a>.</p>"
            },
            {
              "title": "Finalize the guest list and gather addresses",
              "body": "<p>Collect mailing addresses on the <strong>Address Book</strong><a href=\"files/binder/page.html?p=55\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">pp. 55–58</a> pages. Ask each family to send theirs by a set date (<strong>Our Families</strong><a href=\"files/binder/page.html?p=92\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 92</a>).</p>"
            },
            {
              "title": "Design and order save-the-dates",
              "body": "<p>List quantities on the <strong>Stationery Tracker</strong><a href=\"files/binder/page.html?p=125\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 125</a>.</p>"
            }
          ],
          "anchorId": "steps"
        },
        {
          "type": "bullets",
          "label": "From the pros",
          "heading": "Planner tips",
          "background": "alt",
          "fullWidth": true,
          "items": [
            {
              "icon": "✦",
              "title": "",
              "desc": "<p>Ask the florist which pieces can be moved from the ceremony to the reception, like arch flowers or aisle arrangements. Using them twice cuts the flower budget.</p>"
            },
            {
              "icon": "✦",
              "title": "",
              "desc": "<p>Register for gifts now so the registry link can go on the save-the-date website.</p>"
            },
            {
              "icon": "✦",
              "title": "",
              "desc": "<p>If anyone has to fly in, check that passports are valid, especially if you're planning a honeymoon abroad.</p>"
            }
          ]
        },
        {
          "type": "jurisdiction",
          "icon": "⚠️",
          "title": "Watch out",
          "body": "<ul><li>Rooms in a hotel block that aren't booked by the cutoff date go back to the hotel, and some contracts charge you for unbooked rooms. Read the \"attrition\" clause before you sign.</li><li>Don't order save-the-dates until the guest list is close to final. Everyone who gets one expects an invitation.</li></ul>",
          "background": "light"
        },
        {
          "type": "checklist",
          "label": "Your binder",
          "heading": "Write it down",
          "background": "light",
          "subtitle": "Page numbers match the footer of your printed Wedding Planner Binder.",
          "categories": [
            {
              "title": "Open these binder pages",
              "items": [
                "<a href=\"files/binder/page.html?p=120\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\">Palette &amp; Style</a> — Tab 10, p. 120",
                "<a href=\"files/binder/page.html?p=121\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\">Flower Order</a> — Tab 10, p. 121",
                "<a href=\"files/binder/page.html?p=66\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\">Site Layout</a> — Tab 05, p. 66",
                "<a href=\"files/binder/page.html?p=131\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\">Hotel Blocks</a> — Tab 12, p. 131",
                "<a href=\"files/binder/page.html?p=55\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\">Address Book</a> — Tab 04, pp. 55–58",
                "<a href=\"files/binder/page.html?p=125\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\">Stationery Tracker</a> — Tab 11, p. 125",
                "<a href=\"files/binder/page.html?p=98\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\">Auburn's Attire</a> — Tab 07, p. 98",
                "<a href=\"files/binder/page.html?p=101\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\">Fittings &amp; Appointments</a> — Tab 07, p. 101"
              ]
            },
            {
              "title": "Before you move on",
              "items": [
                "Colors chosen",
                "Dress ordered",
                "Florist, rentals, beauty and baker booked",
                "Hotel block reserved",
                "Addresses at least 80% collected"
              ]
            }
          ],
          "anchorId": "binder"
        },
        {
          "type": "jurisdiction",
          "icon": "🧮",
          "title": "On the website",
          "body": "<p>Use <a onclick=\"showPage('tool-dates')\" style=\"cursor:pointer;text-decoration:underline;font-weight:500;\">Key Dates Calculator</a> to set the hotel block cutoff and add every deadline to your phone calendar in one tap.</p>",
          "background": "inherit"
        },
        {
          "type": "cta",
          "label": "",
          "heading": "Next: Save the Date",
          "body": "<p>Phase 4 · Sep – Dec 2027. Tell guests the date, get the wedding party dressed, and design the invitation.</p>",
          "background": "dark",
          "cta_primary_linkLabel": "Go to Phase 4",
          "cta_primary_linkType": "internal",
          "cta_primary_linkUrl": "phase-4",
          "cta_secondary_linkLabel": "Back to Phase 2",
          "cta_secondary_linkType": "internal",
          "cta_secondary_linkUrl": "phase-2"
        }
      ]
    },
    {
      "slug": "phase-4",
      "parent": "timeline",
      "navLabel": "4 · Save the Date",
      "enabled": true,
      "sections": [
        {
          "type": "text",
          "label": "Phase 4 of 11 · Sep – Dec 2027",
          "heading": "Save the Date",
          "body": "<p>Tell guests the date, get the wedding party dressed, and design the invitation.</p>",
          "background": "light"
        },
        {
          "type": "steps",
          "label": "9–6 months out",
          "heading": "The steps",
          "subtitle": "",
          "background": "light",
          "items": [
            {
              "title": "Mail save-the-dates",
              "body": "<p>Mail them six to eight months ahead, or earlier if many guests will travel. Tick \"STD\" for each household on the <strong>Guest Tracker</strong><a href=\"files/binder/page.html?p=50\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">pp. 50–54</a>.</p>"
            },
            {
              "title": "Choose wedding party attire",
              "body": "<p>Send everyone the same written ordering instructions: link, color name, deadline. Track their orders on <strong>Wedding Party Attire</strong><a href=\"files/binder/page.html?p=100\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 100</a>.</p>"
            },
            {
              "title": "Decide on Evan's suit or tux",
              "body": "<p>Buy or rent. Record the pickup and return dates on <strong>Evan's Attire</strong><a href=\"files/binder/page.html?p=99\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 99</a>.</p>"
            },
            {
              "title": "Book transportation",
              "body": "<p>Shuttles for guests and a getaway car. Plan the routes on the <strong>Transportation Plan</strong><a href=\"files/binder/page.html?p=132\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 132</a>.</p>"
            },
            {
              "title": "Design the invitation",
              "body": "<p>Draft the wording on <strong>Wording Drafts</strong><a href=\"files/binder/page.html?p=126\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 126</a>. Have someone outside the wedding proofread every name, date and address.</p>"
            },
            {
              "title": "Book the rehearsal dinner location",
              "body": "<p>Usually the host family arranges this. Record it on <strong>Rehearsal Dinner</strong><a href=\"files/binder/page.html?p=141\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 141</a>.</p>"
            },
            {
              "title": "Shape the ceremony with your officiant",
              "body": "<p>Rough out the order of service on <strong>Order of Ceremony</strong><a href=\"files/binder/page.html?p=104\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 104</a>.</p>"
            }
          ],
          "anchorId": "steps"
        },
        {
          "type": "bullets",
          "label": "From the pros",
          "heading": "Planner tips",
          "background": "alt",
          "fullWidth": true,
          "items": [
            {
              "icon": "✦",
              "title": "",
              "desc": "<p>Add the hotel block and dress code to the website now. Guests book travel as soon as they get the save-the-date.</p>"
            },
            {
              "icon": "✦",
              "title": "",
              "desc": "<p>Order 10–15% extra invitations for keepsakes, mistakes and late additions.</p>"
            }
          ]
        },
        {
          "type": "jurisdiction",
          "icon": "⚠️",
          "title": "Watch out",
          "body": "<p>Square or unusually shaped envelopes, wax seals and rigid cards cost extra postage. The USPS adds a \"nonmachinable\" surcharge. Weigh a finished sample at the post office before buying stamps (see the <a href=\"https://postcalc.usps.com/\" target=\"_blank\" rel=\"noopener\" style=\"text-decoration:underline;\">USPS postage calculator</a>).</p>",
          "background": "light"
        },
        {
          "type": "checklist",
          "label": "Your binder",
          "heading": "Write it down",
          "background": "light",
          "subtitle": "Page numbers match the footer of your printed Wedding Planner Binder.",
          "categories": [
            {
              "title": "Open these binder pages",
              "items": [
                "<a href=\"files/binder/page.html?p=50\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\">Guest Tracker</a> — Tab 04, pp. 50–54",
                "<a href=\"files/binder/page.html?p=100\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\">Wedding Party Attire</a> — Tab 07, p. 100",
                "<a href=\"files/binder/page.html?p=99\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\">Evan's Attire</a> — Tab 07, p. 99",
                "<a href=\"files/binder/page.html?p=132\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\">Transportation Plan</a> — Tab 12, p. 132",
                "<a href=\"files/binder/page.html?p=126\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\">Wording Drafts</a> — Tab 11, p. 126",
                "<a href=\"files/binder/page.html?p=141\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\">Rehearsal Dinner</a> — Tab 13, p. 141",
                "<a href=\"files/binder/page.html?p=104\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\">Order of Ceremony</a> — Tab 08, p. 104"
              ]
            },
            {
              "title": "Before you move on",
              "items": [
                "Save-the-dates mailed",
                "Wedding party attire chosen",
                "Transportation booked",
                "Invitation wording drafted"
              ]
            }
          ],
          "anchorId": "binder"
        },
        {
          "type": "jurisdiction",
          "icon": "🧮",
          "title": "On the website",
          "body": "<p>Re-run <a onclick=\"showPage('tool-headcount')\" style=\"cursor:pointer;text-decoration:underline;font-weight:500;\">Headcount &amp; Cost Estimator</a> now that the list is final; it tells you how many tables, meals and invitations to plan for.</p>",
          "background": "inherit"
        },
        {
          "type": "cta",
          "label": "",
          "heading": "Next: Lock It In",
          "body": "<p>Phase 5 · Dec 2027 – Feb 2028. Settle the menu, the rings and the shape of the reception, and order invitations.</p>",
          "background": "dark",
          "cta_primary_linkLabel": "Go to Phase 5",
          "cta_primary_linkType": "internal",
          "cta_primary_linkUrl": "phase-5",
          "cta_secondary_linkLabel": "Back to Phase 3",
          "cta_secondary_linkType": "internal",
          "cta_secondary_linkUrl": "phase-3"
        }
      ]
    },
    {
      "slug": "phase-5",
      "parent": "timeline",
      "navLabel": "5 · Lock It In",
      "enabled": true,
      "sections": [
        {
          "type": "text",
          "label": "Phase 5 of 11 · Dec 2027 – Feb 2028",
          "heading": "Lock It In",
          "body": "<p>Settle the menu, the rings and the shape of the reception, and order invitations.</p>",
          "background": "light"
        },
        {
          "type": "steps",
          "label": "6–4 months out",
          "heading": "The steps",
          "subtitle": "",
          "background": "light",
          "items": [
            {
              "title": "Order invitations",
              "body": "<p>Order the invitations, RSVP cards and envelopes. Update quantities and proof approvals on the <strong>Stationery Tracker</strong><a href=\"files/binder/page.html?p=125\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 125</a>.</p>"
            },
            {
              "title": "Taste the menu",
              "body": "<p>Bring <strong>Menu &amp; Bar</strong><a href=\"files/binder/page.html?p=112\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 112</a> to the tasting and write your choices and notes there.</p>"
            },
            {
              "title": "Buy wedding rings",
              "body": "<p>Allow time for sizing and engraving. Log the purchase on the Rings worksheet in <strong>Category Worksheets</strong><a href=\"files/binder/page.html?p=40\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">pp. 40–44</a>.</p>"
            },
            {
              "title": "Hair and makeup trial",
              "body": "<p>Take photos in daylight and with flash, and wear something white near your face.</p>"
            },
            {
              "title": "Plan the reception flow",
              "body": "<p>Fill in <strong>Reception Run of Show</strong><a href=\"files/binder/page.html?p=111\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 111</a>: entrances, first dance, dinner, toasts, cake, last dance.</p>"
            },
            {
              "title": "Plan the décor details",
              "body": "<p>Plan centerpieces, signs and lighting. List every item on <strong>Décor Inventory</strong><a href=\"files/binder/page.html?p=122\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 122</a> with who sets it up and who takes it home.</p>"
            },
            {
              "title": "Review the budget",
              "body": "<p>Compare actual to estimate on the <strong>Budget Overview</strong><a href=\"files/binder/page.html?p=39\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 39</a> and move money between categories if needed.</p>"
            },
            {
              "title": "Coordinate showers and parties",
              "body": "<p>Talk with the hosts about showers and bachelor/bachelorette parties. Record the plans in <strong>Section 13 · Celebrations</strong><a href=\"files/binder/page.html?p=135\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 135</a>.</p>"
            }
          ],
          "anchorId": "steps"
        },
        {
          "type": "bullets",
          "label": "From the pros",
          "heading": "Planner tips",
          "background": "alt",
          "fullWidth": true,
          "items": [
            {
              "icon": "✦",
              "title": "",
              "desc": "<p>Ask the caterer to plate your meals and send them to the table first. Couples often forget to eat.</p>"
            },
            {
              "icon": "✦",
              "title": "",
              "desc": "<p>Planners finish the décor inventory early because it later becomes the packing and cleanup list.</p>"
            }
          ]
        },
        {
          "type": "jurisdiction",
          "icon": "⚠️",
          "title": "Watch out",
          "body": "<p>This is the point where budgets often go over. Before you add an upgrade, decide which line it comes out of.</p>",
          "background": "light"
        },
        {
          "type": "checklist",
          "label": "Your binder",
          "heading": "Write it down",
          "background": "light",
          "subtitle": "Page numbers match the footer of your printed Wedding Planner Binder.",
          "categories": [
            {
              "title": "Open these binder pages",
              "items": [
                "<a href=\"files/binder/page.html?p=125\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\">Stationery Tracker</a> — Tab 11, p. 125",
                "<a href=\"files/binder/page.html?p=112\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\">Menu &amp; Bar</a> — Tab 09, p. 112",
                "<a href=\"files/binder/page.html?p=111\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\">Reception Run of Show</a> — Tab 09, p. 111",
                "<a href=\"files/binder/page.html?p=122\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\">Décor Inventory</a> — Tab 10, p. 122",
                "<a href=\"files/binder/page.html?p=39\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\">Budget Overview</a> — Tab 03, p. 39",
                "<a href=\"files/binder/page.html?p=40\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\">Category Worksheets</a> — Tab 03, pp. 40–44"
              ]
            },
            {
              "title": "Before you move on",
              "items": [
                "Invitations ordered",
                "Menu chosen",
                "Rings purchased",
                "Reception order sketched",
                "Budget reviewed"
              ]
            }
          ],
          "anchorId": "binder"
        },
        {
          "type": "jurisdiction",
          "icon": "🧮",
          "title": "On the website",
          "body": "<p>Use <a onclick=\"showPage('tool-bar')\" style=\"cursor:pointer;text-decoration:underline;font-weight:500;\">Bar Calculator</a> for the bar plan at the menu tasting, and <a onclick=\"showPage('tool-budget')\" style=\"cursor:pointer;text-decoration:underline;font-weight:500;\">Budget Splitter</a> to rebalance categories after this round of contracts.</p>",
          "background": "inherit"
        },
        {
          "type": "cta",
          "label": "",
          "heading": "Next: Fine-Tuning",
          "body": "<p>Phase 6 · Feb – Apr 2028. Fittings, vows, music and paperwork. This is the detail work that makes the day go smoothly.</p>",
          "background": "dark",
          "cta_primary_linkLabel": "Go to Phase 6",
          "cta_primary_linkType": "internal",
          "cta_primary_linkUrl": "phase-6",
          "cta_secondary_linkLabel": "Back to Phase 4",
          "cta_secondary_linkType": "internal",
          "cta_secondary_linkUrl": "phase-4"
        }
      ]
    },
    {
      "slug": "phase-6",
      "parent": "timeline",
      "navLabel": "6 · Fine-Tuning",
      "enabled": true,
      "sections": [
        {
          "type": "text",
          "label": "Phase 6 of 11 · Feb – Apr 2028",
          "heading": "Fine-Tuning",
          "body": "<p>Fittings, vows, music and paperwork. This is the detail work that makes the day go smoothly.</p>",
          "background": "light"
        },
        {
          "type": "steps",
          "label": "4–2 months out",
          "heading": "The steps",
          "subtitle": "",
          "background": "light",
          "items": [
            {
              "title": "Schedule fittings",
              "body": "<p>There are usually two or three, starting about two to three months out. Book them on <strong>Fittings &amp; Appointments</strong><a href=\"files/binder/page.html?p=101\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 101</a>.</p>"
            },
            {
              "title": "Buy accessories",
              "body": "<p>Shoes, veil, jewelry. Check them off on <strong>Auburn's Attire</strong><a href=\"files/binder/page.html?p=98\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 98</a> and <strong>Evan's Attire</strong><a href=\"files/binder/page.html?p=99\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 99</a>.</p>"
            },
            {
              "title": "Research the marriage license",
              "body": "<p>Requirements vary by state and county: fees, IDs, waiting periods and how long the license is valid. Record the rules on <strong>Marriage License</strong><a href=\"files/binder/page.html?p=107\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 107</a>.</p>"
            },
            {
              "title": "Start your vows",
              "body": "<p>Use the <strong>Evan's Vows</strong><a href=\"files/binder/page.html?p=108\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 108</a> and <strong>Auburn's Vows</strong><a href=\"files/binder/page.html?p=109\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 109</a> pages for drafts. Aim for one to two minutes read aloud.</p>"
            },
            {
              "title": "Choose readings and readers",
              "body": "<p>Choose readings and who will read them, and list them on <strong>Music &amp; Readings</strong><a href=\"files/binder/page.html?p=106\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 106</a>.</p>"
            },
            {
              "title": "Fill in the music lists",
              "body": "<p>Fill in the <strong>Music Lists</strong><a href=\"files/binder/page.html?p=113\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 113</a> page: must-play, do-not-play and special songs.</p>"
            },
            {
              "title": "Assemble and weigh invitations",
              "body": "<p>Weigh one complete invitation at the post office and buy postage, following the <strong>Mailing &amp; Postage</strong><a href=\"files/binder/page.html?p=127\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 127</a> checklist.</p>"
            },
            {
              "title": "Buy thank-you gifts",
              "body": "<p>For the wedding party and parents. Log them in the Gifts &amp; Favors worksheet.</p>"
            }
          ],
          "anchorId": "steps"
        },
        {
          "type": "bullets",
          "label": "From the pros",
          "heading": "Planner tips",
          "background": "alt",
          "fullWidth": true,
          "items": [
            {
              "icon": "✦",
              "title": "",
              "desc": "<p>Number the back of each RSVP card to match its row on the Guest Tracker. When a card comes back with no name, which happens more than you'd think, you'll still know who sent it.</p>"
            },
            {
              "icon": "✦",
              "title": "",
              "desc": "<p>Read your vows aloud to a timer. Two minutes is longer than it sounds.</p>"
            }
          ]
        },
        {
          "type": "jurisdiction",
          "icon": "⚠️",
          "title": "Watch out",
          "body": "<p>A marriage license usually has a waiting period before you can use it and expires after a set number of days. Apply too early and it can expire before the wedding. Apply too late and you may hit the waiting period. Check your county's rules (see <a href=\"https://www.usa.gov/marriage-certificate\" target=\"_blank\" rel=\"noopener\" style=\"text-decoration:underline;\">USA.gov on marriage licenses</a>).</p>",
          "background": "light"
        },
        {
          "type": "checklist",
          "label": "Your binder",
          "heading": "Write it down",
          "background": "light",
          "subtitle": "Page numbers match the footer of your printed Wedding Planner Binder.",
          "categories": [
            {
              "title": "Open these binder pages",
              "items": [
                "<a href=\"files/binder/page.html?p=101\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\">Fittings &amp; Appointments</a> — Tab 07, p. 101",
                "<a href=\"files/binder/page.html?p=107\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\">Marriage License</a> — Tab 08, p. 107",
                "<a href=\"files/binder/page.html?p=108\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\">Evan's Vows</a> — Tab 08, p. 108",
                "<a href=\"files/binder/page.html?p=109\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\">Auburn's Vows</a> — Tab 08, p. 109",
                "<a href=\"files/binder/page.html?p=106\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\">Music &amp; Readings</a> — Tab 08, p. 106",
                "<a href=\"files/binder/page.html?p=113\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\">Music Lists</a> — Tab 09, p. 113",
                "<a href=\"files/binder/page.html?p=127\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\">Mailing &amp; Postage</a> — Tab 11, p. 127"
              ]
            },
            {
              "title": "Before you move on",
              "items": [
                "Fittings scheduled",
                "License rules known and apply-by date set",
                "Vows started",
                "Invitations assembled and postage bought"
              ]
            }
          ],
          "anchorId": "binder"
        },
        {
          "type": "jurisdiction",
          "icon": "🧮",
          "title": "On the website",
          "body": "<p>Use <a onclick=\"showPage('tool-dates')\" style=\"cursor:pointer;text-decoration:underline;font-weight:500;\">Key Dates Calculator</a> to find your marriage license window from your county's waiting period and how long the license is valid.</p>",
          "background": "inherit"
        },
        {
          "type": "cta",
          "label": "",
          "heading": "Next: Invitations Out",
          "body": "<p>Phase 7 · Apr – early May 2028. Invitations in the mail, the photo plan written, and the wedding-day timeline drafted.</p>",
          "background": "dark",
          "cta_primary_linkLabel": "Go to Phase 7",
          "cta_primary_linkType": "internal",
          "cta_primary_linkUrl": "phase-7",
          "cta_secondary_linkLabel": "Back to Phase 5",
          "cta_secondary_linkType": "internal",
          "cta_secondary_linkUrl": "phase-5"
        }
      ]
    },
    {
      "slug": "phase-7",
      "parent": "timeline",
      "navLabel": "7 · Invitations Out",
      "enabled": true,
      "sections": [
        {
          "type": "text",
          "label": "Phase 7 of 11 · Apr – early May 2028",
          "heading": "Invitations Out",
          "body": "<p>Invitations in the mail, the photo plan written, and the wedding-day timeline drafted.</p>",
          "background": "light"
        },
        {
          "type": "steps",
          "label": "8–4 weeks out",
          "heading": "The steps",
          "subtitle": "",
          "background": "light",
          "items": [
            {
              "title": "Mail invitations",
              "body": "<p>Mail them six to eight weeks before the wedding, around mid-April 2028. Tick \"Inv.\" on the <strong>Guest Tracker</strong><a href=\"files/binder/page.html?p=50\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">pp. 50–54</a>.</p>"
            },
            {
              "title": "Write the photo shot list",
              "body": "<p>Fill in the <strong>Photo Shot List</strong><a href=\"files/binder/page.html?p=148\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 148</a>, and on <strong>Family Photo Groupings</strong><a href=\"files/binder/page.html?p=149\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 149</a> write the actual names for each group.</p>"
            },
            {
              "title": "Finalize the ceremony script",
              "body": "<p>Finalize the script with your officiant, and fill in <strong>Processional &amp; Recessional</strong><a href=\"files/binder/page.html?p=105\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 105</a>.</p>"
            },
            {
              "title": "Confirm rentals and timing",
              "body": "<p>Confirm final quantities and delivery windows with your rental company.</p>"
            },
            {
              "title": "Plan the rehearsal",
              "body": "<p>Who comes, when and where. Record it on <strong>Rehearsal</strong><a href=\"files/binder/page.html?p=140\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 140</a>.</p>"
            },
            {
              "title": "Draft the Day-of Timeline",
              "body": "<p>Enter the ceremony time in <a onclick=\"showPage('tool-timeline')\" style=\"cursor:pointer;text-decoration:underline;font-weight:500;\">Day-of Timeline Builder</a>. Every moment turns into a clock time, which you copy onto the <strong>Day-of Timeline</strong><a href=\"files/binder/page.html?p=145\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 145</a>.</p>"
            },
            {
              "title": "Break in your shoes",
              "body": "<p>Wear them around the house, especially if any of the day is on grass.</p>"
            }
          ],
          "anchorId": "steps"
        },
        {
          "type": "bullets",
          "label": "From the pros",
          "heading": "Planner tips",
          "background": "alt",
          "fullWidth": true,
          "items": [
            {
              "icon": "✦",
              "title": "",
              "desc": "<p>Ask someone who knows both families to be your \"family photo wrangler\" and give them the groupings page. Family photos go twice as fast when someone else calls the names.</p>"
            },
            {
              "icon": "✦",
              "title": "",
              "desc": "<p>Ask your photographer to help set the timeline. They know how long portraits take and when the light is best.</p>"
            }
          ]
        },
        {
          "type": "jurisdiction",
          "icon": "⚠️",
          "title": "Watch out",
          "body": "<p>Don't print the RSVP deadline too close to the wedding. The caterer usually needs final counts two to three weeks out, so set the RSVP deadline about four weeks before.</p>",
          "background": "light"
        },
        {
          "type": "checklist",
          "label": "Your binder",
          "heading": "Write it down",
          "background": "light",
          "subtitle": "Page numbers match the footer of your printed Wedding Planner Binder.",
          "categories": [
            {
              "title": "Open these binder pages",
              "items": [
                "<a href=\"files/binder/page.html?p=50\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\">Guest Tracker</a> — Tab 04, pp. 50–54",
                "<a href=\"files/binder/page.html?p=148\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\">Photo Shot List</a> — Tab 14, p. 148",
                "<a href=\"files/binder/page.html?p=149\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\">Family Photo Groupings</a> — Tab 14, p. 149",
                "<a href=\"files/binder/page.html?p=105\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\">Processional &amp; Recessional</a> — Tab 08, p. 105",
                "<a href=\"files/binder/page.html?p=140\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\">Rehearsal</a> — Tab 13, p. 140",
                "<a href=\"files/binder/page.html?p=145\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\">Day-of Timeline</a> — Tab 14, p. 145"
              ]
            },
            {
              "title": "Before you move on",
              "items": [
                "Invitations mailed",
                "Shot list and family groups written",
                "Draft day-of timeline",
                "Rehearsal planned"
              ]
            }
          ],
          "anchorId": "binder"
        },
        {
          "type": "jurisdiction",
          "icon": "🧮",
          "title": "On the website",
          "body": "<p>Use <a onclick=\"showPage('tool-timeline')\" style=\"cursor:pointer;text-decoration:underline;font-weight:500;\">Day-of Timeline Builder</a> for the day's clock times, and <a onclick=\"showPage('tool-seating')\" style=\"cursor:pointer;text-decoration:underline;font-weight:500;\">Table &amp; Seating Organizer</a> to start trying out the room layout.</p>",
          "background": "inherit"
        },
        {
          "type": "cta",
          "label": "",
          "heading": "Next: The Final Month",
          "body": "<p>Phase 8 · May 6 – May 27, 2028. Turn RSVPs into final numbers, seat everyone, pay everyone, and give every job to a named person.</p>",
          "background": "dark",
          "cta_primary_linkLabel": "Go to Phase 8",
          "cta_primary_linkType": "internal",
          "cta_primary_linkUrl": "phase-8",
          "cta_secondary_linkLabel": "Back to Phase 6",
          "cta_secondary_linkType": "internal",
          "cta_secondary_linkUrl": "phase-6"
        }
      ]
    },
    {
      "slug": "phase-8",
      "parent": "timeline",
      "navLabel": "8 · The Final Month",
      "enabled": true,
      "sections": [
        {
          "type": "text",
          "label": "Phase 8 of 11 · May 6 – May 27, 2028",
          "heading": "The Final Month",
          "body": "<p>Turn RSVPs into final numbers, seat everyone, pay everyone, and give every job to a named person.</p>",
          "background": "light"
        },
        {
          "type": "steps",
          "label": "4 weeks – 1 week out",
          "heading": "The steps",
          "subtitle": "",
          "background": "light",
          "items": [
            {
              "title": "RSVP deadline: follow up",
              "body": "<p>Call or text anyone who hasn't replied. Update the <strong>RSVP Tally</strong><a href=\"files/binder/page.html?p=59\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 59</a>.</p>"
            },
            {
              "title": "Get the marriage license",
              "body": "<p>Apply within the window you wrote on <strong>Marriage License</strong><a href=\"files/binder/page.html?p=107\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 107</a>.</p>"
            },
            {
              "title": "Final fitting",
              "body": "<p>Bring the shoes and undergarments you'll wear on the day.</p>"
            },
            {
              "title": "Send final numbers",
              "body": "<p>Give the caterer and rentals the final headcount and meal counts from the RSVP Tally.</p>"
            },
            {
              "title": "Build the seating chart",
              "body": "<p>Import the guest list into <a onclick=\"showPage('tool-seating')\" style=\"cursor:pointer;text-decoration:underline;font-weight:500;\">Table &amp; Seating Organizer</a>, arrange tables and seat everyone, then copy the final version onto the <strong>Seating Chart</strong><a href=\"files/binder/page.html?p=115\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">pp. 115–117</a> pages and print the A–Z list for the escort-card table.</p>"
            },
            {
              "title": "Confirm every vendor",
              "body": "<p>Confirm arrival times, contacts and final balances. Record them on <strong>Vendor Arrivals</strong><a href=\"files/binder/page.html?p=146\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 146</a>.</p>"
            },
            {
              "title": "Send the timeline",
              "body": "<p>Email the final <strong>Day-of Timeline</strong><a href=\"files/binder/page.html?p=145\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 145</a> to every vendor and the wedding party.</p>"
            },
            {
              "title": "Assign every job",
              "body": "<p>Fill in <strong>Point People &amp; Jobs</strong><a href=\"files/binder/page.html?p=147\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 147</a>. Each line gets one name.</p>"
            },
            {
              "title": "Prepare envelopes",
              "body": "<p>Make labeled tip and final-payment envelopes using <strong>Tips &amp; Final Payments</strong><a href=\"files/binder/page.html?p=47\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 47</a>.</p>"
            },
            {
              "title": "Pack the emergency kit",
              "body": "<p>Use the <strong>Emergency Kit</strong><a href=\"files/binder/page.html?p=151\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 151</a> checklist.</p>"
            }
          ],
          "anchorId": "steps"
        },
        {
          "type": "bullets",
          "label": "From the pros",
          "heading": "Planner tips",
          "background": "alt",
          "fullWidth": true,
          "items": [
            {
              "icon": "✦",
              "title": "",
              "desc": "<p>Choose one point person, not a parent or a member of the wedding party, to be the vendors' contact on the day. Vendors with questions go to them instead of you.</p>"
            },
            {
              "icon": "✦",
              "title": "",
              "desc": "<p>Check whether gratuity is already in each contract before preparing tips. The catering service charge often covers it.</p>"
            }
          ]
        },
        {
          "type": "jurisdiction",
          "icon": "⚠️",
          "title": "Watch out",
          "body": "<p>Don't keep the only copy of the timeline and vendor contacts on your phone. Print three copies: one for the point person, one for the venue coordinator, one in the emergency kit.</p>",
          "background": "light"
        },
        {
          "type": "checklist",
          "label": "Your binder",
          "heading": "Write it down",
          "background": "light",
          "subtitle": "Page numbers match the footer of your printed Wedding Planner Binder.",
          "categories": [
            {
              "title": "Open these binder pages",
              "items": [
                "<a href=\"files/binder/page.html?p=59\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\">RSVP Tally</a> — Tab 04, p. 59",
                "<a href=\"files/binder/page.html?p=115\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\">Seating Chart</a> — Tab 09, pp. 115–117",
                "<a href=\"files/binder/page.html?p=146\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\">Vendor Arrivals</a> — Tab 14, p. 146",
                "<a href=\"files/binder/page.html?p=147\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\">Point People &amp; Jobs</a> — Tab 14, p. 147",
                "<a href=\"files/binder/page.html?p=47\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\">Tips &amp; Final Payments</a> — Tab 03, p. 47",
                "<a href=\"files/binder/page.html?p=151\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\">Emergency Kit</a> — Tab 14, p. 151"
              ]
            },
            {
              "title": "Before you move on",
              "items": [
                "Final counts sent",
                "Seating chart done",
                "License in hand",
                "Every vendor confirmed",
                "Every job has a name"
              ]
            }
          ],
          "anchorId": "binder"
        },
        {
          "type": "jurisdiction",
          "icon": "🧮",
          "title": "On the website",
          "body": "<p>Use <a onclick=\"showPage('tool-seating')\" style=\"cursor:pointer;text-decoration:underline;font-weight:500;\">Table &amp; Seating Organizer</a> to finish and print the seating chart, and <a onclick=\"showPage('tool-tips')\" style=\"cursor:pointer;text-decoration:underline;font-weight:500;\">Tips &amp; Envelopes</a> to work out gratuities, the cash to get from the bank and envelope labels.</p>",
          "background": "inherit"
        },
        {
          "type": "cta",
          "label": "",
          "heading": "Next: Wedding Week",
          "body": "<p>Phase 9 · May 28 – Jun 2, 2028. Make the weather call, deliver everything, rehearse, then hand everything over to your point person and rest.</p>",
          "background": "dark",
          "cta_primary_linkLabel": "Go to Phase 9",
          "cta_primary_linkType": "internal",
          "cta_primary_linkUrl": "phase-9",
          "cta_secondary_linkLabel": "Back to Phase 7",
          "cta_secondary_linkType": "internal",
          "cta_secondary_linkUrl": "phase-7"
        }
      ]
    },
    {
      "slug": "phase-9",
      "parent": "timeline",
      "navLabel": "9 · Wedding Week",
      "enabled": true,
      "sections": [
        {
          "type": "text",
          "label": "Phase 9 of 11 · May 28 – Jun 2, 2028",
          "heading": "Wedding Week",
          "body": "<p>Make the weather call, deliver everything, rehearse, then hand everything over to your point person and rest.</p>",
          "background": "light"
        },
        {
          "type": "steps",
          "label": "The last 7 days",
          "heading": "The steps",
          "subtitle": "",
          "background": "light",
          "items": [
            {
              "title": "Watch the forecast and make the call",
              "body": "<p>Check the <a href=\"https://www.weather.gov/\" target=\"_blank\" rel=\"noopener\" style=\"text-decoration:underline;\">National Weather Service</a> forecast for the venue from about five days out. Make the rain-plan decision by the deadline you agreed on, using the <strong>Rain Plan Checklist</strong><a href=\"files/binder/page.html?p=150\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 150</a>.</p>"
            },
            {
              "title": "Deliver to the venue",
              "body": "<p>Pack using <strong>Pack for the Venue</strong><a href=\"files/binder/page.html?p=152\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 152</a> and tick each item as it goes into the car.</p>"
            },
            {
              "title": "Rehearsal and dinner",
              "body": "<p>Walk the processional twice. Hand rings and the license to whoever is holding them.</p>"
            },
            {
              "title": "Hand off the binder pages",
              "body": "<p>Give the point person a copy of the timeline, vendor arrivals, jobs, shot list and family groupings.</p>"
            },
            {
              "title": "Rest",
              "body": "<p>Go to bed early the night before. That's the most useful thing you can do this week.</p>"
            }
          ],
          "anchorId": "steps"
        },
        {
          "type": "bullets",
          "label": "From the pros",
          "heading": "Planner tips",
          "background": "alt",
          "fullWidth": true,
          "items": [
            {
              "icon": "✦",
              "title": "",
              "desc": "<p>Planners keep a small \"day-of\" folder with copies of the Wedding Day pages, so the full binder can stay safe at home.</p>"
            }
          ]
        },
        {
          "type": "jurisdiction",
          "icon": "⚠️",
          "title": "Watch out",
          "body": "<p>Don't make the weather call more than once. Once you decide, tell every vendor and stick with it. Changing your mind costs more than any rain shower.</p>",
          "background": "light"
        },
        {
          "type": "checklist",
          "label": "Your binder",
          "heading": "Write it down",
          "background": "light",
          "subtitle": "Page numbers match the footer of your printed Wedding Planner Binder.",
          "categories": [
            {
              "title": "Open these binder pages",
              "items": [
                "<a href=\"files/binder/page.html?p=150\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\">Rain Plan Checklist</a> — Tab 14, p. 150",
                "<a href=\"files/binder/page.html?p=152\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\">Pack for the Venue</a> — Tab 14, p. 152",
                "<a href=\"files/binder/page.html?p=140\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\">Rehearsal</a> — Tab 13, p. 140",
                "<a href=\"files/binder/page.html?p=141\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\">Rehearsal Dinner</a> — Tab 13, p. 141"
              ]
            },
            {
              "title": "Before you move on",
              "items": [
                "Weather call made and shared",
                "Everything delivered",
                "Rehearsal done",
                "Point person has the binder pages"
              ]
            }
          ],
          "anchorId": "binder"
        },
        {
          "type": "jurisdiction",
          "icon": "🧮",
          "title": "On the website",
          "body": "<p>Print the final <a onclick=\"showPage('tool-timeline')\" style=\"cursor:pointer;text-decoration:underline;font-weight:500;\">Day-of Timeline Builder</a> and the seating lists from <a onclick=\"showPage('tool-seating')\" style=\"cursor:pointer;text-decoration:underline;font-weight:500;\">Table &amp; Seating Organizer</a> for the point person.</p>",
          "background": "inherit"
        },
        {
          "type": "cta",
          "label": "",
          "heading": "Next: The Wedding Day",
          "body": "<p>Phase 10 · Saturday, June 3, 2028. You've planned it so that today, others carry out the plan and the two of you can enjoy it.</p>",
          "background": "dark",
          "cta_primary_linkLabel": "Go to Phase 10",
          "cta_primary_linkType": "internal",
          "cta_primary_linkUrl": "phase-10",
          "cta_secondary_linkLabel": "Back to Phase 8",
          "cta_secondary_linkType": "internal",
          "cta_secondary_linkUrl": "phase-8"
        }
      ]
    },
    {
      "slug": "phase-10",
      "parent": "timeline",
      "navLabel": "10 · The Wedding Day",
      "enabled": true,
      "sections": [
        {
          "type": "text",
          "label": "Phase 10 of 11 · Saturday, June 3, 2028",
          "heading": "The Wedding Day",
          "body": "<p>You've planned it so that today, others carry out the plan and the two of you can enjoy it.</p>",
          "background": "light"
        },
        {
          "type": "steps",
          "label": "The day",
          "heading": "The steps",
          "subtitle": "",
          "background": "light",
          "items": [
            {
              "title": "Eat breakfast",
              "body": "<p>Then eat again. Keep water nearby all day.</p>"
            },
            {
              "title": "Follow the timeline",
              "body": "<p>Your point person runs the <strong>Day-of Timeline</strong><a href=\"files/binder/page.html?p=145\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 145</a>. You only need to know the next step.</p>"
            },
            {
              "title": "Sign the license",
              "body": "<p>Sign it with your officiant and witnesses, then confirm who mails or files it (<strong>Marriage License</strong><a href=\"files/binder/page.html?p=107\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 107</a>).</p>"
            },
            {
              "title": "Take ten minutes alone together",
              "body": "<p>Ask your planner, coordinator or photographer to protect ten minutes right after the ceremony for just the two of you.</p>"
            }
          ],
          "anchorId": "steps"
        },
        {
          "type": "bullets",
          "label": "From the pros",
          "heading": "Planner tips",
          "background": "alt",
          "fullWidth": true,
          "items": [
            {
              "icon": "✦",
              "title": "",
              "desc": "<p>Let small things go. If the napkins are the wrong shade, no guest will remember. They'll remember how happy you looked.</p>"
            }
          ]
        },
        {
          "type": "checklist",
          "label": "Your binder",
          "heading": "Write it down",
          "background": "light",
          "subtitle": "Page numbers match the footer of your printed Wedding Planner Binder.",
          "categories": [
            {
              "title": "Open these binder pages",
              "items": [
                "<a href=\"files/binder/page.html?p=145\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\">Day-of Timeline</a> — Tab 14, p. 145",
                "<a href=\"files/binder/page.html?p=147\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\">Point People &amp; Jobs</a> — Tab 14, p. 147",
                "<a href=\"files/binder/page.html?p=149\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\">Family Photo Groupings</a> — Tab 14, p. 149"
              ]
            }
          ],
          "anchorId": "binder"
        },
        {
          "type": "jurisdiction",
          "icon": "🧮",
          "title": "On the website",
          "body": "<p>Nothing to do. Leave the phones with someone else.</p>",
          "background": "inherit"
        },
        {
          "type": "cta",
          "label": "",
          "heading": "Next: After the Wedding",
          "body": "<p>Phase 11 · Jun – Sep 2028. Close out the budget, the returns, the thank-yous and the paperwork.</p>",
          "background": "dark",
          "cta_primary_linkLabel": "Go to Phase 11",
          "cta_primary_linkType": "internal",
          "cta_primary_linkUrl": "phase-11",
          "cta_secondary_linkLabel": "Back to Phase 9",
          "cta_secondary_linkType": "internal",
          "cta_secondary_linkUrl": "phase-9"
        }
      ]
    },
    {
      "slug": "phase-11",
      "parent": "timeline",
      "navLabel": "11 · After the Wedding",
      "enabled": true,
      "sections": [
        {
          "type": "text",
          "label": "Phase 11 of 11 · Jun – Sep 2028",
          "heading": "After the Wedding",
          "body": "<p>Close out the budget, the returns, the thank-yous and the paperwork.</p>",
          "background": "light"
        },
        {
          "type": "steps",
          "label": "The first 3 months",
          "heading": "The steps",
          "subtitle": "",
          "background": "light",
          "items": [
            {
              "title": "Return rentals",
              "body": "<p>Return rentals and borrowed items using the \"Coming home\" column on <strong>Pack for the Venue</strong><a href=\"files/binder/page.html?p=152\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 152</a>.</p>"
            },
            {
              "title": "Confirm the license was filed",
              "body": "<p>Order certified copies of your marriage certificate; you'll need them for any name change (<strong>After the Wedding</strong><a href=\"files/binder/page.html?p=154\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 154</a>).</p>"
            },
            {
              "title": "Write thank-you notes",
              "body": "<p>Work from the <strong>Gift Log</strong><a href=\"files/binder/page.html?p=60\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">pp. 60–61</a>. Aim to finish within three months.</p>"
            },
            {
              "title": "Name change (if applicable)",
              "body": "<p>Start with Social Security, then update everything else on the <strong>Name Change Checklist</strong><a href=\"files/binder/page.html?p=155\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 155</a>. See the playbook in Part Three.</p>"
            },
            {
              "title": "Close the budget",
              "body": "<p>Close out the budget: pay remaining invoices and mark the final figures.</p>"
            },
            {
              "title": "Review vendors",
              "body": "<p>Post reviews for vendors who did well (<strong>Vendor Reviews</strong><a href=\"files/binder/page.html?p=156\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 156</a>).</p>"
            }
          ],
          "anchorId": "steps"
        },
        {
          "type": "bullets",
          "label": "From the pros",
          "heading": "Planner tips",
          "background": "alt",
          "fullWidth": true,
          "items": [
            {
              "icon": "✦",
              "title": "",
              "desc": "<p>Write three thank-you notes a night instead of forty in one weekend.</p>"
            },
            {
              "icon": "✦",
              "title": "",
              "desc": "<p>Back up the photos and video in two separate places the week they arrive.</p>"
            }
          ]
        },
        {
          "type": "jurisdiction",
          "icon": "⚠️",
          "title": "Watch out",
          "body": "<p>Update the name with Social Security <strong>before</strong> filing your next tax return. The IRS checks names against SSA records, and a mismatch can delay a refund (<a href=\"https://www.irs.gov/newsroom/marriage-means-making-changes-before-next-filing-season\" target=\"_blank\" rel=\"noopener\" style=\"text-decoration:underline;\">IRS newlywed tax tips</a>).</p>",
          "background": "light"
        },
        {
          "type": "checklist",
          "label": "Your binder",
          "heading": "Write it down",
          "background": "light",
          "subtitle": "Page numbers match the footer of your printed Wedding Planner Binder.",
          "categories": [
            {
              "title": "Open these binder pages",
              "items": [
                "<a href=\"files/binder/page.html?p=154\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\">After the Wedding</a> — Tab 15, p. 154",
                "<a href=\"files/binder/page.html?p=60\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\">Gift Log</a> — Tab 04, pp. 60–61",
                "<a href=\"files/binder/page.html?p=155\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\">Name Change Checklist</a> — Tab 15, p. 155",
                "<a href=\"files/binder/page.html?p=156\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\">Vendor Reviews</a> — Tab 15, p. 156"
              ]
            },
            {
              "title": "Before you move on",
              "items": [
                "Rentals returned",
                "Certificate copies ordered",
                "Thank-yous sent",
                "Budget closed"
              ]
            }
          ],
          "anchorId": "binder"
        },
        {
          "type": "jurisdiction",
          "icon": "🧮",
          "title": "On the website",
          "body": "<p>Need a fresh Gift Log or Name Change page? Print one from the binder page library on the website.</p>",
          "background": "inherit"
        },
        {
          "type": "cta",
          "label": "",
          "heading": "You did it.",
          "body": "<p>Congratulations, Evan &amp; Auburn. Enjoy every bit of married life.</p>",
          "background": "dark",
          "cta_primary_linkLabel": "Back to the timeline",
          "cta_primary_linkType": "internal",
          "cta_primary_linkUrl": "timeline",
          "cta_secondary_linkLabel": "Back to Phase 10",
          "cta_secondary_linkType": "internal",
          "cta_secondary_linkUrl": "phase-10"
        }
      ]
    },
    {
      "slug": "playbooks",
      "navLabel": "Playbooks",
      "enabled": true,
      "sections": [
        {
          "type": "text",
          "label": "Part Three",
          "heading": "Playbooks",
          "body": "<p>Deeper how-tos for the topics planners spend the most time on. Use them whenever a phase sends you here, or whenever a topic starts to feel overwhelming.</p>",
          "background": "light"
        },
        {
          "type": "feature-cards",
          "heading": "",
          "background": "light",
          "maxCols": 2,
          "items": [
            {
              "num": "01",
              "title": "The Budget Playbook",
              "body": "<p>Planners manage the budget in three layers: the total, the categories and the line items. Mistakes almost always happen at the line-item level, when small items add up unnoticed.</p>",
              "linkType": "internal",
              "linkUrl": "budget-playbook",
              "linkLabel": "Open playbook"
            },
            {
              "num": "02",
              "title": "The Guest List Playbook",
              "body": "<p>The guest list is where family feelings get involved. A clear process keeps it fair.</p>",
              "linkType": "internal",
              "linkUrl": "guest-playbook",
              "linkLabel": "Open playbook"
            },
            {
              "num": "03",
              "title": "Hiring Vendors",
              "body": "<p>Every vendor goes through the same process: research, interview, compare, check the contract, book, record.</p>",
              "linkType": "internal",
              "linkUrl": "vendor-playbook",
              "linkLabel": "Open playbook"
            },
            {
              "num": "04",
              "title": "The Outdoor Weather Plan",
              "body": "<p>An outdoor ceremony is beautiful and depends on the weather. Planners treat the rain plan as a real second plan, not a hope that it won't rain.</p>",
              "linkType": "internal",
              "linkUrl": "weather-playbook",
              "linkLabel": "Open playbook"
            },
            {
              "num": "05",
              "title": "Family &amp; Etiquette",
              "body": "<p>Families want to help. A planner's job is to point that help somewhere useful and to keep it fair to both sides.</p>",
              "linkType": "internal",
              "linkUrl": "family-playbook",
              "linkLabel": "Open playbook"
            },
            {
              "num": "06",
              "title": "Ceremony &amp; Marriage License",
              "body": "<p>The ceremony is often the shortest part of the day and the part people remember most. The license is what makes the marriage legal.</p>",
              "linkType": "internal",
              "linkUrl": "ceremony-playbook",
              "linkLabel": "Open playbook"
            },
            {
              "num": "07",
              "title": "Reception &amp; Seating",
              "body": "<p>A good reception has a clear order of events that the DJ or MC can follow.</p>",
              "linkType": "internal",
              "linkUrl": "reception-playbook",
              "linkLabel": "Open playbook"
            },
            {
              "num": "08",
              "title": "Stationery &amp; Mail",
              "body": "<p>Printed pieces have long lead times and specific mailing dates.</p>",
              "linkType": "internal",
              "linkUrl": "stationery-playbook",
              "linkLabel": "Open playbook"
            },
            {
              "num": "09",
              "title": "Running the Wedding Day",
              "body": "<p>On the day, a planner's job is to make sure everyone else knows theirs. Section 14 of your binder is built for exactly that.</p>",
              "linkType": "internal",
              "linkUrl": "dayof-playbook",
              "linkLabel": "Open playbook"
            },
            {
              "num": "10",
              "title": "Name Change &amp; Paperwork",
              "body": "<p>This is only needed if one or both of you change your name. Social Security comes first, because most other places check their records.</p>",
              "linkType": "internal",
              "linkUrl": "paperwork-playbook",
              "linkLabel": "Open playbook"
            }
          ]
        }
      ]
    },
    {
      "slug": "budget-playbook",
      "parent": "playbooks",
      "navLabel": "The Budget Playbook",
      "enabled": true,
      "sections": [
        {
          "type": "text",
          "label": "Playbook · Money",
          "heading": "The Budget Playbook",
          "body": "<p>Planners manage the budget in three layers: the total, the categories and the line items. Mistakes almost always happen at the line-item level, when small items add up unnoticed.</p>",
          "background": "light"
        },
        {
          "type": "steps",
          "label": "",
          "heading": "Step by step",
          "subtitle": "",
          "background": "light",
          "items": [
            {
              "title": "Start with the total",
              "body": "<p>Write the total on the <strong>Budget Guide</strong><a href=\"files/binder/page.html?p=38\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 38</a>, then multiply it by each category's percentage to get a starting estimate.</p>"
            },
            {
              "title": "Adjust to your priorities",
              "body": "<p>Move money toward your top priorities and away from what you care least about. The percentages are a starting point, not a rule.</p>"
            },
            {
              "title": "Fill in the line items",
              "body": "<p>Each category has its own table in <strong>Category Worksheets</strong><a href=\"files/binder/page.html?p=40\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">pp. 40–44</a>. Write estimates in pencil, then replace them with the contract amount once signed.</p>"
            },
            {
              "title": "Log every payment the same day",
              "body": "<p>The <strong>Payment Schedule</strong><a href=\"files/binder/page.html?p=45\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">pp. 45–46</a> keeps every deposit and due date in one list. Copy the next month's due dates onto that month's calendar page in Tab 02.</p>"
            },
            {
              "title": "Review monthly",
              "body": "<p>Compare estimate, actual and paid on the <strong>Budget Overview</strong><a href=\"files/binder/page.html?p=39\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 39</a>. If one category goes over, decide where the money comes from right then. <a onclick=\"showPage('tool-budget')\" style=\"cursor:pointer;text-decoration:underline;font-weight:500;\">Budget Splitter</a> and the spreadsheet's \"By category\" tab show each category against its guide.</p>"
            }
          ]
        },
        {
          "type": "table",
          "label": "",
          "heading": "",
          "subtitle": "",
          "background": "light",
          "cols": 3,
          "col1Label": "Hidden cost",
          "col2Label": "Where it hides",
          "col1Style": "bold",
          "firstColHeader": false,
          "mobileStack": true,
          "items": [
            {
              "cell1": "Service charge &amp; tax",
              "cell2": "Catering and bar quotes, often 18–24% plus tax",
              "cell3": "Ask for an \"all-in\" total"
            },
            {
              "cell1": "Overtime",
              "cell2": "Band, DJ, photographer, venue",
              "cell3": "Write the rate on each \"booked\" page"
            },
            {
              "cell1": "Delivery &amp; setup",
              "cell2": "Rentals, florals, cake",
              "cell3": "Ask whether pickup is included too"
            },
            {
              "cell1": "Outdoor extras",
              "cell2": "Tent, flooring, lighting, generator, restrooms",
              "cell3": "Get quotes in Phase 2"
            },
            {
              "cell1": "Alterations",
              "cell2": "Dress and suits",
              "cell3": "Budget for them separately from the dress"
            },
            {
              "cell1": "Postage",
              "cell2": "Square envelopes, extra weight",
              "cell3": "Weigh a finished sample before buying stamps"
            },
            {
              "cell1": "Tips",
              "cell2": "Day-of staff and crews",
              "cell3": "Use the <strong>Tips &amp; Final Payments</strong><a href=\"files/binder/page.html?p=47\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 47</a> page"
            }
          ],
          "col3Label": "What to do"
        },
        {
          "type": "jurisdiction",
          "icon": "⚠️",
          "title": "Watch out",
          "body": "<p>Don't count the cushion as spending money. It's there for surprises. If any is left at the end, use it for the honeymoon.</p>",
          "background": "light"
        },
        {
          "type": "cta",
          "label": "",
          "heading": "More playbooks",
          "body": "<p>Each playbook connects to the binder pages where you'll record what you decide.</p>",
          "background": "dark",
          "cta_primary_linkLabel": "All playbooks",
          "cta_primary_linkType": "internal",
          "cta_primary_linkUrl": "playbooks",
          "cta_secondary_linkLabel": "The timeline",
          "cta_secondary_linkType": "internal",
          "cta_secondary_linkUrl": "timeline"
        }
      ]
    },
    {
      "slug": "guest-playbook",
      "parent": "playbooks",
      "navLabel": "The Guest List Playbook",
      "enabled": true,
      "sections": [
        {
          "type": "text",
          "label": "Playbook · People",
          "heading": "The Guest List Playbook",
          "body": "<p>The guest list is where family feelings get involved. A clear process keeps it fair.</p>",
          "background": "light"
        },
        {
          "type": "steps",
          "label": "",
          "heading": "Step by step",
          "subtitle": "",
          "background": "light",
          "items": [
            {
              "title": "Set group numbers first",
              "body": "<p>Use the <strong>Headcount Planner</strong><a href=\"files/binder/page.html?p=49\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 49</a>. Give each family and friend group a number before anyone names a single guest.</p>"
            },
            {
              "title": "Agree on your rules",
              "body": "<p>Decide on plus-ones and children, and write the rules on the Headcount Planner. Apply them the same way to both sides.</p>"
            },
            {
              "title": "Keep an A-list and a B-list",
              "body": "<p>Invite the B-list as A-list guests decline, and finish before the RSVP deadline.</p>"
            },
            {
              "title": "Track one household per row",
              "body": "<p>On the <strong>Guest Tracker</strong><a href=\"files/binder/page.html?p=50\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">pp. 50–54</a>, each row follows a household from save-the-date through invitation, RSVP, meal, gift and thank-you.</p>"
            },
            {
              "title": "Keep addresses separate",
              "body": "<p>Use the <strong>Address Book</strong><a href=\"files/binder/page.html?p=55\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">pp. 55–58</a> for addresses so the tracker stays readable.</p>"
            }
          ]
        },
        {
          "type": "bullets",
          "label": "From the pros",
          "heading": "Planner tips",
          "background": "alt",
          "fullWidth": true,
          "items": [
            {
              "icon": "✦",
              "title": "",
              "desc": "<p>Plan for some invitees to decline. Typically 10–20% do, more when many have to travel. Your B-list fills that gap.</p>"
            }
          ]
        },
        {
          "type": "jurisdiction",
          "icon": "⚠️",
          "title": "Watch out",
          "body": "<p>Avoid \"and guest\" unless you mean it. Write the actual name of every invited person on the envelope. It's clearer and it controls your numbers.</p>",
          "background": "light"
        },
        {
          "type": "cta",
          "label": "",
          "heading": "More playbooks",
          "body": "<p>Each playbook connects to the binder pages where you'll record what you decide.</p>",
          "background": "dark",
          "cta_primary_linkLabel": "All playbooks",
          "cta_primary_linkType": "internal",
          "cta_primary_linkUrl": "playbooks",
          "cta_secondary_linkLabel": "The timeline",
          "cta_secondary_linkType": "internal",
          "cta_secondary_linkUrl": "timeline"
        }
      ]
    },
    {
      "slug": "vendor-playbook",
      "parent": "playbooks",
      "navLabel": "Hiring Vendors",
      "enabled": true,
      "sections": [
        {
          "type": "text",
          "label": "Playbook · Contracts",
          "heading": "Hiring Vendors",
          "body": "<p>Every vendor goes through the same process: research, interview, compare, check the contract, book, record.</p>",
          "background": "light"
        },
        {
          "type": "steps",
          "label": "",
          "heading": "Step by step",
          "subtitle": "",
          "background": "light",
          "items": [
            {
              "title": "Shortlist three",
              "body": "<p>Write them across the top of the comparison grid on that vendor's questions page (<strong>Section 05 · Vendors</strong><a href=\"files/binder/page.html?p=62\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 62</a>).</p>"
            },
            {
              "title": "Interview with the list",
              "body": "<p>Take notes on the page as you go. Gut feeling counts, so use the \"Vibe / gut check\" row.</p>"
            },
            {
              "title": "Compare what's included",
              "body": "<p>Compare what's included, not just the price.</p>"
            },
            {
              "title": "Check the contract",
              "body": "<p>Go through all 13 lines of <strong>Before You Sign</strong><a href=\"files/binder/page.html?p=64\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 64</a>.</p>"
            },
            {
              "title": "Record it the same day",
              "body": "<p>Fill in the booked page, the <strong>Payment Schedule</strong><a href=\"files/binder/page.html?p=45\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">pp. 45–46</a>, <strong>Key Contacts</strong><a href=\"files/binder/page.html?p=8\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 8</a> and the <strong>Vendor Booking Tracker</strong><a href=\"files/binder/page.html?p=63\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 63</a>.</p>"
            }
          ]
        },
        {
          "type": "table",
          "label": "",
          "heading": "",
          "subtitle": "",
          "background": "light",
          "cols": 3,
          "col1Label": "Book this",
          "col2Label": "By about",
          "col1Style": "bold",
          "firstColHeader": false,
          "mobileStack": true,
          "items": [
            {
              "cell1": "Photographer, caterer, band/DJ, officiant",
              "cell2": "Jun 2027",
              "cell3": "They work one wedding a day, and June Saturdays book first"
            },
            {
              "cell1": "Tent / rentals",
              "cell2": "Jun–Sep 2027",
              "cell3": "Popular sizes run out in peak season"
            },
            {
              "cell1": "Florist, hair &amp; makeup, baker",
              "cell2": "Sep 2027",
              "cell3": "They handle several events a day, but there's a limit"
            },
            {
              "cell1": "Transportation",
              "cell2": "Dec 2027",
              "cell3": "Fleet size is limited on Saturdays"
            },
            {
              "cell1": "Stationery",
              "cell2": "Dec 2027 – Feb 2028",
              "cell3": "Proofs and printing take weeks"
            }
          ],
          "col3Label": "Why that early"
        },
        {
          "type": "jurisdiction",
          "icon": "⚠️",
          "title": "Watch out",
          "body": "<p>Be wary of any vendor who wants full payment up front, won't put the date and price in writing, or can't name who will actually work your wedding.</p>",
          "background": "light"
        },
        {
          "type": "cta",
          "label": "",
          "heading": "More playbooks",
          "body": "<p>Each playbook connects to the binder pages where you'll record what you decide.</p>",
          "background": "dark",
          "cta_primary_linkLabel": "All playbooks",
          "cta_primary_linkType": "internal",
          "cta_primary_linkUrl": "playbooks",
          "cta_secondary_linkLabel": "The timeline",
          "cta_secondary_linkType": "internal",
          "cta_secondary_linkUrl": "timeline"
        }
      ]
    },
    {
      "slug": "weather-playbook",
      "parent": "playbooks",
      "navLabel": "The Outdoor Weather Plan",
      "enabled": true,
      "sections": [
        {
          "type": "text",
          "label": "Playbook · Outdoors",
          "heading": "The Outdoor Weather Plan",
          "body": "<p>An outdoor ceremony is beautiful and depends on the weather. Planners treat the rain plan as a real second plan, not a hope that it won't rain.</p>",
          "background": "light"
        },
        {
          "type": "steps",
          "label": "",
          "heading": "Step by step",
          "subtitle": "",
          "background": "light",
          "items": [
            {
              "title": "Learn the venue's backup",
              "body": "<p>Find out where the ceremony moves, how many it seats and who decides. Write it on <strong>Venue Details &amp; Rain Plan</strong><a href=\"files/binder/page.html?p=65\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 65</a>.</p>"
            },
            {
              "title": "Decide on a tent early",
              "body": "<p>If you're reserving one, size it for seating, the dance floor and the bar, and ask about sidewalls, flooring and lighting (<strong>Rentals &amp; Tent — questions</strong><a href=\"files/binder/page.html?p=81\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 81</a>).</p>"
            },
            {
              "title": "Set a decision deadline",
              "body": "<p>Agree with the venue and the tent company on a deadline, often 48–72 hours ahead. Write it on the <strong>Rain Plan Checklist</strong><a href=\"files/binder/page.html?p=150\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 150</a>.</p>"
            },
            {
              "title": "Plan for heat and wind as well as rain",
              "body": "<p>Early June can be hot. Plan shade, water and the ceremony time. For wind, weigh down signs, programs and the arch.</p>"
            },
            {
              "title": "Tell your guests",
              "body": "<p>Put a dress-code note on the website: comfortable shoes for grass, and a layer for the evening.</p>"
            }
          ]
        },
        {
          "type": "bullets",
          "label": "From the pros",
          "heading": "Planner tips",
          "background": "alt",
          "fullWidth": true,
          "items": [
            {
              "icon": "✦",
              "title": "",
              "desc": "<p>Ask your photographer where they would take portraits if it rains. Good photographers have indoor spots picked out at venues they know.</p>"
            }
          ]
        },
        {
          "type": "jurisdiction",
          "icon": "⚠️",
          "title": "Watch out",
          "body": "<p>Find out when a tent hold has to be confirmed or released, and what it costs to release it. Write that date on the venue page so it isn't missed.</p>",
          "background": "light"
        },
        {
          "type": "cta",
          "label": "",
          "heading": "More playbooks",
          "body": "<p>Each playbook connects to the binder pages where you'll record what you decide.</p>",
          "background": "dark",
          "cta_primary_linkLabel": "All playbooks",
          "cta_primary_linkType": "internal",
          "cta_primary_linkUrl": "playbooks",
          "cta_secondary_linkLabel": "The timeline",
          "cta_secondary_linkType": "internal",
          "cta_secondary_linkUrl": "timeline"
        }
      ]
    },
    {
      "slug": "family-playbook",
      "parent": "playbooks",
      "navLabel": "Family & Etiquette",
      "enabled": true,
      "sections": [
        {
          "type": "text",
          "label": "Playbook · Family",
          "heading": "Family & Etiquette",
          "body": "<p>Families want to help. A planner's job is to point that help somewhere useful and to keep it fair to both sides.</p>",
          "background": "light"
        },
        {
          "type": "steps",
          "label": "",
          "heading": "Step by step",
          "subtitle": "",
          "background": "light",
          "items": [
            {
              "title": "Hold the money conversation early",
              "body": "<p>Have it once, in the first phase. Record the pledges on the <strong>Budget Overview</strong><a href=\"files/binder/page.html?p=39\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 39</a> and the spreadsheet's Contributions tab.</p>"
            },
            {
              "title": "Assign family jobs in writing",
              "body": "<p>Use <strong>Who's Helping With What</strong><a href=\"files/binder/page.html?p=93\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 93</a>. Specific jobs (\"collect the Collake family addresses by Sept 1\") work better than general offers of help.</p>"
            },
            {
              "title": "Honor traditions together",
              "body": "<p>Write down each family's traditions on <strong>Family Traditions &amp; Special Moments</strong><a href=\"files/binder/page.html?p=94\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 94</a> and decide together which to include.</p>"
            },
            {
              "title": "Coordinate the parents' outfits",
              "body": "<p>Share your palette so the photos look good together. There's a section for this on the traditions page.</p>"
            }
          ]
        },
        {
          "type": "bullets",
          "label": "From the pros",
          "heading": "Planner tips",
          "background": "alt",
          "fullWidth": true,
          "items": [
            {
              "icon": "✦",
              "title": "",
              "desc": "<p>Give each family the same guest number and the same deadline. Equal treatment prevents most arguments.</p>"
            }
          ]
        },
        {
          "type": "jurisdiction",
          "icon": "⚠️",
          "title": "Watch out",
          "body": "<p>Money offered with conditions (\"we'll pay if we can invite…\") is better discussed before you accept it.</p>",
          "background": "light"
        },
        {
          "type": "cta",
          "label": "",
          "heading": "More playbooks",
          "body": "<p>Each playbook connects to the binder pages where you'll record what you decide.</p>",
          "background": "dark",
          "cta_primary_linkLabel": "All playbooks",
          "cta_primary_linkType": "internal",
          "cta_primary_linkUrl": "playbooks",
          "cta_secondary_linkLabel": "The timeline",
          "cta_secondary_linkType": "internal",
          "cta_secondary_linkUrl": "timeline"
        }
      ]
    },
    {
      "slug": "ceremony-playbook",
      "parent": "playbooks",
      "navLabel": "Ceremony & Marriage License",
      "enabled": true,
      "sections": [
        {
          "type": "text",
          "label": "Playbook · Ceremony",
          "heading": "Ceremony & Marriage License",
          "body": "<p>The ceremony is often the shortest part of the day and the part people remember most. The license is what makes the marriage legal.</p>",
          "background": "light"
        },
        {
          "type": "steps",
          "label": "",
          "heading": "Step by step",
          "subtitle": "",
          "background": "light",
          "items": [
            {
              "title": "Choose the ceremony's tone with the officiant",
              "body": "<p>Write your notes on <strong>Ceremony Details</strong><a href=\"files/binder/page.html?p=103\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 103</a>.</p>"
            },
            {
              "title": "Build the order of service",
              "body": "<p><strong>Order of Ceremony</strong><a href=\"files/binder/page.html?p=104\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 104</a> lists a typical structure you can rearrange.</p>"
            },
            {
              "title": "Line up the processional",
              "body": "<p>Use <strong>Processional &amp; Recessional</strong><a href=\"files/binder/page.html?p=105\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 105</a>, and sketch where everyone stands.</p>"
            },
            {
              "title": "Choose the music",
              "body": "<p>Prelude, processional, entrance, recessional (<strong>Music &amp; Readings</strong><a href=\"files/binder/page.html?p=106\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 106</a>).</p>"
            },
            {
              "title": "Get the license right",
              "body": "<p>Check the county's rules, apply inside the valid window, bring IDs, and confirm who files it afterward (<strong>Marriage License</strong><a href=\"files/binder/page.html?p=107\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 107</a>).</p>"
            }
          ]
        },
        {
          "type": "bullets",
          "label": "Official sources",
          "heading": "Helpful links",
          "background": "alt",
          "fullWidth": true,
          "items": [
            {
              "icon": "↗",
              "title": "USA.gov — marriage licenses and certificates",
              "desc": "<p>The difference between a license and a certificate, and how to get copies.</p>",
              "linkType": "external",
              "linkUrl": "https://www.usa.gov/marriage-certificate"
            },
            {
              "icon": "↗",
              "title": "Justia — marriage license requirements by state",
              "desc": "<p>A state-by-state overview. Always confirm with your county clerk.</p>",
              "linkType": "external",
              "linkUrl": "https://www.justia.com/family/getting-a-marriage-license-50-state-survey/"
            }
          ]
        },
        {
          "type": "jurisdiction",
          "icon": "⚠️",
          "title": "Watch out",
          "body": "<p>Without a signed and filed license, the marriage isn't legal, however lovely the ceremony. Give one person the job of carrying it to the ceremony and filing it afterward.</p>",
          "background": "light"
        },
        {
          "type": "cta",
          "label": "",
          "heading": "More playbooks",
          "body": "<p>Each playbook connects to the binder pages where you'll record what you decide.</p>",
          "background": "dark",
          "cta_primary_linkLabel": "All playbooks",
          "cta_primary_linkType": "internal",
          "cta_primary_linkUrl": "playbooks",
          "cta_secondary_linkLabel": "The timeline",
          "cta_secondary_linkType": "internal",
          "cta_secondary_linkUrl": "timeline"
        }
      ]
    },
    {
      "slug": "reception-playbook",
      "parent": "playbooks",
      "navLabel": "Reception & Seating",
      "enabled": true,
      "sections": [
        {
          "type": "text",
          "label": "Playbook · Reception",
          "heading": "Reception & Seating",
          "body": "<p>A good reception has a clear order of events that the DJ or MC can follow.</p>",
          "background": "light"
        },
        {
          "type": "steps",
          "label": "",
          "heading": "Step by step",
          "subtitle": "",
          "background": "light",
          "items": [
            {
              "title": "Write the run of show",
              "body": "<p>Fill in <strong>Reception Run of Show</strong><a href=\"files/binder/page.html?p=111\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 111</a> with times and who cues each moment.</p>"
            },
            {
              "title": "Finalize the menu and bar",
              "body": "<p>Use <strong>Menu &amp; Bar</strong><a href=\"files/binder/page.html?p=112\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 112</a>, including kids' meals and allergies from the <strong>RSVP Tally</strong><a href=\"files/binder/page.html?p=59\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 59</a>.</p>"
            },
            {
              "title": "Fill in the music lists",
              "body": "<p>Give the DJ or band your <strong>Music Lists</strong><a href=\"files/binder/page.html?p=113\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 113</a> a month ahead.</p>"
            },
            {
              "title": "Schedule the toasts",
              "body": "<p>Limit them to three or four speakers and about three minutes each (<strong>Toasts &amp; Speeches</strong><a href=\"files/binder/page.html?p=114\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 114</a>).</p>"
            },
            {
              "title": "Seat by groups, then fine-tune",
              "body": "<p>Place families and friend groups first, then adjust individuals. Draw the room on the <strong>Floor Plan</strong><a href=\"files/binder/page.html?p=118\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 118</a>.</p>"
            }
          ]
        },
        {
          "type": "bullets",
          "label": "From the pros",
          "heading": "Planner tips",
          "background": "alt",
          "fullWidth": true,
          "items": [
            {
              "icon": "✦",
              "title": "",
              "desc": "<p>Seat older guests away from the speakers and near the restrooms, and seat the people who will dance near the dance floor.</p>"
            }
          ]
        },
        {
          "type": "cta",
          "label": "",
          "heading": "More playbooks",
          "body": "<p>Each playbook connects to the binder pages where you'll record what you decide.</p>",
          "background": "dark",
          "cta_primary_linkLabel": "All playbooks",
          "cta_primary_linkType": "internal",
          "cta_primary_linkUrl": "playbooks",
          "cta_secondary_linkLabel": "The timeline",
          "cta_secondary_linkType": "internal",
          "cta_secondary_linkUrl": "timeline"
        }
      ]
    },
    {
      "slug": "stationery-playbook",
      "parent": "playbooks",
      "navLabel": "Stationery & Mail",
      "enabled": true,
      "sections": [
        {
          "type": "text",
          "label": "Playbook · Paper",
          "heading": "Stationery & Mail",
          "body": "<p>Printed pieces have long lead times and specific mailing dates.</p>",
          "background": "light"
        },
        {
          "type": "steps",
          "label": "",
          "heading": "Step by step",
          "subtitle": "",
          "background": "light",
          "items": [
            {
              "title": "List every printed piece",
              "body": "<p>List each piece with its quantity on the <strong>Stationery Tracker</strong><a href=\"files/binder/page.html?p=125\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 125</a>.</p>"
            },
            {
              "title": "Draft and proofread the wording",
              "body": "<p>Use <strong>Wording Drafts</strong><a href=\"files/binder/page.html?p=126\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 126</a>. Have two people outside the wedding check every name, date and address.</p>"
            },
            {
              "title": "Mail on schedule",
              "body": "<p>Save-the-dates 6–8 months out, invitations 6–8 weeks out (<strong>Mailing &amp; Postage</strong><a href=\"files/binder/page.html?p=127\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 127</a>).</p>"
            },
            {
              "title": "Plan the day-of signs",
              "body": "<p>List them on <strong>Signs &amp; Day-of Paper</strong><a href=\"files/binder/page.html?p=128\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 128</a>.</p>"
            },
            {
              "title": "Set up the website and registry",
              "body": "<p>Record the logins on <strong>Website &amp; Registry</strong><a href=\"files/binder/page.html?p=129\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 129</a>.</p>"
            }
          ]
        },
        {
          "type": "bullets",
          "label": "Official sources",
          "heading": "Helpful links",
          "background": "alt",
          "fullWidth": true,
          "items": [
            {
              "icon": "↗",
              "title": "USPS Postage Price Calculator",
              "desc": "<p>Work out exact postage for your envelope's size and weight.</p>",
              "linkType": "external",
              "linkUrl": "https://postcalc.usps.com/"
            }
          ]
        },
        {
          "type": "cta",
          "label": "",
          "heading": "More playbooks",
          "body": "<p>Each playbook connects to the binder pages where you'll record what you decide.</p>",
          "background": "dark",
          "cta_primary_linkLabel": "All playbooks",
          "cta_primary_linkType": "internal",
          "cta_primary_linkUrl": "playbooks",
          "cta_secondary_linkLabel": "The timeline",
          "cta_secondary_linkType": "internal",
          "cta_secondary_linkUrl": "timeline"
        }
      ]
    },
    {
      "slug": "dayof-playbook",
      "parent": "playbooks",
      "navLabel": "Running the Wedding Day",
      "enabled": true,
      "sections": [
        {
          "type": "text",
          "label": "Playbook · Day-of",
          "heading": "Running the Wedding Day",
          "body": "<p>On the day, a planner's job is to make sure everyone else knows theirs. Section 14 of your binder is built for exactly that.</p>",
          "background": "light"
        },
        {
          "type": "steps",
          "label": "",
          "heading": "Step by step",
          "subtitle": "",
          "background": "light",
          "items": [
            {
              "title": "Build the timeline backward from the ceremony",
              "body": "<p>The <strong>Day-of Timeline</strong><a href=\"files/binder/page.html?p=145\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 145</a> lists times relative to the ceremony. Enter the start time in <a onclick=\"showPage('tool-timeline')\" style=\"cursor:pointer;text-decoration:underline;font-weight:500;\">Day-of Timeline Builder</a> and the clock times fill in.</p>"
            },
            {
              "title": "Record every vendor's arrival",
              "body": "<p><strong>Vendor Arrivals</strong><a href=\"files/binder/page.html?p=146\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 146</a> becomes the point person's call list.</p>"
            },
            {
              "title": "Give every job to one person",
              "body": "<p>Use <strong>Point People &amp; Jobs</strong><a href=\"files/binder/page.html?p=147\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 147</a>: rings, license, payments, gifts, cleanup.</p>"
            },
            {
              "title": "Give the photographer two pages",
              "body": "<p>The <strong>Photo Shot List</strong><a href=\"files/binder/page.html?p=148\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 148</a> and <strong>Family Photo Groupings</strong><a href=\"files/binder/page.html?p=149\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 149</a>.</p>"
            },
            {
              "title": "Pack the kit and the car",
              "body": "<p>Use the <strong>Emergency Kit</strong><a href=\"files/binder/page.html?p=151\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 151</a> and <strong>Pack for the Venue</strong><a href=\"files/binder/page.html?p=152\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 152</a> lists.</p>"
            }
          ]
        },
        {
          "type": "bullets",
          "label": "From the pros",
          "heading": "Planner tips",
          "background": "alt",
          "fullWidth": true,
          "items": [
            {
              "icon": "✦",
              "title": "",
              "desc": "<p>Add 15 minutes of buffer before the ceremony and after family photos. Most delays happen in those two places.</p>"
            }
          ]
        },
        {
          "type": "cta",
          "label": "",
          "heading": "More playbooks",
          "body": "<p>Each playbook connects to the binder pages where you'll record what you decide.</p>",
          "background": "dark",
          "cta_primary_linkLabel": "All playbooks",
          "cta_primary_linkType": "internal",
          "cta_primary_linkUrl": "playbooks",
          "cta_secondary_linkLabel": "The timeline",
          "cta_secondary_linkType": "internal",
          "cta_secondary_linkUrl": "timeline"
        }
      ]
    },
    {
      "slug": "paperwork-playbook",
      "parent": "playbooks",
      "navLabel": "Name Change & Paperwork",
      "enabled": true,
      "sections": [
        {
          "type": "text",
          "label": "Playbook · After",
          "heading": "Name Change & Paperwork",
          "body": "<p>This is only needed if one or both of you change your name. Social Security comes first, because most other places check their records.</p>",
          "background": "light"
        },
        {
          "type": "steps",
          "label": "",
          "heading": "Step by step",
          "subtitle": "",
          "background": "light",
          "items": [
            {
              "title": "Get certified copies of the marriage certificate",
              "body": "<p>Order several. Many agencies want an original or certified copy.</p>"
            },
            {
              "title": "Update Social Security",
              "body": "<p>Update it first; employers and the IRS match against these records.</p>"
            },
            {
              "title": "Update your driver's license or state ID",
              "body": "<p>Then update your passport.</p>"
            },
            {
              "title": "Work through the rest",
              "body": "<p>Banks, employer and payroll, insurance, voter registration and so on, using the <strong>Name Change Checklist</strong><a href=\"files/binder/page.html?p=155\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 155</a>.</p>"
            },
            {
              "title": "Update tax details",
              "body": "<p>File a new W-4 with your employer if your withholding should change, and an address change with the IRS if you've moved.</p>"
            }
          ]
        },
        {
          "type": "bullets",
          "label": "Official sources",
          "heading": "Helpful links",
          "background": "alt",
          "fullWidth": true,
          "items": [
            {
              "icon": "↗",
              "title": "Social Security — change your name on your card",
              "desc": "<p>What documents you need and how to apply.</p>",
              "linkType": "external",
              "linkUrl": "https://www.ssa.gov/faqs/en/questions/KA-01981.html"
            },
            {
              "icon": "↗",
              "title": "U.S. State Dept — change the name on a passport",
              "desc": "<p>Which form to use depends on how recently your passport was issued.</p>",
              "linkType": "external",
              "linkUrl": "https://travel.state.gov/namechange"
            },
            {
              "icon": "↗",
              "title": "IRS — marriage and your taxes",
              "desc": "<p>Name, address and withholding changes after the wedding.</p>",
              "linkType": "external",
              "linkUrl": "https://www.irs.gov/newsroom/marriage-means-making-changes-before-next-filing-season"
            }
          ]
        },
        {
          "type": "cta",
          "label": "",
          "heading": "More playbooks",
          "body": "<p>Each playbook connects to the binder pages where you'll record what you decide.</p>",
          "background": "dark",
          "cta_primary_linkLabel": "All playbooks",
          "cta_primary_linkType": "internal",
          "cta_primary_linkUrl": "playbooks",
          "cta_secondary_linkLabel": "The timeline",
          "cta_secondary_linkType": "internal",
          "cta_secondary_linkUrl": "timeline"
        }
      ]
    },
    {
      "slug": "tools",
      "navLabel": "Tools",
      "enabled": true,
      "sections": [
        {
          "type": "text",
          "label": "Companion tools",
          "heading": "Planning Tools",
          "body": "<p>Calculators that do the math. Each one tells you which binder page its answer belongs on, and remembers what you typed on this device only, so you can come back and adjust. Nothing is uploaded; the binder stays the record.</p>",
          "background": "light"
        },
        {
          "type": "feature-cards",
          "heading": "",
          "background": "light",
          "maxCols": 3,
          "items": [
            {
              "num": "01",
              "title": "Budget Splitter",
              "body": "<p>Turn the total into dollars per category, with your own percentages.</p><p style='font-size:13px;opacity:.8'>Feeds: Budget Guide, Budget Overview</p>",
              "linkType": "internal",
              "linkUrl": "tool-budget",
              "linkLabel": "Open tool"
            },
            {
              "num": "02",
              "title": "Headcount &amp; Cost Estimator",
              "body": "<p>Expected attendance, meals, tables and the true cost per guest.</p><p style='font-size:13px;opacity:.8'>Feeds: Headcount Planner, RSVP Tally</p>",
              "linkType": "internal",
              "linkUrl": "tool-headcount",
              "linkLabel": "Open tool"
            },
            {
              "num": "03",
              "title": "Quote Comparer",
              "body": "<p>Three quotes into all-in prices you can compare fairly.</p><p style='font-size:13px;opacity:.8'>Feeds: Caterer &amp; Bar — questions, Vendor Booking Tracker</p>",
              "linkType": "internal",
              "linkUrl": "tool-quotes",
              "linkLabel": "Open tool"
            },
            {
              "num": "04",
              "title": "Bar Calculator",
              "body": "<p>Bottles, cases, ice and water for your guests and hours.</p><p style='font-size:13px;opacity:.8'>Feeds: Menu &amp; Bar</p>",
              "linkType": "internal",
              "linkUrl": "tool-bar",
              "linkLabel": "Open tool"
            },
            {
              "num": "05",
              "title": "Tent &amp; Space Planner",
              "body": "<p>Square footage and standard tent sizes for the reception.</p><p style='font-size:13px;opacity:.8'>Feeds: Venue Details &amp; Rain Plan, Rentals &amp; Tent — questions</p>",
              "linkType": "internal",
              "linkUrl": "tool-space",
              "linkLabel": "Open tool"
            },
            {
              "num": "06",
              "title": "Table &amp; Seating Organizer",
              "body": "<p>Lay out the room, import the guest list, seat everyone, print lists.</p><p style='font-size:13px;opacity:.8'>Feeds: Seating Chart, Floor Plan</p>",
              "linkType": "internal",
              "linkUrl": "tool-seating",
              "linkLabel": "Open tool"
            },
            {
              "num": "07",
              "title": "Day-of Timeline Builder",
              "body": "<p>Ceremony time into a clock-time plan for the whole day.</p><p style='font-size:13px;opacity:.8'>Feeds: Day-of Timeline, Vendor Arrivals</p>",
              "linkType": "internal",
              "linkUrl": "tool-timeline",
              "linkLabel": "Open tool"
            },
            {
              "num": "08",
              "title": "Key Dates Calculator",
              "body": "<p>Every deadline, plus the marriage license window, to your calendar.</p><p style='font-size:13px;opacity:.8'>Feeds: Important Dates, Marriage License</p>",
              "linkType": "internal",
              "linkUrl": "tool-dates",
              "linkLabel": "Open tool"
            },
            {
              "num": "09",
              "title": "Tips &amp; Envelopes",
              "body": "<p>Gratuities, bank cash and printable envelope labels.</p><p style='font-size:13px;opacity:.8'>Feeds: Tips &amp; Final Payments, Point People &amp; Jobs</p>",
              "linkType": "internal",
              "linkUrl": "tool-tips",
              "linkLabel": "Open tool"
            }
          ]
        },
        {
          "type": "cta",
          "label": "",
          "heading": "Need a fresh binder page?",
          "body": "<p>Every page of the Wedding Planner Binder can be previewed and printed on its own: a new Guest Tracker, another Payment Schedule, a clean Seating Chart.</p>",
          "background": "dark",
          "cta_primary_linkLabel": "Browse & print binder pages",
          "cta_primary_linkType": "file",
          "cta_primary_linkUrl": "files/binder/page.html",
          "cta_secondary_linkLabel": "Download the whole binder",
          "cta_secondary_linkType": "file",
          "cta_secondary_linkUrl": "files/wedding-planner-binder.pdf"
        }
      ]
    },
    {
      "slug": "tool-budget",
      "parent": "tools",
      "navLabel": "Budget Splitter",
      "enabled": true,
      "sections": [
        {
          "type": "text",
          "label": "Tool",
          "heading": "Budget Splitter",
          "body": "<p>Turn the total into dollars per category, with your own percentages.</p><p><strong>Write the results on:</strong></p><ul><li><a href=\"files/binder/page.html?p=38\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\">Budget Guide</a> — Tab 03, p. 38</li><li><a href=\"files/binder/page.html?p=39\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\">Budget Overview</a> — Tab 03, p. 39</li></ul>",
          "background": "light"
        },
        {
          "type": "richtext",
          "richContent": "<div style=\"width:100%;margin:0 auto;\"><iframe src=\"files/tools/budget.html\" title=\"Budget Splitter\" loading=\"lazy\" data-sw-embed=\"budget\" style=\"display:block;width:100%;height:1200px;border:0;border-radius:14px;background:#fff;\"></iframe></div><p style=\"margin-top:10px;font-size:14px;\"><a href=\"files/tools/budget.html\" target=\"_blank\" rel=\"noopener\" style=\"text-decoration:underline;\">Open Budget Splitter full screen ↗</a> · best on a computer or tablet for long lists.</p>",
          "fullWidth": true,
          "background": "light"
        },
        {
          "type": "cta",
          "label": "",
          "heading": "More tools",
          "body": "<p>Every tool works on a phone, tablet or computer, and remembers your entries on that device.</p>",
          "background": "dark",
          "cta_primary_linkLabel": "All tools",
          "cta_primary_linkType": "internal",
          "cta_primary_linkUrl": "tools",
          "cta_secondary_linkLabel": "The timeline",
          "cta_secondary_linkType": "internal",
          "cta_secondary_linkUrl": "timeline"
        }
      ]
    },
    {
      "slug": "tool-headcount",
      "parent": "tools",
      "navLabel": "Headcount & Cost Estimator",
      "enabled": true,
      "sections": [
        {
          "type": "text",
          "label": "Tool",
          "heading": "Headcount & Cost Estimator",
          "body": "<p>Expected attendance, meals, tables and the true cost per guest.</p><p><strong>Write the results on:</strong></p><ul><li><a href=\"files/binder/page.html?p=49\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\">Headcount Planner</a> — Tab 04, p. 49</li><li><a href=\"files/binder/page.html?p=59\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\">RSVP Tally</a> — Tab 04, p. 59</li></ul>",
          "background": "light"
        },
        {
          "type": "richtext",
          "richContent": "<div style=\"width:100%;margin:0 auto;\"><iframe src=\"files/tools/headcount.html\" title=\"Headcount &amp; Cost Estimator\" loading=\"lazy\" data-sw-embed=\"headcount\" style=\"display:block;width:100%;height:1000px;border:0;border-radius:14px;background:#fff;\"></iframe></div><p style=\"margin-top:10px;font-size:14px;\"><a href=\"files/tools/headcount.html\" target=\"_blank\" rel=\"noopener\" style=\"text-decoration:underline;\">Open Headcount &amp; Cost Estimator full screen ↗</a> · best on a computer or tablet for long lists.</p>",
          "fullWidth": true,
          "background": "light"
        },
        {
          "type": "cta",
          "label": "",
          "heading": "More tools",
          "body": "<p>Every tool works on a phone, tablet or computer, and remembers your entries on that device.</p>",
          "background": "dark",
          "cta_primary_linkLabel": "All tools",
          "cta_primary_linkType": "internal",
          "cta_primary_linkUrl": "tools",
          "cta_secondary_linkLabel": "The timeline",
          "cta_secondary_linkType": "internal",
          "cta_secondary_linkUrl": "timeline"
        }
      ]
    },
    {
      "slug": "tool-quotes",
      "parent": "tools",
      "navLabel": "Quote Comparer",
      "enabled": true,
      "sections": [
        {
          "type": "text",
          "label": "Tool",
          "heading": "Quote Comparer",
          "body": "<p>Three quotes into all-in prices you can compare fairly.</p><p><strong>Write the results on:</strong></p><ul><li><a href=\"files/binder/page.html?p=73\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\">Caterer &amp; Bar — questions</a> — Tab 05, p. 73</li><li><a href=\"files/binder/page.html?p=63\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\">Vendor Booking Tracker</a> — Tab 05, p. 63</li></ul>",
          "background": "light"
        },
        {
          "type": "richtext",
          "richContent": "<div style=\"width:100%;margin:0 auto;\"><iframe src=\"files/tools/quotes.html\" title=\"Quote Comparer\" loading=\"lazy\" data-sw-embed=\"quotes\" style=\"display:block;width:100%;height:1250px;border:0;border-radius:14px;background:#fff;\"></iframe></div><p style=\"margin-top:10px;font-size:14px;\"><a href=\"files/tools/quotes.html\" target=\"_blank\" rel=\"noopener\" style=\"text-decoration:underline;\">Open Quote Comparer full screen ↗</a> · best on a computer or tablet for long lists.</p>",
          "fullWidth": true,
          "background": "light"
        },
        {
          "type": "cta",
          "label": "",
          "heading": "More tools",
          "body": "<p>Every tool works on a phone, tablet or computer, and remembers your entries on that device.</p>",
          "background": "dark",
          "cta_primary_linkLabel": "All tools",
          "cta_primary_linkType": "internal",
          "cta_primary_linkUrl": "tools",
          "cta_secondary_linkLabel": "The timeline",
          "cta_secondary_linkType": "internal",
          "cta_secondary_linkUrl": "timeline"
        }
      ]
    },
    {
      "slug": "tool-bar",
      "parent": "tools",
      "navLabel": "Bar Calculator",
      "enabled": true,
      "sections": [
        {
          "type": "text",
          "label": "Tool",
          "heading": "Bar Calculator",
          "body": "<p>Bottles, cases, ice and water for your guests and hours.</p><p><strong>Write the results on:</strong></p><ul><li><a href=\"files/binder/page.html?p=112\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\">Menu &amp; Bar</a> — Tab 09, p. 112</li></ul>",
          "background": "light"
        },
        {
          "type": "richtext",
          "richContent": "<div style=\"width:100%;margin:0 auto;\"><iframe src=\"files/tools/bar.html\" title=\"Bar Calculator\" loading=\"lazy\" data-sw-embed=\"bar\" style=\"display:block;width:100%;height:1050px;border:0;border-radius:14px;background:#fff;\"></iframe></div><p style=\"margin-top:10px;font-size:14px;\"><a href=\"files/tools/bar.html\" target=\"_blank\" rel=\"noopener\" style=\"text-decoration:underline;\">Open Bar Calculator full screen ↗</a> · best on a computer or tablet for long lists.</p>",
          "fullWidth": true,
          "background": "light"
        },
        {
          "type": "cta",
          "label": "",
          "heading": "More tools",
          "body": "<p>Every tool works on a phone, tablet or computer, and remembers your entries on that device.</p>",
          "background": "dark",
          "cta_primary_linkLabel": "All tools",
          "cta_primary_linkType": "internal",
          "cta_primary_linkUrl": "tools",
          "cta_secondary_linkLabel": "The timeline",
          "cta_secondary_linkType": "internal",
          "cta_secondary_linkUrl": "timeline"
        }
      ]
    },
    {
      "slug": "tool-space",
      "parent": "tools",
      "navLabel": "Tent & Space Planner",
      "enabled": true,
      "sections": [
        {
          "type": "text",
          "label": "Tool",
          "heading": "Tent & Space Planner",
          "body": "<p>Square footage and standard tent sizes for the reception.</p><p><strong>Write the results on:</strong></p><ul><li><a href=\"files/binder/page.html?p=65\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\">Venue Details &amp; Rain Plan</a> — Tab 05, p. 65</li><li><a href=\"files/binder/page.html?p=81\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\">Rentals &amp; Tent — questions</a> — Tab 05, p. 81</li></ul>",
          "background": "light"
        },
        {
          "type": "richtext",
          "richContent": "<div style=\"width:100%;margin:0 auto;\"><iframe src=\"files/tools/space.html\" title=\"Tent &amp; Space Planner\" loading=\"lazy\" data-sw-embed=\"space\" style=\"display:block;width:100%;height:1150px;border:0;border-radius:14px;background:#fff;\"></iframe></div><p style=\"margin-top:10px;font-size:14px;\"><a href=\"files/tools/space.html\" target=\"_blank\" rel=\"noopener\" style=\"text-decoration:underline;\">Open Tent &amp; Space Planner full screen ↗</a> · best on a computer or tablet for long lists.</p>",
          "fullWidth": true,
          "background": "light"
        },
        {
          "type": "cta",
          "label": "",
          "heading": "More tools",
          "body": "<p>Every tool works on a phone, tablet or computer, and remembers your entries on that device.</p>",
          "background": "dark",
          "cta_primary_linkLabel": "All tools",
          "cta_primary_linkType": "internal",
          "cta_primary_linkUrl": "tools",
          "cta_secondary_linkLabel": "The timeline",
          "cta_secondary_linkType": "internal",
          "cta_secondary_linkUrl": "timeline"
        }
      ]
    },
    {
      "slug": "tool-seating",
      "parent": "tools",
      "navLabel": "Table & Seating Organizer",
      "enabled": true,
      "sections": [
        {
          "type": "text",
          "label": "Tool",
          "heading": "Table & Seating Organizer",
          "body": "<p>Lay out the room, import the guest list, seat everyone, print lists.</p><p><strong>Write the results on:</strong></p><ul><li><a href=\"files/binder/page.html?p=115\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\">Seating Chart</a> — Tab 09, pp. 115–117</li><li><a href=\"files/binder/page.html?p=118\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\">Floor Plan</a> — Tab 09, p. 118</li></ul>",
          "background": "light"
        },
        {
          "type": "richtext",
          "richContent": "<div style=\"width:100%;margin:0 auto;\"><iframe src=\"files/tools/seating.html\" title=\"Table &amp; Seating Organizer\" loading=\"lazy\" data-sw-embed=\"seating\" style=\"display:block;width:100%;height:1500px;border:0;border-radius:14px;background:#fff;\"></iframe></div><p style=\"margin-top:10px;font-size:14px;\"><a href=\"files/tools/seating.html\" target=\"_blank\" rel=\"noopener\" style=\"text-decoration:underline;\">Open Table &amp; Seating Organizer full screen ↗</a> · best on a computer or tablet for long lists.</p>",
          "fullWidth": true,
          "background": "light"
        },
        {
          "type": "cta",
          "label": "",
          "heading": "More tools",
          "body": "<p>Every tool works on a phone, tablet or computer, and remembers your entries on that device.</p>",
          "background": "dark",
          "cta_primary_linkLabel": "All tools",
          "cta_primary_linkType": "internal",
          "cta_primary_linkUrl": "tools",
          "cta_secondary_linkLabel": "The timeline",
          "cta_secondary_linkType": "internal",
          "cta_secondary_linkUrl": "timeline"
        }
      ]
    },
    {
      "slug": "tool-timeline",
      "parent": "tools",
      "navLabel": "Day-of Timeline Builder",
      "enabled": true,
      "sections": [
        {
          "type": "text",
          "label": "Tool",
          "heading": "Day-of Timeline Builder",
          "body": "<p>Ceremony time into a clock-time plan for the whole day.</p><p><strong>Write the results on:</strong></p><ul><li><a href=\"files/binder/page.html?p=145\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\">Day-of Timeline</a> — Tab 14, p. 145</li><li><a href=\"files/binder/page.html?p=146\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\">Vendor Arrivals</a> — Tab 14, p. 146</li></ul>",
          "background": "light"
        },
        {
          "type": "richtext",
          "richContent": "<div style=\"width:100%;margin:0 auto;\"><iframe src=\"files/tools/timeline.html\" title=\"Day-of Timeline Builder\" loading=\"lazy\" data-sw-embed=\"timeline\" style=\"display:block;width:100%;height:1350px;border:0;border-radius:14px;background:#fff;\"></iframe></div><p style=\"margin-top:10px;font-size:14px;\"><a href=\"files/tools/timeline.html\" target=\"_blank\" rel=\"noopener\" style=\"text-decoration:underline;\">Open Day-of Timeline Builder full screen ↗</a> · best on a computer or tablet for long lists.</p>",
          "fullWidth": true,
          "background": "light"
        },
        {
          "type": "cta",
          "label": "",
          "heading": "More tools",
          "body": "<p>Every tool works on a phone, tablet or computer, and remembers your entries on that device.</p>",
          "background": "dark",
          "cta_primary_linkLabel": "All tools",
          "cta_primary_linkType": "internal",
          "cta_primary_linkUrl": "tools",
          "cta_secondary_linkLabel": "The timeline",
          "cta_secondary_linkType": "internal",
          "cta_secondary_linkUrl": "timeline"
        }
      ]
    },
    {
      "slug": "tool-dates",
      "parent": "tools",
      "navLabel": "Key Dates Calculator",
      "enabled": true,
      "sections": [
        {
          "type": "text",
          "label": "Tool",
          "heading": "Key Dates Calculator",
          "body": "<p>Every deadline, plus the marriage license window, to your calendar.</p><p><strong>Write the results on:</strong></p><ul><li><a href=\"files/binder/page.html?p=9\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\">Important Dates</a> — Tab 01, p. 9</li><li><a href=\"files/binder/page.html?p=107\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\">Marriage License</a> — Tab 08, p. 107</li></ul>",
          "background": "light"
        },
        {
          "type": "richtext",
          "richContent": "<div style=\"width:100%;margin:0 auto;\"><iframe src=\"files/tools/dates.html\" title=\"Key Dates Calculator\" loading=\"lazy\" data-sw-embed=\"dates\" style=\"display:block;width:100%;height:1150px;border:0;border-radius:14px;background:#fff;\"></iframe></div><p style=\"margin-top:10px;font-size:14px;\"><a href=\"files/tools/dates.html\" target=\"_blank\" rel=\"noopener\" style=\"text-decoration:underline;\">Open Key Dates Calculator full screen ↗</a> · best on a computer or tablet for long lists.</p>",
          "fullWidth": true,
          "background": "light"
        },
        {
          "type": "cta",
          "label": "",
          "heading": "More tools",
          "body": "<p>Every tool works on a phone, tablet or computer, and remembers your entries on that device.</p>",
          "background": "dark",
          "cta_primary_linkLabel": "All tools",
          "cta_primary_linkType": "internal",
          "cta_primary_linkUrl": "tools",
          "cta_secondary_linkLabel": "The timeline",
          "cta_secondary_linkType": "internal",
          "cta_secondary_linkUrl": "timeline"
        }
      ]
    },
    {
      "slug": "tool-tips",
      "parent": "tools",
      "navLabel": "Tips & Envelopes",
      "enabled": true,
      "sections": [
        {
          "type": "text",
          "label": "Tool",
          "heading": "Tips & Envelopes",
          "body": "<p>Gratuities, bank cash and printable envelope labels.</p><p><strong>Write the results on:</strong></p><ul><li><a href=\"files/binder/page.html?p=47\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\">Tips &amp; Final Payments</a> — Tab 03, p. 47</li><li><a href=\"files/binder/page.html?p=147\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\">Point People &amp; Jobs</a> — Tab 14, p. 147</li></ul>",
          "background": "light"
        },
        {
          "type": "richtext",
          "richContent": "<div style=\"width:100%;margin:0 auto;\"><iframe src=\"files/tools/tips.html\" title=\"Tips &amp; Envelopes\" loading=\"lazy\" data-sw-embed=\"tips\" style=\"display:block;width:100%;height:1100px;border:0;border-radius:14px;background:#fff;\"></iframe></div><p style=\"margin-top:10px;font-size:14px;\"><a href=\"files/tools/tips.html\" target=\"_blank\" rel=\"noopener\" style=\"text-decoration:underline;\">Open Tips &amp; Envelopes full screen ↗</a> · best on a computer or tablet for long lists.</p>",
          "fullWidth": true,
          "background": "light"
        },
        {
          "type": "cta",
          "label": "",
          "heading": "More tools",
          "body": "<p>Every tool works on a phone, tablet or computer, and remembers your entries on that device.</p>",
          "background": "dark",
          "cta_primary_linkLabel": "All tools",
          "cta_primary_linkType": "internal",
          "cta_primary_linkUrl": "tools",
          "cta_secondary_linkLabel": "The timeline",
          "cta_secondary_linkType": "internal",
          "cta_secondary_linkUrl": "timeline"
        }
      ]
    },
    {
      "slug": "calendar",
      "navLabel": "Calendar",
      "enabled": true,
      "sections": [
        {
          "type": "text",
          "label": "Timeline",
          "heading": "Planning Calendar",
          "body": "<p>Every target date from the guide on one calendar: bookings, mailings, money check-ins, the marriage license and the wedding weekend. Tap a date to see what's due, what it means, and which binder page to open.</p><p>These are <strong>targets</strong>, not appointments. When something real gets booked, like a tasting or a fitting, write it on that month's calendar page in Tab 02 <strong>Section 02 · Master Timeline</strong><a href=\"files/binder/page.html?p=11\" target=\"_blank\" rel=\"noopener\" title=\"Open this binder page\" style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;text-decoration:none;color:inherit;\">p. 11</a>.</p>",
          "background": "light"
        },
        {
          "type": "calendar",
          "label": "Month by month",
          "heading": "The calendar",
          "background": "light",
          "calNav": "full",
          "weekStart": "sun",
          "showHolidays": false,
          "calLayout": "side",
          "calSideView": "list",
          "evCats": [],
          "anchorId": "month"
        },
        {
          "type": "events-list",
          "label": "Coming up",
          "heading": "Next on the list",
          "background": "alt",
          "evLimit": 8,
          "evLayout": "cards",
          "pastDays": "0",
          "evCats": [],
          "emptyText": "Nothing coming up. Enjoy married life!",
          "anchorId": "next"
        },
        {
          "type": "cta",
          "label": "",
          "heading": "Want these on your phone?",
          "body": "<p>The Key Dates Calculator adds every deadline to your phone's calendar in one tap, using your county's license rules.</p>",
          "background": "dark",
          "cta_primary_linkLabel": "Open Key Dates Calculator",
          "cta_primary_linkType": "internal",
          "cta_primary_linkUrl": "tool-dates",
          "cta_secondary_linkLabel": "The timeline",
          "cta_secondary_linkType": "internal",
          "cta_secondary_linkUrl": "timeline"
        }
      ],
      "jumpNav": {
        "enabled": true,
        "label": "On this page",
        "background": "light"
      }
    },
    {
      "slug": "binder-index",
      "navLabel": "Binder Index",
      "enabled": true,
      "sections": [
        {
          "type": "text",
          "label": "Part Four · Reference",
          "heading": "Binder Page Index",
          "body": "<p>All 161 pages of the Wedding Planner Binder, grouped by tab. Open a tab, then tap a page name to preview it, or tap print for a fresh single-page copy.</p>",
          "background": "light"
        },
        {
          "type": "accordion",
          "heading": "The fifteen tabs",
          "background": "light",
          "items": [
            {
              "title": "01 · At a Glance — starts p. 5",
              "body": "<ul><li><a href=\"files/binder/page.html?p=6\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>Wedding at a Glance</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 6</span> <a href=\"files/binder/print/p006.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li><li><a href=\"files/binder/page.html?p=7\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>Our Vision</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 7</span> <a href=\"files/binder/print/p007.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li><li><a href=\"files/binder/page.html?p=8\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>Key Contacts</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 8</span> <a href=\"files/binder/print/p008.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li><li><a href=\"files/binder/page.html?p=9\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>Important Dates</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 9</span> <a href=\"files/binder/print/p009.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li><li><a href=\"files/binder/page.html?p=10\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>Decisions Log</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 10</span> <a href=\"files/binder/print/p010.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li></ul>"
            },
            {
              "title": "02 · Master Timeline — starts p. 11",
              "body": "<ul><li><a href=\"files/binder/page.html?p=12\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>Planning Checklist</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">pp. 12–16</span> <a href=\"files/binder/print/p012.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li><li><a href=\"files/binder/page.html?p=17\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>December 2026</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 17</span> <a href=\"files/binder/print/p017.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li><li><a href=\"files/binder/page.html?p=18\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>January 2027</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 18</span> <a href=\"files/binder/print/p018.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li><li><a href=\"files/binder/page.html?p=19\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>February 2027</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 19</span> <a href=\"files/binder/print/p019.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li><li><a href=\"files/binder/page.html?p=20\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>March 2027</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 20</span> <a href=\"files/binder/print/p020.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li><li><a href=\"files/binder/page.html?p=21\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>April 2027</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 21</span> <a href=\"files/binder/print/p021.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li><li><a href=\"files/binder/page.html?p=22\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>May 2027</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 22</span> <a href=\"files/binder/print/p022.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li><li><a href=\"files/binder/page.html?p=23\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>June 2027</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 23</span> <a href=\"files/binder/print/p023.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li><li><a href=\"files/binder/page.html?p=24\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>July 2027</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 24</span> <a href=\"files/binder/print/p024.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li><li><a href=\"files/binder/page.html?p=25\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>August 2027</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 25</span> <a href=\"files/binder/print/p025.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li><li><a href=\"files/binder/page.html?p=26\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>September 2027</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 26</span> <a href=\"files/binder/print/p026.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li><li><a href=\"files/binder/page.html?p=27\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>October 2027</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 27</span> <a href=\"files/binder/print/p027.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li><li><a href=\"files/binder/page.html?p=28\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>November 2027</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 28</span> <a href=\"files/binder/print/p028.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li><li><a href=\"files/binder/page.html?p=29\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>December 2027</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 29</span> <a href=\"files/binder/print/p029.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li><li><a href=\"files/binder/page.html?p=30\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>January 2028</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 30</span> <a href=\"files/binder/print/p030.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li><li><a href=\"files/binder/page.html?p=31\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>February 2028</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 31</span> <a href=\"files/binder/print/p031.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li><li><a href=\"files/binder/page.html?p=32\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>March 2028</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 32</span> <a href=\"files/binder/print/p032.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li><li><a href=\"files/binder/page.html?p=33\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>April 2028</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 33</span> <a href=\"files/binder/print/p033.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li><li><a href=\"files/binder/page.html?p=34\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>May 2028</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 34</span> <a href=\"files/binder/print/p034.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li><li><a href=\"files/binder/page.html?p=35\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>June 2028</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 35</span> <a href=\"files/binder/print/p035.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li><li><a href=\"files/binder/page.html?p=36\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>July 2028</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 36</span> <a href=\"files/binder/print/p036.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li></ul>"
            },
            {
              "title": "03 · Budget — starts p. 37",
              "body": "<ul><li><a href=\"files/binder/page.html?p=38\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>Budget Guide</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 38</span> <a href=\"files/binder/print/p038.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li><li><a href=\"files/binder/page.html?p=39\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>Budget Overview</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 39</span> <a href=\"files/binder/print/p039.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li><li><a href=\"files/binder/page.html?p=40\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>Category Worksheets</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">pp. 40–44</span> <a href=\"files/binder/print/p040.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li><li><a href=\"files/binder/page.html?p=45\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>Payment Schedule</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">pp. 45–46</span> <a href=\"files/binder/print/p045.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li><li><a href=\"files/binder/page.html?p=47\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>Tips &amp; Final Payments</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 47</span> <a href=\"files/binder/print/p047.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li></ul>"
            },
            {
              "title": "04 · Guest List — starts p. 48",
              "body": "<ul><li><a href=\"files/binder/page.html?p=49\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>Headcount Planner</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 49</span> <a href=\"files/binder/print/p049.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li><li><a href=\"files/binder/page.html?p=50\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>Guest Tracker</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">pp. 50–54</span> <a href=\"files/binder/print/p050.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li><li><a href=\"files/binder/page.html?p=55\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>Address Book</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">pp. 55–58</span> <a href=\"files/binder/print/p055.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li><li><a href=\"files/binder/page.html?p=59\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>RSVP Tally</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 59</span> <a href=\"files/binder/print/p059.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li><li><a href=\"files/binder/page.html?p=60\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>Gift Log</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">pp. 60–61</span> <a href=\"files/binder/print/p060.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li></ul>"
            },
            {
              "title": "05 · Vendors — starts p. 62",
              "body": "<ul><li><a href=\"files/binder/page.html?p=63\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>Vendor Booking Tracker</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 63</span> <a href=\"files/binder/print/p063.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li><li><a href=\"files/binder/page.html?p=64\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>Before You Sign</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 64</span> <a href=\"files/binder/print/p064.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li><li><a href=\"files/binder/page.html?p=65\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>Venue Details &amp; Rain Plan</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 65</span> <a href=\"files/binder/print/p065.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li><li><a href=\"files/binder/page.html?p=66\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>Site Layout</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 66</span> <a href=\"files/binder/print/p066.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li><li><a href=\"files/binder/page.html?p=67\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>Venue — questions</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 67</span> <a href=\"files/binder/print/p067.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li><li><a href=\"files/binder/page.html?p=68\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>Venue — booked</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 68</span> <a href=\"files/binder/print/p068.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li><li><a href=\"files/binder/page.html?p=69\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>Photographer — questions</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 69</span> <a href=\"files/binder/print/p069.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li><li><a href=\"files/binder/page.html?p=70\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>Photographer — booked</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 70</span> <a href=\"files/binder/print/p070.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li><li><a href=\"files/binder/page.html?p=71\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>Videographer — questions</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 71</span> <a href=\"files/binder/print/p071.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li><li><a href=\"files/binder/page.html?p=72\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>Videographer — booked</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 72</span> <a href=\"files/binder/print/p072.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li><li><a href=\"files/binder/page.html?p=73\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>Caterer &amp; Bar — questions</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 73</span> <a href=\"files/binder/print/p073.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li><li><a href=\"files/binder/page.html?p=74\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>Caterer &amp; Bar — booked</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 74</span> <a href=\"files/binder/print/p074.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li><li><a href=\"files/binder/page.html?p=75\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>DJ / Band — questions</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 75</span> <a href=\"files/binder/print/p075.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li><li><a href=\"files/binder/page.html?p=76\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>DJ / Band — booked</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 76</span> <a href=\"files/binder/print/p076.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li><li><a href=\"files/binder/page.html?p=77\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>Officiant — questions</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 77</span> <a href=\"files/binder/print/p077.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li><li><a href=\"files/binder/page.html?p=78\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>Officiant — booked</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 78</span> <a href=\"files/binder/print/p078.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li><li><a href=\"files/binder/page.html?p=79\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>Florist — questions</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 79</span> <a href=\"files/binder/print/p079.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li><li><a href=\"files/binder/page.html?p=80\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>Florist — booked</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 80</span> <a href=\"files/binder/print/p080.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li><li><a href=\"files/binder/page.html?p=81\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>Rentals &amp; Tent — questions</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 81</span> <a href=\"files/binder/print/p081.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li><li><a href=\"files/binder/page.html?p=82\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>Rentals &amp; Tent — booked</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 82</span> <a href=\"files/binder/print/p082.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li><li><a href=\"files/binder/page.html?p=83\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>Hair &amp; Makeup — questions</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 83</span> <a href=\"files/binder/print/p083.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li><li><a href=\"files/binder/page.html?p=84\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>Hair &amp; Makeup — booked</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 84</span> <a href=\"files/binder/print/p084.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li><li><a href=\"files/binder/page.html?p=85\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>Cake &amp; Desserts — questions</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 85</span> <a href=\"files/binder/print/p085.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li><li><a href=\"files/binder/page.html?p=86\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>Cake &amp; Desserts — booked</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 86</span> <a href=\"files/binder/print/p086.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li><li><a href=\"files/binder/page.html?p=87\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>Stationery — questions</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 87</span> <a href=\"files/binder/print/p087.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li><li><a href=\"files/binder/page.html?p=88\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>Stationery — booked</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 88</span> <a href=\"files/binder/print/p088.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li><li><a href=\"files/binder/page.html?p=89\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>Transportation — questions</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 89</span> <a href=\"files/binder/print/p089.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li><li><a href=\"files/binder/page.html?p=90\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>Transportation — booked</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 90</span> <a href=\"files/binder/print/p090.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li></ul>"
            },
            {
              "title": "06 · Family — starts p. 91",
              "body": "<ul><li><a href=\"files/binder/page.html?p=92\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>Our Families</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 92</span> <a href=\"files/binder/print/p092.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li><li><a href=\"files/binder/page.html?p=93\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>Who's Helping With What</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 93</span> <a href=\"files/binder/print/p093.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li><li><a href=\"files/binder/page.html?p=94\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>Family Traditions &amp; Special Moments</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 94</span> <a href=\"files/binder/print/p094.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li><li><a href=\"files/binder/page.html?p=95\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>Notes from Family</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 95</span> <a href=\"files/binder/print/p095.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li></ul>"
            },
            {
              "title": "07 · Wedding Party &amp; Attire — starts p. 96",
              "body": "<ul><li><a href=\"files/binder/page.html?p=97\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>Wedding Party Roster</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 97</span> <a href=\"files/binder/print/p097.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li><li><a href=\"files/binder/page.html?p=98\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>Auburn's Attire</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 98</span> <a href=\"files/binder/print/p098.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li><li><a href=\"files/binder/page.html?p=99\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>Evan's Attire</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 99</span> <a href=\"files/binder/print/p099.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li><li><a href=\"files/binder/page.html?p=100\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>Wedding Party Attire</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 100</span> <a href=\"files/binder/print/p100.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li><li><a href=\"files/binder/page.html?p=101\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>Fittings &amp; Appointments</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 101</span> <a href=\"files/binder/print/p101.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li></ul>"
            },
            {
              "title": "08 · Ceremony — starts p. 102",
              "body": "<ul><li><a href=\"files/binder/page.html?p=103\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>Ceremony Details</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 103</span> <a href=\"files/binder/print/p103.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li><li><a href=\"files/binder/page.html?p=104\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>Order of Ceremony</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 104</span> <a href=\"files/binder/print/p104.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li><li><a href=\"files/binder/page.html?p=105\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>Processional &amp; Recessional</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 105</span> <a href=\"files/binder/print/p105.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li><li><a href=\"files/binder/page.html?p=106\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>Music &amp; Readings</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 106</span> <a href=\"files/binder/print/p106.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li><li><a href=\"files/binder/page.html?p=107\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>Marriage License</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 107</span> <a href=\"files/binder/print/p107.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li><li><a href=\"files/binder/page.html?p=108\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>Evan's Vows</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 108</span> <a href=\"files/binder/print/p108.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li><li><a href=\"files/binder/page.html?p=109\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>Auburn's Vows</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 109</span> <a href=\"files/binder/print/p109.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li></ul>"
            },
            {
              "title": "09 · Reception — starts p. 110",
              "body": "<ul><li><a href=\"files/binder/page.html?p=111\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>Reception Run of Show</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 111</span> <a href=\"files/binder/print/p111.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li><li><a href=\"files/binder/page.html?p=112\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>Menu &amp; Bar</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 112</span> <a href=\"files/binder/print/p112.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li><li><a href=\"files/binder/page.html?p=113\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>Music Lists</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 113</span> <a href=\"files/binder/print/p113.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li><li><a href=\"files/binder/page.html?p=114\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>Toasts &amp; Speeches</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 114</span> <a href=\"files/binder/print/p114.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li><li><a href=\"files/binder/page.html?p=115\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>Seating Chart</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">pp. 115–117</span> <a href=\"files/binder/print/p115.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li><li><a href=\"files/binder/page.html?p=118\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>Floor Plan</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 118</span> <a href=\"files/binder/print/p118.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li></ul>"
            },
            {
              "title": "10 · Décor &amp; Flowers — starts p. 119",
              "body": "<ul><li><a href=\"files/binder/page.html?p=120\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>Palette &amp; Style</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 120</span> <a href=\"files/binder/print/p120.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li><li><a href=\"files/binder/page.html?p=121\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>Flower Order</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 121</span> <a href=\"files/binder/print/p121.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li><li><a href=\"files/binder/page.html?p=122\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>Décor Inventory</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 122</span> <a href=\"files/binder/print/p122.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li><li><a href=\"files/binder/page.html?p=123\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>Sketches &amp; Ideas</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 123</span> <a href=\"files/binder/print/p123.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li></ul>"
            },
            {
              "title": "11 · Stationery — starts p. 124",
              "body": "<ul><li><a href=\"files/binder/page.html?p=125\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>Stationery Tracker</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 125</span> <a href=\"files/binder/print/p125.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li><li><a href=\"files/binder/page.html?p=126\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>Wording Drafts</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 126</span> <a href=\"files/binder/print/p126.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li><li><a href=\"files/binder/page.html?p=127\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>Mailing &amp; Postage</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 127</span> <a href=\"files/binder/print/p127.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li><li><a href=\"files/binder/page.html?p=128\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>Signs &amp; Day-of Paper</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 128</span> <a href=\"files/binder/print/p128.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li><li><a href=\"files/binder/page.html?p=129\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>Website &amp; Registry</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 129</span> <a href=\"files/binder/print/p129.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li></ul>"
            },
            {
              "title": "12 · Travel &amp; Stay — starts p. 130",
              "body": "<ul><li><a href=\"files/binder/page.html?p=131\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>Hotel Blocks</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 131</span> <a href=\"files/binder/print/p131.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li><li><a href=\"files/binder/page.html?p=132\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>Transportation Plan</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 132</span> <a href=\"files/binder/print/p132.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li><li><a href=\"files/binder/page.html?p=133\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>Out-of-Town Guests</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 133</span> <a href=\"files/binder/print/p133.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li><li><a href=\"files/binder/page.html?p=134\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>Welcome Bags</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 134</span> <a href=\"files/binder/print/p134.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li></ul>"
            },
            {
              "title": "13 · Celebrations — starts p. 135",
              "body": "<ul><li><a href=\"files/binder/page.html?p=136\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>Engagement Party</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 136</span> <a href=\"files/binder/print/p136.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li><li><a href=\"files/binder/page.html?p=137\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>Wedding Shower</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 137</span> <a href=\"files/binder/print/p137.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li><li><a href=\"files/binder/page.html?p=138\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>Bachelor Party</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 138</span> <a href=\"files/binder/print/p138.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li><li><a href=\"files/binder/page.html?p=139\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>Bachelorette Party</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 139</span> <a href=\"files/binder/print/p139.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li><li><a href=\"files/binder/page.html?p=140\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>Rehearsal</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 140</span> <a href=\"files/binder/print/p140.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li><li><a href=\"files/binder/page.html?p=141\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>Rehearsal Dinner</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 141</span> <a href=\"files/binder/print/p141.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li><li><a href=\"files/binder/page.html?p=142\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>Welcome Gathering</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 142</span> <a href=\"files/binder/print/p142.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li><li><a href=\"files/binder/page.html?p=143\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>Farewell Brunch</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 143</span> <a href=\"files/binder/print/p143.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li></ul>"
            },
            {
              "title": "14 · Wedding Day — starts p. 144",
              "body": "<ul><li><a href=\"files/binder/page.html?p=145\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>Day-of Timeline</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 145</span> <a href=\"files/binder/print/p145.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li><li><a href=\"files/binder/page.html?p=146\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>Vendor Arrivals</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 146</span> <a href=\"files/binder/print/p146.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li><li><a href=\"files/binder/page.html?p=147\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>Point People &amp; Jobs</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 147</span> <a href=\"files/binder/print/p147.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li><li><a href=\"files/binder/page.html?p=148\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>Photo Shot List</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 148</span> <a href=\"files/binder/print/p148.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li><li><a href=\"files/binder/page.html?p=149\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>Family Photo Groupings</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 149</span> <a href=\"files/binder/print/p149.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li><li><a href=\"files/binder/page.html?p=150\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>Rain Plan Checklist</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 150</span> <a href=\"files/binder/print/p150.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li><li><a href=\"files/binder/page.html?p=151\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>Emergency Kit</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 151</span> <a href=\"files/binder/print/p151.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li><li><a href=\"files/binder/page.html?p=152\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>Pack for the Venue</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 152</span> <a href=\"files/binder/print/p152.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li></ul>"
            },
            {
              "title": "15 · After &amp; Notes — starts p. 153",
              "body": "<ul><li><a href=\"files/binder/page.html?p=154\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>After the Wedding</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 154</span> <a href=\"files/binder/print/p154.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li><li><a href=\"files/binder/page.html?p=155\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>Name Change Checklist</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 155</span> <a href=\"files/binder/print/p155.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li><li><a href=\"files/binder/page.html?p=156\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>Vendor Reviews</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">p. 156</span> <a href=\"files/binder/print/p156.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li><li><a href=\"files/binder/page.html?p=157\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>Notes</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">pp. 157–159</span> <a href=\"files/binder/print/p157.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li><li><a href=\"files/binder/page.html?p=160\" target=\"_blank\" rel=\"noopener\" style=\"color:inherit;\"><strong>Dot Grid</strong></a><span style=\"display:inline-block;font-size:.72em;letter-spacing:.04em;border:1px solid currentColor;border-radius:10px;padding:0 7px;margin-left:5px;opacity:.75;white-space:nowrap;vertical-align:.1em;\">pp. 160–161</span> <a href=\"files/binder/print/p160.pdf\" target=\"_blank\" rel=\"noopener\" style=\"font-size:13px;margin-left:6px;\">print</a></li></ul>"
            }
          ]
        },
        {
          "type": "cta",
          "label": "",
          "heading": "Need a fresh page?",
          "body": "<p>Print extra copies of any page you run out of. The binder's Contents page lists each section's page range.</p>",
          "background": "dark",
          "cta_primary_linkLabel": "Browse & print pages",
          "cta_primary_linkType": "file",
          "cta_primary_linkUrl": "files/binder/page.html",
          "cta_secondary_linkLabel": "Download the whole binder",
          "cta_secondary_linkType": "file",
          "cta_secondary_linkUrl": "files/wedding-planner-binder.pdf"
        }
      ]
    },
    {
      "slug": "resources",
      "navLabel": "Resources",
      "enabled": true,
      "sections": [
        {
          "type": "text",
          "label": "Part Four · Reference",
          "heading": "Helpful Links & Glossary",
          "body": "<p>Official sources for the legal and practical parts of getting married, and a short glossary of planner terms.</p>",
          "background": "light"
        },
        {
          "type": "bullets",
          "label": "Official sources",
          "heading": "Planning & legal",
          "background": "alt",
          "fullWidth": true,
          "items": [
            {
              "icon": "↗",
              "title": "USA.gov — marriage licenses and certificates",
              "desc": "<p>License versus certificate, and how to get certified copies.</p>",
              "linkType": "external",
              "linkUrl": "https://www.usa.gov/marriage-certificate"
            },
            {
              "icon": "↗",
              "title": "Justia — marriage license requirements by state",
              "desc": "<p>An overview for each state. Confirm with your county clerk.</p>",
              "linkType": "external",
              "linkUrl": "https://www.justia.com/family/getting-a-marriage-license-50-state-survey/"
            },
            {
              "icon": "↗",
              "title": "National Weather Service",
              "desc": "<p>Official forecasts for the week-of weather call.</p>",
              "linkType": "external",
              "linkUrl": "https://www.weather.gov/"
            }
          ]
        },
        {
          "type": "bullets",
          "label": "Official sources",
          "heading": "Mail",
          "background": "alt",
          "fullWidth": true,
          "items": [
            {
              "icon": "↗",
              "title": "USPS Postage Price Calculator",
              "desc": "<p>Postage for your exact envelope size and weight.</p>",
              "linkType": "external",
              "linkUrl": "https://postcalc.usps.com/"
            }
          ]
        },
        {
          "type": "bullets",
          "label": "Official sources",
          "heading": "After the wedding",
          "background": "alt",
          "fullWidth": true,
          "items": [
            {
              "icon": "↗",
              "title": "Social Security — name change",
              "desc": "<p>Step one of any name change.</p>",
              "linkType": "external",
              "linkUrl": "https://www.ssa.gov/faqs/en/questions/KA-01981.html"
            },
            {
              "icon": "↗",
              "title": "U.S. State Dept — passport name change",
              "desc": "<p>Forms and requirements.</p>",
              "linkType": "external",
              "linkUrl": "https://travel.state.gov/namechange"
            },
            {
              "icon": "↗",
              "title": "IRS — newlywed tax checklist",
              "desc": "<p>Name, address and withholding updates.</p>",
              "linkType": "external",
              "linkUrl": "https://www.irs.gov/newsroom/marriage-means-making-changes-before-next-filing-season"
            }
          ]
        },
        {
          "type": "jurisdiction",
          "icon": "⚠️",
          "title": "A quick note",
          "body": "<p>Rules and fees change. Treat these links as a starting point and confirm details with the office that handles your county or state.</p>",
          "background": "light"
        },
        {
          "type": "faq",
          "label": "Glossary",
          "heading": "Planner terms",
          "background": "light",
          "fullWidth": true,
          "items": [
            {
              "q": "Attrition clause",
              "a": "<p>Hotel block terms that charge you if too few rooms are booked by the cutoff.</p>"
            },
            {
              "q": "Cutoff date",
              "a": "<p>The date unbooked block rooms go back to the hotel.</p>"
            },
            {
              "q": "Day-of coordinator",
              "a": "<p>A professional hired just for the final weeks and the day itself. A good middle ground if you want help without a full planner.</p>"
            },
            {
              "q": "Family photo wrangler",
              "a": "<p>A guest who knows both families and calls each group together for photos.</p>"
            },
            {
              "q": "First look",
              "a": "<p>A private moment before the ceremony when the couple first see each other, often photographed.</p>"
            },
            {
              "q": "Load-in",
              "a": "<p>When and how vendors bring equipment into the venue.</p>"
            },
            {
              "q": "Nonmachinable surcharge",
              "a": "<p>Extra USPS postage for square, rigid or lumpy envelopes.</p>"
            },
            {
              "q": "Point person",
              "a": "<p>The one person vendors go to with questions on the day, so the couple doesn't have to answer them.</p>"
            },
            {
              "q": "Run of show",
              "a": "<p>The minute-by-minute order of events, usually for the reception.</p>"
            },
            {
              "q": "Service charge",
              "a": "<p>A percentage added to catering or bar bills. It isn't always a tip, so ask.</p>"
            }
          ]
        }
      ]
    }
  ],
  "aboutSections": [],
  "services": [],
  "faqs": [],
  "testimonials": [],
  "processSteps": [],
  "processRequirements": [],
  "footerLegalLinks": [
    {
      "label": "Download the guide (PDF)",
      "linkType": "file",
      "linkUrl": "files/planning-companion.pdf"
    },
    {
      "label": "Print binder pages",
      "linkType": "file",
      "linkUrl": "files/binder/page.html"
    },
    {
      "label": "Binder index",
      "linkType": "internal",
      "linkUrl": "binder-index"
    }
  ],
  "search": {
    "placeholder": "Search the guide…",
    "noResultsMessage": "Nothing found for '{query}'",
    "noResultsSubtext": "Try a binder page name, like “Guest Tracker”.",
    "resultsPerPage": 6,
    "excludedPages": [],
    "showClearHistory": false,
    "highlightResult": true
  },
  "navDefaultOpen": false,
  "siteAccess": "public",
  "_savedAt": 1797281966491
};
