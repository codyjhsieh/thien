// thien — job board data
// Generated from InterviewPrep tracker. Refresh via scripts/refresh-companies.py.
// Contains the COMPANIES + COMPANY_DOMAINS + COMPANIES_VERIFIED_AT constants
// only; other data structures (games, quizzes, flashcards, curriculum) are
// stripped since the job board doesn't use them.

/* ---------- COMPANIES ----------
 * NYC-hiring board: companies with $5M+ disclosed VC/accelerator funding
 * that have at least one ACTIVE engineering posting located in New York
 * (HQ doesn't have to be NYC — only the posting). Verified 2026-07-24
 * against each company's live Ashby / Greenhouse public ATS JSON.
 * URLs link directly to the posting (not aggregators).
 *
 * To refresh: run `python3 scripts/refresh-companies.py` from the repo
 * root. The script re-probes every candidate ATS, filters for live NYC
 * engineering postings, and rewrites this block in place.
 *
 * Schema: { id, name, vertical, sub, stage, raised, lead, badges[],
 *           totalRoles, notes, jobs[{ title, url, level }] }
 *  - totalRoles == jobs.length (full set; the card slices to 3 for preview).
 *  - jobs are sorted: founding > senior > mid.
 */
const COMPANIES_VERIFIED_AT = '2026-12-23';
const COMPANIES = [
  { id:"anthropic", name:"Anthropic", vertical:"ai",
    sub:"Claude \u2014 AI safety lab",
    stage:"Series F", raised:"$18B+", lead:"Amazon",
    badges:["Amazon","Google","Spark"],
    totalRoles:29,
    notes:"Heavy values screen; expect ethical-dilemma and downside-risk questions. Applied-AI eng roles are FDE-flavored.",
    jobs:[
      { title:"Safeguards Enforcement Analyst, Access Controls & Identity", url:"https://job-boards.greenhouse.io/anthropic/jobs/5319626008", level:"mid", added:"2026-08-26", posted:"2026-08-21" },
      { title:"Safeguards Enforcement Analyst, Cyber Harm", url:"https://job-boards.greenhouse.io/anthropic/jobs/5311159008", level:"mid", added:"2026-08-26", posted:"2026-08-21" },
      { title:"Procurement Operations Business Partner, R&D Operations", url:"https://job-boards.greenhouse.io/anthropic/jobs/5357933008", level:"mid", added:"2026-09-05", posted:"2026-09-04" },
      { title:"Business Systems Analyst, New Product Introduction", url:"https://job-boards.greenhouse.io/anthropic/jobs/5416829008", level:"mid", added:"2026-09-19", posted:"2026-09-08", pay:{"min":270000,"max":315000,"interval":"year"}, paySource:"posted" },
      { title:"Strategy & Operations, Office of the CCO", url:"https://job-boards.greenhouse.io/anthropic/jobs/5432995008", level:"mid", added:"2026-09-24", posted:"2026-09-23", pay:{"min":190000,"max":270000,"interval":"year"}, paySource:"posted", years:4 },
      { title:"Marketing Analytics Lead, Enterprise Marketing", url:"https://job-boards.greenhouse.io/anthropic/jobs/5434145008", level:"mid", added:"2026-09-26", posted:"2026-09-25", pay:{"min":255000,"max":320000,"interval":"year"}, paySource:"posted" },
      { title:"Analyst Relations Lead, Enterprise Marketing", url:"https://job-boards.greenhouse.io/anthropic/jobs/5497045008", level:"mid", added:"2026-12-09", posted:"2026-12-01", pay:{"min":400000,"max":400000,"interval":"year"}, paySource:"posted", years:10 },
      { title:"Compute Capacity Strategy & Operations", url:"https://job-boards.greenhouse.io/anthropic/jobs/5485582008", level:"mid", added:"2026-12-09", posted:"2026-12-01", pay:{"min":290000,"max":320000,"interval":"year"}, paySource:"posted", years:8 },
      { title:"Enforcement Analyst, Agentic Alignment", url:"https://job-boards.greenhouse.io/anthropic/jobs/5462893008", level:"mid", added:"2026-12-09", posted:"2026-12-01", pay:{"min":245000,"max":285000,"interval":"year"}, paySource:"posted" },
      { title:"GTM Strategy & Operations - Strategic Planning", url:"https://job-boards.greenhouse.io/anthropic/jobs/5481842008", level:"mid", added:"2026-12-09", posted:"2026-12-01", pay:{"min":190000,"max":270000,"interval":"year"}, paySource:"posted" },
      { title:"GTM Strategy & Operations Business Partner", url:"https://job-boards.greenhouse.io/anthropic/jobs/5485591008", level:"mid", added:"2026-12-09", posted:"2026-12-01", pay:{"min":270000,"max":310000,"interval":"year"}, paySource:"posted", years:10 },
      { title:"GTM Support & Automation Analyst", url:"https://job-boards.greenhouse.io/anthropic/jobs/5448733008", level:"mid", added:"2026-12-09", posted:"2026-12-08", pay:{"min":270000,"max":315000,"interval":"year"}, paySource:"posted" },
      { title:"Partnership Strategy & Operations, Reseller Partnerships", url:"https://job-boards.greenhouse.io/anthropic/jobs/5497274008", level:"mid", added:"2026-12-09", posted:"2026-12-01", pay:{"min":270000,"max":310000,"interval":"year"}, paySource:"posted" },
      { title:"Safeguards Enforcement Analyst, CBRNE Evaluations", url:"https://job-boards.greenhouse.io/anthropic/jobs/5498583008", level:"mid", added:"2026-12-09", posted:"2026-12-03", pay:{"min":245000,"max":285000,"interval":"year"}, paySource:"posted" },
      { title:"Safeguards Enforcement Analyst, Child Safety Evaluations", url:"https://job-boards.greenhouse.io/anthropic/jobs/5498587008", level:"mid", added:"2026-12-09", posted:"2026-12-04", pay:{"min":245000,"max":285000,"interval":"year"}, paySource:"posted" },
      { title:"Safeguards Enforcement Analyst, Elections", url:"https://job-boards.greenhouse.io/anthropic/jobs/5503213008", level:"mid", added:"2026-12-09", posted:"2026-12-04", pay:{"min":245000,"max":285000,"interval":"year"}, paySource:"posted" },
      { title:"Safeguards Enforcement Analyst, Integrity & Authenticity Evaluations", url:"https://job-boards.greenhouse.io/anthropic/jobs/5498585008", level:"mid", added:"2026-12-09", posted:"2026-12-03", pay:{"min":245000,"max":285000,"interval":"year"}, paySource:"posted" },
      { title:"Safeguards Enforcement Analyst, Targeting, Tracking & Surveillance", url:"https://job-boards.greenhouse.io/anthropic/jobs/5494145008", level:"mid", added:"2026-12-09", posted:"2026-12-01", pay:{"min":245000,"max":285000,"interval":"year"}, paySource:"posted" },
      { title:"Strategy & Operations Lead, Marketplace and Tech Partnerships", url:"https://job-boards.greenhouse.io/anthropic/jobs/5497273008", level:"mid", added:"2026-12-09", posted:"2026-12-01", pay:{"min":270000,"max":310000,"interval":"year"}, paySource:"posted" },
      { title:"Safeguards Enforcement Analyst, Conventional Weapons", url:"https://job-boards.greenhouse.io/anthropic/jobs/5503554008", level:"mid", added:"2026-12-10", posted:"2026-12-09", pay:{"min":245000,"max":285000,"interval":"year"}, paySource:"posted" },
      { title:"Discovery Operations Analyst", url:"https://job-boards.greenhouse.io/anthropic/jobs/5507727008", level:"mid", added:"2026-12-12", posted:"2026-12-11", pay:{"min":140000,"max":180000,"interval":"year"}, paySource:"posted", years:2 },
      { title:"Safeguards Enforcement Analyst, Geo Operations", url:"https://job-boards.greenhouse.io/anthropic/jobs/5506867008", level:"mid", added:"2026-12-12", posted:"2026-12-11", pay:{"min":245000,"max":285000,"interval":"year"}, paySource:"posted" },
      { title:"Workday Business Systems Analyst, PATT", url:"https://job-boards.greenhouse.io/anthropic/jobs/5509366008", level:"mid", added:"2026-12-15", posted:"2026-12-14" },
      { title:"Corporate Finance & Strategy, Equity FP&A", url:"https://job-boards.greenhouse.io/anthropic/jobs/5512232008", level:"mid", added:"2026-12-17", posted:"2026-12-16" },
      { title:"Sanctions Operations Analyst", url:"https://job-boards.greenhouse.io/anthropic/jobs/5515221008", level:"mid", added:"2026-12-22", posted:"2026-12-21", pay:{"min":170000,"max":240000,"interval":"year"}, paySource:"posted" },
      { title:"Safeguards Enforcement Analyst, Account Abuse", url:"https://job-boards.greenhouse.io/anthropic/jobs/5518026008", level:"mid", added:"2026-12-23", posted:"2026-12-22" },
      { title:"Safeguards Enforcement Analyst, Child Safety", url:"https://job-boards.greenhouse.io/anthropic/jobs/5518018008", level:"mid", added:"2026-12-23", posted:"2026-12-22" },
      { title:"Safeguards Enforcement Analyst, Cryptography", url:"https://job-boards.greenhouse.io/anthropic/jobs/5518008008", level:"mid", added:"2026-12-23", posted:"2026-12-22" },
      { title:"Safeguards Enforcement Analyst, Health", url:"https://job-boards.greenhouse.io/anthropic/jobs/5518016008", level:"mid", added:"2026-12-23", posted:"2026-12-22" }
    ] },
  { id:"rilla", name:"Rilla", vertical:"ai",
    sub:"AI for field-sales coaching",
    stage:"Series A", raised:"$24M", lead:"Sequoia",
    badges:["Sequoia"],
    totalRoles:1,
    notes:"Speech AI for outside sales. ASR, summarization, ranking.",
    jobs:[
      { title:"Business Operations", url:"https://jobs.ashbyhq.com/rilla/8ac44792-e79b-49cb-9c6e-18ddd6875fa8", level:"mid", added:"2026-08-26", posted:"2026-03-22" }
    ] },
  { id:"stripe", name:"Stripe", vertical:"fintech",
    sub:"Payments + financial infra",
    stage:"Late stage", raised:"$8.7B", lead:"Sequoia",
    badges:["Sequoia","a16z","General Catalyst"],
    totalRoles:6,
    notes:"Payments at planet scale. Distributed systems, idempotency, money.",
    jobs:[
      { title:"Accounts Receivable Analyst", url:"https://stripe.com/jobs/search?gh_jid=8375966", level:"mid", added:"2026-12-09", posted:"2026-11-19", years:8 },
      { title:"Finance & Strategy Analyst", url:"https://stripe.com/jobs/search?gh_jid=8397987", level:"mid", added:"2026-12-09", posted:"2026-11-25", years:5 },
      { title:"Marketing Strategy & Operations Business Partner, OCMO", url:"https://stripe.com/jobs/search?gh_jid=8329719", level:"mid", added:"2026-12-09", posted:"2026-12-02", years:10 },
      { title:"Marketing Strategy & Operations Lead, Global Demand, Campaigns, Field Marketing", url:"https://stripe.com/jobs/search?gh_jid=8384782", level:"mid", added:"2026-12-09", posted:"2026-11-19", years:10 },
      { title:"Product Strategy & Operations, Crypto S&O", url:"https://stripe.com/jobs/search?gh_jid=8421263", level:"mid", added:"2026-12-09", posted:"2026-11-27", pay:{"min":161637,"max":238700,"interval":"year"}, paySource:"posted" },
      { title:"Finance & Strategy Analyst, Crypto", url:"https://stripe.com/jobs/search?gh_jid=8477964", level:"mid", added:"2026-12-15", posted:"2026-12-14" }
    ] },
  { id:"ramp", name:"Ramp", vertical:"fintech",
    sub:"Corporate cards + finance ops",
    stage:"Series E", raised:"$1.3B", lead:"Founders Fund",
    badges:["Founders Fund","Sequoia","Stripe"],
    totalRoles:2,
    notes:"Ledger, fraud, integrations at scale. High autonomy bar.",
    jobs:[
      { title:"HRIS Analyst", url:"https://jobs.ashbyhq.com/ramp/a11f7720-f3a8-4e86-9cc6-562bb11420b2", level:"mid", added:"2026-09-19", posted:"2026-09-17", pay:{"min":110000,"max":155000,"interval":"year"}, paySource:"posted", years:3 },
      { title:"Product Operations Specialist | Procurement", url:"https://jobs.ashbyhq.com/ramp/871d2fc8-def8-4837-a9b0-7cc4fe126c2b", level:"mid", added:"2026-09-23", posted:"2026-09-23", pay:{"min":128000,"max":180000,"interval":"year"}, paySource:"posted" }
    ] },
  { id:"datadog", name:"Datadog", vertical:"devtools",
    sub:"Cloud monitoring (NASDAQ)",
    stage:"Public", raised:"$148M pre-IPO", lead:"Index",
    badges:["NASDAQ","Index","OpenView"],
    totalRoles:3,
    notes:"Public co. Time-series infra, alerting, observability depth.",
    jobs:[
      { title:"FP&A Analyst", url:"https://careers.datadoghq.com/detail/8204554/?gh_jid=8204554", level:"mid", added:"2026-09-23", posted:"2026-09-22", pay:{"min":99000,"max":132000,"interval":"year"}, paySource:"posted", years:2 },
      { title:"FP&A Analyst GTM", url:"https://careers.datadoghq.com/detail/8312438/?gh_jid=8312438", level:"mid", added:"2026-12-09", posted:"2026-11-05", pay:{"min":99000,"max":132000,"interval":"year"}, paySource:"posted", years:2 },
      { title:"Legal Operations Analyst", url:"https://careers.datadoghq.com/detail/8494463/?gh_jid=8494463", level:"mid", added:"2026-12-18", posted:"2026-12-17" }
    ] },
  { id:"oscar", name:"Oscar Health", vertical:"health",
    sub:"Tech-driven health insurance (NYSE)",
    stage:"Public", raised:"$1.6B pre-IPO", lead:"Founders Fund",
    badges:["NYSE","Founders Fund","General Catalyst"],
    totalRoles:2,
    notes:"Public co. Insurance platform with member-facing tech.",
    jobs:[
      { title:"Sr. Analyst, Actuarial - Reserving", url:"https://oscarhealth.com/careers/jobs?gh_jid=8281714", level:"mid", added:"2026-12-09", posted:"2026-12-01", pay:{"min":101844,"max":133670,"interval":"year"}, paySource:"posted", years:3 },
      { title:"Analyst, Risk Adjustment", url:"https://oscarhealth.com/careers/jobs?gh_jid=8303591", level:"mid", added:"2026-12-16", posted:"2026-12-15", pay:{"min":75348,"max":98894,"interval":"year"}, paySource:"posted" }
    ] },
  { id:"figma", name:"Figma", vertical:"saas",
    sub:"Collaborative design",
    stage:"Pre-IPO", raised:"$333M", lead:"Index",
    badges:["Index","Sequoia","Greylock"],
    totalRoles:2,
    notes:"Multiplayer collaboration at scale. CRDT, real-time infra, design tooling depth.",
    jobs:[
      { title:"Business Systems Analyst", url:"https://boards.greenhouse.io/figma/jobs/6215865004?gh_jid=6215865004", level:"mid", added:"2026-10-08", posted:"2026-10-07", pay:{"min":105000,"max":245000,"interval":"year"}, paySource:"posted", years:3 },
      { title:"Technical Operations & Insights Analyst", url:"https://boards.greenhouse.io/figma/jobs/6249978004?gh_jid=6249978004", level:"mid", added:"2026-12-09", posted:"2026-11-10", pay:{"min":140000,"max":245000,"interval":"year"}, paySource:"posted" }
    ] },
  { id:"justworks", name:"Justworks", vertical:"saas",
    sub:"HR / payroll / benefits",
    stage:"Late stage", raised:"$143M", lead:"Bain Capital",
    badges:["Bain","Index"],
    totalRoles:1,
    notes:"PEO platform. Multi-tenant, integrations with payroll + carriers.",
    jobs:[
      { title:"Financial Analyst", url:"https://boards.greenhouse.io/justworks/jobs/7980174?gh_jid=7980174", level:"mid", added:"2026-08-26", posted:"2026-08-03" }
    ] },
  { id:"kalshi", name:"Kalshi", vertical:"fintech",
    sub:"Regulated event-contracts exchange",
    stage:"Series C", raised:"$185M", lead:"Sequoia",
    badges:["Sequoia","Charles Schwab"],
    totalRoles:2,
    notes:"CFTC-regulated prediction market. Markets infra, compliance.",
    jobs:[
      { title:"Surveillance Analyst", url:"https://jobs.ashbyhq.com/kalshi/48ec9ba9-63cb-49c3-8471-ab9a638d9702", level:"mid", added:"2026-12-09", posted:"2026-11-25", years:0 },
      { title:"Trading Systems Analyst", url:"https://jobs.ashbyhq.com/kalshi/95c9e8d7-493b-4dcf-91b5-02e47732a626", level:"mid", added:"2026-12-09", posted:"2026-11-12", years:1 }
    ] },
  { id:"the-trade-desk", name:"The Trade Desk", vertical:"saas",
    sub:"DSP for digital advertising (NASDAQ)",
    stage:"Public", raised:"$26M pre-IPO", lead:"IA Ventures",
    badges:["NASDAQ","IA Ventures"],
    totalRoles:1,
    notes:"Public co. Real-time bidding + ad tech at scale.",
    jobs:[
      { title:"Financial Analyst, Product Finance", url:"https://job-boards.greenhouse.io/thetradedesk/jobs/5182494007", level:"mid", added:"2026-08-26", posted:"2026-07-23" }
    ] },
  { id:"lyft", name:"Lyft", vertical:"consumer",
    sub:"Rideshare + mobility (NASDAQ)",
    stage:"Public", raised:"$5B pre-IPO", lead:"Andreessen Horowitz",
    badges:["NASDAQ","a16z","Founders Fund"],
    totalRoles:1,
    notes:"Public co. Mobility platform \u2014 matching, payments, mapping.",
    jobs:[
      { title:"Analytics Lead, Growth Strategy & Analytics", url:"https://app.careerpuck.com/job-board/lyft/job/8948773002?gh_jid=8948773002", level:"mid", added:"2026-12-09", posted:"2026-11-17", years:5 }
    ] },
  { id:"jane-street", name:"Jane Street", vertical:"fintech",
    sub:"Quant trading firm",
    stage:"Private", raised:"Self-funded", lead:"Private",
    badges:["Private"],
    totalRoles:3,
    notes:"Quant trading. Strong on functional programming (OCaml), CS fundamentals.",
    jobs:[
      { title:"Fundamental Research Analyst", url:"https://www.janestreet.com/join-jane-street/apply/8347286002?gh_jid=8347286002", level:"mid", added:"2026-08-26", posted:"2026-08-25" },
      { title:"IT Logistics and Warehouse Specialist", url:"https://www.janestreet.com/join-jane-street/apply/8589762002?gh_jid=8589762002", level:"mid", added:"2026-08-26", posted:"2026-07-30" },
      { title:"Procurement Specialist, IT Hardware", url:"https://www.janestreet.com/join-jane-street/apply/7419820002?gh_jid=7419820002", level:"mid", added:"2026-08-26", posted:"2026-07-30" }
    ] },
  { id:"point72", name:"Point72", vertical:"fintech",
    sub:"Quant + multi-strat hedge fund",
    stage:"Private", raised:"Self-funded", lead:"Private",
    badges:["Private"],
    totalRoles:6,
    notes:"Steve Cohen's quant firm. Trading systems + ML + low-latency infra.",
    jobs:[
      { title:"Credit Research Analyst, Global Macro", url:"https://boards.greenhouse.io/point72/jobs/7605647002?gh_jid=7605647002", level:"mid", added:"2026-08-26", posted:"2026-08-21" },
      { title:"Sector Analyst, MI-Data", url:"https://boards.greenhouse.io/point72/jobs/7820104002?gh_jid=7820104002", level:"mid", added:"2026-08-26", posted:"2026-08-21" },
      { title:"Procurement Specialist", url:"https://boards.greenhouse.io/point72/jobs/8755415002?gh_jid=8755415002", level:"mid", added:"2026-09-01", posted:"2026-08-31" },
      { title:"Macro Analyst, Market Intelligence, US", url:"https://boards.greenhouse.io/point72/jobs/8785996002?gh_jid=8785996002", level:"mid", added:"2026-09-24", posted:"2026-09-23" },
      { title:"Technical Business Analyst", url:"https://boards.greenhouse.io/point72/jobs/8877421002?gh_jid=8877421002", level:"mid", added:"2026-10-08", posted:"2026-10-07" },
      { title:"Data Sourcing & Strategy Operations Analyst", url:"https://boards.greenhouse.io/point72/jobs/8888064002?gh_jid=8888064002", level:"mid", added:"2026-12-09", posted:"2026-11-11", years:2 }
    ] },
  { id:"hang", name:"Hang", vertical:"hospitality",
    sub:"Autonomous marketing system for brands",
    stage:"Series A", raised:"$32M", lead:"Paradigm",
    badges:["Paradigm","a16z"],
    totalRoles:1,
    notes:"AI-driven marketing + CDP + loyalty stack for restaurants/retailers (Ulta, ASICS, Cinemark). Identity resolution, segmentation, gamified engagement.",
    jobs:[
      { title:"Business Operations & Strategy", url:"https://jobs.ashbyhq.com/Hang/36a6254d-b093-4eee-8c91-c0193ab17c69", level:"mid", added:"2026-12-09", posted:"2025-01-23", years:2 }
    ] },
  { id:"metropolis", name:"Metropolis", vertical:"ai",
    sub:"AI computer-vision parking",
    stage:"Series C", raised:"$1.7B", lead:"Eldridge",
    badges:["Eldridge","RXR","3L"],
    totalRoles:1,
    notes:"Computer-vision parking platform (acquired SP Plus). Edge AI, payments, infrastructure.",
    jobs:[
      { title:"Revenue Economics Analyst", url:"https://job-boards.greenhouse.io/metropolis/jobs/7785694003", level:"mid", added:"2026-08-26", posted:"2026-07-08" }
    ] },
  { id:"harvey", name:"Harvey", vertical:"ai",
    sub:"Legal AI for major firms",
    stage:"Series F+", raised:"$806M+", lead:"Andreessen Horowitz",
    badges:["a16z","Kleiner","Coatue","Sequoia","GIC"],
    totalRoles:1,
    notes:"Legal AI for top law firms; $11B valuation (Mar 2026). FDE-style deploys, document workflows, reasoning eval.",
    jobs:[
      { title:"Deal Operations Analyst", url:"https://jobs.ashbyhq.com/harvey/543f6981-bd10-4a81-9b5b-7be2582dbf59", level:"mid", added:"2026-12-15", posted:"2026-12-15", pay:{"min":108300,"max":148950,"interval":"year"}, paySource:"posted", years:2 }
    ] },
  { id:"coreweave", name:"CoreWeave", vertical:"infra",
    sub:"Specialized GPU cloud (NASDAQ: CRWV)",
    stage:"Public", raised:"$1.5B IPO ($14B+ pre-IPO)", lead:"NASDAQ",
    badges:["NASDAQ","Coatue","NVIDIA","Blackstone"],
    totalRoles:1,
    notes:"GPU cloud powering AI labs; IPO\\'d Mar 2025. Bare-metal infra + scheduling.",
    jobs:[
      { title:"Strategic Finance Analyst", url:"https://coreweave.com/careers/job?4718134006&board=coreweave&gh_jid=4718134006", level:"mid", added:"2026-10-02", posted:"2026-10-01", years:2 }
    ] },
  { id:"blackrock", name:"BlackRock", vertical:"fintech",
    sub:"World's largest asset manager (NYSE: BLK)",
    stage:"Public", raised:"$2.6B pre-IPO", lead:"NYSE",
    badges:["NYSE","S&P 500"],
    totalRoles:4,
    notes:"NYC HQ. Aladdin platform \u2014 risk + portfolio mgmt. Heavy systems / data eng.",
    jobs:[
      { title:"Associate, Business Intelligence Developer/Business Analyst - PFS", url:"https://blackrock.wd1.myworkdayjobs.com/en-US/BlackRock_Professional/job/New-York-NY/Business-Intelligence-Developer-Business-Analyst---PFS_R265901", level:"entry", added:"2026-08-26" },
      { title:"Analytics Specialist, Associate, Portfolio Analytics Group (PAG)", url:"https://blackrock.wd1.myworkdayjobs.com/en-US/BlackRock_Professional/job/New-York-NY/Analytics-Specialist--Associate--Portfolio-Analytics-Group--PAG-_R266280", level:"entry", added:"2026-08-27" },
      { title:"Associate, Liquid Credit Portfolio Analytics & Reporting, PFS - New York", url:"https://blackrock.wd1.myworkdayjobs.com/en-US/BlackRock_Professional/job/New-York-NY/Associate--Liquid-Credit-Portfolio-Analytics---Reporting--PFS---New-York_R265407", level:"entry", added:"2026-09-23" },
      { title:"Innovation & Data Analytics, Associate – Liquidity & Financing", url:"https://blackrock.wd1.myworkdayjobs.com/en-US/BlackRock_Professional/job/New-York-NY/Innovation---Data-Analytics--Associate---Liquidity---Financing_R267125", level:"entry", added:"2026-12-14" }
    ] },
  { id:"etsy", name:"Etsy", vertical:"marketplace",
    sub:"Marketplace for handmade + vintage (NASDAQ: ETSY)",
    stage:"Public", raised:"$307M pre-IPO", lead:"NASDAQ",
    badges:["NASDAQ","S&P MidCap"],
    totalRoles:2,
    notes:"Brooklyn HQ. Recommendations, search, payments, ML \u2014 strong Python culture.",
    jobs:[
      { title:"Analyst, Strategic Finance", url:"https://etsy.wd5.myworkdayjobs.com/en-US/Etsy_Careers/job/Brooklyn-New-York/Analyst--Strategic-Finance_JR6187-1", level:"mid", added:"2026-12-10", years:2 },
      { title:"Data Analyst, Regulatory Operations", url:"https://etsy.wd5.myworkdayjobs.com/en-US/Etsy_Careers/job/Brooklyn-New-York/Data-Analyst--Regulatory-Operations_JR6207-1", level:"mid", added:"2026-12-15" }
    ] },
  { id:"nbcuniversal", name:"Comcast (NBCUniversal)", vertical:"media",
    sub:"Media + telecom (NASDAQ: CMCSA)",
    stage:"Public", raised:"$1.1B pre-IPO", lead:"NASDAQ",
    badges:["NASDAQ","S&P 500"],
    totalRoles:2,
    notes:"NBCU + Peacock streaming. NYC: ad tech + media engineering.",
    jobs:[
      { title:"Activation Operations Analyst, FreeWheel", url:"https://comcast.wd5.myworkdayjobs.com/en-US/Comcast_Careers/job/NY---New-York-1407-Broadway-Floor-12/Activation-Operations-Analyst--FreeWheel_R440422", level:"mid", added:"2026-08-26" },
      { title:"Analyst, Revenue Finance (FP&A)", url:"https://comcast.wd5.myworkdayjobs.com/en-US/Comcast_Careers/job/NY---New-York-1407-Broadway-Floor-12/Analyst--Revenue-Finance--FP-A-_R441319", level:"mid", added:"2026-08-26" }
    ] },
  { id:"sonder", name:"Sonder", vertical:"hospitality",
    sub:"Tech-enabled hotels + short-stay (NASDAQ: SOND)",
    stage:"Public", raised:"$425M+ pre-IPO", lead:"Greenoaks",
    badges:["NASDAQ","Greenoaks","Founders Fund"],
    totalRoles:1,
    notes:"Tech-enabled hotel + short-stay operator. Inventory mgmt + booking + ops automation.",
    jobs:[
      { title:"Revenue Management Analyst", url:"https://sonder.wd1.myworkdayjobs.com/en-US/Join_Sonder/job/New-York/Revenue-Management-Analyst_JR103503", level:"mid", added:"2026-08-26" }
    ] },
  { id:"vestwell", name:"Vestwell", vertical:"fintech",
    sub:"Retirement / 401k infra",
    stage:"Series D", raised:"$227M", lead:"Wellington",
    badges:["Wellington","Fin Capital"],
    totalRoles:2,
    notes:"NYC HQ. White-label recordkeeping API.",
    jobs:[
      { title:"Junior Analyst, Sales Operations", url:"https://job-boards.greenhouse.io/vestwell/jobs/8217064003", level:"entry", added:"2026-12-09", posted:"2026-12-01", years:0 },
      { title:"Associate, Go-to-Market Sales Strategy & Analytics", url:"https://job-boards.greenhouse.io/vestwell/jobs/7992906003", level:"entry", added:"2026-12-10", posted:"2026-12-09", years:2 }
    ] },
  { id:"sisense", name:"Sisense", vertical:"saas",
    sub:"Embedded analytics + BI",
    stage:"Series F", raised:"$200M+", lead:"Insight",
    badges:["Insight"],
    totalRoles:1,
    notes:"NYC HQ. Embedded analytics.",
    jobs:[
      { title:"Sales Enablement Analyst", url:"https://www.sisense.com/about/careers/7918419?gh_jid=7918419", level:"mid", added:"2026-08-26", posted:"2026-05-12" }
    ] },
  { id:"fanduel", name:"FanDuel", vertical:"consumer",
    sub:"Sports betting / gaming",
    stage:"Public", raised:"(Flutter subsidiary)", lead:"Flutter",
    badges:["Flutter","LSE"],
    totalRoles:4,
    notes:"NYC HQ. Leading US sportsbook, real-time betting infra.",
    jobs:[
      { title:"Analyst", url:"https://www.fanduel.careers/open-positions?gh_jid=8258623", level:"mid", added:"2026-12-09", posted:"2026-10-30", years:2 },
      { title:"Product Analyst", url:"https://www.fanduel.careers/open-positions?gh_jid=8325673", level:"mid", added:"2026-12-09", posted:"2026-11-05", years:2 },
      { title:"Commercial Analyst", url:"https://www.fanduel.careers/open-positions?gh_jid=8412171", level:"mid", added:"2026-12-11", posted:"2026-12-10", years:1 },
      { title:"Commercial Analyst, Generosity Experimentation", url:"https://www.fanduel.careers/open-positions?gh_jid=8473780", level:"mid", added:"2026-12-22", posted:"2026-12-18", years:1 }
    ] },
  { id:"flexport", name:"Flexport", vertical:"saas",
    sub:"Freight + logistics tech",
    stage:"Series E", raised:"$2.3B+", lead:"Founders Fund",
    badges:["Founders Fund","SoftBank"],
    totalRoles:1,
    notes:"NYC office. Logistics + supply-chain ML.",
    jobs:[
      { title:"Analyst, Transportation & Supply Chain Strategy", url:"https://job-boards.greenhouse.io/flexport/jobs/8011615", level:"mid", added:"2026-08-26", posted:"2026-07-09" }
    ] },
  { id:"linkedin", name:"LinkedIn", vertical:"saas",
    sub:"Professional social / SaaS",
    stage:"Public", raised:"(Microsoft: MSFT)", lead:"Microsoft",
    badges:["Microsoft","NASDAQ"],
    totalRoles:1,
    notes:"Empire State Building NYC office. Sr enterprise systems eng roles.",
    jobs:[
      { title:"Monetization Strategy & Operations Managers", url:"https://jobs.smartrecruiters.com/LinkedIn3/744000154753080", level:"mid", added:"2026-10-10", posted:"2026-10-09" }
    ] },
  { id:"equinox", name:"Equinox Group", vertical:"consumer",
    sub:"Luxury fitness / hospitality",
    stage:"PE-backed", raised:"$1B+", lead:"L Catterton",
    badges:["L Catterton","Related Cos"],
    totalRoles:1,
    notes:"HQ Hudson Yards NYC. Sr Data Engineer + site-testing eng roles.",
    jobs:[
      { title:"Analyst, Business Intelligence (Contract)", url:"https://jobs.smartrecruiters.com/Equinox/744000162396829", level:"mid", added:"2026-12-09", posted:"2026-11-18", years:1 }
    ] },
  { id:"nyc-gov", name:"City of New York", vertical:"saas",
    sub:"Public sector (dept of tech)",
    stage:"Public sector", raised:"$110B budget", lead:"\u2014",
    badges:["Public sector"],
    totalRoles:98,
    notes:"NYC gov. Sr SWE GeoSupport, .NET, City Environmental Quality Review roles.",
    jobs:[
      { title:"JR. ASSET MANAGEMENT ANALYST", url:"https://jobs.smartrecruiters.com/CityOfNewYork/3743990016543066", level:"entry", added:"2026-12-09", posted:"2026-10-31" },
      { title:"Junior Data Analytics & Automation Specialist", url:"https://jobs.smartrecruiters.com/CityOfNewYork/3743990016990286", level:"entry", added:"2026-12-09", posted:"2026-11-20" },
      { title:"Administrative Budget Analyst", url:"https://jobs.smartrecruiters.com/CityOfNewYork/3743990017021876", level:"mid", added:"2026-12-09", posted:"2026-11-21" },
      { title:"Administrative Budget Analyst", url:"https://jobs.smartrecruiters.com/CityOfNewYork/3743990016959086", level:"mid", added:"2026-12-09", posted:"2026-11-19" },
      { title:"Analyst", url:"https://jobs.smartrecruiters.com/CityOfNewYork/3743990017148506", level:"mid", added:"2026-12-09", posted:"2026-12-01" },
      { title:"Analyst", url:"https://jobs.smartrecruiters.com/CityOfNewYork/3743990016837256", level:"mid", added:"2026-12-09", posted:"2026-11-13" },
      { title:"Analyst -  FEMA Sandy Revenue and Financial Planning", url:"https://jobs.smartrecruiters.com/CityOfNewYork/3743990016644926", level:"mid", added:"2026-12-09", posted:"2026-11-05" },
      { title:"Analyst - Applications Development", url:"https://jobs.smartrecruiters.com/CityOfNewYork/3743990017149056", level:"mid", added:"2026-12-09", posted:"2026-12-01" },
      { title:"Analyst - Capital Coordination and DDC", url:"https://jobs.smartrecruiters.com/CityOfNewYork/3743990017267121", level:"mid", added:"2026-12-09", posted:"2026-12-05" },
      { title:"Analyst - Capital Eligibility Review", url:"https://jobs.smartrecruiters.com/CityOfNewYork/3743990017149116", level:"mid", added:"2026-12-09", posted:"2026-12-01" },
      { title:"Analyst - Capital Financial Planning", url:"https://jobs.smartrecruiters.com/CityOfNewYork/3743990016930221", level:"mid", added:"2026-12-09", posted:"2026-11-18" },
      { title:"Analyst - Criminal Justice", url:"https://jobs.smartrecruiters.com/CityOfNewYork/3743990017180241", level:"mid", added:"2026-12-09", posted:"2026-12-02" },
      { title:"Analyst - DOE Expense", url:"https://jobs.smartrecruiters.com/CityOfNewYork/3743990017149216", level:"mid", added:"2026-12-09", posted:"2026-12-01" },
      { title:"Analyst - ENVIRONMENTAL PROTECTION (DEP)", url:"https://jobs.smartrecruiters.com/CityOfNewYork/3743990017179847", level:"mid", added:"2026-12-09", posted:"2026-12-02" },
      { title:"Analyst - FEMA Grants Closeout", url:"https://jobs.smartrecruiters.com/CityOfNewYork/3743990017179981", level:"mid", added:"2026-12-09", posted:"2026-12-02" },
      { title:"Analyst - Housing", url:"https://jobs.smartrecruiters.com/CityOfNewYork/3743990017267191", level:"mid", added:"2026-12-09", posted:"2026-12-05" },
      { title:"Analyst - INTERFUND AGREEMENTS", url:"https://jobs.smartrecruiters.com/CityOfNewYork/3743990017149076", level:"mid", added:"2026-12-09", posted:"2026-12-01" },
      { title:"Analyst - Operations & Strategic Initiatives", url:"https://jobs.smartrecruiters.com/CityOfNewYork/3743990017267181", level:"mid", added:"2026-12-09", posted:"2026-12-05" },
      { title:"Analyst - Parks", url:"https://jobs.smartrecruiters.com/CityOfNewYork/3743990017180131", level:"mid", added:"2026-12-09", posted:"2026-12-02" },
      { title:"Analyst - Parks", url:"https://jobs.smartrecruiters.com/CityOfNewYork/3743990016518151", level:"mid", added:"2026-12-09", posted:"2026-10-30" },
      { title:"Analyst - Police", url:"https://jobs.smartrecruiters.com/CityOfNewYork/3743990017180001", level:"mid", added:"2026-12-09", posted:"2026-12-02" },
      { title:"Analyst - Project Development and Management", url:"https://jobs.smartrecruiters.com/CityOfNewYork/3743990017267201", level:"mid", added:"2026-12-09", posted:"2026-12-05" },
      { title:"Analyst - Technology Budget & Management", url:"https://jobs.smartrecruiters.com/CityOfNewYork/3743990017149066", level:"mid", added:"2026-12-09", posted:"2026-12-01" },
      { title:"Analyst, Procurement Operations", url:"https://jobs.smartrecruiters.com/CityOfNewYork/3743990017211396", level:"mid", added:"2026-12-09", posted:"2026-12-03" },
      { title:"Analyst, Procurement Operations", url:"https://jobs.smartrecruiters.com/CityOfNewYork/3743990017211386", level:"mid", added:"2026-12-09", posted:"2026-12-03" },
      { title:"Analyst, Procurement Operations", url:"https://jobs.smartrecruiters.com/CityOfNewYork/3743990017053976", level:"mid", added:"2026-12-09", posted:"2026-11-24" },
      { title:"Analyst, Procurement Operations", url:"https://jobs.smartrecruiters.com/CityOfNewYork/3743990016786856", level:"mid", added:"2026-12-09", posted:"2026-11-11" },
      { title:"Analyst, Service Desk Operations", url:"https://jobs.smartrecruiters.com/CityOfNewYork/3743990017179957", level:"mid", added:"2026-12-09", posted:"2026-12-02" },
      { title:"ASSISTANT COMMISSIONER FOR STRATEGIC PLANNING AND PROCUREMENT", url:"https://jobs.smartrecruiters.com/CityOfNewYork/3743990016518396", level:"mid", added:"2026-12-09", posted:"2026-10-30" },
      { title:"Budget Analyst", url:"https://jobs.smartrecruiters.com/CityOfNewYork/3743990016392016", level:"mid", added:"2026-12-09", posted:"2026-10-24" },
      { title:"Business Analyst", url:"https://jobs.smartrecruiters.com/CityOfNewYork/3743990017300866", level:"mid", added:"2026-12-09", posted:"2026-12-08" },
      { title:"Capital Budget Analyst", url:"https://jobs.smartrecruiters.com/CityOfNewYork/3743990017119231", level:"mid", added:"2026-12-09", posted:"2026-11-28" },
      { title:"Capital Budget Analyst", url:"https://jobs.smartrecruiters.com/CityOfNewYork/3743990017084086", level:"mid", added:"2026-12-09", posted:"2026-11-25" },
      { title:"Cell Site Analyst", url:"https://jobs.smartrecruiters.com/CityOfNewYork/3743990017148316", level:"mid", added:"2026-12-09", posted:"2026-12-01" },
      { title:"Data Analytics & Automation Analyst", url:"https://jobs.smartrecruiters.com/CityOfNewYork/3743990017211256", level:"mid", added:"2026-12-09", posted:"2026-12-03" },
      { title:"Data Analytics & Automation Specialist", url:"https://jobs.smartrecruiters.com/CityOfNewYork/3743990016990211", level:"mid", added:"2026-12-09", posted:"2026-11-20" },
      { title:"Data Analytics Specialist", url:"https://jobs.smartrecruiters.com/CityOfNewYork/3743990017084136", level:"mid", added:"2026-12-09", posted:"2026-11-25" },
      { title:"Data and Civic Innovation Analyst", url:"https://jobs.smartrecruiters.com/CityOfNewYork/3743990016787276", level:"mid", added:"2026-12-09", posted:"2026-11-11" },
      { title:"Data Visualization Analyst Level II", url:"https://jobs.smartrecruiters.com/CityOfNewYork/3743990016862216", level:"mid", added:"2026-12-09", posted:"2026-11-14" },
      { title:"Digital Forensic Lab Analyst (DFL Analyst)", url:"https://jobs.smartrecruiters.com/CityOfNewYork/3743990017148396", level:"mid", added:"2026-12-09", posted:"2026-12-01" },
      { title:"EMPLOYMENT PROGRAM PAYMENT ANALYST", url:"https://jobs.smartrecruiters.com/CityOfNewYork/3743990016898976", level:"mid", added:"2026-12-09", posted:"2026-11-17" },
      { title:"Financial Analyst", url:"https://jobs.smartrecruiters.com/CityOfNewYork/3743990016391966", level:"mid", added:"2026-12-09", posted:"2026-10-24" },
      { title:"GIM Data Research Analyst", url:"https://jobs.smartrecruiters.com/CityOfNewYork/3743990017119226", level:"mid", added:"2026-12-09", posted:"2026-11-28" },
      { title:"HR Information Analyst", url:"https://jobs.smartrecruiters.com/CityOfNewYork/3743990017149111", level:"mid", added:"2026-12-09", posted:"2026-12-01" },
      { title:"HUMAN SERVICES PAYMENT ANALYST", url:"https://jobs.smartrecruiters.com/CityOfNewYork/3743990017301930", level:"mid", added:"2026-12-09", posted:"2026-12-08" },
      { title:"Investigative Analyst", url:"https://jobs.smartrecruiters.com/CityOfNewYork/3743990017332111", level:"mid", added:"2026-12-09", posted:"2026-12-09" },
      { title:"Investigative Analyst", url:"https://jobs.smartrecruiters.com/CityOfNewYork/3743990017148986", level:"mid", added:"2026-12-09", posted:"2026-12-01", years:4 },
      { title:"Investigative Analyst", url:"https://jobs.smartrecruiters.com/CityOfNewYork/3743990017148931", level:"mid", added:"2026-12-09", posted:"2026-12-01" },
      { title:"Investigator Analyst", url:"https://jobs.smartrecruiters.com/CityOfNewYork/3743990016489096", level:"mid", added:"2026-12-09", posted:"2026-10-29" },
      { title:"LOGISTICS SPECIALIST", url:"https://jobs.smartrecruiters.com/CityOfNewYork/3743990017241651", level:"mid", added:"2026-12-09", posted:"2026-12-04" },
      { title:"Payment Analyst", url:"https://jobs.smartrecruiters.com/CityOfNewYork/3743990017054566", level:"mid", added:"2026-12-09", posted:"2026-11-24" },
      { title:"Payment Analyst", url:"https://jobs.smartrecruiters.com/CityOfNewYork/3743990017054556", level:"mid", added:"2026-12-09", posted:"2026-11-24" },
      { title:"Payroll Funding Analyst", url:"https://jobs.smartrecruiters.com/CityOfNewYork/3743990016391996", level:"mid", added:"2026-12-09", posted:"2026-10-24" },
      { title:"Personnel Analyst (Investigations)", url:"https://jobs.smartrecruiters.com/CityOfNewYork/3743990016717101", level:"mid", added:"2026-12-09", posted:"2026-11-07", years:10 },
      { title:"Procurement Analyst", url:"https://jobs.smartrecruiters.com/CityOfNewYork/3743990016518141", level:"mid", added:"2026-12-09", posted:"2026-10-30" },
      { title:"Procurement Assistant", url:"https://jobs.smartrecruiters.com/CityOfNewYork/3743990016787336", level:"mid", added:"2026-12-09", posted:"2026-11-11" },
      { title:"PROCUREMENT LIAISON", url:"https://jobs.smartrecruiters.com/CityOfNewYork/3743990016751746", level:"mid", added:"2026-12-09", posted:"2026-11-10" },
      { title:"Project Management Analyst", url:"https://jobs.smartrecruiters.com/CityOfNewYork/3743990017301656", level:"mid", added:"2026-12-09", posted:"2026-12-08" },
      { title:"Quality Analyst", url:"https://jobs.smartrecruiters.com/CityOfNewYork/3743990017266941", level:"mid", added:"2026-12-09", posted:"2026-12-05" },
      { title:"Recruitment and Retention Analyst", url:"https://jobs.smartrecruiters.com/CityOfNewYork/3743990016455946", level:"mid", added:"2026-12-09", posted:"2026-10-28" },
      { title:"Special Advisor, Business Operations", url:"https://jobs.smartrecruiters.com/CityOfNewYork/3743990017241841", level:"mid", added:"2026-12-09", posted:"2026-12-04", years:4 },
      { title:"WMO Analyst", url:"https://jobs.smartrecruiters.com/CityOfNewYork/3743990017266726", level:"mid", added:"2026-12-09", posted:"2026-12-05" },
      { title:"Analyst - Department of Social Services (DSS) / Department of Homeless Services (DHS)", url:"https://jobs.smartrecruiters.com/CityOfNewYork/3743990017333631", level:"mid", added:"2026-12-10", posted:"2026-12-09" },
      { title:"Analyst - Health", url:"https://jobs.smartrecruiters.com/CityOfNewYork/3743990017333646", level:"mid", added:"2026-12-10", posted:"2026-12-09" },
      { title:"Analyst - Personnel Planning", url:"https://jobs.smartrecruiters.com/CityOfNewYork/3743990017333636", level:"mid", added:"2026-12-10", posted:"2026-12-09" },
      { title:"Analyst, Procurement Reform", url:"https://jobs.smartrecruiters.com/CityOfNewYork/3743990017333151", level:"mid", added:"2026-12-10", posted:"2026-12-09" },
      { title:"Quality Improvement Analyst, Bureau of Vital Statistics", url:"https://jobs.smartrecruiters.com/CityOfNewYork/3743990017333436", level:"mid", added:"2026-12-10", posted:"2026-12-09" },
      { title:"Budget Analyst for the Division of Budget & Program Operations (City HAP Program)", url:"https://jobs.smartrecruiters.com/CityOfNewYork/3743990017389396", level:"mid", added:"2026-12-11", posted:"2026-12-11" },
      { title:"Bureau of Bridges-PAR Analyst", url:"https://jobs.smartrecruiters.com/CityOfNewYork/3743990017362346", level:"mid", added:"2026-12-11", posted:"2026-12-10" },
      { title:"Bureau of Bridges-Performance Management Analyst", url:"https://jobs.smartrecruiters.com/CityOfNewYork/3743990017362196", level:"mid", added:"2026-12-11", posted:"2026-12-10" },
      { title:"Economic Analyst", url:"https://jobs.smartrecruiters.com/CityOfNewYork/3743990017362546", level:"mid", added:"2026-12-11", posted:"2026-12-10" },
      { title:"Analyst - Fire", url:"https://jobs.smartrecruiters.com/CityOfNewYork/3743990017389781", level:"mid", added:"2026-12-12", posted:"2026-12-11" },
      { title:"Analyst - Libraries and Culturals", url:"https://jobs.smartrecruiters.com/CityOfNewYork/3743990017389622", level:"mid", added:"2026-12-12", posted:"2026-12-11" },
      { title:"Appian Dev-Reporting & Analytics", url:"https://jobs.smartrecruiters.com/CityOfNewYork/3743990017413136", level:"mid", added:"2026-12-12", posted:"2026-12-12" },
      { title:"Bureau of Bridges- PAR Analyst", url:"https://jobs.smartrecruiters.com/CityOfNewYork/3743990017389576", level:"mid", added:"2026-12-12", posted:"2026-12-11" },
      { title:"Bureau of Bridges-PAR Analyst", url:"https://jobs.smartrecruiters.com/CityOfNewYork/3743990017389626", level:"mid", added:"2026-12-12", posted:"2026-12-11" },
      { title:"Investigative Analyst", url:"https://jobs.smartrecruiters.com/CityOfNewYork/3743990017389896", level:"mid", added:"2026-12-12", posted:"2026-12-11" },
      { title:"Analyst - Administration for Children’s Services (ACS)", url:"https://jobs.smartrecruiters.com/CityOfNewYork/3743990017413676", level:"mid", added:"2026-12-13", posted:"2026-12-12" },
      { title:"BOB-Grant Analyst", url:"https://jobs.smartrecruiters.com/CityOfNewYork/3743990017413316", level:"mid", added:"2026-12-13", posted:"2026-12-12" },
      { title:"Procurement Analyst", url:"https://jobs.smartrecruiters.com/CityOfNewYork/3743990017504161", level:"mid", added:"2026-12-17", posted:"2026-12-17" },
      { title:"Procurement Analyst Level 2", url:"https://jobs.smartrecruiters.com/CityOfNewYork/3743990017477296", level:"mid", added:"2026-12-17", posted:"2026-12-16" },
      { title:"Records Analyst-Trainer", url:"https://jobs.smartrecruiters.com/CityOfNewYork/3743990017504271", level:"mid", added:"2026-12-17", posted:"2026-12-17" },
      { title:"DEPUTY COMMISSIONER, OFFICE OF PERFORMANCE MANAGEMENT AND DATA ANALYTICS (OPMDA)", url:"https://jobs.smartrecruiters.com/CityOfNewYork/3743990017505086", level:"mid", added:"2026-12-18", posted:"2026-12-17" },
      { title:"Procurement Officer", url:"https://jobs.smartrecruiters.com/CityOfNewYork/3743990017529406", level:"mid", added:"2026-12-18", posted:"2026-12-18" },
      { title:"Budget Analyst", url:"https://jobs.smartrecruiters.com/CityOfNewYork/3743990017529856", level:"mid", added:"2026-12-19", posted:"2026-12-18" },
      { title:"Central Admin. Analyst Office of OFA for the Division of Fiscal Affairs/Central Administration", url:"https://jobs.smartrecruiters.com/CityOfNewYork/3743990017550276", level:"mid", added:"2026-12-19", posted:"2026-12-19" },
      { title:"CHAP Adjustment Analyst for the City Housing Assistance Program - Office of OFA for the Division of Fiscal Affairs/Accounts Payable", url:"https://jobs.smartrecruiters.com/CityOfNewYork/3743990017550326", level:"mid", added:"2026-12-19", posted:"2026-12-19" },
      { title:"Sustainability Data Analyst", url:"https://jobs.smartrecruiters.com/CityOfNewYork/3743990017529627", level:"mid", added:"2026-12-19", posted:"2026-12-18" },
      { title:"Analyst - Property and Aggregate Revenue", url:"https://jobs.smartrecruiters.com/CityOfNewYork/3743990017550461", level:"mid", added:"2026-12-20", posted:"2026-12-19" },
      { title:"Data Analyst - Data Analytics and Reporting", url:"https://jobs.smartrecruiters.com/CityOfNewYork/3743990017550521", level:"mid", added:"2026-12-20", posted:"2026-12-19" },
      { title:"Investigative Analyst", url:"https://jobs.smartrecruiters.com/CityOfNewYork/3743990017550526", level:"mid", added:"2026-12-20", posted:"2026-12-19" },
      { title:"FLEET ANALYST", url:"https://jobs.smartrecruiters.com/CityOfNewYork/3743990017580156", level:"mid", added:"2026-12-22", posted:"2026-12-22" },
      { title:"Business Analyst for the Division of HPDTech (City HAP Program)", url:"https://jobs.smartrecruiters.com/CityOfNewYork/3743990017580326", level:"mid", added:"2026-12-23", posted:"2026-12-22" },
      { title:"Business/Systems Analyst", url:"https://jobs.smartrecruiters.com/CityOfNewYork/3743990017580656", level:"mid", added:"2026-12-23", posted:"2026-12-22" },
      { title:"Data Analyst", url:"https://jobs.smartrecruiters.com/CityOfNewYork/3743990017580476", level:"mid", added:"2026-12-23", posted:"2026-12-22" },
      { title:"HR Process Analyst", url:"https://jobs.smartrecruiters.com/CityOfNewYork/3743990017580446", level:"mid", added:"2026-12-23", posted:"2026-12-22" },
      { title:"Investigative Analyst", url:"https://jobs.smartrecruiters.com/CityOfNewYork/3743990017580566", level:"mid", added:"2026-12-23", posted:"2026-12-22" },
      { title:"Timekeeping Analyst", url:"https://jobs.smartrecruiters.com/CityOfNewYork/3743990017580636", level:"mid", added:"2026-12-23", posted:"2026-12-22" }
    ] },
  { id:"palantir", name:"Palantir", vertical:"saas",
    sub:"Elite FDE consultancy (NYSE: PLTR)",
    stage:"Public", raised:"(NYSE: PLTR)", lead:"NYSE",
    badges:["NYSE"],
    totalRoles:3,
    notes:"NYC major eng hub. Original FDE model. 33 NYC eng roles today.",
    jobs:[
      { title:"Site Reliability Operations Analyst - Commercial", url:"https://jobs.lever.co/palantir/5174e95b-2e0a-46f8-8db7-e2c837a0ac94", level:"mid", added:"2026-08-26", posted:"2023-11-28" },
      { title:"Operations Analyst - US Government", url:"https://jobs.lever.co/palantir/b14585f4-9a68-49e8-97af-3f03f2a6c357", level:"mid", added:"2026-12-09", posted:"2022-08-12" },
      { title:"Site Reliability Operations Analyst - Legal", url:"https://jobs.lever.co/palantir/773bb739-f011-4202-88d7-362a562df0d3", level:"mid", added:"2026-12-09", posted:"2026-11-19" }
    ] },
  { id:"turing", name:"Turing", vertical:"ai",
    sub:"AI dev marketplace + staff",
    stage:"Late stage", raised:"$140M+", lead:"WestBridge",
    badges:["WestBridge","Foundation"],
    totalRoles:1,
    notes:"NYC HQ. Elite talent network with staff engineers.",
    jobs:[
      { title:"Technical Business Analyst", url:"https://job-boards.greenhouse.io/turing/jobs/6114235004", level:"mid", added:"2026-08-26", posted:"2026-08-13" }
    ] },
  { id:"capco", name:"Capco", vertical:"saas",
    sub:"Financial-services dev consultancy",
    stage:"Acquired", raised:"(Wipro subsidiary)", lead:"Wipro",
    badges:["Wipro"],
    totalRoles:1,
    notes:"NYC office. Elite banking tech consultancy.",
    jobs:[
      { title:"Business Analyst - Retail Energy", url:"https://job-boards.greenhouse.io/capco/jobs/8059556", level:"mid", added:"2026-08-26", posted:"2026-07-17" }
    ] },
  { id:"pinterest", name:"Pinterest", vertical:"consumer",
    sub:"Visual discovery (NYSE: PINS)",
    stage:"Public", raised:"$1.5B pre-IPO", lead:"Bessemer",
    badges:["NYSE","Bessemer","Andreessen Horowitz"],
    totalRoles:1,
    notes:"SF HQ, NYC office. Analyst + product analytics roles across ads + monetization.",
    jobs:[
      { title:"Sales Strategy & Operations Lead (tvScientific)", url:"https://www.pinterestcareers.com/jobs/?gh_jid=8130619", level:"mid", added:"2026-12-22", posted:"2026-12-18", pay:{"min":132298,"max":272377,"interval":"year"}, paySource:"posted", years:8 }
    ] },
  { id:"box", name:"Box", vertical:"saas",
    sub:"Cloud content (NYSE: BOX)",
    stage:"Public", raised:"$562M pre-IPO", lead:"DFJ",
    badges:["NYSE","DFJ"],
    totalRoles:1,
    notes:"Redwood City HQ, NYC office. Enterprise-scale analyst pipeline.",
    jobs:[
      { title:"Customer Education Analyst", url:"https://job-boards.greenhouse.io/boxinc/jobs/8415143", level:"mid", added:"2026-12-09", posted:"2026-11-24", pay:{"min":76500,"max":81000,"interval":"year"}, paySource:"posted", years:1 }
    ] },
  { id:"cockroach-labs", name:"Cockroach Labs", vertical:"devtools",
    sub:"Distributed SQL database",
    stage:"Series F", raised:"$633M", lead:"Greenoaks",
    badges:["Greenoaks","Benchmark","Index"],
    totalRoles:1,
    notes:"Distributed SQL. Consensus, MVCC, query planning.",
    jobs:[
      { title:"Sr. Financial Analyst, GTM", url:"https://www.cockroachlabs.com/careers/job/?gh_jid=8070069", level:"mid", added:"2026-08-26", posted:"2026-08-19" }
    ] },
  { id:"codes-health", name:"Codes Health", vertical:"health",
    sub:"AI medical record retrieval",
    stage:"Seed", raised:"YC", lead:"Y Combinator",
    badges:["YC"],
    totalRoles:1,
    notes:"YC S24. NYC. Cross-EHR chart abstraction.",
    jobs:[
      { title:"Strategy & Operations", url:"https://jobs.ashbyhq.com/codes-health/bdbdf014-3be4-449a-be77-fa6faaed3de8", level:"mid", added:"2026-08-26", posted:"2025-12-17" }
    ] },
  { id:"faire", name:"Faire", vertical:"marketplace",
    sub:"Wholesale marketplace",
    stage:"Series G", raised:"$1.7B", lead:"Sequoia",
    badges:["Sequoia","Founders Fund"],
    totalRoles:1,
    notes:"SF HQ, NYC hires. Marketplace ops + BI.",
    jobs:[
      { title:"Strategy & Analytics Lead - Multiple Openings", url:"https://boards.greenhouse.io/faire/jobs/8623235002?gh_jid=8623235002", level:"mid", added:"2026-09-26", posted:"2026-09-25", years:5 }
    ] },
  { id:"modal", name:"Modal Labs", vertical:"infra",
    sub:"Serverless cloud for AI",
    stage:"Series A", raised:"$23M", lead:"Redpoint",
    badges:["Redpoint","Lux"],
    totalRoles:1,
    notes:"Container runtime, serverless GPU. Systems-heavy.",
    jobs:[
      { title:"Revenue Operations", url:"https://jobs.ashbyhq.com/modal/0656b9d5-fea1-4838-a291-8e5316058319", level:"mid", added:"2026-12-09", posted:"2026-11-16", pay:{"min":180000,"max":200000,"interval":"year"}, paySource:"posted" }
    ] },
  { id:"scaleai", name:"Scale AI", vertical:"ai",
    sub:"AI data + evals + RLHF",
    stage:"Series F", raised:"$1.6B", lead:"Accel",
    badges:["Accel","Index","Founders Fund"],
    totalRoles:1,
    notes:"Data pipelines for AI labs + DoD. FDE work for enterprise deploys; long async eval workflows.",
    jobs:[
      { title:"Enterprise Deal Desk & Pricing Analyst", url:"https://job-boards.greenhouse.io/scaleai/jobs/4725451005", level:"mid", added:"2026-08-26", posted:"2026-08-19" }
    ] },
  { id:"lithic", name:"Lithic", vertical:"fintech",
    sub:"Card-issuing API",
    stage:"Series C", raised:"$110M", lead:"Stripes",
    badges:["Stripes","Index","Bessemer","Tusk"],
    totalRoles:1,
    notes:"NYC card-issuing platform (Privacy.com lineage). Payments + compliance + APIs.",
    jobs:[
      { title:"Business Operations Associate, Privacy.com", url:"https://job-boards.greenhouse.io/lithic/jobs/6288887004", level:"entry", added:"2026-12-11", posted:"2026-12-10", pay:{"min":71000,"max":125000,"interval":"year"}, paySource:"posted", years:0 }
    ] },
  { id:"vercel", name:"Vercel", vertical:"devtools",
    sub:"Frontend cloud / Next.js",
    stage:"Series E", raised:"$563M", lead:"Accel",
    badges:["Accel","GV","Bedrock"],
    totalRoles:2,
    notes:"Edge platform + Next.js. CDN, build, runtime.",
    jobs:[
      { title:"GRC Analyst", url:"https://job-boards.greenhouse.io/vercel/jobs/6102654004", level:"mid", added:"2026-08-27", posted:"2026-08-26" },
      { title:"Sales Strategy & Operations, Enterprise", url:"https://job-boards.greenhouse.io/vercel/jobs/6236516004", level:"mid", added:"2026-12-09", posted:"2026-11-29" }
    ] },
  { id:"warp", name:"Warp", vertical:"ai",
    sub:"AI-native terminal",
    stage:"Series B", raised:"$73M", lead:"Sequoia",
    badges:["Sequoia","GV"],
    totalRoles:1,
    notes:"Reimagined terminal with AI. Heavy on developer experience, latency, prompt design for code.",
    jobs:[
      { title:"Revenue Operations Specialist", url:"https://jobs.ashbyhq.com/warp/6b4c450d-ab42-426e-afef-32396b9560a6", level:"mid", added:"2026-08-28", posted:"2026-08-27" }
    ] },
  { id:"alphasense", name:"AlphaSense", vertical:"ai",
    sub:"AI market intelligence",
    stage:"Series F", raised:"$650M+", lead:"BDT",
    badges:["BDT","Viking","Goldman"],
    totalRoles:1,
    notes:"NYC enterprise AI search over financial docs. Retrieval + integrations.",
    jobs:[
      { title:"Research Quality Analyst", url:"https://job-boards.greenhouse.io/alphasense/jobs/8692344002", level:"mid", added:"2026-08-29", posted:"2026-08-28" }
    ] },
  { id:"garage", name:"Garage", vertical:"marketplace",
    sub:"Marketplace for industrial assets",
    stage:"Seed", raised:"YC + Founders Fund", lead:"Founders Fund",
    badges:["Founders Fund","YC"],
    totalRoles:1,
    notes:"YC W24. NYC. Trucks, machinery, equipment.",
    jobs:[
      { title:"People Strategy & Operations", url:"https://jobs.ashbyhq.com/garage/57ff110d-1c9c-412f-b176-fd1fb0bb8449", level:"mid", added:"2026-09-01", posted:"2026-07-21" }
    ] },
  { id:"braze", name:"Braze", vertical:"saas",
    sub:"Customer engagement (NASDAQ)",
    stage:"Public", raised:"$175M pre-IPO", lead:"ICONIQ",
    badges:["NASDAQ","ICONIQ","Battery"],
    totalRoles:2,
    notes:"Public co. Cross-channel CRM messaging at scale.",
    jobs:[
      { title:"People Data Analyst", url:"https://job-boards.greenhouse.io/braze/jobs/8400152", level:"mid", added:"2026-12-09", posted:"2026-11-30", years:1 },
      { title:"Legal Operations Analyst", url:"https://job-boards.greenhouse.io/braze/jobs/8509644", level:"mid", added:"2026-12-23", posted:"2026-12-22" }
    ] },
  { id:"gusto", name:"Gusto", vertical:"fintech",
    sub:"Payroll / HR for SMBs",
    stage:"Series E", raised:"$716M", lead:"Generation",
    badges:["Generation","Kleiner","YC"],
    totalRoles:1,
    notes:"Payroll engine + benefits. Compliance, money movement, multi-state tax.",
    jobs:[
      { title:"AI Quality and Evals Analyst", url:"https://job-boards.greenhouse.io/gusto/jobs/8244953", level:"mid", added:"2026-12-23", posted:"2026-12-22" }
    ] },
  { id:"seatgeek", name:"SeatGeek", vertical:"marketplace",
    sub:"Live-events ticketing",
    stage:"Series E", raised:"$338M", lead:"Wellington",
    badges:["Wellington","Accel","Causeway"],
    totalRoles:1,
    notes:"Tickets marketplace + primary-issuer platform. Marketplace ranking, payments, integrations.",
    jobs:[
      { title:"Paid Social & Programmatic Analyst", url:"https://seatgeek.com/jobs/8180508?gh_jid=8180508", level:"mid", added:"2026-09-05", posted:"2026-09-04" }
    ] },
  { id:"meow", name:"Meow", vertical:"fintech",
    sub:"SMB treasury + business banking",
    stage:"Series A", raised:"$27M", lead:"Tiger",
    badges:["Tiger","a16z"],
    totalRoles:1,
    notes:"NYC HQ. T-bill yield for startups.",
    jobs:[
      { title:"Operations Analyst", url:"https://jobs.ashbyhq.com/meow/c9d17bd6-3a9e-4d99-8e35-5b14acd444f1", level:"mid", added:"2026-12-15", posted:"2026-12-14", years:1 }
    ] },
  { id:"mongodb", name:"MongoDB", vertical:"devtools",
    sub:"Document database (NASDAQ)",
    stage:"Public", raised:"$311M pre-IPO", lead:"Sequoia",
    badges:["NASDAQ","Sequoia","Union Square"],
    totalRoles:2,
    notes:"Public co. Database internals, distributed systems.",
    jobs:[
      { title:"Compensation Analyst", url:"https://www.mongodb.com/careers/job/?gh_jid=8400945", level:"mid", added:"2026-12-12", posted:"2026-12-11", pay:{"min":54000,"max":106000,"interval":"year"}, paySource:"posted", years:4 },
      { title:"Business Operations Analyst", url:"https://www.mongodb.com/careers/job/?gh_jid=8488379", level:"mid", added:"2026-12-17", posted:"2026-12-16" }
    ] },
  { id:"navan", name:"Navan", vertical:"saas",
    sub:"Business travel + expense",
    stage:"Series G", raised:"$2B", lead:"Andreessen Horowitz",
    badges:["a16z","Lightspeed","Greenoaks"],
    totalRoles:2,
    notes:"Modern T&E platform (formerly TripActions). Travel inventory, expense, payments.",
    jobs:[
      { title:"People Analyst", url:"https://navan.com/careers/openings?gh_jid=8458131", level:"mid", added:"2026-12-09", posted:"2026-12-07", pay:{"min":57225,"max":127300,"interval":"year"}, paySource:"posted", years:2 },
      { title:"Revenue Operations Analyst", url:"https://navan.com/careers/openings?gh_jid=8468672", level:"mid", added:"2026-12-10", posted:"2026-12-09", pay:{"min":67500,"max":120000,"interval":"year"}, paySource:"posted" }
    ] },
  { id:"rho", name:"Rho", vertical:"fintech",
    sub:"Business banking + spend mgmt",
    stage:"Series B", raised:"$200M", lead:"Dragoneer",
    badges:["Dragoneer","DFJ Growth"],
    totalRoles:1,
    notes:"NYC fintech. Corporate cards + treasury; payments systems.",
    jobs:[
      { title:"Revenue Operations Associate", url:"https://jobs.ashbyhq.com/rho/81646f45-84c6-4b94-9ce1-303d67a3e232", level:"entry", added:"2026-12-09", posted:"2026-12-07", years:1 }
    ] },
  { id:"mastercard", name:"Mastercard", vertical:"fintech",
    sub:"Card network (NYSE: MA)",
    stage:"Public", raised:"(NYSE: MA)", lead:"NYSE",
    badges:["NYSE"],
    totalRoles:1,
    notes:"Purchase NY HQ.",
    jobs:[
      { title:"Specialist, B2B Marketing Operations", url:"https://mastercard.wd1.myworkdayjobs.com/en-US/CorporateCareers/job/Purchase-New-York/Specialist--B2B-Marketing_R-291801-1", level:"mid", added:"2026-10-10" }
    ] },
  { id:"ridgeline", name:"Ridgeline", vertical:"saas",
    sub:"Cloud OS for investment mgmt",
    stage:"Series C", raised:"$278M", lead:"Wellington",
    badges:["Wellington","Sequoia"],
    totalRoles:1,
    notes:"Modern investment-management platform. Vertical SaaS at scale.",
    jobs:[
      { title:"Financial Systems Analyst", url:"https://boards.greenhouse.io/ridgeline/jobs/7994584003?gh_jid=7994584003", level:"mid", added:"2026-09-24", posted:"2026-09-23", years:3 }
    ] },
  { id:"hellofresh", name:"HelloFresh", vertical:"consumer",
    sub:"Meal kits",
    stage:"Public", raised:"(FSE: HFG)", lead:"FSE",
    badges:["FSE"],
    totalRoles:1,
    notes:"NYC + Berlin offices.",
    jobs:[
      { title:"Procurement Buyer", url:"https://careers.hellofresh.com/global/en/job/8325866?gh_jid=8325866", level:"mid", added:"2026-12-09", posted:"2026-12-01", pay:{"min":68040,"max":72900,"interval":"year"}, paySource:"posted", years:1 }
    ] },
  { id:"taboola", name:"Taboola", vertical:"saas",
    sub:"Content + ad tech",
    stage:"Public", raised:"(NASDAQ: TBLA)", lead:"NASDAQ",
    badges:["NASDAQ"],
    totalRoles:1,
    notes:"NYC major office. Recommendation engine, big data pipelines.",
    jobs:[
      { title:"Salesforce and GenAI System Analyst", url:"https://www.taboola.com/careers/job/8173563?gh_jid=8173563", level:"mid", added:"2026-10-06", posted:"2026-10-06", pay:{"min":100000,"max":123000,"interval":"year"}, paySource:"posted", years:2 }
    ] },
  { id:"blackstone", name:"Blackstone", vertical:"fintech",
    sub:"Alt asset manager (NYSE: BX)",
    stage:"Public", raised:"(NYSE: BX)", lead:"NYSE",
    badges:["NYSE"],
    totalRoles:3,
    notes:"NYC HQ.",
    jobs:[
      { title:"Blackstone Multi-Asset Investing (BXMA) - AI & Quantitative Analytics, Associate", url:"https://blackstone.wd1.myworkdayjobs.com/en-US/Blackstone_Careers/job/New-York/Blackstone-Multi-Asset-Investing--BXMA----AI---Quantitative-Analytics--Associate_46625", level:"entry", added:"2026-12-11", years:3 },
      { title:"Event Planner, Analyst - Corporate Affairs", url:"https://blackstone.wd1.myworkdayjobs.com/en-US/Blackstone_Careers/job/New-York/Event-Planner--Analyst---Corporate-Affairs_46823", level:"mid", added:"2026-12-17" },
      { title:"Blackstone Infrastructure Partners - Institutional Client Solutions (ICS) - Product Specialist - Analyst", url:"https://blackstone.wd1.myworkdayjobs.com/en-US/Blackstone_Careers/job/New-York/Blackstone-Infrastructure-Partners---Institutional-Client-Solutions--ICS----Product-Specialist---Analyst_47011-1", level:"mid", added:"2026-12-23" }
    ] },
  { id:"drw", name:"DRW", vertical:"fintech",
    sub:"Principal trading firm",
    stage:"Private", raised:"Self-funded", lead:"\u2014",
    badges:["Privately held"],
    totalRoles:2,
    notes:"NYC/Chicago quant trading. Low-latency systems, market data, analytics \u2014 C++/Python heavy.",
    jobs:[
      { title:"Data Analyst, Exploration", url:"https://job-boards.greenhouse.io/drweng/jobs/8189760", level:"mid", added:"2026-12-09", posted:"2026-11-23", years:1 },
      { title:"Surveillance Analyst", url:"https://job-boards.greenhouse.io/drweng/jobs/8313342", level:"mid", added:"2026-12-09", posted:"2026-11-23", pay:{"min":100000,"max":150000,"interval":"year"}, paySource:"posted", years:5 }
    ] },
  { id:"clear", name:"CLEAR", vertical:"security",
    sub:"Identity verification (NYSE: YOU)",
    stage:"Public", raised:"$700M+", lead:"NYSE",
    badges:["NYSE","T. Rowe Price"],
    totalRoles:1,
    notes:"NYC identity platform. Biometric verification at airports + healthcare; backend + data eng.",
    jobs:[
      { title:"Program Analyst, PreCheck", url:"https://job-boards.greenhouse.io/clear/jobs/8498468", level:"mid", added:"2026-12-19", posted:"2026-12-18", years:1 }
    ] },
  { id:"squarespace", name:"Squarespace", vertical:"saas",
    sub:"Website builder + payments",
    stage:"Take-private", raised:"$278M pre-IPO", lead:"Permira",
    badges:["Permira","General Atlantic"],
    totalRoles:1,
    notes:"Hosting, builder, payments at scale.",
    jobs:[
      { title:"GRC Analyst", url:"https://www.squarespace.com/about/careers?gh_jid=8223803", level:"mid", added:"2026-10-01", posted:"2026-09-30", years:3 }
    ] },
  { id:"dashlane", name:"Dashlane", vertical:"security",
    sub:"Password manager / identity",
    stage:"Series D", raised:"$200M+", lead:"Sequoia",
    badges:["Sequoia","Bessemer"],
    totalRoles:1,
    notes:"NYC HQ. Snyk-adjacent security, mature eng org.",
    jobs:[
      { title:"Revenue Operations Associate, Marketing", url:"https://job-boards.greenhouse.io/dashlane/jobs/8244059", level:"entry", added:"2026-10-02", posted:"2026-10-01", years:2 }
    ] },
  { id:"reddit", name:"Reddit", vertical:"media",
    sub:"Social discussion platform (NYSE)",
    stage:"Public", raised:"$1.3B pre-IPO", lead:"Advance",
    badges:["NYSE","Advance","Tencent"],
    totalRoles:1,
    notes:"Public co. Massive social platform with rich data + recs.",
    jobs:[
      { title:"Revenue Strategy & Operations Partner", url:"https://job-boards.greenhouse.io/reddit/jobs/8239905", level:"mid", added:"2026-10-02", posted:"2026-10-01", pay:{"min":180200,"max":252300,"interval":"year"}, paySource:"posted", years:5 }
    ] },
  { id:"talkspace", name:"Talkspace", vertical:"health",
    sub:"Online therapy (NASDAQ)",
    stage:"Public", raised:"$110M pre-IPO", lead:"Norwest",
    badges:["NASDAQ","Norwest"],
    totalRoles:2,
    notes:"Telehealth platform \u2014 therapy networks, intake, claims.",
    jobs:[
      { title:"Data Analyst", url:"https://www.talkspace.com/careers/job?gh_jid=6214066004", level:"mid", added:"2026-10-02", posted:"2026-10-01", years:3 },
      { title:"Network Planning Analyst", url:"https://www.talkspace.com/careers/job?gh_jid=6215751004", level:"mid", added:"2026-10-08", posted:"2026-10-07", years:3 }
    ] },
  { id:"sonymusic", name:"Sony Music Entertainment", vertical:"media",
    sub:"Global record label (Sony subsidiary)",
    stage:"Public", raised:"(Sony subsidiary)", lead:"Sony",
    badges:["Sony"],
    totalRoles:1,
    notes:"NYC HQ. Includes The Orchard, Alamo, Columbia. 3 NYC eng today (Data Privacy, Emerging Tech, Sr PM D2C).",
    jobs:[
      { title:"Analyst, Financial Planning & Analysis – Data and Reporting", url:"https://job-boards.greenhouse.io/sonymusicentertainment/jobs/8985518002", level:"mid", added:"2026-12-22", posted:"2026-12-15", pay:{"min":66300,"max":69000,"interval":"year"}, paySource:"posted", years:0 }
    ] },
  { id:"databricks", name:"Databricks", vertical:"devtools",
    sub:"Data + AI platform (private)",
    stage:"Late stage", raised:"$10B+", lead:"T. Rowe Price",
    badges:["T. Rowe Price","Fidelity"],
    totalRoles:1,
    notes:"SF HQ, NYC hires. $62B valuation. Field ops + revenue analyst + BI hires.",
    jobs:[
      { title:"Sr. AI Operations Specialist \u2014 Sales Operations", url:"https://databricks.com/company/careers/open-positions/job?gh_jid=8821953002", level:"mid", added:"2026-10-06", posted:"2026-10-06", pay:{"min":125000,"max":171950,"interval":"year"}, paySource:"posted" }
    ] },
  { id:"octus", name:"Octus", vertical:"fintech",
    sub:"Legal + credit intelligence SaaS",
    stage:"Late stage", raised:"$200M+", lead:"Warburg Pincus",
    badges:["Warburg Pincus"],
    totalRoles:1,
    notes:"NYC HQ. LLM workflows on legal docs (fka Reorg).",
    jobs:[
      { title:"Legal Analyst", url:"https://job-boards.greenhouse.io/octus/jobs/5263628007", level:"mid", added:"2026-12-09", posted:"2026-10-13", years:4 }
    ] },
  { id:"pagaya", name:"Pagaya", vertical:"fintech",
    sub:"AI lending platform (NASDAQ)",
    stage:"Public", raised:"$500M+ pre-IPO", lead:"Israel Growth Partners",
    badges:["NASDAQ","Aflac","Viola"],
    totalRoles:1,
    notes:"NYC AI-lending. ML credit + capital-markets plumbing.",
    jobs:[
      { title:"Analyst, Treasury", url:"https://job-boards.greenhouse.io/pagaya/jobs/8014453003", level:"mid", added:"2026-10-07", posted:"2026-10-06", pay:{"min":85000,"max":100000,"interval":"year"}, paySource:"posted" }
    ] },
  { id:"crusoe", name:"Crusoe", vertical:"climate",
    sub:"Flare-gas + clean-energy AI datacenters",
    stage:"Series C", raised:"$1.4B+", lead:"G2 Venture Partners",
    badges:["G2 VP","Founders Fund"],
    totalRoles:1,
    notes:"NYC office. Novel energy-transition compute.",
    jobs:[
      { title:"Analyst/Associate, Investor Relations", url:"https://jobs.ashbyhq.com/Crusoe/f77006c7-a8cd-49b5-9216-8a661962afbc", level:"entry", added:"2026-12-09", posted:"2026-10-08", years:1 }
    ] },
  { id:"mercury", name:"Mercury", vertical:"fintech",
    sub:"Banking for startups",
    stage:"Series C", raised:"$152M", lead:"CRV",
    badges:["CRV","a16z","Coatue"],
    totalRoles:1,
    notes:"Banking UX + ops. Compliance, money movement.",
    jobs:[
      { title:"Treasury Operations Analyst", url:"https://job-boards.greenhouse.io/mercury/jobs/6221673004", level:"mid", added:"2026-10-10", posted:"2026-10-09", pay:{"min":121700,"max":152100,"interval":"year"}, paySource:"posted", years:2 }
    ] },
  { id:"voxmedia", name:"Vox Media", vertical:"media",
    sub:"Digital media network",
    stage:"Late stage", raised:"$590M+", lead:"NBCUniversal",
    badges:["NBCU","Comcast","General Atlantic"],
    totalRoles:1,
    notes:"NYC media (Vox, The Verge, NY Mag, Eater). CMS + ad tech.",
    jobs:[
      { title:"Commerce Analyst", url:"https://boards.greenhouse.io/voxmedia/jobs/8265879?gh_jid=8265879", level:"mid", added:"2026-10-10", posted:"2026-10-09", pay:{"min":78000,"max":92000,"interval":"year"}, paySource:"posted", years:4 }
    ] },
  { id:"affirm", name:"Affirm", vertical:"fintech",
    sub:"BNPL / consumer credit",
    stage:"Public", raised:"(NASDAQ: AFRM)", lead:"NASDAQ",
    badges:["NASDAQ"],
    totalRoles:2,
    notes:"NYC office. Consumer fintech infra.",
    jobs:[
      { title:"Analyst, Early Career (Full Stack)", url:"https://job-boards.greenhouse.io/affirm/jobs/8039471003", level:"entry", added:"2026-12-09", posted:"2026-12-01" },
      { title:"Compensation Analyst I, Early Career", url:"https://job-boards.greenhouse.io/affirm/jobs/8200669003", level:"entry", added:"2026-12-09", posted:"2026-12-02" }
    ] },
  { id:"alloy", name:"Alloy", vertical:"fintech",
    sub:"Identity decisioning for fintech",
    stage:"Series C", raised:"$207M", lead:"Lightspeed",
    badges:["Lightspeed","Avenir"],
    totalRoles:1,
    notes:"KYC/AML infra. Identity graph, compliance UX.",
    jobs:[
      { title:"Deal Desk Analyst", url:"https://www.alloy.com/about/jobs/detail?gh_jid=8912963002&gh_jid=8912963002", level:"mid", added:"2026-12-09", posted:"2026-11-11" }
    ] },
  { id:"attentive", name:"Attentive", vertical:"saas",
    sub:"SMS marketing platform",
    stage:"Series E", raised:"$863M", lead:"Coatue",
    badges:["Coatue","Bain","Sequoia"],
    totalRoles:1,
    notes:"Conversational SMS. Messaging infra, deliverability, analytics.",
    jobs:[
      { title:"Analyst, GTM FP&A", url:"https://job-boards.greenhouse.io/attentive/jobs/4516928009", level:"mid", added:"2026-12-09", posted:"2026-12-07", years:1 }
    ] },
  { id:"commure", name:"Commure", vertical:"health",
    sub:"AI-native RCM + ambient documentation",
    stage:"Series D", raised:"$870M+", lead:"General Catalyst",
    badges:["GC","Sequoia"],
    totalRoles:1,
    notes:"AI-native revenue cycle + ambient AI scribe + agents for health systems. Powers 130+ health systems, $25B+ in annual claims.",
    jobs:[
      { title:"Sales Strategy & Operations, Agents", url:"https://jobs.ashbyhq.com/Commure/3813f0ae-92b1-42e5-bf69-c1aea604630a", level:"mid", added:"2026-12-09", posted:"2026-10-22", pay:{"min":170000,"max":220000,"interval":"year"}, paySource:"posted" }
    ] },
  { id:"imc", name:"IMC Trading", vertical:"fintech",
    sub:"Global market maker",
    stage:"Private", raised:"Self-funded", lead:"\u2014",
    badges:["Privately held"],
    totalRoles:1,
    notes:"NYC market-making. Ultra-low-latency C++/FPGA, ML for trading; deep systems work.",
    jobs:[
      { title:"Trading Analyst", url:"https://job-boards.eu.greenhouse.io/imc/jobs/5042009101", level:"mid", added:"2026-12-09", posted:"2026-11-30", pay:{"min":200000,"max":250000,"interval":"year"}, paySource:"posted", years:2 }
    ] },
  { id:"industrious", name:"Industrious", vertical:"saas",
    sub:"Flex office real estate",
    stage:"Acquired", raised:"$220M+ (CBRE)", lead:"CBRE",
    badges:["CBRE"],
    totalRoles:1,
    notes:"NYC HQ. Flex workspace tech, global network.",
    jobs:[
      { title:"Pricing Analyst", url:"https://jobs.ashbyhq.com/industrious/a7442df0-ff2a-4590-bcb7-b51d10d8f9dc", level:"mid", added:"2026-12-09", posted:"2026-11-04" }
    ] },
  { id:"openai", name:"OpenAI", vertical:"ai",
    sub:"GPT / ChatGPT / API",
    stage:"Late stage", raised:"$57B+", lead:"Microsoft",
    badges:["Microsoft","Thrive","Khosla"],
    totalRoles:3,
    notes:"FDE-style 'solutions' work + applied research. Bar is extreme; emphasizes shipping + safety judgment.",
    jobs:[
      { title:"Risk Discovery Analyst, Agentic Risks", url:"https://jobs.ashbyhq.com/openai/1c0ae0f8-2d2f-4a1d-8934-2925601e5015", level:"mid", added:"2026-12-09", posted:"2026-12-03", pay:{"min":198000,"max":320000,"interval":"year"}, paySource:"posted", years:3 },
      { title:"GTM Strategy & Operations, Technical Success (AAA)", url:"https://jobs.ashbyhq.com/openai/a2321d29-953b-4246-bdf3-f1e4168aa338", level:"mid", added:"2026-12-16", posted:"2026-12-15", pay:{"min":239000,"max":265000,"interval":"year"}, paySource:"posted", years:8 },
      { title:"GTM Strategy & Operations, Commercial", url:"https://jobs.ashbyhq.com/openai/071802bc-4af9-467b-8c64-b111db58eb12", level:"mid", added:"2026-12-22", posted:"2026-12-21", pay:{"min":239000,"max":265000,"interval":"year"}, paySource:"posted", years:8 }
    ] },
  { id:"peloton", name:"Peloton", vertical:"consumer",
    sub:"Connected fitness (NASDAQ)",
    stage:"Public", raised:"$1.2B pre-IPO", lead:"TCV",
    badges:["NASDAQ","TCV","Tiger"],
    totalRoles:1,
    notes:"Public co. Connected hardware + content + subscription.",
    jobs:[
      { title:"Sr. Analyst, GTM Finance", url:"https://careers.onepeloton.com/en/all-jobs/?gh_jid=8384619", level:"mid", added:"2026-12-09", posted:"2026-11-17", pay:{"min":106300,"max":125750,"interval":"year"}, paySource:"posted", years:3 }
    ] },
  { id:"socotec", name:"Socotec", vertical:"saas",
    sub:"TIC + AI platform",
    stage:"PE-backed", raised:"~$2B rev", lead:"Cobepa",
    badges:["Cobepa"],
    totalRoles:1,
    notes:"151 W 42nd St Manhattan. SWE applied AI + data infra roles.",
    jobs:[
      { title:"Energy Analyst", url:"https://jobs.smartrecruiters.com/Socotec/744000157836760", level:"mid", added:"2026-12-09", posted:"2026-10-26", years:0 }
    ] },
  { id:"soundcloud", name:"SoundCloud", vertical:"media",
    sub:"Audio streaming + creator platform",
    stage:"Late stage", raised:"$655M+", lead:"Sirius XM",
    badges:["Sirius XM","Atlantic"],
    totalRoles:1,
    notes:"Audio + creator platform. Streaming infra, recs, monetization.",
    jobs:[
      { title:"Analyst - Community Intelligence", url:"https://job-boards.greenhouse.io/soundcloud71/jobs/8933732002", level:"mid", added:"2026-12-09", posted:"2026-11-10", years:2 }
    ] },
  { id:"unitedmasters", name:"UnitedMasters", vertical:"media",
    sub:"Music distribution + artist services",
    stage:"Series B", raised:"$70M+", lead:"Andreessen Horowitz",
    badges:["a16z","Alphabet"],
    totalRoles:1,
    notes:"NYC independent-artist distribution + label services. Music data, payments, integrations.",
    jobs:[
      { title:"Jr. Royalties Analyst", url:"https://job-boards.greenhouse.io/unitedmasterstranslation/jobs/8935120002", level:"entry", added:"2026-12-09", posted:"2026-12-01", pay:{"min":65000,"max":75000,"interval":"year"}, paySource:"posted", years:2 }
    ] },
  { id:"verkada", name:"Verkada", vertical:"saas",
    sub:"Enterprise physical security",
    stage:"Series D", raised:"$460M", lead:"Sequoia",
    badges:["Sequoia","Meritech","Felicis"],
    totalRoles:1,
    notes:"SF HQ, NYC office. Ops + growth analyst hires.",
    jobs:[
      { title:"Sales Strategy & Operations (Sr.) Associate, Enterprise", url:"https://job-boards.greenhouse.io/verkada/jobs/5267870007", level:"entry", added:"2026-12-09", posted:"2026-11-23", pay:{"min":125000,"max":165000,"interval":"year"}, paySource:"posted", years:3 }
    ] },
  { id:"via", name:"Via", vertical:"saas",
    sub:"Transit tech + mobility platform",
    stage:"Series G", raised:"$988M", lead:"83North",
    badges:["83North","Exor","Pitango"],
    totalRoles:1,
    notes:"NYC mobility. Transit routing + optimization; logistics + ML systems.",
    jobs:[
      { title:"Strategy & Operations - Launch", url:"https://job-boards.greenhouse.io/via/jobs/8912266002", level:"mid", added:"2026-12-09", posted:"2026-12-02", years:5 }
    ] },
  { id:"brex", name:"Brex", vertical:"fintech",
    sub:"Corporate cards + spend mgmt (acq. by Capital One Apr 2026)",
    stage:"Series D", raised:"$1.5B", lead:"DST",
    badges:["YC","DST","Greenoaks"],
    totalRoles:1,
    notes:"Cards, banking, expense. Now part of Capital One; still hiring under Brex brand. PCI, ledger, large eng org.",
    jobs:[
      { title:"Commissions Analyst", url:"https://www.brex.com/careers/8983321002?gh_jid=8983321002", level:"mid", added:"2026-12-12", posted:"2026-12-11", years:1 }
    ] },
  { id:"cognition", name:"Cognition", vertical:"ai",
    sub:"Devin \u2014 autonomous SWE agent",
    stage:"Series A", raised:"$196M", lead:"Founders Fund",
    badges:["Founders Fund","8VC"],
    totalRoles:1,
    notes:"Autonomous code agent. Agent reliability + eval depth.",
    jobs:[
      { title:"Strategy & Operations, Customer Marketing", url:"https://jobs.ashbyhq.com/cognition/a4797878-8027-4334-8cc3-dd553cf722c6", level:"mid", added:"2026-12-12", posted:"2026-11-24" }
    ] },
  { id:"prosper-ai", name:"Prosper", vertical:"health",
    sub:"AI voice agents for patient calls at health systems",
    stage:"Seed", raised:"YC", lead:"Y Combinator",
    badges:["YC"],
    totalRoles:1,
    notes:"YC S23. NYC.",
    jobs:[
      { title:"GTM Strategy & Operations Associate", url:"https://jobs.ashbyhq.com/prosper-ai/7ff57a2e-954b-4541-98fd-d93fdb78ec6d", level:"entry", added:"2026-12-12", posted:"2026-12-12" }
    ] },
  { id:"cohere", name:"Cohere", vertical:"ai",
    sub:"Enterprise LLM platform",
    stage:"Series C", raised:"$945M", lead:"Inovia",
    badges:["Inovia","Index","Tiger","NVIDIA"],
    totalRoles:1,
    notes:"Enterprise LLM toolchain. Strong RAG + finetuning depth.",
    jobs:[
      { title:"RevOps Deal Desk Analyst", url:"https://jobs.ashbyhq.com/cohere/603cdc81-013f-48fb-98f1-ec3e69e0bfbf", level:"mid", added:"2026-12-16", posted:"2026-12-15", pay:{"min":125000,"max":155000,"interval":"year"}, paySource:"posted", years:3 }
    ] },
  { id:"plaid", name:"Plaid", vertical:"fintech",
    sub:"Banking API + financial data",
    stage:"Series D", raised:"$734M", lead:"Altimeter",
    badges:["Altimeter","a16z","Index"],
    totalRoles:1,
    notes:"Bank-data connectivity infra. Integration breadth, reliability.",
    jobs:[
      { title:"Business Operations", url:"https://jobs.ashbyhq.com/plaid/6b08e0e9-2159-4002-bf54-b30dd5bda80c", level:"mid", added:"2026-12-16", posted:"2026-12-15", pay:{"min":162000,"max":237000,"interval":"year"}, paySource:"posted" }
    ] },
  { id:"robinhood", name:"Robinhood", vertical:"fintech",
    sub:"Retail brokerage (NASDAQ)",
    stage:"Public", raised:"$5.6B pre-IPO", lead:"DST",
    badges:["NASDAQ","DST","Sequoia"],
    totalRoles:1,
    notes:"Public co. Markets infra, latency, identity.",
    jobs:[
      { title:"Finance & Strategy Analyst", url:"https://boards.greenhouse.io/robinhood/jobs/8469660?t=gh_src=&gh_jid=8469660", level:"mid", added:"2026-12-17", posted:"2026-12-16" }
    ] }
];

