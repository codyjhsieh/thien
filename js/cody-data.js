// cody — job board data (generated; do not hand-edit)
// Regenerate: scripts/pipeline.sh cody

/* ---------- COMPANIES ----------
 * NYC board for profile 'cody'. Every posting below was live on
 * the company's public ATS JSON when verified (2026-09-08) and matched the
 * profile's title + location filters (profiles/cody.json).
 * URLs link directly to the posting (not aggregators).
 *
 * Regenerate with:
 *   python3 scripts/refresh-companies.py --profile cody
 * or run the whole pipeline:
 *   scripts/pipeline.sh cody
 *
 * Schema: { id, name, vertical, sub, stage, raised, lead, badges[],
 *           totalRoles, notes, jobs[{ title, url, level, posted, added }] }
 *  - totalRoles == jobs.length (full set; the card slices to 3 for preview).
 */
const COMPANIES_VERIFIED_AT = '2026-12-24';
const COMPANIES = [
  { id:"camber", name:"Camber", vertical:"ai",
    sub:"AI medical billing + RCM",
    stage:"Series A", raised:"$30M", lead:"Andreessen Horowitz",
    badges:["a16z","Foundry"],
    totalRoles:1,
    notes:"AI revenue-cycle / claims-processing platform for healthcare clinics. Claims automation, denial prediction; behavioral-health roots, expanding verticals.",
    jobs:[
      { title:"ERA/EFT Enrollment Specialist", url:"https://jobs.ashbyhq.com/camber/0d507013-a20e-4e9b-874a-4519c58bd371", level:"entry", added:"2026-09-08", posted:"2025-07-09", pay:{"min":18,"max":20,"interval":"hour"}, paySource:"posted", summary:"We're looking for an ERA/EFT Enrollment Specialist who will be responsible for managing the automated receipt of payments and Explanations of Benefits (EOBs) from payers." }
    ] },
  { id:"deepgram", name:"Deepgram", vertical:"ai",
    sub:"Speech AI / STT",
    stage:"Series C", raised:"$86M", lead:"Madrona",
    badges:["Madrona","Tiger","Wing"],
    totalRoles:1,
    notes:"Real-time speech recognition. Streaming protocols, audio pipelines, AI eval.",
    jobs:[
      { title:"People AI Operations Specialist", url:"https://jobs.ashbyhq.com/Deepgram/dbf72159-6a8f-4825-ae7c-124cfda76de4", level:"entry", added:"2026-12-09", posted:"2026-11-18", pay:{"min":123000,"max":150000,"interval":"year"}, paySource:"posted", years:1, summary:"We are building the next generation of People Operations at Deepgram. We're looking for a technically strong, AI-native builder to partner directly with our Director of People Operations to…" }
    ] },
  { id:"lightspeedsystems", name:"Lightspeed Systems", vertical:"education",
    sub:"Lightspeed Systems",
    stage:"\u2014", raised:"\u2014", lead:"\u2014",
    badges:[],
    totalRoles:1,
    notes:"Education platform \u2014 course, roster and content administration.",
    jobs:[
      { title:"Student Safety Specialist (Content Reviewer) - Weekend Days, Part-Time", url:"https://job-boards.greenhouse.io/lightspeedsystems/jobs/8240856003", level:"entry", added:"2026-12-23", posted:"2026-12-22", pay:{"min":16,"max":24,"interval":"hour"}, paySource:"estimate", summary:"Lightspeed’s web filtering and safety monitoring solutions utilize Artificial Intelligence, machine learning, and client input to accurately categorize and analyze internet content and…" }
    ] },
  { id:"sanabenefits", name:"Sana Benefits", vertical:"staffing",
    sub:"Sana Benefits",
    stage:"\u2014", raised:"\u2014", lead:"\u2014",
    badges:[],
    totalRoles:2,
    notes:"HR, payroll or employer-of-record platform \u2014 onboarding and payroll data entry.",
    jobs:[
      { title:"Contract Claims Processor (Month to Month)", url:"https://jobs.lever.co/sanabenefits/f3061f2d-9e60-4d1a-a02d-184596cca57e", level:"entry", added:"2026-12-09", posted:"2026-10-27", pay:{"min":43000,"max":59000,"interval":"year"}, paySource:"posted", summary:"Sana’s vision is to make healthcare easy. All of us can agree healthcare is simply too hard in the US. And our members feel that pain day in and day out." },
      { title:"Contract Network Operations Associate", url:"https://jobs.lever.co/sanabenefits/5006d28a-31ed-4ca7-bbb5-8c67c7e5b509", level:"entry", added:"2026-12-09", posted:"2026-10-27", pay:{"min":20,"max":25,"interval":"hour"}, paySource:"posted", summary:"Sana’s vision is to make healthcare easy. All of us can agree healthcare is simply too hard in the US. And our members feel that pain day in and day out." }
    ] },
  { id:"alcumusgroup", name:"Alcumus Group", vertical:"climate",
    sub:"Alcumus Group",
    stage:"\u2014", raised:"\u2014", lead:"\u2014",
    badges:[],
    totalRoles:1,
    notes:"Carbon accounting, EHS or commodity-data company \u2014 emissions, audit and supplier records.",
    jobs:[
      { title:"Customer Support Representative", url:"https://alcumus.pinpointhq.com/en/postings/c9054b4f-8b53-4b6f-9743-5929980a3e62", level:"entry", added:"2026-09-09", pay:{"min":17,"max":25,"interval":"hour"}, paySource:"estimate", summary:"At Veriforce, we help companies in high-risk industries keep their people, worksites, and supply chains safe and compliant." }
    ] },
  { id:"osano", name:"Osano", vertical:"security",
    sub:"Osano",
    stage:"\u2014", raised:"\u2014", lead:"\u2014",
    badges:[],
    totalRoles:1,
    notes:"Israeli security, privacy or analytics company \u2014 alert triage and account administration.",
    jobs:[
      { title:"Customer Experience Operations Specialist", url:"https://job-boards.greenhouse.io/osano/jobs/5418379008", level:"entry", added:"2026-09-09", posted:"2026-09-08", pay:{"min":19,"max":28,"interval":"hour"}, paySource:"estimate", summary:"As a Customer Experience Operations Specialist, you'll help improve and scale Osano's self-service customer experience by understanding how customers engage with our product, identifying…" }
    ] },
  { id:"midihealth", name:"Midi Health", vertical:"health",
    sub:"Midi Health",
    stage:"\u2014", raised:"\u2014", lead:"\u2014",
    badges:[],
    totalRoles:1,
    notes:"Digital health or diagnostics operator \u2014 intake, records and claims work.",
    jobs:[
      { title:"Operations & Customer Support Associate, Pharmacy", url:"https://job-boards.greenhouse.io/midihealth/jobs/4668052005", level:"entry", added:"2026-09-23", posted:"2026-09-22", pay:{"min":17,"max":25,"interval":"hour"}, paySource:"estimate", years:1, summary:"Operations & Customer Support Associate, Pharmacy: 💊📋 📍 Remote, US-Based Reports to: Operations Manager, E-Commerce The Operations & Customer Support Associate, Pharmacy will play a key…" }
    ] },
  { id:"bloomerang", name:"Bloomerang", vertical:"health",
    sub:"Bloomerang",
    stage:"\u2014", raised:"\u2014", lead:"\u2014",
    badges:[],
    totalRoles:1,
    notes:"Health system, payer or digital-health operator \u2014 high-volume records, intake and claims work.",
    jobs:[
      { title:"Customer Support Specialist (CST/MST/PST)", url:"https://job-boards.greenhouse.io/bloomerang/jobs/4640022005", level:"entry", added:"2026-09-24", posted:"2026-09-23", pay:{"min":17,"max":25,"interval":"hour"}, paySource:"estimate", summary:"As a Customer Support Specialist, you will provide excellent customer service and day-to-day support for all of Bloomerang’s customers by answering their Bloomerang questions via email…" }
    ] },
  { id:"enginegroup", name:"Engine Group", vertical:"adtech",
    sub:"Engine Group",
    stage:"\u2014", raised:"\u2014", lead:"\u2014",
    badges:[],
    totalRoles:1,
    notes:"Agency or digital-services firm \u2014 trafficking, reporting and account coordination.",
    jobs:[
      { title:"Executive Assistant", url:"https://job-boards.greenhouse.io/engine/jobs/8007106003", level:"entry", added:"2026-09-30", posted:"2026-09-29", pay:{"min":88400,"max":122300,"interval":"year"}, paySource:"posted", summary:"We are expanding our Senior Leadership Team and looking for a proactive, highly adaptable Executive Assistant to join our team." }
    ] },
  { id:"connectwise", name:"ConnectWise", vertical:"accounting",
    sub:"ConnectWise",
    stage:"\u2014", raised:"\u2014", lead:"\u2014",
    badges:[],
    totalRoles:1,
    notes:"Tax, accounting or document-management software \u2014 ledger, filing and AP work.",
    jobs:[
      { title:"Software Support Specialist II", url:"https://job-boards.greenhouse.io/connectwise/jobs/4739286005", level:"mid", added:"2026-10-01", posted:"2026-09-30", pay:{"min":19.55,"max":28.75,"interval":"hour"}, paySource:"estimate", summary:"Provides support to partners with a high attention to detail Researches, analyzes, and documents findings May influence others within the Services & Support team through the explanation of…" }
    ] },
  { id:"handshake", name:"Handshake", vertical:"saas",
    sub:"Early-career hiring marketplace",
    stage:"Series F", raised:"$434M", lead:"Kleiner Perkins",
    badges:["Kleiner","Coatue","Valor"],
    totalRoles:1,
    notes:"NYC office. Marketplace at scale.",
    jobs:[
      { title:"Support Specialist, Contract", url:"https://jobs.ashbyhq.com/handshake/e9507060-81b9-44e2-b98e-c6dcf4c4c77b", level:"entry", added:"2026-12-09", posted:"2026-12-03", pay:{"min":25,"max":25,"interval":"hour"}, paySource:"posted", summary:"Handshake is looking to bring on a Support Specialist, Contractor to provide support to our employer, student, and career services users." }
    ] },
  { id:"hummingbirdregtech", name:"Hummingbird RegTech", vertical:"fintech",
    sub:"Hummingbird RegTech",
    stage:"Private", raised:"\u2014", lead:"\u2014",
    badges:[],
    totalRoles:1,
    notes:"Fintech and verification operations \u2014 document review and KYC queues.",
    jobs:[
      { title:"Support Specialist", url:"https://job-boards.greenhouse.io/hummingbirdregtech/jobs/6214398004", level:"entry", added:"2026-10-02", posted:"2026-10-01", pay:{"min":17,"max":25,"interval":"hour"}, paySource:"estimate", summary:"Hummingbird is a remote-first, fully distributed team united by the shared mission of helping fight financial crime." }
    ] },
  { id:"cleargov", name:"ClearGov", vertical:"nonprofit",
    sub:"ClearGov",
    stage:"\u2014", raised:"\u2014", lead:"\u2014",
    badges:[],
    totalRoles:1,
    notes:"Government, civic or public-sector software vendor \u2014 permit, case and constituent records.",
    jobs:[
      { title:"Client Support Specialist", url:"https://job-boards.greenhouse.io/cleargov/jobs/4439086009", level:"entry", added:"2026-10-09", posted:"2026-10-08", pay:{"min":17,"max":25,"interval":"hour"}, paySource:"estimate", summary:"Master ClearGov's Software: Learn, in detail, how client financial data flows through our products; stay current as new features and products launch." }
    ] },
  { id:"talkspace", name:"Talkspace", vertical:"health",
    sub:"Online therapy (NASDAQ)",
    stage:"Public", raised:"$110M pre-IPO", lead:"Norwest",
    badges:["NASDAQ","Norwest"],
    totalRoles:1,
    notes:"Telehealth platform \u2014 therapy networks, intake, claims.",
    jobs:[
      { title:"Network Strategic Operations Specialist", url:"https://www.talkspace.com/careers/job?gh_jid=6162085004", level:"entry", added:"2026-10-09", posted:"2026-10-08", pay:{"min":19,"max":28,"interval":"hour"}, paySource:"estimate", summary:"At Talkspace, we are committed to fostering a diverse, equitable, inclusive, and belonging-centered workplace where everyone can thrive while making a difference in mental health." }
    ] },
  { id:"foodsmart", name:"Foodsmart", vertical:"health",
    sub:"Food-as-medicine platform",
    stage:"Series C", raised:"$63M+", lead:"Cigna Ventures",
    badges:["Cigna Ventures","Bessemer"],
    totalRoles:1,
    notes:"Food-as-medicine platform for health plans/employers. NYC office; nutrition + telehealth ops.",
    jobs:[
      { title:"Member Support Specialist, Escalations & Grievances", url:"https://jobs.lever.co/foodsmart/6ae68b02-7971-4d24-af43-ae04b2e36aa5", level:"entry", added:"2026-10-10", posted:"2026-05-01", pay:{"min":40000,"max":46000,"interval":"year"}, paySource:"posted", summary:"This role serves as the final point of contact for complex member issues, including health plan grievances, RD grievances, and advanced member account support and food benefits escalations." }
    ] },
  { id:"dotmatics", name:"Dotmatics", vertical:"industrial",
    sub:"Dotmatics",
    stage:"\u2014", raised:"\u2014", lead:"\u2014",
    badges:[],
    totalRoles:2,
    notes:"Lab informatics, marking or industrial-distribution supplier \u2014 sample, label and order records.",
    jobs:[
      { title:"Customer Support Associate | GraphPad", url:"https://www.dotmatics.com/jobs/apply?gh_jid=4694617005", level:"entry", added:"2026-12-09", posted:"2026-12-03", pay:{"min":25.88,"max":30,"interval":"hour"}, paySource:"posted", summary:"Our Why At Dotmatics At Dotmatics, a Siemens company, we believe science, data, and decision-making must be deeply intertwined for innovation to thrive." },
      { title:"Customer Support Associate | GraphPad Prism - Japanese Speaker - (12 month contract)", url:"https://www.dotmatics.com/jobs/apply?gh_jid=4713382005", level:"entry", added:"2026-12-21", posted:"2026-12-21", pay:{"min":25,"max":30,"interval":"hour"}, paySource:"posted", summary:"Our Why At Dotmatics At Dotmatics, a Siemens company, we believe science, data, and decision-making must be deeply intertwined for innovation to thrive." }
    ] },
  { id:"elsevier", name:"Elsevier", vertical:"media",
    sub:"Elsevier",
    stage:"\u2014", raised:"\u2014", lead:"\u2014",
    badges:[],
    totalRoles:1,
    notes:"Sports data, streaming or academic-publishing company \u2014 catalogue and licensing records.",
    jobs:[
      { title:"Clinical Content Reviewer (PRN Role) Internal Medicine, Family Medicine, Emergency Medicine, Pediatrics, OB/GYN", url:"https://job-boards.greenhouse.io/elsevier/jobs/8222282003", level:"entry", added:"2026-12-09", posted:"2026-12-08", pay:{"min":16,"max":24,"interval":"hour"}, paySource:"estimate", summary:"In this role, you will work closely with Elsevier Health data and content teams to ensure accuracy of content." }
    ] },
  { id:"ramp", name:"Ramp", vertical:"fintech",
    sub:"Corporate cards + finance ops",
    stage:"Series E", raised:"$1.3B", lead:"Founders Fund",
    badges:["Founders Fund","Sequoia","Stripe"],
    totalRoles:1,
    notes:"Ledger, fraud, integrations at scale. High autonomy bar.",
    jobs:[
      { title:"Risk Operations Specialist, Onboarding", url:"https://jobs.ashbyhq.com/ramp/55bd9ab4-8edc-4493-b577-4277ad2f9ae6", level:"entry", added:"2026-12-09", posted:"2026-11-12", pay:{"min":110000,"max":155000,"interval":"year"}, paySource:"posted", years:1, summary:"As a member of Ramp's Risk Strategy & Operations, you will drive operational initiatives related to underwriting, customer risk management, and fraud." }
    ] },
  { id:"runway", name:"Runway", vertical:"ai",
    sub:"Generative video / film AI",
    stage:"Series D", raised:"$536M", lead:"General Atlantic",
    badges:["General Atlantic","Founders Fund","Coatue"],
    totalRoles:2,
    notes:"Generative video. Heavy multimodal eval, long-running GPU jobs, customer-facing studio UX.",
    jobs:[
      { title:"Support Specialist, APAC Tier 1", url:"https://jobs.ashbyhq.com/runway-ml/08d42c3a-7ac6-4576-ad4a-75a0d80bf0d6", level:"entry", added:"2026-12-09", posted:"2026-09-30", pay:{"min":65000,"max":80000,"interval":"year"}, paySource:"posted", summary:"We are building AI to simulate the world through merging art and science. We believe that world models are at the frontier of progress in artificial intelligence." },
      { title:"Support Specialist, US Tier 1", url:"https://jobs.ashbyhq.com/runway-ml/15b2fbc9-a6a4-4c87-84bb-527f6616cf7d", level:"entry", added:"2026-12-09", posted:"2026-10-30", pay:{"min":65000,"max":80000,"interval":"year"}, paySource:"posted", summary:"We are building AI to simulate the world through merging art and science. We believe that world models are at the frontier of progress in artificial intelligence." }
    ] },
  { id:"slate", name:"Slate", vertical:"media",
    sub:"Content + brand tools for social-media teams",
    stage:"Series A", raised:"$15M", lead:"Forerunner",
    badges:["Forerunner"],
    totalRoles:1,
    notes:"Brand-consistent content creation for enterprise social teams (NFL, Visa, Budweiser). In-browser/mobile studio, brand asset mgmt, direct social publishing.",
    jobs:[
      { title:"Podcast Support Specialist", url:"https://jobs.lever.co/slate/3d68c914-13bf-4472-b137-676521cc1419", level:"entry", added:"2026-12-09", posted:"2026-10-14", pay:{"min":19,"max":22,"interval":"hour"}, paySource:"posted", summary:"At Supporting Cast, we help your favorite podcasts\u2014shows from leading publishers like NPR, SiriusXM, and NBC, as well as beloved independents\u2014build sustainable businesses through paid…" }
    ] },
  { id:"smartsheet", name:"Smartsheet", vertical:"saas",
    sub:"Work management (NYSE: SMAR)",
    stage:"Public", raised:"(NYSE: SMAR)", lead:"NYSE",
    badges:["NYSE"],
    totalRoles:1,
    notes:"Bellevue HQ, NYC hires.",
    jobs:[
      { title:"Technical Support Specialist II (12 month FTC)", url:"https://job-boards.greenhouse.io/smartsheet/jobs/8465823", level:"mid", added:"2026-12-09", posted:"2026-12-08", pay:{"min":19.55,"max":28.75,"interval":"hour"}, paySource:"estimate", years:1, summary:"For over 20 years, Smartsheet has empowered teams to manage work seamlessly and scale solutions smarter. Now, in our most ambitious chapter yet, we are uniting human teams with AI agents." }
    ] },
  { id:"hungryroot", name:"Hungryroot", vertical:"consumer",
    sub:"AI-personalized grocery + meal delivery",
    stage:"Late stage", raised:"$70M+", lead:"L Catterton",
    badges:["L Catterton","Lightspeed"],
    totalRoles:1,
    notes:"NYC-HQ profitable meal-kit + grocery hybrid personalized by AI recs.",
    jobs:[
      { title:"Recipe Reviewer (Contract)", url:"https://job-boards.greenhouse.io/hungryroot/jobs/6285925004", level:"entry", added:"2026-12-10", posted:"2026-12-09", pay:{"min":16,"max":24,"interval":"hour"}, paySource:"estimate", summary:"Hungryroot is looking for a Recipe Reviewer (Contractor) Hungryroot to help make sure every recipe we serve is accurate, safe and satisfying to cook." }
    ] },
  { id:"ambiencehealthcare", name:"Ambience Healthcare", vertical:"health",
    sub:"Ambience Healthcare",
    stage:"\u2014", raised:"\u2014", lead:"\u2014",
    badges:[],
    totalRoles:1,
    notes:"Revenue-cycle, intake or clinical-documentation platform \u2014 coding, claims and records.",
    jobs:[
      { title:"Executive Assistant to CRO", url:"https://jobs.ashbyhq.com/ambiencehealthcare/7ce2d1be-dcf2-4058-8da7-dab9efe1417f", level:"entry", added:"2026-12-16", posted:"2026-12-15", pay:{"min":116000,"max":145000,"interval":"year"}, paySource:"posted", summary:"We're looking for an Executive Assistant to support our Chief Revenue Officer (CRO) and also go-to-market leadership. This role is the operational backbone of the GTM org." }
    ] },
  { id:"bazaarvoice", name:"Bazaarvoice", vertical:"hospitality",
    sub:"Bazaarvoice",
    stage:"\u2014", raised:"\u2014", lead:"\u2014",
    badges:[],
    totalRoles:2,
    notes:"Food service or restaurant technology \u2014 order, menu and vendor data.",
    jobs:[
      { title:"Bilingual English/Spanish Content Moderator", url:"https://jobs.lever.co/bazaarvoice/6f6bad0a-07c4-48e2-940a-60c4f2e5e7df", level:"entry", added:"2026-12-22", posted:"2025-05-27", pay:{"min":16,"max":18,"interval":"hour"}, paySource:"posted", summary:"About Bazaarvoice At Bazaarvoice, we create smart shopping experiences. Through our expansive global network, product-passionate community & enterprise technology, we connect thousands of…" },
      { title:"Content Moderator, Bilingual English/German", url:"https://jobs.lever.co/bazaarvoice/47a44216-df94-4bdb-89d6-fca6a08a76bf", level:"entry", added:"2026-12-22", posted:"2022-03-14", pay:{"min":16,"max":18,"interval":"hour"}, paySource:"posted", summary:"About Bazaarvoice At Bazaarvoice, we create smart shopping experiences. Through our expansive global network, product-passionate community & enterprise technology, we connect thousands of…" }
    ] },
  { id:"higherlogic", name:"Higher Logic", vertical:"media",
    sub:"Higher Logic",
    stage:"\u2014", raised:"\u2014", lead:"\u2014",
    badges:[],
    totalRoles:1,
    notes:"Ticketing, audio or community platform \u2014 listing, catalogue and moderation work.",
    jobs:[
      { title:"Technical Support Specialist", url:"https://job-boards.greenhouse.io/higherlogic/jobs/8210964003", level:"entry", added:"2026-12-23", posted:"2026-12-22", pay:{"min":17,"max":25,"interval":"hour"}, paySource:"estimate", summary:"Higher Logic is an industry leader in cloud-based engagement platforms. Our data-driven approach gives organizations an expanded suite of engagement capabilities, including online…" }
    ] }
];

