/* Naengsu Studio · Micro web tool 01
 * 2027 AI Prompt Builder & Weekly Focus Checklist
 * 100% client-side: no network requests, no cookies, no tracking.
 */
(function () {
  'use strict';

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  var LS_BUILDER = 'naengsu-pt-01-builder-v1';
  var LS_WEEK = 'naengsu-pt-01-week-v1';

  var TYPE_ORDER = ['report', 'minutes', 'email', 'proposal', 'decline', 'excel'];
  var TONE_ORDER = ['formal', 'concise', 'friendly', 'firm', 'persuasive', 'neutral'];

  var ICONS = {
    report: '<svg class="type-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/><path d="M9 12h6M9 15.5h6M9 8.5h2.5"/></svg>',
    minutes: '<svg class="type-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 9.5h8M8 13.5h5"/><path d="M8 17.2l1.7 1.6L13 15.6"/></svg>',
    email: '<svg class="type-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5.5" width="18" height="13" rx="2.5"/><path d="M4 7.5l8 6 8-6"/></svg>',
    proposal: '<svg class="type-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1" fill="currentColor" stroke="none"/></svg>',
    decline: '<svg class="type-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M6.2 6.2l11.6 11.6"/></svg>',
    excel: '<svg class="type-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="2.5"/><path d="M4 9.5h16M4 14.5h16M9.5 4v16"/></svg>'
  };

  /* ============================================================
   *  i18n dictionary
   * ============================================================ */
  var DICT = {
    en: {
      wdShort: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      wdLong: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      top3Ph: ['e.g., Share the proposal draft with my lead', 'e.g., Prepare for the client meeting', 'e.g., Work out 3 times'],
      ui: {
        'meta.title': '2027 AI Prompt Builder & Weekly Focus Checklist — Naengsu Studio',
        'meta.desc': 'Free in-browser tool: turn a work type, tone and a few details into a copy-paste AI prompt, and print a calm one-page weekly focus sheet. No sign-up, nothing leaves your browser.',
        'band.text': 'Launch Special — 50% Off Naengsu Studio Guides',
        'band.codePrefix': 'Code',
        'band.auto': 'auto-applied',
        'nav.builder': 'Prompt builder',
        'nav.weekly': 'Weekly focus',
        'nav.resources': 'Resources',
        'nav.hub': 'Hub ↗',
        'nav.langAria': 'Language',
        'hero.eyebrow': 'Naengsu Studio · Free micro tool 01',
        'hero.title': 'The 2027 AI Prompt Builder &amp; <em>Weekly Focus sheet</em>',
        'hero.lede': 'Two small tools for a calmer work week: build a workplace-ready AI prompt in 30 seconds — or set one focus, three priorities and your habits on a single printable page. Everything runs in your browser; nothing you type is sent anywhere.',
        'hero.pill1': '6 work prompt types',
        'hero.pill2': '1-page A4 printable',
        'hero.pill3': 'No sign-up · No tracking',
        'hero.cta1': 'Build a prompt',
        'hero.cta2': 'Open the weekly sheet',
        'builder.kicker': '01 — AI prompt builder',
        'builder.title': 'Describe the task. Get a prompt that works.',
        'builder.sub': 'Pick a work type and a tone, add a few key details, then copy the assembled prompt into ChatGPT, Claude, Gemini or Copilot. The prompt asks the AI for structure, rules and a final check.',
        'builder.typeLabel': '1 · Work type',
        'builder.toneLabel': '2 · Tone',
        'builder.detailsLabel': '3 · Key details',
        'builder.sample': 'Fill example',
        'builder.clear': 'Clear',
        'builder.copy': 'Copy prompt',
        'builder.copied': 'Copied ✓',
        'builder.previewKicker': 'Ready to paste',
        'builder.previewAria': 'Generated prompt',
        'builder.chars': 'chars',
        'builder.previewFoot': 'Works with ChatGPT, Claude, Gemini and Copilot. Nothing you type leaves this page.',
        'builder.tipsTitle': 'Why these prompts work',
        'builder.tip1': 'A clear role and context come first, so the AI answers like a specialist instead of guessing.',
        'builder.tip2': 'Explicit rules and “avoid” lines stop made-up numbers, vague filler and wrong formats.',
        'builder.tip3': 'Every prompt ends with a self-check step, so you get a usable draft on the first try.',
        'support.title': 'Free, forever — no sign-up.',
        'support.text': 'If this tool saved you time, you can keep it going with a coffee.',
        'support.cta': '☕ Support on Ko-fi',
        'weekly.kicker': '02 — Weekly focus checklist',
        'weekly.title': 'One page. One focus. <em>One calm week.</em>',
        'weekly.sub': "Write the week's single focus, three priorities and five habits. Everything saves to this browser as you type, and prints on exactly one A4 page.",
        'weekly.actionsTitle': "This week's sheet",
        'weekly.statGoal': 'Focus',
        'weekly.statTop3': 'Top 3',
        'weekly.statHabits': 'Habit checks',
        'weekly.saved': 'Saved automatically',
        'weekly.print': '🖨️ Print / Save as PDF',
        'weekly.thisWeek': 'Jump to this week',
        'weekly.reset': 'Reset sheet',
        'weekly.stepsTitle': 'How to use it',
        'weekly.step1': "Pick the week's Monday if the date is off — everything else stays.",
        'weekly.step2': "Fill the one focus, Top 3 and your habits (leave blank any row you don't need).",
        'weekly.step3': 'Press Print / Save as PDF and tick already-done items before printing.',
        'weekly.printTip': 'Print tip: A4 portrait, default margins. Turning off browser headers & footers gives the cleanest page.',
        'weekly.resetAsk': "Clear this week's sheet? This cannot be undone.",
        'weekly.toastReset': 'Sheet cleared.',
        'weekly.toastThisWeek': 'Moved to this week — your entries are kept.',
        'sheet.kicker': 'Weekly Focus',
        'sheet.weekLabel': 'Week of',
        'sheet.weekAria': 'Week start date (Monday)',
        'sheet.goalLabel': 'The one focus this week',
        'sheet.done': 'Done',
        'sheet.top3Label': 'Top 3 priorities',
        'sheet.top3Aria': 'Priority {n}',
        'sheet.habitsLabel': 'Daily habit tracker',
        'sheet.habitAria': 'Habit {n}',
        'sheet.habitColumn': 'Habit',
        'sheet.habitPh': 'Habit',
        'sheet.habitPh1': 'e.g., 20-min walk',
        'sheet.memoLabel': "One-line note for Friday's review",
        'sheet.memoPh': 'What worked? What will you change next week?',
        'sheet.goalPh': 'e.g., Share the Q3 report draft with my lead by Thursday',
        'sheet.foot': 'Weekly Focus sheet',
        'res.kicker': '03 — Keep going',
        'res.title': 'Free to start. <em>Calm upgrades</em> if you want more.',
        'res.sub': 'Everything below comes from the same Naengsu Studio shelf: free Notion templates and samples, 50% off digital guides with LAUNCH50 (auto-applied in these links), two live books on Amazon, four live services on Kmong and the NaengsuStudio Etsy shop.',
        'res.freeTitle': 'Free starters',
        'res.paidTitle': 'Digital guides & packs',
        'res.paidPill': '50% off',
        'res.booksTitle': 'Books & live services',
        'res.amazonHead': 'Live · 2',
        'res.amazonSub': 'Kindle eBook · Paperback',
        'res.kmongHead': 'Live · 4',
        'res.kmongSub': 'Korean services · starting prices',
        'res.kmongNote': 'Kmong prices are starting prices; a 4.5% fee (VAT included) is added at checkout.',
        'res.viewAmazon': 'View on Amazon',
        'res.viewKmong': 'View on Kmong',
        'res.etsyHead': 'Live · 7',
        'res.etsySub': 'printable PDF planners & digital packs — Share & Save link',
        'res.viewEtsy': 'View on Etsy',
        'res.etsyNote': 'More planner and sticker packs are in the same shop.',
        'res.viewEtsyShop': 'Visit the Etsy shop',
        'free1.badge': 'Notion · Free',
        'free1.title': '2027 Weekly OS — Korean Lite',
        'free1.desc': 'A one-page weekly OS plus 3 AI prompts — the Korean taster, ready to duplicate in Notion.',
        'free1.cta': 'Duplicate on Notion',
        'free2.badge': 'Notion · Free (EN)',
        'free2.title': '2027 Meeting, Report & AI Prompt OS',
        'free2.desc': 'Meeting notes, report and prompt templates in one English Notion workspace.',
        'free2.cta': 'Duplicate on Notion',
        'free3.badge': 'Gumroad · $0+',
        'free3.title': 'Free Starter Kit · 10 pages',
        'free3.desc': 'A sampler of the planner and prompt packs — pay $0+ and keep it.',
        'free3.cta': 'Get the free kit',
        'paid.bundleBadge': 'Best value · All 6 products',
        'paid.bundleSub': '$63 value → $19.50 with LAUNCH50',
        'paid.bundleDesc': 'The Minimalist Planner, 30 AI Prompts, Second Brain & Life OS, Executive AI Prompt Bible and both kawaii planner packs — one ZIP, instant download.',
        'paid.bundleCta': 'Get the bundle',
        'paid.autoShort': 'applied automatically at checkout',
        'paid.p30Sub': '38-page PDF + Markdown · English',
        'paid.p30Desc': 'Six categories × five prompts for email, meetings, reports and planning — the six-part prompt structure behind this tool.',
        'paid.execSub': '60-page PDF + Markdown + CSV · English',
        'paid.execDesc': '50 executive-grade prompts for reports, proposals, strategy and meetings.',
        'paid.planSub': '30-page A4 & iPad PDF · printable',
        'paid.planDesc': 'A gentle 2027 structure: monthly spreads, weekly and daily time-blocks and habit trackers — the full-year companion to this sheet.',
        'paid.auditSub': '16-page A4 PDF + 3 CSV templates · English',
        'paid.auditDesc': 'A 16-page A4 money system: annual dashboard, monthly budget, a subscription audit with Keep · Downgrade · Cancel verdicts, a side-hustle log and 3 CSV templates.',
        'paid.mosSub': '16-page A4 PDF + 3 CSV templates + 5 AI prompts · English',
        'paid.mosDesc': 'A 16-page A4 meeting system: a 30-day meeting audit, meeting cost calculator, timeboxed agendas, a decision log, 3-line summaries and 3 CSV templates.',
        'paid.get': 'Get it',
        'paid.allCta': 'See everything on the hub →',
        'book.am1meta': '50 prompts for reports, proposals, strategy & meetings',
        'book.am2meta': '134 pages · US Letter 8.5 × 11 · ASIN B0HX4LBDPH',
        'book.et4meta': '14 pages · A4 · PDF + 3 CSV templates',
        'book.k1meta': 'Merge sheets, unify formats, extract rows · .xlsm + guide',
        'book.k2meta': 'Input sheet, summary tables, charts — editable from your phone',
        'book.k3meta': 'Find #N/A or #VALUE! causes · VLOOKUP / XLOOKUP / SUMIFS',
        'book.k4meta': 'Couple, family or pet photo → clean line drawing · 2 PNGs',
        'band2.title': 'Everything above is free. The guides keep the lights on.',
        'band2.sub': 'One-time purchases, instant download — 50% off with LAUNCH50, applied automatically through these links.',
        'band2.cta': 'See everything on the hub →',
        'footer.tagline': 'Calm 2027 systems & practical AI workflows — made in South Korea. Free micro tools, Notion templates and calm planners from one shelf.',
        'footer.ai': '<strong>AI disclosure.</strong> Naengsu Studio tools, templates, articles and this page were drafted and edited with the help of an AI assistant (Pickle AI assistant), and directed and reviewed by the publisher.',
        'footer.privacy': "Private by design: prompts and checklist entries stay in this browser's local storage. No account, no server, no tracking.",
        'footer.made': 'Made with care — and a little AI.',
        'toast.copied': 'Prompt copied — paste it into your AI chat.',
        'toast.sample': 'Example filled in.',
        'toast.cleared': 'Cleared.',
        'toast.copyFail': 'Could not copy — select the prompt and press Ctrl+C.'
      },
      tones: {
        formal: { name: 'Formal', hint: 'Polite, formal and professional. No hype or filler; every sentence should sound credible.', directive: 'Polite, formal and professional. No hype or filler; every sentence should sound credible.' },
        concise: { name: 'Concise', hint: 'Lead with the conclusion. Short, direct sentences (about 15–20 words); cut filler and repetition.', directive: 'Lead with the conclusion. Short, direct sentences (about 15–20 words); cut filler and repetition.' },
        friendly: { name: 'Friendly', hint: "Warm and collaborative. Acknowledge the reader's situation first, then make the request gently.", directive: "Warm and collaborative. Acknowledge the reader's situation first, then make the request gently." },
        firm: { name: 'Firm', hint: 'Clear and firm. State the key request and criteria one per sentence; avoid vague hedging.', directive: 'Clear and firm. State the key request and criteria one per sentence; avoid vague hedging.' },
        persuasive: { name: 'Persuasive', hint: 'Persuasive and benefit-led. Pair each argument with evidence and the expected outcome.', directive: 'Persuasive and benefit-led. Pair each argument with evidence and the expected outcome.' },
        neutral: { name: 'Neutral', hint: 'Neutral and objective. Separate facts from judgment; no emotional language.', directive: 'Neutral and objective. Separate facts from judgment; no emotional language.' }
      },
      types: {
        report: {
          name: 'Report',
          blurb: 'Summary, status or decision brief',
          role: 'You are an experienced business report writer and editor who has briefed executives for over 10 years. You turn scattered facts into a clear, decision-ready report.',
          fields: [
            { key: 'topic', label: 'Report topic', ph: 'e.g., Q3 launch delay — causes and recovery plan' },
            { key: 'audience', label: 'Audience', kind: 'select', options: [
              { value: 'exec', label: 'Executives / leadership' },
              { value: 'team', label: 'Internal team' },
              { value: 'client', label: 'Client or partner' },
              { value: 'investor', label: 'Investor / external stakeholder' }
            ] },
            { key: 'data', label: 'Key data & evidence', kind: 'area', ph: 'e.g., Launch delayed 2 weeks. Cause: parts shortage 70%, QA delay 30%. Extra cost about ₩12M.' },
            { key: 'decision', label: 'Decision or action the reader should take', ph: 'e.g., Approve the extra ₩12M budget' },
            { key: 'format', label: 'Output format', kind: 'select', options: [
              { value: 'onepage', label: 'One-page summary report' },
              { value: 'email', label: 'Email-body report' },
              { value: 'slides', label: '5-slide outline' }
            ] }
          ],
          sample: {
            topic: 'Q3 product launch delay — causes and recovery plan',
            audience: 'exec',
            data: 'Launch delayed by 2 weeks. Causes: parts shortage 70%, QA delay 30%. Extra cost about ₩12M.',
            decision: 'Approve the extra ₩12M budget',
            format: 'onepage'
          },
          task: 'Write a draft report on the topic above, using only the information provided. Do not invent facts or numbers.',
          rules: [
            'Open with a one-sentence key message (the conclusion) in the very first paragraph.',
            'Follow the order: current status → cause → impact → recommended action → request.',
            'Use only the numbers I gave. Where a number is missing, write [to confirm].',
            'Mark any estimate or assumption with [assumption].',
            'End with a one-line list of what I need the reader to decide.'
          ],
          format: 'Markdown. One title, at most four subheadings, 350–450 words. Add one small table only if it helps.',
          avoid: 'Invented figures, empty promises like “we will do our best”, a list of facts with no conclusion, blaming people by name',
          check: "Before finishing, put a 3-bullet '30-second summary' at the very top for a reader who will only skim. Suggest one sentence I could say when presenting it."
        },
        minutes: {
          name: 'Meeting notes',
          blurb: 'Agenda, decisions, next steps',
          role: 'You are a sharp executive assistant who has taken minutes for senior leadership meetings for years. You separate discussion, decisions and action items with precision.',
          fields: [
            { key: 'meeting', label: 'Meeting & date', ph: 'e.g., Weekly product sync · 2026-12-22 10:00' },
            { key: 'attendees', label: 'Attendees', ph: 'e.g., Jiho (PM), Mina (Design), Taeyoon (Dev)' },
            { key: 'discussed', label: 'Agenda & key discussion', kind: 'area', ph: 'e.g., Launch date, QA scope, pricing announcement timing…' },
            { key: 'decisions', label: 'Decisions made', kind: 'area', ph: 'e.g., Launch moved to Jan 12; pricing announced one week before' },
            { key: 'todos', label: 'Follow-ups (owner & due date)', kind: 'area', ph: 'e.g., Mina — finalize copy by 12/26 · Taeyoon — QA scope by 12/24' }
          ],
          sample: {
            meeting: 'Weekly product sync · 2026-12-22 10:00',
            attendees: 'Jiho (PM), Mina (Design), Taeyoon (Dev)',
            discussed: 'Launch date, QA scope and pricing announcement timing. QA is short by 2 people next week.',
            decisions: 'Launch moved to Jan 12. Pricing announced one week before launch.',
            todos: 'Mina — finalize copy (12/26)\nTaeyoon — QA scope (12/24)\nJiho — send schedule update (12/23)'
          },
          task: 'Turn my notes into clean meeting minutes. Do not invent statements or decisions that are not in my notes.',
          rules: [
            "Put the meeting's purpose and one-line outcome at the top.",
            "For each agenda item, separate 'Discussion → Decision → Action'.",
            'List every action item in a table: Task | Owner | Due date.',
            "Mark undecided items as 'On hold' with what needs to be checked next.",
            'Never attribute opinions to a named attendee unless I wrote it that way.'
          ],
          format: 'Markdown. Header with meeting name, date and attendees. Body 250–400 words, plus the action-item table.',
          avoid: 'Guessing who said what, mixing discussion with decisions, assigning owners I did not list',
          check: 'After drafting, check whether a colleague who missed the meeting could understand the situation in one minute. Leave any missing owner or due date as [TBD].'
        },
        email: {
          name: 'Email',
          blurb: 'Request, update, notice or apology',
          role: "You are a trusted communications coach who writes crisp workplace emails that get replies. You think from the reader's perspective and keep things short.",
          fields: [
            { key: 'recipient', label: 'Recipient & relationship', ph: 'e.g., Ms. Park, client project manager (we work together monthly)' },
            { key: 'purpose', label: 'Purpose', kind: 'select', options: [
              { value: 'request', label: 'Request — need a reply or action' },
              { value: 'update', label: 'Update or reply — share progress' },
              { value: 'notice', label: 'Notice — schedule or change' },
              { value: 'apology', label: 'Apology — problem & prevention' },
              { value: 'intro', label: 'First contact or introduction' }
            ] },
            { key: 'content', label: 'Key content to convey', kind: 'area', ph: 'e.g., Delivery moves to Dec 28; final spec sign-off is needed by Dec 24.' },
            { key: 'action', label: 'Follow-up I want & deadline', ph: 'e.g., Reply with your approval by Thu 12/24, 5 p.m.' },
            { key: 'extra', label: 'Things to avoid or include (optional)', ph: 'e.g., Do not mention the internal cost issue; include the attached file name' }
          ],
          sample: {
            recipient: 'Ms. Park, client project manager (we work together monthly)',
            purpose: 'notice',
            content: 'The delivery schedule moves to Dec 28. Final spec sign-off is needed by Dec 24.',
            action: 'Reply with your approval by Thu 12/24, 5 p.m.',
            extra: 'Do not mention the internal cost issue'
          },
          task: 'Write the email below in the tone I selected. Keep every fact and date exactly as I wrote it.',
          rules: [
            'Give a subject line under 60 characters that states the purpose.',
            'Paragraph 1: the purpose. Paragraph 2: context and evidence. Final paragraph: the request and deadline.',
            'Use my names, dates and figures exactly; do not add new promises or dates.',
            'Make the ask easy to answer — offer Yes/No or clear options where possible.',
            'Sign off as [Your name].'
          ],
          format: 'Plain text that can be copied as is: subject line 1, body 2–4 short paragraphs (100–160 words), then a signature block. No Markdown formatting.',
          avoid: 'Over-apologizing or excuses, emotional wording, promises or dates I did not give, long background before the point',
          check: "Before finishing, list at most 2 things I should double-check before sending under 'Check before sending'."
        },
        proposal: {
          name: 'Proposal',
          blurb: 'One-page plan that gets a yes',
          role: 'You are a strategy consultant and proposal writer who turns rough ideas into clear, decision-ready plans. You think in problems, outcomes and trade-offs.',
          fields: [
            { key: 'subject', label: 'Proposal title or topic', ph: 'e.g., 2027 team knowledge wiki on Notion' },
            { key: 'problem', label: 'Background & problem', kind: 'area', ph: 'e.g., Onboarding takes 3 weeks; docs are scattered across 4 tools.' },
            { key: 'goal', label: 'Goal (with numbers if possible)', ph: 'e.g., Cut onboarding to 1 week and reduce repeat questions by 50%' },
            { key: 'audience', label: 'Who it is for', ph: 'e.g., Team lead (decision maker) and 12 team members' },
            { key: 'constraints', label: 'Time, budget & people', ph: 'e.g., 6 weeks, ₩3M budget, 1 part-time owner' },
            { key: 'edge', label: 'What makes it different', ph: 'e.g., Reuse tools we already pay for; no new software purchase' }
          ],
          sample: {
            subject: '2027 team knowledge wiki on Notion',
            problem: 'Onboarding takes 3 weeks and docs are scattered across 4 tools.',
            goal: 'Cut onboarding to 1 week and reduce repeat questions by 50%',
            audience: 'Team lead (decision maker) and 12 team members',
            constraints: '6 weeks, ₩3M budget, 1 part-time owner',
            edge: 'Reuse tools we already pay for; no new software purchase'
          },
          task: 'Write a concise proposal draft using only the information I gave. Be specific and decision-oriented.',
          rules: [
            'Start with a one-sentence concept summary that fits in a single line.',
            'Structure: problem → goal → idea → execution plan → expected impact → risks & mitigation.',
            'Put the execution plan in a table: step | period | role (not made-up names).',
            'Use my numbers for KPIs and budget; mark any missing figure as [assumption].',
            'Give at least one quantitative and one qualitative expected benefit.'
          ],
          format: 'Markdown. One title + up to six subheadings, 600–800 words. One execution table and up to three risks.',
          avoid: 'Slogans without substance, invented market figures, plans with no clear owner or next step',
          check: 'Finish with three Yes/No questions the decision maker should be able to answer right away.'
        },
        decline: {
          name: 'Decline email',
          blurb: 'Say no clearly, keep the relationship',
          role: 'You are a seasoned manager known for saying no gracefully. You protect relationships while staying absolutely clear — no false hope.',
          fields: [
            { key: 'recipient', label: 'Recipient & relationship', ph: 'e.g., Mr. Choi, the vendor who proposed a partnership last week' },
            { key: 'request', label: 'Request or offer you are declining', ph: 'e.g., Co-marketing partnership for Q1' },
            { key: 'reason', label: 'Reason (within what you can share)', ph: 'e.g., Budget is locked for H1 and the team has no bandwidth until April' },
            { key: 'alternative', label: 'Alternative or next step (optional)', ph: 'e.g., Revisit in Q2; a short intro call in March instead' }
          ],
          sample: {
            recipient: 'Mr. Choi, the vendor who proposed a partnership last week',
            request: 'Co-marketing partnership for Q1',
            reason: 'The H1 budget is locked and the team has no bandwidth until April.',
            alternative: 'Revisit in Q2; a short intro call in March instead'
          },
          task: 'Write a polite but unmistakable decline email. The reader must not be left thinking it might still happen.',
          rules: [
            'First sentence: thank them and state the decision (no) clearly.',
            'Give the reason in one or two calm sentences; do not over-apologize.',
            'Offer at least one alternative or next step to keep the door open (if I gave one).',
            "Do not promise anything I did not write; no vague 'we will review it further'.",
            'Avoid blaming the reader or the organisation.'
          ],
          format: 'Plain text: one subject line + three short paragraphs (100–160 words) + signature. No Markdown.',
          avoid: '“Maybe later” / “we’ll see” wording that blurs the no, repeated apologies, emotional justification',
          check: 'Before finishing, review the email from three angles — facts, relationship, alternative — one line each.'
        },
        excel: {
          name: 'Excel formula',
          blurb: 'A formula that fits your sheet',
          role: 'You are an Excel and Google Sheets power user and patient explainer. You have cleaned up thousands of messy spreadsheets and write formulas that actually work.',
          fields: [
            { key: 'tool', label: 'Spreadsheet & version', kind: 'select', options: [
              { value: 'excel365', label: 'Microsoft Excel 365' },
              { value: 'excel2019', label: 'Excel 2019 or older' },
              { value: 'sheets', label: 'Google Sheets' }
            ] },
            { key: 'data', label: 'Your data layout', kind: 'area', ph: "e.g., Sheet 'Orders': A order date, B customer, C region, D amount (rows 2–500). Row 1 is the header." },
            { key: 'goal', label: 'What you want to calculate', ph: "e.g., Total amount for region 'Seoul' in December, and count of orders over ₩100,000" },
            { key: 'edge', label: 'Edge cases (optional)', ph: 'e.g., Ignore blank cells and #N/A; headers may have trailing spaces' }
          ],
          sample: {
            tool: 'excel365',
            data: "Sheet 'Orders': A order date, B customer, C region, D amount (rows 2–500). Row 1 is the header.",
            goal: "December total for region 'Seoul', and count of orders over ₩100,000",
            edge: 'Ignore blanks and #N/A'
          },
          task: 'Write the formula for my goal. Use only the columns and ranges I described.',
          rules: [
            'First give one ready-to-paste formula in a code block.',
            'Use only column names and ranges I described (e.g., A2:A500).',
            'Explain the formula part by part, one line each.',
            'Handle blanks and errors (e.g., IFERROR) unless I said otherwise.',
            'Show a small example table and the result the formula should return for one sample row.',
            'If the formula is long, also offer an alternative using LET or a helper column.'
          ],
          format: '① Ready-to-paste formula (code block) ② How it works ③ Example result ④ One way to extend it. 250–400 words + a small table.',
          avoid: 'Functions that do not exist in my version, silently changing my cell ranges, dumping a formula with no explanation',
          check: 'Mark with [ ] any column names or ranges I should double-check. If a function is not available in my version, provide the fallback formula too.'
        }
      }
    },

    ko: {
      wdShort: ['월', '화', '수', '목', '금', '토', '일'],
      wdLong: ['월요일', '화요일', '수요일', '목요일', '금요일', '토요일', '일요일'],
      top3Ph: ['예: 제안서 초안을 팀장님께 공유', '예: 거래처 미팅 준비', '예: 운동 3회'],
      ui: {
        'meta.title': '2027 AI 프롬프트 빌더 & 주간 집중 체크리스트 — 냉수 스튜디오',
        'meta.desc': '업무 유형·톤·핵심 내용만 넣으면 복붙용 AI 프롬프트가 완성되고, 1페이지 주간 집중 체크리스트를 인쇄할 수 있는 무료 브라우저 도구. 가입 없음, 입력 내용은 브라우저를 떠나지 않습니다.',
        'band.text': '런칭 특가 — 냉수 스튜디오 가이드 50% 할인',
        'band.codePrefix': '코드',
        'band.auto': '자동 적용',
        'nav.builder': '프롬프트 빌더',
        'nav.weekly': '주간 체크리스트',
        'nav.resources': '자료·상품',
        'nav.hub': '허브 ↗',
        'nav.langAria': '언어',
        'hero.eyebrow': '냉수 스튜디오 · 무료 마이크로 웹툴 01',
        'hero.title': '2027 AI 프롬프트 빌더 &amp; <em>주간 집중 체크리스트</em>',
        'hero.lede': '바쁜 한 주를 위한 작은 도구 두 가지. 30초 만에 실무용 AI 프롬프트를 완성하거나, 이번 주 핵심 목표 1개·Top 3·습관을 1장짜리 시트에 정리해 인쇄하세요. 모든 계산은 브라우저 안에서만 이뤄지고, 입력한 내용은 어디로도 전송되지 않습니다.',
        'hero.pill1': '실무 프롬프트 6종',
        'hero.pill2': 'A4 1페이지 인쇄',
        'hero.pill3': '가입 없음 · 추적 없음',
        'hero.cta1': '프롬프트 만들기',
        'hero.cta2': '주간 체크리스트 열기',
        'builder.kicker': '01 — AI 프롬프트 빌더',
        'builder.title': '할 일만 고르면, 바로 쓰는 프롬프트가 나옵니다.',
        'builder.sub': '업무 유형과 톤을 고르고 핵심 내용만 적으면, 역할·상황·규칙·출력 형식·마무리 점검까지 갖춘 프롬프트가 조립됩니다. 그대로 복사해 ChatGPT·Claude·Gemini·Copilot에 붙여 넣으세요.',
        'builder.typeLabel': '1 · 업무 유형',
        'builder.toneLabel': '2 · 톤',
        'builder.detailsLabel': '3 · 핵심 입력',
        'builder.sample': '예시 채우기',
        'builder.clear': '지우기',
        'builder.copy': '프롬프트 복사',
        'builder.copied': '복사됨 ✓',
        'builder.previewKicker': '복사해서 바로 붙여넣기',
        'builder.previewAria': '생성된 프롬프트',
        'builder.chars': '자',
        'builder.previewFoot': 'ChatGPT·Claude·Gemini·Copilot에서 그대로 사용. 입력한 내용은 이 페이지를 떠나지 않습니다.',
        'builder.tipsTitle': '왜 결과가 달라질까요',
        'builder.tip1': '역할과 상황을 먼저 못 박아, AI가 추측 대신 전문가처럼 답합니다.',
        'builder.tip2': '반드시 포함할 것과 하지 말 것을 적어, 지어낸 수치·상투적 표현·다른 형식을 막습니다.',
        'builder.tip3': '마지막에 스스로 점검하는 단계를 넣어, 한 번에 쓸 수 있는 초안이 나옵니다.',
        'support.title': '가입 없이, 계속 무료.',
        'support.text': '이 도구가 시간을 아껴 주었다면, 커피 한 잔으로 응원해 주세요.',
        'support.cta': '☕ Ko-fi로 응원하기',
        'weekly.kicker': '02 — 주간 집중 체크리스트',
        'weekly.title': '한 장에, 하나의 목표. <em>차분한 한 주.</em>',
        'weekly.sub': '이번 주 핵심 목표 1개, Top 3, 습관 5개를 적어 보세요. 입력하는 대로 이 브라우저에 자동 저장되고, A4 한 장으로 인쇄됩니다.',
        'weekly.actionsTitle': '이번 주 시트',
        'weekly.statGoal': '핵심 목표',
        'weekly.statTop3': 'Top 3',
        'weekly.statHabits': '습관 체크',
        'weekly.saved': '자동 저장됨',
        'weekly.print': '🖨️ 인쇄 / PDF로 저장',
        'weekly.thisWeek': '이번 주로',
        'weekly.reset': '시트 비우기',
        'weekly.stepsTitle': '사용 순서',
        'weekly.step1': '날짜가 다르면 그 주의 월요일을 고르세요. 내용은 그대로 남습니다.',
        'weekly.step2': '핵심 목표 1개, Top 3, 습관을 적으세요(필요 없는 행은 비워 두어도 됩니다).',
        'weekly.step3': '인쇄·PDF 저장을 누르고, 완료한 항목은 미리 체크한 뒤 인쇄하세요.',
        'weekly.printTip': '인쇄 팁: A4 세로, 기본 여백. 브라우저의 머리글·바닥글을 끄면 가장 깔끔합니다.',
        'weekly.resetAsk': '이번 주 시트 내용을 모두 비울까요? 되돌릴 수 없습니다.',
        'weekly.toastReset': '시트를 비웠습니다.',
        'weekly.toastThisWeek': '이번 주로 날짜를 옮겼습니다. 내용은 유지됩니다.',
        'sheet.kicker': '주간 집중',
        'sheet.weekLabel': '이번 주',
        'sheet.weekAria': '주의 시작일(월요일)',
        'sheet.goalLabel': '이번 주 단 하나의 핵심 목표',
        'sheet.done': '달성',
        'sheet.top3Label': '꼭 해낼 Top 3',
        'sheet.top3Aria': '{n}순위',
        'sheet.habitsLabel': '매일 습관 트래커',
        'sheet.habitAria': '습관 {n}',
        'sheet.habitColumn': '습관',
        'sheet.habitPh': '습관',
        'sheet.habitPh1': '예: 운동 20분',
        'sheet.memoLabel': '금요일 한 줄 회고 메모',
        'sheet.memoPh': '잘된 것 하나, 다음 주에 바꿀 것 하나',
        'sheet.goalPh': '예: 3분기 보고서 초안을 목요일까지 팀장님께 공유한다',
        'sheet.foot': '주간 집중 체크리스트',
        'res.kicker': '03 — 더 이어 가기',
        'res.title': '무료로 시작하고, 더 필요하면 <em>가볍게 업그레이드.</em>',
        'res.sub': '아래는 모두 냉수 스튜디오의 같은 선반에 있는 것들입니다. 무료 노션 템플릿과 샘플, LAUNCH50으로 50% 할인되는 디지털 가이드(아래 링크에 자동 적용), 아마존 판매 중인 책 2종, 크몽에서 판매 중인 서비스 4건, 그리고 NaengsuStudio Etsy 숍.',
        'res.freeTitle': '무료로 시작하기',
        'res.paidTitle': '디지털 가이드·팩',
        'res.paidPill': '50% 할인',
        'res.booksTitle': '책 · 판매 중인 서비스',
        'res.amazonHead': '판매 중 · 2',
        'res.amazonSub': 'Kindle 전자책 · 페이퍼백',
        'res.kmongHead': '판매 중 · 4',
        'res.kmongSub': '한국어 서비스 · 시작가',
        'res.kmongNote': '크몽 가격은 시작가이며, 결제 시 4.5% 수수료(부가세 포함)가 더해집니다.',
        'res.viewAmazon': 'Amazon에서 보기',
        'res.viewKmong': '크몽에서 보기',
        'res.etsyHead': '판매 중 · 7',
        'res.etsySub': '인쇄용 PDF 플래너 & 디지털 팩 — Share & Save 링크',
        'res.viewEtsy': 'Etsy에서 보기',
        'res.etsyNote': '같은 숍에 더 많은 플래너와 스티커 팩이 있습니다.',
        'res.viewEtsyShop': 'Etsy 숍 방문하기',
        'free1.badge': '노션 · 무료',
        'free1.title': '2027 주간 운영 OS — 한국어 Lite',
        'free1.desc': '1페이지 주간 OS와 AI 프롬프트 3종. 노션에 복제해 바로 쓰는 한국어 맛보기.',
        'free1.cta': '노션으로 복제하기',
        'free2.badge': '노션 · 무료(영문)',
        'free2.title': '2027 Meeting, Report & AI Prompt OS',
        'free2.desc': '회의록·보고서·프롬프트 템플릿을 담은 영문 노션 워크스페이스.',
        'free2.cta': '노션으로 복제하기',
        'free3.badge': '검로드 · $0+',
        'free3.title': '무료 스타터 킷 · 10쪽',
        'free3.desc': '플래너와 프롬프트 팩의 맛보기 샘플. $0+로 받아 가세요.',
        'free3.cta': '무료로 받기',
        'paid.bundleBadge': '가장 알뜰 · 6종 전체',
        'paid.bundleSub': '$63 상당 → LAUNCH50 적용 시 $19.50',
        'paid.bundleDesc': '미니멀 플래너, AI 프롬프트 30선, 세컨드 브레인 OS, Executive 프롬프트북, 카와이 플래너 2종까지 — ZIP 하나로 즉시 다운로드.',
        'paid.bundleCta': '번들 받기',
        'paid.autoShort': '결제 시 자동 적용',
        'paid.p30Sub': '38페이지 PDF + 마크다운 · 영문',
        'paid.p30Desc': '이메일·회의·보고·기획을 위한 6개 분야 × 5개 프롬프트. 이 도구에 쓰인 6단계 프롬프트 구조가 담겨 있습니다.',
        'paid.execSub': '60페이지 PDF + 마크다운 + CSV · 영문',
        'paid.execDesc': '보고서·제안서·전략·회의를 위한 임원급 프롬프트 50선.',
        'paid.planSub': '30페이지 A4·아이패드 PDF · 인쇄용',
        'paid.planDesc': '월간·주간·일간 타임블록과 습관 트래커가 담긴 차분한 2027 플래너. 이 시트의 1년짜리 짝입니다.',
        'paid.auditSub': '16쪽 A4 PDF + CSV 템플릿 3종 · 영문',
        'paid.auditDesc': '16쪽 A4 가계 시스템: 연간 대시보드, 월 예산, 유지·다운그레이드·해지 판정을 내리는 구독 감사, 부업 수입 기록, CSV 템플릿 3종.',
        'paid.mosSub': '16쪽 A4 PDF + CSV 템플릿 3종 + AI 프롬프트 5종 · 영문',
        'paid.mosDesc': '16쪽 A4 회의 시스템: 30일 미팅 감사, 회의 비용 계산기, 타임박스 안건, 결정 로그, 3줄 요약, CSV 템플릿 3종.',
        'paid.get': '받기',
        'paid.allCta': '허브에서 전체 보기 →',
        'book.am1meta': '보고서·제안서·전략·회의를 위한 프롬프트 50선',
        'book.am2meta': '134쪽 · US Letter 8.5 × 11 · ASIN B0HX4LBDPH',
        'book.et4meta': '14쪽 · A4 · PDF + CSV 템플릿 3종',
        'book.k1meta': '시트 합치기·서식 통일·조건 행 추출 · .xlsm + 사용법',
        'book.k2meta': '입력 시트·요약 표·차트 · 폰에서도 입력',
        'book.k3meta': '#N/A·#VALUE! 원인 찾기 · VLOOKUP / XLOOKUP / SUMIFS',
        'book.k4meta': '커플·가족·반려동물 사진 → 선 그림 · PNG 2장',
        'band2.title': '위 도구는 모두 무료입니다. 가이드가 이 작업을 이어 갑니다.',
        'band2.sub': '한 번 결제, 즉시 다운로드. 아래 링크로는 LAUNCH50 50% 할인이 자동 적용됩니다.',
        'band2.cta': '허브에서 전체 보기 →',
        'footer.tagline': '차분한 2027 시스템과 실무 AI 워크플로 — 대한민국에서 만듭니다. 무료 마이크로 웹툴·노션 템플릿·플래너를 한곳에.',
        'footer.ai': '<strong>AI 활용 고지.</strong> 냉수 스튜디오의 도구·템플릿·글·이 페이지는 AI 비서(피클 AI 어시스턴트)의 도움으로 초안을 쓰고 편집했으며, 발행자가 방향과 검수를 맡았습니다.',
        'footer.privacy': '입력한 프롬프트와 체크리스트는 이 브라우저의 로컬 저장소에만 저장됩니다. 계정·서버·추적 없음.',
        'footer.made': '정성껏, 그리고 약간의 AI와 함께.',
        'toast.copied': '프롬프트를 복사했습니다. AI 채팅에 붙여넣으세요.',
        'toast.sample': '예시를 채웠습니다.',
        'toast.cleared': '지웠습니다.',
        'toast.copyFail': '복사하지 못했습니다. 프롬프트를 선택해 Ctrl+C를 누르세요.'
      },
      tones: {
        formal: { name: '정중·격식', hint: '정중하고 격식 있는 존댓말. 과장이나 감탄 표현 없이 신뢰감 있는 문장으로 씁니다.', directive: '정중하고 격식 있는 존댓말. 과장이나 감탄 표현 없이 신뢰감 있는 문장으로 씁니다.' },
        concise: { name: '간결·실무', hint: '결론부터 말하는 간결한 실무 문체. 한 문장은 40자 안팎, 군더더기와 중복 표현을 뺍니다.', directive: '결론부터 말하는 간결한 실무 문체. 한 문장은 40자 안팎, 군더더기와 중복 표현을 뺍니다.' },
        friendly: { name: '친근·협조', hint: '따뜻하고 협조적인 존댓말. 상대의 입장을 먼저 인정한 뒤 내 요청을 부드럽게 제시합니다.', directive: '따뜻하고 협조적인 존댓말. 상대의 입장을 먼저 인정한 뒤 내 요청을 부드럽게 제시합니다.' },
        firm: { name: '단호·명확', hint: '단호하고 명확한 문체. 핵심 요청과 기준을 한 문장씩 또렷하게 밝히고, 모호한 표현을 쓰지 않습니다.', directive: '단호하고 명확한 문체. 핵심 요청과 기준을 한 문장씩 또렷하게 밝히고, 모호한 표현을 쓰지 않습니다.' },
        persuasive: { name: '설득·주도', hint: '상대의 이득을 앞세워 설득하는 문체. 근거와 기대 효과를 함께 제시합니다.', directive: '상대의 이득을 앞세워 설득하는 문체. 근거와 기대 효과를 함께 제시합니다.' },
        neutral: { name: '중립·객관', hint: '감정을 배제한 중립적·객관적 문체. 사실과 판단을 구분해 씁니다.', directive: '감정을 배제한 중립적·객관적 문체. 사실과 판단을 구분해 씁니다.' }
      },
      types: {
        report: {
          name: '보고서',
          blurb: '현황·요약·의사결정 보고',
          role: '당신은 10년 넘게 임원 보고서를 써 온 기업 보고서 작성 코치입니다. 흩어진 사실을 의사결정이 가능한 명확한 보고서로 정리합니다.',
          fields: [
            { key: 'topic', label: '보고서 주제', ph: '예: 3분기 신제품 출시 지연 원인과 대응 방안' },
            { key: 'audience', label: '보고 대상', kind: 'select', options: [
              { value: 'exec', label: '임원진·경영진' },
              { value: 'team', label: '팀 내부' },
              { value: 'client', label: '고객·파트너사' },
              { value: 'investor', label: '투자자·외부 이해관계자' }
            ] },
            { key: 'data', label: '핵심 데이터·근거', kind: 'area', ph: '예: 출시 2주 지연. 원인은 부품 수급(70%)·검수 지연(30%). 추가 비용 약 1,200만 원.' },
            { key: 'decision', label: '독자가 내려야 할 결정·행동', ph: '예: 추가 예산 1,200만 원 승인' },
            { key: 'format', label: '출력 형식', kind: 'select', options: [
              { value: 'onepage', label: '1페이지 요약 보고서' },
              { value: 'email', label: '메일 본문형 보고' },
              { value: 'slides', label: '슬라이드 5장 개요' }
            ] }
          ],
          sample: {
            topic: '3분기 신제품 출시 지연 원인과 대응 방안',
            audience: 'exec',
            data: '출시 일정 2주 지연. 원인은 부품 수급 문제 70%, 검수 지연 30%. 추가 비용 약 1,200만 원 예상.',
            decision: '추가 예산 1,200만 원 승인',
            format: 'onepage'
          },
          task: '위 주제로 보고서 초안을 작성해 주세요. 제가 준 정보만 사용하고, 사실이나 수치를 지어내지 마세요.',
          rules: [
            '첫 문단 첫 문장에 핵심 메시지(결론)를 한 문장으로 씁니다.',
            '현황 → 원인 → 영향 → 대응안 → 요청 사항 순서로 씁니다.',
            '숫자는 제가 준 값만 사용하고, 빠진 값은 [확인 필요]로 표시합니다.',
            '추정이나 가정에는 [가정] 표시를 붙입니다.',
            '마지막에 독자가 결정해야 할 것을 한 줄로 정리합니다.'
          ],
          format: '마크다운. 제목 1개, 소제목 4개 이내, 분량은 800~1,000자. 도움이 될 때만 작은 표 1개를 넣습니다.',
          avoid: '근거 없는 수치 만들어내기, ‘최선을 다하겠습니다’ 같은 상투적 다짐, 결론 없는 사실 나열, 특정인 비난',
          check: '작성 후 맨 위에 바쁜 독자를 위한 ‘30초 요약’ 불릿 3개를 붙이고, 보고할 때 쓸 수 있는 첫 문장 한 줄을 제안해 주세요.'
        },
        minutes: {
          name: '회의록',
          blurb: '안건·결정·후속 할 일',
          role: '당신은 오랫동안 임원 회의록을 작성해 온 뛰어난 비서입니다. 논의·결정·할 일을 정확하게 구분해 정리합니다.',
          fields: [
            { key: 'meeting', label: '회의명·일시', ph: '예: 주간 제품 회의 · 2026-12-22 10:00' },
            { key: 'attendees', label: '참석자', ph: '예: 지호(기획), 민아(디자인), 태윤(개발)' },
            { key: 'discussed', label: '안건·주요 논의 내용', kind: 'area', ph: '예: 출시일, QA 범위, 가격 발표 시점…' },
            { key: 'decisions', label: '결정된 사항', kind: 'area', ph: '예: 출시일 1월 12일로 연기, 가격 발표는 일주일 전' },
            { key: 'todos', label: '후속 할 일 (담당·마감)', kind: 'area', ph: '예: 민아 — 문구 확정 (12/26) · 태윤 — QA 범위 (12/24)' }
          ],
          sample: {
            meeting: '주간 제품 회의 · 2026-12-22 10:00',
            attendees: '지호(기획), 민아(디자인), 태윤(개발)',
            discussed: '출시일 조정, QA 범위, 가격 발표 시점을 논의함. 다음 주 QA 인력이 2명 부족.',
            decisions: '출시일을 1월 12일로 연기. 가격 발표는 출시 일주일 전.',
            todos: '민아 — 최종 문구 확정 (12/26)\n태윤 — QA 범위 정리 (12/24)\n지호 — 일정 공유 메일 발송 (12/23)'
          },
          task: '제 회의 메모를 깔끔한 회의록으로 정리해 주세요. 메모에 없는 발언이나 결정은 지어내지 마세요.',
          rules: [
            '맨 위에 회의 목적과 결론을 한 줄로 씁니다.',
            '안건별로 ‘논의 → 결정 → 할 일’을 구분해 정리합니다.',
            '모든 할 일은 표로 정리합니다: 할 일 | 담당 | 마감.',
            '결정되지 않은 안건은 ‘보류’로 표시하고, 다음에 확인할 것을 적습니다.',
            '제가 적지 않은 발언을 특정 참석자의 말로 쓰지 않습니다.'
          ],
          format: '마크다운. 헤더에 회의명·일시·참석자. 본문 500~700자 + 할 일 표.',
          avoid: '발언자 의도 추측, 결정과 논의를 섞어 쓰기, 제가 적지 않은 담당자 임의 지정',
          check: '작성 후, 회의에 참석하지 않은 동료가 1분 안에 상황을 파악할 수 있는지 점검해 주세요. 빠진 담당자·마감은 [미정]으로 남깁니다.'
        },
        email: {
          name: '이메일',
          blurb: '요청·업데이트·공지·사과',
          role: '당신은 답장을 잘 받아내는 직장 이메일 커뮤니케이션 코치입니다. 상대 입장을 먼저 헤아리면서 짧고 분명하게 씁니다.',
          fields: [
            { key: 'recipient', label: '수신자·관계', ph: '예: 박 과장님, 거래처 프로젝트 담당자 (매달 협업)' },
            { key: 'purpose', label: '이메일 목적', kind: 'select', options: [
              { value: 'request', label: '요청 — 답이나 행동이 필요' },
              { value: 'update', label: '회신·업데이트 — 진행 상황 공유' },
              { value: 'notice', label: '공지 — 일정·변경 안내' },
              { value: 'apology', label: '사과 — 문제 설명·재발 방지' },
              { value: 'intro', label: '첫 연락·소개' }
            ] },
            { key: 'content', label: '전달할 핵심 내용', kind: 'area', ph: '예: 납기 일정이 12월 28일로 변경, 12월 24일까지 최종 사양 승인 필요.' },
            { key: 'action', label: '원하는 후속 행동·마감', ph: '예: 12월 24일(목) 오후 5시까지 승인 회신' },
            { key: 'extra', label: '꼭 지킬 것·피할 것 (선택)', ph: '예: 사내 비용 문제는 언급하지 않기, 첨부 파일명 포함' }
          ],
          sample: {
            recipient: '박 과장님, 거래처 프로젝트 담당자 (매달 협업)',
            purpose: 'notice',
            content: '납기 일정이 12월 28일로 변경됐습니다. 최종 사양 승인이 12월 24일까지 필요합니다.',
            action: '12월 24일(목) 오후 5시까지 최종 사양 승인 회신',
            extra: '사내 비용 문제는 언급하지 말 것'
          },
          task: '아래 내용으로 제가 고른 톤의 이메일을 써 주세요. 제가 적은 사실과 날짜는 그대로 유지해 주세요.',
          rules: [
            '제목은 30자 이내로, 용건이 드러나게 씁니다.',
            '1문단: 용건, 2문단: 배경과 근거, 마지막 문단: 요청과 마감.',
            '이름·날짜·숫자는 제가 적은 그대로 쓰고, 새로운 약속이나 날짜를 더하지 않습니다.',
            '상대가 답하기 쉽게 ‘네/아니오’ 또는 선택지 형태로 요청합니다.',
            '서명은 [이름]으로 둡니다.'
          ],
          format: '마크다운 서식 없이 그대로 복사할 수 있는 일반 텍스트. 제목 1줄 + 본문 3~4문단(250~350자) + 서명.',
          avoid: '과한 사과·변명, 감정적 표현, 제가 말하지 않은 약속·날짜, 용건보다 긴 배경 설명',
          check: '마치기 전에 ‘보내기 전 확인’으로 제가 확인할 점을 2개 이내로 짚어 주세요.'
        },
        proposal: {
          name: '기획안',
          blurb: '결과로 이어지는 1페이지 계획',
          role: '당신은 전략 컨설턴트이자 기획서 작성자입니다. 거친 아이디어를 문제·성과·트레이드오프 중심의 의사결정 가능한 기획안으로 바꿉니다.',
          fields: [
            { key: 'subject', label: '기획안 제목·주제', ph: '예: 2027 팀 지식 위키를 노션으로 통합' },
            { key: 'problem', label: '배경·해결하려는 문제', kind: 'area', ph: '예: 신규 입사자 온보딩에 3주 소요. 문서가 4개 도구에 흩어져 있음.' },
            { key: 'goal', label: '목표 (가능하면 숫자 포함)', ph: '예: 온보딩 1주로 단축, 반복 질문 50% 감소' },
            { key: 'audience', label: '대상·의사결정자', ph: '예: 팀장(결정권자)과 팀원 12명' },
            { key: 'constraints', label: '기간·예산·인력 등 제약', ph: '예: 6주, 예산 300만 원, 파트타임 담당자 1명' },
            { key: 'edge', label: '차별점·핵심 아이디어', ph: '예: 이미 쓰는 도구를 재활용, 추가 소프트웨어 구매 없음' }
          ],
          sample: {
            subject: '2027 팀 지식 위키를 노션으로 통합',
            problem: '신규 입사자 온보딩에 3주가 걸리고 문서가 4개 도구에 흩어져 있음.',
            goal: '온보딩 1주로 단축, 반복 질문 50% 감소',
            audience: '팀장(결정권자)과 팀원 12명',
            constraints: '6주, 예산 300만 원, 파트타임 담당자 1명',
            edge: '이미 쓰는 도구 재활용, 추가 소프트웨어 구매 없음'
          },
          task: '제가 준 정보만 사용해 간결한 기획안 초안을 작성해 주세요. 구체적이고 의사결정 중심으로 써 주세요.',
          rules: [
            '맨 위에 한 줄로 요약되는 ‘한 문장 컨셉’을 먼저 씁니다.',
            '문제 → 목표 → 해결 아이디어 → 실행 계획 → 기대 효과 → 리스크·대비 순서로 씁니다.',
            '실행 계획은 표로 정리합니다: 단계 | 기간 | 담당(역할).',
            'KPI·예산은 제 숫자를 쓰고, 빠진 값은 [가정]으로 표시합니다.',
            '기대 효과는 정량 1개, 정성 1개 이상 제시합니다.'
          ],
          format: '마크다운. 제목 1개 + 소제목 6개 이내, 1,200~1,600자. 실행 계획 표 1개, 리스크 3개 이내.',
          avoid: '추상적 슬로건 나열, 근거 없는 시장 수치, 실행 주체가 불명확한 계획',
          check: '마지막에 의사결정자가 바로 예/아니오로 답할 수 있는 질문 3개를 붙여 주세요.'
        },
        decline: {
          name: '거절 메일',
          blurb: '분명하게 거절하고 관계는 지키기',
          role: '당신은 정중하게 거절하는 데 능숙한 베테랑 관리자입니다. 관계는 지키되, 희망 고문 없이 분명하게 거절합니다.',
          fields: [
            { key: 'recipient', label: '수신자·관계', ph: '예: 최 대표님, 지난주 제휴를 제안한 거래처' },
            { key: 'request', label: '거절할 요청·제안', ph: '예: 1분기 공동 마케팅 제휴' },
            { key: 'reason', label: '거절 이유 (공유 가능한 범위)', ph: '예: 상반기 예산이 확정돼 있고 4월 전까지 팀 여력이 없음' },
            { key: 'alternative', label: '대안·다음 단계 (선택)', ph: '예: 2분기에 다시 논의, 3월에 짧은 소개 미팅만 수락' }
          ],
          sample: {
            recipient: '최 대표님, 지난주 제휴를 제안한 거래처',
            request: '1분기 공동 마케팅 제휴',
            reason: '상반기 예산이 확정돼 있고 4월 전까지 팀 여력이 없음.',
            alternative: '2분기에 다시 논의하고, 3월에 짧은 소개 미팅만 진행'
          },
          task: '정중하지만 분명한 거절 이메일을 써 주세요. 상대가 ‘혹시 될지도 모른다’고 오해할 여지를 남기지 않아야 합니다.',
          rules: [
            '첫 문장에서 감사와 함께 결정(거절)을 분명히 밝힙니다.',
            '이유는 차분한 1~2문장으로 간결하게 쓰고, 사과를 반복하지 않습니다.',
            '관계를 지킬 대안이나 다음 단계를 1개 이상 제시합니다(제가 준 경우).',
            '제가 적지 않은 약속은 하지 않고, ‘검토해 보겠습니다’처럼 흐리는 표현은 쓰지 않습니다.',
            '상대방이나 회사 탓으로 읽히는 표현을 피합니다.'
          ],
          format: '일반 텍스트. 제목 1줄 + 3문단(250~350자) + 서명. 마크다운 없음.',
          avoid: '‘아마’, ‘나중에 다시’처럼 거절을 흐리는 표현, 반복 사과, 감정적 변명',
          check: '마치기 전에 사실·관계·대안 세 가지 관점에서 한 줄씩 점검해 주세요.'
        },
        excel: {
          name: '엑셀 수식',
          blurb: '내 시트에 맞는 수식과 풀이',
          role: '당신은 엑셀·구글 시트 고수이자 친절한 해설가입니다. 복잡한 시트를 다뤄 온 경험으로 실제로 작동하는 수식을 씁니다.',
          fields: [
            { key: 'tool', label: '사용 프로그램·버전', kind: 'select', options: [
              { value: 'excel365', label: 'Microsoft Excel 365' },
              { value: 'excel2019', label: 'Excel 2019 이하' },
              { value: 'sheets', label: 'Google Sheets' }
            ] },
            { key: 'data', label: '데이터 구조 설명', kind: 'area', ph: '예: ‘주문’ 시트 — A 주문일, B 고객명, C 지역, D 금액(2~500행), 1행은 헤더' },
            { key: 'goal', label: '원하는 계산·조건', ph: '예: 12월 ‘서울’ 지역 합계와 10만 원 초과 주문 건수' },
            { key: 'edge', label: '예외 조건 (선택)', ph: '예: 빈칸과 #N/A는 무시, 헤더에 공백이 있을 수 있음' }
          ],
          sample: {
            tool: 'excel365',
            data: '‘주문’ 시트 — A 주문일, B 고객명, C 지역, D 금액(2~500행), 1행은 헤더',
            goal: '12월 ‘서울’ 지역 합계와 10만 원 초과 주문 건수',
            edge: '빈칸과 #N/A는 무시'
          },
          task: '제가 원하는 계산을 하는 수식을 써 주세요. 제가 설명한 열과 범위만 사용해 주세요.',
          rules: [
            '먼저 바로 붙여넣을 수 있는 수식 1개를 코드블록으로 제시합니다.',
            '제가 설명한 열 이름과 범위만 사용합니다(예: A2:A500).',
            '수식의 각 부분을 한 줄씩 풀이합니다.',
            '따로 말하지 않았다면 빈칸과 오류 처리(IFERROR 등)를 포함합니다.',
            '예시 표를 만들고, 한 행에 대한 기대 결과값을 직접 계산해 보여 줍니다.',
            '수식이 길면 LET 또는 보조 열을 쓰는 대안도 함께 제시합니다.'
          ],
          format: '① 바로 쓰는 수식(코드블록) ② 수식 설명 ③ 예시 결과 ④ 응용 팁 1개. 400~600자 + 작은 표 1개.',
          avoid: '제 버전에 없는 함수 사용, 셀 범위를 임의로 바꾸기, 설명 없이 수식만 제시',
          check: '제 데이터 구조에 맞게 열 이름·범위를 바꿔 쓸 곳을 [ ]로 표시해 주세요. 제 버전에서 지원되지 않는 함수가 있으면 대체 수식도 함께 적어 주세요.'
        }
      }
    }
  };

  /* ============================================================
   *  State & storage
   * ============================================================ */
  var state = null;   // builder state
  var week = null;    // weekly sheet state
  var currentPrompt = '';
  var copyTimer = null, toastTimer = null;

  function safeGet(key) { try { return localStorage.getItem(key); } catch (e) { return null; } }
  function safeSet(key, val) { try { localStorage.setItem(key, val); } catch (e) {} }

  function detectLang() {
    try {
      var q = new URLSearchParams(location.search).get('lang');
      if (q === 'ko' || q === 'en') return q;
    } catch (e) {}
    var raw = safeGet(LS_BUILDER);
    if (raw) {
      try {
        var s = JSON.parse(raw);
        if (s && (s.lang === 'ko' || s.lang === 'en') && !(window.location.search.indexOf('lang=') >= 0)) return s.lang;
      } catch (e) {}
    }
    var nav = (navigator.language || navigator.userLanguage || 'en').toLowerCase();
    return nav.indexOf('ko') === 0 ? 'ko' : 'en';
  }

  function loadBuilder() {
    var fresh = { lang: detectLang(), type: 'report', tone: 'concise', fields: {} };
    TYPE_ORDER.forEach(function (k) { fresh.fields[k] = {}; });
    var raw = safeGet(LS_BUILDER);
    if (raw) {
      try {
        var s = JSON.parse(raw);
        if (s && typeof s === 'object') {
          if (s.type && TYPE_ORDER.indexOf(s.type) >= 0) fresh.type = s.type;
          if (s.tone && TONE_ORDER.indexOf(s.tone) >= 0) fresh.tone = s.tone;
          if (s.fields && typeof s.fields === 'object') {
            TYPE_ORDER.forEach(function (k) {
              if (s.fields[k] && typeof s.fields[k] === 'object') {
                fresh.fields[k] = Object.assign(fresh.fields[k], s.fields[k]);
              }
            });
          }
        }
      } catch (e) {}
    }
    return fresh;
  }
  function saveBuilder() { safeSet(LS_BUILDER, JSON.stringify(state)); }

  function pad2(n) { return n < 10 ? '0' + n : '' + n; }
  function toISO(d) { return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()); }
  function parseISO(s) { var p = String(s).split('-').map(Number); return new Date(p[0], p[1] - 1, p[2]); }
  function addDays(d, n) { var x = new Date(d.getFullYear(), d.getMonth(), d.getDate()); x.setDate(x.getDate() + n); return x; }
  function mondayOf(d) { var x = new Date(d.getFullYear(), d.getMonth(), d.getDate()); var wd = (x.getDay() + 6) % 7; x.setDate(x.getDate() - wd); return x; }
  function thisMondayISO() { return toISO(mondayOf(new Date())); }

  function emptyWeek() {
    var habits = [];
    for (var i = 0; i < 5; i++) habits.push({ name: '', days: [false, false, false, false, false, false, false] });
    return {
      weekStart: thisMondayISO(),
      goal: '', goalDone: false,
      top3: [{ text: '', done: false }, { text: '', done: false }, { text: '', done: false }],
      habits: habits,
      memo: ''
    };
  }

  function loadWeek() {
    var w = emptyWeek();
    var raw = safeGet(LS_WEEK);
    if (raw) {
      try {
        var s = JSON.parse(raw);
        if (s && typeof s === 'object') {
          if (typeof s.weekStart === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s.weekStart)) w.weekStart = s.weekStart;
          if (typeof s.goal === 'string') w.goal = s.goal.slice(0, 160);
          w.goalDone = !!s.goalDone;
          if (Array.isArray(s.top3)) {
            for (var i = 0; i < 3; i++) {
              var it = s.top3[i] || {};
              w.top3[i] = { text: typeof it.text === 'string' ? it.text.slice(0, 120) : '', done: !!it.done };
            }
          }
          if (Array.isArray(s.habits)) {
            for (var h = 0; h < 5; h++) {
              var hb = s.habits[h] || {};
              w.habits[h] = {
                name: typeof hb.name === 'string' ? hb.name.slice(0, 40) : '',
                days: [0, 1, 2, 3, 4, 5, 6].map(function (j) { return !!(hb.days && hb.days[j]); })
              };
            }
          }
          if (typeof s.memo === 'string') w.memo = s.memo.slice(0, 140);
        }
      } catch (e) {}
    }
    return w;
  }
  function saveWeek() { safeSet(LS_WEEK, JSON.stringify(week)); markSaved(); }

  /* ============================================================
   *  i18n
   * ============================================================ */
  function applyI18n() {
    var ui = DICT[state.lang].ui;
    document.documentElement.lang = state.lang;
    document.title = ui['meta.title'];
    var md = $('#metaDesc'); if (md) md.setAttribute('content', ui['meta.desc']);
    $$('[data-i18n]').forEach(function (el) {
      var k = el.getAttribute('data-i18n'); if (ui[k] != null) el.textContent = ui[k];
    });
    $$('[data-i18n-html]').forEach(function (el) {
      var k = el.getAttribute('data-i18n-html'); if (ui[k] != null) el.innerHTML = ui[k];
    });
    $$('[data-i18n-ph]').forEach(function (el) {
      var k = el.getAttribute('data-i18n-ph'); if (ui[k] != null) el.setAttribute('placeholder', ui[k]);
    });
    $$('[data-i18n-aria]').forEach(function (el) {
      var k = el.getAttribute('data-i18n-aria'); if (ui[k] != null) el.setAttribute('aria-label', ui[k]);
    });
    $$('.lang-toggle button').forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-lang') === state.lang ? 'true' : 'false');
    });
  }

  /* ============================================================
   *  Toast
   * ============================================================ */
  function toast(msg) {
    var el = $('#toast'); if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('show'); }, 2400);
  }

  /* ============================================================
   *  01 · Prompt builder
   * ============================================================ */
  function esc(s) { return String(s).replace(/&/g, '&').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }

  function selectLabel(field, value) {
    if (!field.options) return '';
    for (var i = 0; i < field.options.length; i++) if (field.options[i].value === value) return field.options[i].label;
    return '';
  }

  function buildPrompt() {
    var lang = state.lang, D = DICT[lang], def = D.types[state.type], tone = D.tones[state.tone];
    var vals = state.fields[state.type] || {};
    var L = [];
    function H(en, ko) { L.push('# ' + (lang === 'ko' ? ko : en)); }

    H('Role', '역할');
    L.push(def.role);
    L.push('');

    H('Context', '상황');
    def.fields.forEach(function (f) {
      var v = (vals[f.key] == null ? '' : String(vals[f.key])).trim();
      if (f.kind === 'select') v = selectLabel(f, vals[f.key]) || (lang === 'ko' ? '[선택 필요]' : '[pick one]');
      if (!v) v = lang === 'ko' ? '[' + f.label + ' 적기]' : '[add: ' + f.label + ']';
      v = v.replace(/\r?\n/g, '\n  ');
      L.push('- ' + f.label + ': ' + v);
    });
    L.push('');

    H('Task', '요청');
    L.push(def.task);
    L.push('');

    H('Must include', '반드시 포함할 것');
    def.rules.forEach(function (r) { L.push('- ' + r); });
    L.push('');

    H('Tone & style', '톤과 문체');
    L.push(tone.directive);
    L.push('');

    H('Output format', '출력 형식');
    L.push(def.format);
    L.push('');

    H('Avoid', '하지 말 것');
    L.push(def.avoid);
    L.push('');

    H('Final check', '마무리 점검');
    L.push(def.check);

    return L.join('\n');
  }

  function updatePreview() {
    var D = DICT[state.lang];
    var text = buildPrompt();
    currentPrompt = text;
    var out = $('#promptOut');
    out.innerHTML = text.split('\n').map(function (line) {
      if (!line.trim()) return '<span class="pf-line pf-gap"></span>';
      if (line.charAt(0) === '#') return '<span class="pf-line pf-h">' + esc(line) + '</span>';
      if (line.indexOf('- ') === 0) return '<span class="pf-line pf-li">' + esc(line.slice(2)) + '</span>';
      return '<span class="pf-line">' + esc(line) + '</span>';
    }).join('');
    $('#charCount').textContent = text.length.toLocaleString();
    $('#typeTag').textContent = D.types[state.type].name;
    $('#toneTag').textContent = D.tones[state.tone].name;
    $('#toneHint').textContent = D.tones[state.tone].hint;
  }

  function renderTypeTabs() {
    var D = DICT[state.lang], host = $('#typeTabs');
    host.innerHTML = '';
    TYPE_ORDER.forEach(function (key) {
      var def = D.types[key];
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'type-tab';
      b.dataset.type = key;
      b.setAttribute('aria-pressed', key === state.type ? 'true' : 'false');
      b.innerHTML = ICONS[key] + '<span class="type-name"></span><span class="type-blurb"></span>';
      b.querySelector('.type-name').textContent = def.name;
      b.querySelector('.type-blurb').textContent = def.blurb;
      b.addEventListener('click', function () { setType(key); });
      host.appendChild(b);
    });
  }

  function renderToneChips() {
    var D = DICT[state.lang], host = $('#toneChips');
    host.innerHTML = '';
    TONE_ORDER.forEach(function (key) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'tone-chip';
      b.dataset.tone = key;
      b.textContent = D.tones[key].name;
      b.setAttribute('aria-pressed', key === state.tone ? 'true' : 'false');
      b.addEventListener('click', function () { setTone(key); });
      host.appendChild(b);
    });
  }

  function setType(key) {
    if (state.type === key) return;
    state.type = key;
    saveBuilder();
    $$('#typeTabs .type-tab').forEach(function (b) {
      b.setAttribute('aria-pressed', b.dataset.type === key ? 'true' : 'false');
    });
    renderFields();
    updatePreview();
  }

  function setTone(key) {
    if (state.tone === key) return;
    state.tone = key;
    saveBuilder();
    $$('#toneChips .tone-chip').forEach(function (b) {
      b.setAttribute('aria-pressed', b.dataset.tone === key ? 'true' : 'false');
    });
    updatePreview();
  }

  function renderFields() {
    var D = DICT[state.lang], def = D.types[state.type], host = $('#fields');
    var vals = state.fields[state.type] || (state.fields[state.type] = {});
    host.innerHTML = '';

    def.fields.forEach(function (f) {
      var wrap = document.createElement('div');
      wrap.className = 'field' + (f.kind === 'area' ? ' wide' : '');
      var id = 'f-' + state.type + '-' + f.key;

      var label = document.createElement('label');
      label.className = 'field-label';
      label.setAttribute('for', id);
      label.textContent = f.label;
      wrap.appendChild(label);

      var ctl;
      if (f.kind === 'select') {
        ctl = document.createElement('select');
        f.options.forEach(function (o) {
          var op = document.createElement('option');
          op.value = o.value; op.textContent = o.label;
          ctl.appendChild(op);
        });
        var has = f.options.some(function (o) { return o.value === vals[f.key]; });
        ctl.value = has ? vals[f.key] : f.options[0].value;
        if (!has) vals[f.key] = ctl.value;
        ctl.addEventListener('change', function () { vals[f.key] = ctl.value; saveBuilder(); updatePreview(); });
      } else if (f.kind === 'area') {
        ctl = document.createElement('textarea');
        ctl.rows = 2;
        ctl.value = vals[f.key] || '';
        ctl.placeholder = f.ph || '';
        ctl.addEventListener('input', function () { vals[f.key] = ctl.value; saveBuilder(); updatePreview(); });
      } else {
        ctl = document.createElement('input');
        ctl.type = 'text';
        ctl.value = vals[f.key] || '';
        ctl.placeholder = f.ph || '';
        ctl.addEventListener('input', function () { vals[f.key] = ctl.value; saveBuilder(); updatePreview(); });
      }
      ctl.id = id; ctl.name = f.key;
      wrap.appendChild(ctl);
      host.appendChild(wrap);
    });
  }

  function fillSample() {
    var D = DICT[state.lang];
    var sample = D.types[state.type].sample || {};
    state.fields[state.type] = Object.assign({}, sample);
    saveBuilder();
    renderFields();
    updatePreview();
    toast(D.ui['toast.sample']);
  }

  function clearFields() {
    var D = DICT[state.lang];
    state.fields[state.type] = {};
    saveBuilder();
    renderFields();
    updatePreview();
    toast(D.ui['toast.cleared']);
  }

  function copyPrompt() {
    var D = DICT[state.lang];
    var label = $('#copyLabel');
    var done = function (ok) {
      if (ok) {
        label.textContent = DICT[state.lang].ui['builder.copied'];
        clearTimeout(copyTimer);
        copyTimer = setTimeout(function () {
          var lbl = $('#copyLabel');
          if (lbl) lbl.textContent = DICT[state.lang].ui['builder.copy'];
        }, 1800);
        toast(DICT[state.lang].ui['toast.copied']);
      } else {
        toast(DICT[state.lang].ui['toast.copyFail']);
      }
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(currentPrompt).then(function () { done(true); }, function () { legacyCopy(done); });
    } else {
      legacyCopy(done);
    }
  }
  function legacyCopy(done) {
    var ta = document.createElement('textarea');
    ta.value = currentPrompt;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed'; ta.style.top = '-1000px'; ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    done(ok);
  }

  function setLang(lang) {
    if (lang !== 'ko' && lang !== 'en') return;
    if (state.lang === lang) return;
    state.lang = lang;
    saveBuilder();
    applyI18n();
    renderTypeTabs();
    renderToneChips();
    renderFields();
    updatePreview();
    renderWeeklyAll();
    autosizeGoal();
  }

  /* ============================================================
   *  02 · Weekly focus sheet
   * ============================================================ */
  var MONTHS_EN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  function weekLabel(startISO) {
    var s = parseISO(startISO), e = addDays(s, 6), lang = state.lang;
    if (lang === 'ko') {
      var lk = function (d) { return d.getFullYear() + '년 ' + (d.getMonth() + 1) + '월 ' + d.getDate() + '일'; };
      if (s.getFullYear() === e.getFullYear()) {
        return s.getMonth() === e.getMonth()
          ? lk(s) + ' – ' + e.getDate() + '일'
          : lk(s) + ' – ' + (e.getMonth() + 1) + '월 ' + e.getDate() + '일';
      }
      return lk(s) + ' – ' + lk(e);
    }
    var le = function (d) { return MONTHS_EN[d.getMonth()] + ' ' + d.getDate(); };
    if (s.getFullYear() === e.getFullYear()) {
      return s.getMonth() === e.getMonth()
        ? le(s) + ' – ' + e.getDate() + ', ' + e.getFullYear()
        : le(s) + ' – ' + le(e) + ', ' + e.getFullYear();
    }
    return le(s) + ', ' + s.getFullYear() + ' – ' + le(e) + ', ' + e.getFullYear();
  }

  function renderWeekMeta() {
    var D = DICT[state.lang];
    var inp = $('#weekStart');
    inp.value = week.weekStart;
    inp.setAttribute('aria-label', D.ui['sheet.weekAria']);
    $('#weekRange').textContent = weekLabel(week.weekStart);
  }

  function renderTop3() {
    var D = DICT[state.lang], host = $('#top3List');
    host.innerHTML = '';
    for (var i = 0; i < 3; i++) {
      (function (i) {
        var li = document.createElement('li');
        li.className = 'top3-row' + (week.top3[i].done ? ' done' : '');

        var n = document.createElement('span');
        n.className = 'top3-n'; n.textContent = '0' + (i + 1); n.setAttribute('aria-hidden', 'true');

        var cb = document.createElement('input');
        cb.type = 'checkbox'; cb.className = 'box'; cb.checked = week.top3[i].done;
        cb.setAttribute('aria-label', D.ui['sheet.top3Aria'].replace('{n}', i + 1));
        cb.addEventListener('change', function () {
          week.top3[i].done = cb.checked;
          li.classList.toggle('done', cb.checked);
          saveWeek(); updateStats();
        });

        var tx = document.createElement('input');
        tx.type = 'text'; tx.className = 'top3-input'; tx.maxLength = 120;
        tx.value = week.top3[i].text;
        tx.placeholder = D.top3Ph[i] || '';
        tx.setAttribute('aria-label', D.ui['sheet.top3Aria'].replace('{n}', i + 1));
        tx.addEventListener('input', function () { week.top3[i].text = tx.value; saveWeek(); });

        li.appendChild(n); li.appendChild(cb); li.appendChild(tx);
        host.appendChild(li);
      })(i);
    }
  }

  function renderHabits() {
    var D = DICT[state.lang], host = $('#habitGrid');
    host.innerHTML = '';

    var head = document.createElement('div');
    head.className = 'hrow hhead';
    var h0 = document.createElement('span');
    h0.className = 'hhead-spacer'; h0.setAttribute('aria-hidden', 'true');
    head.appendChild(h0);
    for (var d0 = 0; d0 < 7; d0++) {
      var cell = document.createElement('div');
      cell.className = 'hday-head';
      var dw = document.createElement('span'); dw.className = 'dow'; dw.textContent = D.wdShort[d0];
      var dn = document.createElement('span'); dn.className = 'dnum'; dn.textContent = '';
      cell.appendChild(dw); cell.appendChild(dn);
      head.appendChild(cell);
    }
    host.appendChild(head);

    for (var i = 0; i < 5; i++) {
      (function (i) {
        var row = document.createElement('div');
        row.className = 'hrow';

        var nm = document.createElement('input');
        nm.type = 'text'; nm.className = 'habit-name'; nm.maxLength = 40;
        nm.value = week.habits[i].name;
        var fallback = D.ui['sheet.habitPh'] + ' ' + (i + 1);
        nm.placeholder = i === 0 ? D.ui['sheet.habitPh1'] : fallback;
        nm.setAttribute('aria-label', D.ui['sheet.habitAria'].replace('{n}', i + 1));

        var boxes = [];
        for (var d = 0; d < 7; d++) {
          (function (d) {
            var lab = document.createElement('label');
            lab.className = 'hcell';
            var cb = document.createElement('input');
            cb.type = 'checkbox'; cb.className = 'box sm';
            cb.checked = week.habits[i].days[d];
            cb.setAttribute('aria-label', (week.habits[i].name || fallback) + ' · ' + D.wdLong[d]);
            cb.addEventListener('change', function () { week.habits[i].days[d] = cb.checked; saveWeek(); updateStats(); });
            lab.appendChild(cb);
            row.appendChild(lab);
            boxes.push(cb);
          })(d);
        }

        nm.addEventListener('input', function () {
          week.habits[i].name = nm.value;
          saveWeek();
          for (var k = 0; k < 7; k++) {
            boxes[k].setAttribute('aria-label', (nm.value || fallback) + ' · ' + D.wdLong[k]);
          }
        });

        row.insertBefore(nm, row.firstChild);
        host.appendChild(row);
      })(i);
    }
  }

  function fillHabitDates() {
    var start = parseISO(week.weekStart);
    var heads = $$('#habitGrid .hday-head .dnum');
    heads.forEach(function (el, i) { el.textContent = String(addDays(start, i).getDate()); });
  }

  function renderWeeklyAll() {
    $('#goal').value = week.goal;
    $('#goalDone').checked = week.goalDone;
    $('#memo').value = week.memo;
    renderWeekMeta();
    renderTop3();
    renderHabits();
    fillHabitDates();
    updateStats();
  }

  function updateStats() {
    $('#statGoal').textContent = (week.goalDone ? 1 : 0) + '/1';
    var t3 = week.top3.filter(function (x) { return x.done; }).length;
    $('#statTop3').textContent = t3 + '/3';
    var hc = 0;
    week.habits.forEach(function (h) { h.days.forEach(function (d) { if (d) hc++; }); });
    $('#statHabits').textContent = String(hc);
  }

  function markSaved() {
    var D = DICT[state.lang];
    var d = new Date();
    var el = $('#saveNoteText');
    if (el) el.textContent = D.ui['weekly.saved'] + ' · ' + pad2(d.getHours()) + ':' + pad2(d.getMinutes());
  }

  function autosizeGoal() {
    var el = $('#goal'); if (!el) return;
    el.style.height = 'auto';
    el.style.height = Math.max(el.scrollHeight, 52) + 'px';
  }

  function resetWeek() {
    var D = DICT[state.lang];
    if (!window.confirm(D.ui['weekly.resetAsk'])) return;
    week = emptyWeek();
    saveWeek();
    renderWeeklyAll();
    autosizeGoal();
    toast(D.ui['weekly.toastReset']);
  }

  function goThisWeek() {
    week.weekStart = thisMondayISO();
    saveWeek();
    renderWeeklyAll();
    autosizeGoal();
    toast(DICT[state.lang].ui['weekly.toastThisWeek']);
  }

  /* ============================================================
   *  Init & events
   * ============================================================ */
  function init() {
    state = loadBuilder();
    week = loadWeek();

    applyI18n();
    renderTypeTabs();
    renderToneChips();
    renderFields();
    updatePreview();
    renderWeeklyAll();
    autosizeGoal();

    var goalEl = $('#goal');
    goalEl.addEventListener('input', function () {
      week.goal = goalEl.value; saveWeek(); autosizeGoal();
    });
    $('#goalDone').addEventListener('change', function (e) {
      week.goalDone = e.target.checked; saveWeek(); updateStats();
    });
    var memoEl = $('#memo');
    memoEl.addEventListener('input', function () { week.memo = memoEl.value; saveWeek(); });

    var weekStartEl = $('#weekStart');
    weekStartEl.addEventListener('change', function () {
      if (/^\d{4}-\d{2}-\d{2}$/.test(weekStartEl.value)) {
        week.weekStart = weekStartEl.value;
        saveWeek();
        renderWeekMeta();
        renderHabits();
        fillHabitDates();
      }
    });

    $('#sampleBtn').addEventListener('click', fillSample);
    $('#clearBtn').addEventListener('click', clearFields);
    $('#copyBtn').addEventListener('click', copyPrompt);
    $('#printBtn').addEventListener('click', function () { window.print(); });
    $('#resetWeekBtn').addEventListener('click', resetWeek);
    $('#thisWeekBtn').addEventListener('click', goThisWeek);
    $$('.lang-toggle button').forEach(function (b) {
      b.addEventListener('click', function () { setLang(b.getAttribute('data-lang')); });
    });

    window.addEventListener('beforeprint', autosizeGoal);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