/* ---------- COMPANY DOMAINS (for Clearbit public logo CDN) ---------- */
const COMPANY_DOMAINS = {
  affirm:"affirm.com", alchemy:"alchemy.com", alloy:"alloy.com",
  alphasense:"alphasense.com", anthropic:"anthropic.com", attentive:"attentive.com",
  baseten:"baseten.co", blackrock:"blackrock.com", blackstone:"blackstone.com",
  box:"box.com", braze:"braze.com", brex:"brex.com",
  capco:"capco.com", clear:"clearme.com", "cockroach-labs":"cockroachlabs.com",
  "codes-health":"codeshealth.co", cognition:"cognition.ai", cohere:"cohere.com",
  commure:"commure.com", coreweave:"coreweave.com", crusoe:"crusoe.ai",
  cursor:"cursor.com", dashlane:"dashlane.com", databricks:"databricks.com",
  datadog:"datadoghq.com", decagon:"decagon.ai", drw:"drw.com",
  elevenlabs:"elevenlabs.io", equinox:"equinox.com", etsy:"etsy.com",
  faire:"faire.com", fanduel:"fanduel.com", figma:"figma.com",
  flexport:"flexport.com", "flow-traders":"flowtraders.com", garage:"garage.com",
  gemini:"gemini.com", gusto:"gusto.com", hang:"hang.xyz",
  harvey:"harvey.ai", hellofresh:"careers.hellofresh.com", hopper:"hopper.com",
  imc:"imc.com", industrious:"industriousoffice.com", "jane-street":"janestreet.com",
  justworks:"justworks.com", kalshi:"kalshi.com", linkedin:"linkedin.com",
  lithic:"lithic.com", lovable:"lovable.dev", lyft:"lyft.com",
  meow:"meow.com", mercury:"mercury.com", metropolis:"metropolis.io",
  middesk:"middesk.com", modal:"modal.com", "modern-treasury":"moderntreasury.com",
  mongodb:"mongodb.com", navan:"navan.com", "nyc-gov":"nyc.gov",
  octus:"octus.com", okta:"okta.com", openai:"openai.com",
  oscar:"hioscar.com", pagaya:"pagaya.com", palantir:"palantir.com",
  partiful:"partiful.com", peloton:"onepeloton.com", perplexity:"perplexity.ai",
  pinterest:"pinterest.com", plaid:"plaid.com", point72:"point72.com",
  pointone:"pointone.ai", polymarket:"polymarket.com", "prosper-ai":"prosper.ai",
  ramp:"ramp.com", reddit:"reddit.com", rho:"rho.co",
  ridgeline:"ridgelineapps.com", rilla:"rillavoice.com", ripple:"ripple.com",
  robinhood:"robinhood.com", scaleai:"scale.com", seatgeek:"seatgeek.com",
  sisense:"sisense.com", socotec:"socotec.com", sofi:"sofi.com",
  sonder:"sonder.com", sonymusic:"sonymusic.com", soundcloud:"soundcloud.com",
  spotify:"spotify.com", squarespace:"squarespace.com", stripe:"stripe.com",
  taboola:"taboola.com", talkspace:"talkspace.com", "the-trade-desk":"thetradedesk.com",
  tomo:"tomo.com", turing:"turing.com", unitedmasters:"unitedmasters.com",
  vercel:"vercel.com", verkada:"verkada.com", vestwell:"vestwell.com",
  via:"ridewithvia.com", voxmedia:"voxmedia.com", warp:"warp.dev",
  wealthfront:"wealthfront.com", zocdoc:"zocdoc.com",
};

window.DATA = { COMPANIES, COMPANY_DOMAINS, COMPANIES_VERIFIED_AT };