/* ---------- COMPANY DOMAINS (favicon CDN lookup) ---------- */
const COMPANY_DOMAINS = {
  accessgroup:"accessgroup.com", alcumusgroup:"alcumusgroup.com", ambiencehealthcare:"ambiencehealthcare.com",
  bazaarvoice:"bazaarvoice.com", bloomerang:"bloomerang.com", camber:"camber.com",
  cleargov:"cleargov.com", connectwise:"connectwise.com", deepgram:"deepgram.com",
  dotmatics:"dotmatics.com", elsevier:"elsevier.com", enginegroup:"engine.com",
  foodsmart:"foodsmart.com", greatminds:"greatminds.io", handshake:"joinhandshake.com",
  higherlogic:"higherlogic.com", hungryroot:"hungryroot.com", lightspeedsystems:"lightspeedsystems.com",
  medrio:"medrio.com", meridianlink:"meridianlink.com", openloophealth:"openloophealth.com",
  osano:"osano.com", oscar:"hioscar.com", ramp:"ramp.com",
  runway:"runwayml.com", sanabenefits:"sanabenefits.com", sitecore:"sitecore.com",
  slate:"slate.com", smartsheet:"smartsheet.com", smiledigitalhealth:"smiledigitalhealth.com",
  talkspace:"talkspace.com", vanta:"vanta.com", wealthfront:"wealthfront.com",
};

window.CODY_DATA = { COMPANIES, COMPANY_DOMAINS, COMPANIES_VERIFIED_AT };
