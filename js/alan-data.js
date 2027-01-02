// alan — job board data (generated; do not hand-edit)
// Regenerate: scripts/pipeline.sh alan

/* ---------- COMPANIES ----------
 * NYC board for profile 'alan'. Every posting below was live on
 * the company's public ATS JSON when verified (2026-09-28) and matched the
 * profile's title + location filters (profiles/alan.json).
 * URLs link directly to the posting (not aggregators).
 *
 * Regenerate with:
 *   python3 scripts/refresh-companies.py --profile alan
 * or run the whole pipeline:
 *   scripts/pipeline.sh alan
 *
 * Schema: { id, name, vertical, sub, stage, raised, lead, badges[],
 *           totalRoles, notes, jobs[{ title, url, level, posted, added }] }
 *  - totalRoles == jobs.length (full set; the card slices to 3 for preview).
 */
const COMPANIES_VERIFIED_AT = '2027-01-02';
const COMPANIES = [
  { id:"altusgroup", name:"Altus Group", vertical:"brokerage",
    sub:"Altus Group",
    stage:"\u2014", raised:"\u2014", lead:"\u2014",
    badges:[],
    totalRoles:2,
    notes:"Listed REIT, owner-operator, brokerage or real-estate service firm \u2014 acquisitions, asset management and underwriting.",
    jobs:[
      { title:"Real Estate Valuation Consultant, Advisory", url:"https://altusgroup.wd3.myworkdayjobs.com/en-US/Altusgroup/job/835----New-York/Sr-Consultant--Advisory_R0013790", level:"associate", added:"2026-09-28", summary:"Compensation Range: $65,000 - $95,000 Compensation Disclaimer: The salary range listed reflects the base pay for this role at Altus Group and is provided where required by local…" },
      { title:"Senior Analyst, Real Estate Valuation", url:"https://altusgroup.wd3.myworkdayjobs.com/en-US/Altusgroup/job/835----New-York/Real-Estate-Valuation-Sr-Analyst_R0013903", level:"senior", added:"2026-12-13" }
    ] },
  { id:"arborrealtytrust", name:"Arbor Realty Trust", vertical:"lender",
    sub:"Arbor Realty Trust",
    stage:"\u2014", raised:"\u2014", lead:"\u2014",
    badges:[],
    totalRoles:1,
    notes:"Real-estate debt, mortgage REIT or capital-markets shop \u2014 originations, underwriting and credit.",
    jobs:[
      { title:"Senior Special Servicing Asset Manager", url:"https://arbor.com/jobs?gh_jid=7850005003", level:"senior", added:"2026-09-28", posted:"2026-09-22", years:5, summary:"The Senior Special Servicing Asset Manager is responsible for managing the Special Servicing of a portfolio of Agency (Freddie Mac and/or Fannie Mae) loans, which are in default or…" }
    ] },
  { id:"blackrock", name:"BlackRock", vertical:"fintech",
    sub:"World's largest asset manager (NYSE: BLK)",
    stage:"Public", raised:"$2.6B pre-IPO", lead:"NYSE",
    badges:["NYSE","S&P 500"],
    totalRoles:1,
    notes:"NYC HQ. Aladdin platform \u2014 risk + portfolio mgmt. Heavy systems / data eng.",
    jobs:[
      { title:"Director, Aladdin Product Management, Private Credit", url:"https://blackrock.wd1.myworkdayjobs.com/en-US/BlackRock_Professional/job/New-York-NY/Director--Aladdin-Product-Management--Private-Credit_R264597", level:"senior", added:"2026-09-28", years:15, summary:"We are seeking a strategic and execution-focused leader for our Aladdin Product Management Private Credit technology team." }
    ] },
  { id:"carlylegroup", name:"Carlyle Group", vertical:"assetmgr",
    sub:"Carlyle Group",
    stage:"\u2014", raised:"\u2014", lead:"\u2014",
    badges:[],
    totalRoles:1,
    notes:"Institutional investor or bank with a real-estate investment arm \u2014 acquisitions, portfolio and capital-markets work.",
    jobs:[
      { title:"Product Manager, Global Credit Trading & Operations", url:"https://carlyle.wd1.myworkdayjobs.com/en-US/Carlyle/job/New-York-NY/Product-Manager--Global-Credit-Portfolio-Management_R-00307", level:"associate", added:"2026-09-28", years:6, summary:"Strategy & Vision – 25% · Partner with senior leaders in Private Credit, ABF, Real Assets, and Cross-Platform funds to translate business strategy into actionable domain initiatives." }
    ] },
  { id:"dealpath", name:"Dealpath", vertical:"proptech",
    sub:"Dealpath",
    stage:"\u2014", raised:"\u2014", lead:"\u2014",
    badges:[],
    totalRoles:1,
    notes:"Real-estate technology, brokerage or data provider \u2014 underwriting, transactions and market data.",
    jobs:[
      { title:"Senior Product Manager, Commercial Real Estate", url:"https://www.dealpath.com/job-post/?gh_jid=8443988", level:"senior", added:"2026-12-09", posted:"2026-12-03", years:6, summary:"Senior Product Manager, Commercial Real Estate San Francisco, CA or New York, NY Dealpath is where institutional real estate investors source, underwrite, and close deals." }
    ] },
  { id:"eliseai", name:"EliseAI", vertical:"proptech",
    sub:"EliseAI",
    stage:"\u2014", raised:"\u2014", lead:"\u2014",
    badges:[],
    totalRoles:3,
    notes:"Rental, payments or e-commerce-funnel platform \u2014 application, deposit and order records.",
    jobs:[
      { title:"Associate Product Manager | Housing", url:"https://jobs.ashbyhq.com/EliseAI/be621d3f-b466-4167-b547-6e70168a706c", level:"associate", added:"2027-01-02", posted:"2027-01-02", summary:"EliseAI is rapidly expanding into new product lines serving large, sophisticated customers. As an Associate Product Manager, you will partner closely with Product and Engineering to…" },
      { title:"Founding Senior Product Manager | Healthcare", url:"https://jobs.ashbyhq.com/EliseAI/7aef2fab-63a6-4029-adad-c3418da06f08", level:"senior", added:"2027-01-02", posted:"2027-01-01", years:2, summary:"We’re looking for a Founding Senior Product Manager to lead zero-to-one product development within our healthcare team." },
      { title:"Senior Product Manager | Housing", url:"https://jobs.ashbyhq.com/EliseAI/2684d640-f53e-4bba-b114-cbf64a21874a", level:"senior", added:"2027-01-02", posted:"2027-01-02", years:4, summary:"Housing is one of the most operationally complex industries in the world. Every day, property teams manage high volumes of resident communication, leasing operations, maintenance, payments…" }
    ] },
  { id:"mercury", name:"Mercury", vertical:"fintech",
    sub:"Banking for startups",
    stage:"Series C", raised:"$152M", lead:"CRV",
    badges:["CRV","a16z","Coatue"],
    totalRoles:1,
    notes:"Banking UX + ops. Compliance, money movement.",
    jobs:[
      { title:"Senior Product Manager - Business Lending", url:"https://job-boards.greenhouse.io/mercury/jobs/6098827004", level:"senior", added:"2026-09-28", posted:"2026-08-21", pay:{"min":200700,"max":250900,"interval":"year"}, paySource:"posted", years:7, summary:"Own the vision, strategy, and roadmap for Mercury's business lending product suite Drive the end-to-end customer journey \u2014 eligibility and discovery, application, underwriting and…" }
    ] },
  { id:"rxr", name:"RXR", vertical:"repe",
    sub:"RXR",
    stage:"\u2014", raised:"\u2014", lead:"\u2014",
    badges:[],
    totalRoles:2,
    notes:"Real-estate investment manager, NYC owner-developer or real-estate credit shop \u2014 acquisitions, asset management and development.",
    jobs:[
      { title:"Analyst, Portfolio Manager", url:"https://job-boards.greenhouse.io/rxr/jobs/5515005008", level:"analyst", added:"2026-12-19", posted:"2026-12-18", pay:{"min":85000,"max":95000,"interval":"year"}, paySource:"posted", years:1, summary:"The Analyst will support the portfolio management of RXR’s existing and new real estate private equity and debt funds." },
      { title:"AVP, Portfolio Manager", url:"https://job-boards.greenhouse.io/rxr/jobs/5514986008", level:"associate", added:"2026-12-19", posted:"2026-12-18", pay:{"min":160000,"max":170000,"interval":"year"}, paySource:"posted", years:5, summary:"The Assistant Vice President, Portfolio Management plays a critical leadership role across RXR’s existing and new real estate private equity and debt funds." }
    ] },
  { id:"situsamc", name:"Situs AMC", vertical:"lender",
    sub:"Situs AMC",
    stage:"\u2014", raised:"\u2014", lead:"\u2014",
    badges:[],
    totalRoles:4,
    notes:"Commercial real-estate credit, agency lending, CMBS or loan servicing \u2014 underwriting, originations and asset management.",
    jobs:[
      { title:"AVP, CRE Loan Administration", url:"https://situsamc.wd1.myworkdayjobs.com/en-US/Situsamc/job/New-York-NY/AVP--Loan-Administrator_JR01410", level:"associate", added:"2026-09-28", years:2, summary:"SitusAMC is where the best and most passionate people come to transform our client’s businesses and their own careers." },
      { title:"Senior Analyst, (CRE) Credit Distribution & Loan Syndication", url:"https://situsamc.wd1.myworkdayjobs.com/en-US/Situsamc/job/New-York-NY/Senior-Analyst_JR03195", level:"senior", added:"2026-09-28", years:2, summary:"The Commercial Real Estate (CRE) Credit Distribution & Loan Syndication team is seeking a Senior Analyst / Associate to support the origination, structuring, and distribution of CRE credit…" },
      { title:"Associate-CRE Transaction Management & Closing", url:"https://situsamc.wd1.myworkdayjobs.com/en-US/Situsamc/job/New-York-NY/Associate-CRE-Transaction-Management---Closing_JR03421", level:"associate", added:"2026-12-25" },
      { title:"Vice President, Transaction Manager, Securitized Products-ABS", url:"https://situsamc.wd1.myworkdayjobs.com/en-US/Situsamc/job/New-York-NY/Assistant-Vice-President--Securitized-Products-Asset-back-Financing_JR03328", level:"senior", added:"2026-12-25" }
    ] },
  { id:"stepstonegroup", name:"StepStone Group", vertical:"fintech",
    sub:"StepStone Group",
    stage:"\u2014", raised:"\u2014", lead:"\u2014",
    badges:[],
    totalRoles:1,
    notes:"Investment or private-markets firm \u2014 deal, cap-table and fund administration.",
    jobs:[
      { title:"Analyst, Asset Management - Real Estate", url:"https://www.stepstonegroup.com/current-opportunities/?gh_jid=8031349", level:"analyst", added:"2026-09-28", posted:"2026-09-25", pay:{"min":95000,"max":110000,"interval":"year"}, paySource:"posted", summary:"The Asset Management Analyst will be based in San Francisco, Chicago or New York and will play a critical role in managing, monitoring, and reporting on StepStone’s real estate investments." }
    ] },
  { id:"trepp", name:"Trepp", vertical:"proptech",
    sub:"Trepp",
    stage:"\u2014", raised:"\u2014", lead:"\u2014",
    badges:[],
    totalRoles:1,
    notes:"Real-estate technology, brokerage or data provider \u2014 underwriting, transactions and market data.",
    jobs:[
      { title:"Product Management Analyst", url:"https://www.trepp.com/joining-trepp?gh_jid=8187266", level:"analyst", added:"2026-09-28", posted:"2026-09-18", years:1, summary:"Trepp is a leading provider of innovative data and analytics solutions for CRE, CMBS, CLO, and Lending markets." }
    ] },
  { id:"trimont", name:"Trimont", vertical:"lender",
    sub:"Trimont",
    stage:"\u2014", raised:"\u2014", lead:"\u2014",
    badges:[],
    totalRoles:1,
    notes:"Commercial real-estate credit, agency lending, CMBS or loan servicing \u2014 underwriting, originations and asset management.",
    jobs:[
      { title:"Associate Transaction & Processing", url:"https://trimont.pinpointhq.com/en/postings/79c5fda4-1643-428d-a668-aece25b0dfa4", level:"associate", added:"2026-09-28", summary:"Performs operational accounting activities related to account reconcilement and maintenance. Duties may include: providing operational accounting support to internal business groups and/or…" }
    ] },
  { id:"vts", name:"VTS", vertical:"proptech",
    sub:"VTS",
    stage:"\u2014", raised:"\u2014", lead:"\u2014",
    badges:[],
    totalRoles:2,
    notes:"Real-estate technology, brokerage or data provider \u2014 underwriting, transactions and market data.",
    jobs:[
      { title:"Director, Solutions Consultant", url:"https://job-boards.greenhouse.io/vts/jobs/4742631005", level:"senior", added:"2026-12-09", posted:"2026-11-10", summary:"Partner with the Account Executive as the solutions expert for complex and strategic deals, acting as the subject matter expert and partnering with customers to drive maximum value from our…" },
      { title:"Senior Implementation Manager", url:"https://job-boards.greenhouse.io/vts/jobs/4748069005", level:"senior", added:"2026-12-09", posted:"2026-11-03", years:4, summary:"Implementation is a critical moment in the customer journey: it's where clients first see VTS deliver the value they bought, and where retention truly begins." }
    ] },
  { id:"wellingtonmanagement", name:"Wellington Management", vertical:"assetmgr",
    sub:"Wellington Management",
    stage:"\u2014", raised:"\u2014", lead:"\u2014",
    badges:[],
    totalRoles:1,
    notes:"Alternative asset manager or private-credit fund \u2014 investment, portfolio and credit roles, real estate among them.",
    jobs:[
      { title:"Portfolio Manager, Commercial Real Estate Debt", url:"https://wellington.wd5.myworkdayjobs.com/en-US/External/job/New-York-NY-United-States/Portfolio-Manager--Commercial-Real-Estate-Debt_R94919-1", level:"associate", added:"2026-09-28", years:12, summary:"As part of the continued expansion of our Private Investing capabilities, we are seeking to recruit an experienced investor for our new Commercial Real Estate (CRE) Debt Team." }
    ] },
  { id:"blackstone", name:"Blackstone", vertical:"assetmgr",
    sub:"BREP / BREIT / BREDS",
    stage:"Public", raised:"\u2014", lead:"\u2014",
    badges:["NYSE"],
    totalRoles:1,
    notes:"The largest owner of commercial real estate in the world; the real-estate groups hire associates in New York.",
    jobs:[
      { title:"Real Estate - Portfolio Management (Valuations), Associate", url:"https://blackstone.wd1.myworkdayjobs.com/en-US/Blackstone_Careers/job/New-York/Real-Estate---Portfolio-Management--Valuations---Associate_45826", level:"associate", added:"2026-10-11", summary:"Blackstone is the world’s largest alternative asset manager. Blackstone seeks to deliver compelling returns for institutional and individual investors by strengthening the companies in…" }
    ] },
  { id:"anthropic", name:"Anthropic", vertical:"ai",
    sub:"Claude \u2014 AI safety lab",
    stage:"Series F", raised:"$18B+", lead:"Amazon",
    badges:["Amazon","Google","Spark"],
    totalRoles:1,
    notes:"Heavy values screen; expect ethical-dilemma and downside-risk questions. Applied-AI eng roles are FDE-flavored.",
    jobs:[
      { title:"Data Center Asset Management, Commercial Associate", url:"https://job-boards.greenhouse.io/anthropic/jobs/5468352008", level:"associate", added:"2026-12-09", posted:"2026-12-01", pay:{"min":320000,"max":405000,"interval":"year"}, paySource:"posted", summary:"Anthropic leases large data center campuses from developers, and our compute roadmap depends on those campuses being built, energized and handed over on schedule." }
    ] },
  { id:"costar", name:"CoStar", vertical:"proptech",
    sub:"CoStar",
    stage:"\u2014", raised:"\u2014", lead:"\u2014",
    badges:[],
    totalRoles:1,
    notes:"Real-estate data, underwriting or deal-workflow software \u2014 the tooling CRE investment and credit teams run on.",
    jobs:[
      { title:"Senior Product Manager", url:"https://job-boards.greenhouse.io/costar/jobs/6234758004", level:"senior", added:"2026-12-09", posted:"2026-10-26", summary:"Own major product initiatives, from defining the problem through launch and iteration. Partner closely with design and engineering from early exploration through launch." }
    ] },
  { id:"industrious", name:"Industrious", vertical:"saas",
    sub:"Flex office real estate",
    stage:"Acquired", raised:"$220M+ (CBRE)", lead:"CBRE",
    badges:["CBRE"],
    totalRoles:1,
    notes:"NYC HQ. Flex workspace tech, global network.",
    jobs:[
      { title:"Head of Real Estate Transaction Management & Strategy", url:"https://jobs.ashbyhq.com/industrious/1ea5d48c-e262-40cf-be6d-665b58fe3402", level:"senior", added:"2026-12-09", posted:"2026-11-25", summary:"New York real estate is tight, expensive, and getting harder to win in, and Industrious is still growing its footprint across North America." }
    ] },
  { id:"krollbondratingagency", name:"Kroll Bond Rating Agency", vertical:"assetmgr",
    sub:"Kroll Bond Rating Agency",
    stage:"\u2014", raised:"\u2014", lead:"\u2014",
    badges:[],
    totalRoles:3,
    notes:"Commercial real-estate credit, agency lending, CMBS or loan servicing \u2014 underwriting, originations and asset management.",
    jobs:[
      { title:"CMBS New Issuance – Associate (NY)", url:"https://job-boards.greenhouse.io/krollbondratingagency/jobs/8977304002", level:"associate", added:"2026-12-09", posted:"2026-12-08", pay:{"min":100000,"max":125000,"interval":"year"}, paySource:"posted", summary:"Position Title: CMBS New Issuance - Associate (NY) Entity: Kroll Bond Rating Agency, LLC Employment Type: Full-time Location: New York, NY Summary/Overview : Kroll Bond Rating Agency (KBRA)…" },
      { title:"CMBS - Analyst / Senior Analyst (NY)", url:"https://job-boards.greenhouse.io/krollbondratingagency/jobs/8976456002", level:"senior", added:"2026-12-12", posted:"2026-12-11", pay:{"min":80000,"max":110000,"interval":"year"}, paySource:"posted", years:0, summary:"Position Title: CMBS - Analyst / Senior Analyst (NY) Entity: Kroll Bond Rating Agency, LLC Employment Type: Full-time Location: New York, New York, United States Summary/Overview : KBRA…" },
      { title:"CMBS / CRE - Adjacent Credit Ratings Analyst (NY)", url:"https://job-boards.greenhouse.io/krollbondratingagency/jobs/8985516002", level:"analyst", added:"2026-12-19", posted:"2026-12-18", pay:{"min":100000,"max":125000,"interval":"year"}, paySource:"posted", summary:"Position Title: CMBS / CRE - Adjacent Credit Ratings Analyst (NY) Entity: Kroll Bond Rating Agency, LLC Employment Type: Full-time Location: New York, NY Summary/Overview: Kroll Bond Rating…" }
    ] },
  { id:"obligo", name:"Obligo", vertical:"proptech",
    sub:"Obligo",
    stage:"\u2014", raised:"\u2014", lead:"\u2014",
    badges:[],
    totalRoles:2,
    notes:"Rental, payments or e-commerce-funnel platform \u2014 application, deposit and order records.",
    jobs:[
      { title:"Product Manager - Platform", url:"https://job-boards.greenhouse.io/obligo/jobs/5836724004", level:"associate", added:"2026-12-09", posted:"2026-11-30", summary:"Spend real time with property managers, learning how their buildings run and where renting breaks down Build strong relationships with partners and property management companies: run…" },
      { title:"Product Manager – Renter Growth & Conversion", url:"https://job-boards.greenhouse.io/obligo/jobs/6192810004", level:"associate", added:"2026-12-09", posted:"2026-11-06", pay:{"min":140000,"max":170000,"interval":"year"}, paySource:"posted", summary:"We're looking for a Senior Product Manager to define how renters experience and choose Obligo, building the strategy and systems that turn awareness into adoption across every PMS and…" }
    ] },
  { id:"stripe", name:"Stripe", vertical:"fintech",
    sub:"Payments + financial infra",
    stage:"Late stage", raised:"$8.7B", lead:"Sequoia",
    badges:["Sequoia","a16z","General Catalyst"],
    totalRoles:1,
    notes:"Payments at planet scale. Distributed systems, idempotency, money.",
    jobs:[
      { title:"Real Estate Transactions Manager", url:"https://stripe.com/jobs/search?gh_jid=8393866", level:"associate", added:"2026-12-09", posted:"2026-11-19", years:3, summary:"About Stripe Stripe is a financial infrastructure platform for businesses. Millions of companies - from the world’s largest enterprises to the most ambitious startups - use Stripe to accept…" }
    ] },
  { id:"brex", name:"Brex", vertical:"fintech",
    sub:"Corporate cards + spend mgmt (acq. by Capital One Apr 2026)",
    stage:"Series D", raised:"$1.5B", lead:"DST",
    badges:["YC","DST","Greenoaks"],
    totalRoles:1,
    notes:"Cards, banking, expense. Now part of Capital One; still hiring under Brex brand. PCI, ledger, large eng org.",
    jobs:[
      { title:"Staff Product Manager, Growth (Onboarding & Credit)", url:"https://www.brex.com/careers/8980176002?gh_jid=8980176002", level:"associate", added:"2026-12-10", posted:"2026-12-09", years:7, summary:"As a Staff Product Manager on our Growth team, you will operate at the intersection of product strategy, technical depth, and business impact." }
    ] },
  { id:"sixthstreet", name:"Sixth Street", vertical:"assetmgr",
    sub:"Sixth Street",
    stage:"\u2014", raised:"\u2014", lead:"\u2014",
    badges:[],
    totalRoles:1,
    notes:"Institutional investor or bank with a real-estate investment arm \u2014 acquisitions, portfolio and capital-markets work.",
    jobs:[
      { title:"Asset Based Finance - CRE Debt Associate", url:"https://sixthstreet.wd1.myworkdayjobs.com/en-US/SixthstreetCareers/job/New-York-NY/Asset-Based-Finance-Associate_JR00198", level:"associate", added:"2026-12-11" }
    ] },
  { id:"communitypreservationcorpora", name:"Community Preservation Corporation", vertical:"operator",
    sub:"Community Preservation Corporation",
    stage:"\u2014", raised:"\u2014", lead:"\u2014",
    badges:[],
    totalRoles:1,
    notes:"Multifamily owner, operator or residential developer \u2014 acquisitions, development and asset management.",
    jobs:[
      { title:"Real Estate Finance & Investment Specialist (Multifamily Underwriting & Transaction Management)", url:"https://jobs.ashbyhq.com/community-preservation-corporation/9b59a699-3166-4b43-9ea1-62920b654352", level:"associate", added:"2026-12-15", posted:"2026-12-14", pay:{"min":90000,"max":110000,"interval":"year"}, paySource:"posted", summary:"The Community Preservation Corporation (CPC) believes stable and sustainable affordable housing is the foundation of strong communities, and we strive to contribute to comprehensive…" }
    ] },
  { id:"crossriverbank", name:"Cross River Bank", vertical:"security",
    sub:"Cross River Bank",
    stage:"\u2014", raised:"\u2014", lead:"\u2014",
    badges:[],
    totalRoles:1,
    notes:"Security, government-services or banking-software operator \u2014 scheduling and case files.",
    jobs:[
      { title:"Director, CMBS Banking", url:"https://www.crossriver.com/greenhouse?gh_jid=8237185003", level:"senior", added:"2027-01-01", posted:"2026-12-21", years:10, summary:"Lead diligence across CBG’s commercial lending portfolio. Review loan tapes and credit files, underwrite property cash flows and collateral, and identify loans and pools suitable for…" }
    ] }
];

/* ---------- COMPANY DOMAINS (favicon CDN lookup) ---------- */
const COMPANY_DOMAINS = {
  altusgroup:"altusgroup.com", anthropic:"anthropic.com", arborrealtytrust:"arbor.com",
  blackrock:"blackrock.com", blackstone:"blackstone.com", brex:"brex.com",
  carlylegroup:"carlyle.com", communitypreservationcorpora:"communitypreservationcorporation.com", compstak:"compstak.com",
  costar:"costar.ai", crossriverbank:"crossriver.com", dealpath:"dealpath.com",
  eliseai:"eliseai.com", industrious:"industriousoffice.com", mercury:"mercury.com",
  oaknorth:"oaknorth.com", obligo:"obligo.com", plaid:"plaid.com",
  rxr:"rxr.com", situsamc:"situsamc.com", sixthstreet:"sixthstreet.com",
  stepstonegroup:"stepstonegroup.com", stripe:"stripe.com", trepp:"trepp.com",
  trimont:"trimont.com", vts:"vts.com",
};

window.ALAN_DATA = { COMPANIES, COMPANY_DOMAINS, COMPANIES_VERIFIED_AT };
