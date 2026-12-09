// sean — job board data (generated; do not hand-edit)
// Regenerate: scripts/pipeline.sh sean

/* ---------- COMPANIES ----------
 * NYC board for profile 'sean'. Every posting below was live on
 * the company's public ATS JSON when verified (2026-09-08) and matched the
 * profile's title + location filters (profiles/sean.json).
 * URLs link directly to the posting (not aggregators).
 *
 * Regenerate with:
 *   python3 scripts/refresh-companies.py --profile sean
 * or run the whole pipeline:
 *   scripts/pipeline.sh sean
 *
 * Schema: { id, name, vertical, sub, stage, raised, lead, badges[],
 *           totalRoles, notes, jobs[{ title, url, level, posted, added }] }
 *  - totalRoles == jobs.length (full set; the card slices to 3 for preview).
 */
const COMPANIES_VERIFIED_AT = '2026-12-09';
const COMPANIES = [
  { id:"believer", name:"Believer Entertainment", vertical:"gaming",
    sub:"The Prodigal \u2014 new IP",
    stage:"Series B", raised:"$55M", lead:"Lightspeed",
    badges:["Lightspeed","Griffin Gaming"],
    totalRoles:1,
    notes:"New AAA studio; the VFX and UX art seats are on the game itself.",
    jobs:[
      { title:"Environment Art Lead", url:"https://jobs.ashbyhq.com/believer/f031cf45-a4dd-40c5-8c00-b26c1c431dd8", level:"senior", added:"2026-09-23", posted:"2026-09-22", remote:true, loc:"Remote", years:6 }
    ] },
  { id:"neteasegames", name:"NetEase Games", vertical:"gaming",
    sub:"Marvel Rivals / Naraka",
    stage:"Public", raised:"NASDAQ: NTES", lead:"\u2014",
    badges:["NASDAQ: NTES"],
    totalRoles:3,
    notes:"Global studios under one board; character and performance animation roles surface regularly.",
    jobs:[
      { title:"Character Performance Animator", url:"https://job-boards.greenhouse.io/neteasegames/jobs/5166671007", level:"mid", added:"2026-09-19", posted:"2026-09-15", remote:true, loc:"Canada-Remote; United Kingdom - Guildford Onsite; United Sta" },
      { title:"FPS 1P View Gameplay Animator", url:"https://job-boards.greenhouse.io/neteasegames/jobs/5166658007", level:"mid", added:"2026-09-19", posted:"2026-09-15", remote:true, loc:"Canada-Remote; Spain-Remote; United Kingdom - Guildford Onsi" },
      { title:"Senior/Lead Gameplay Animator - 3C & FPS", url:"https://job-boards.greenhouse.io/neteasegames/jobs/5241774007", level:"senior", added:"2026-09-23", posted:"2026-09-23", remote:true, loc:"Canada-Remote; France-Remote; Guangzhou Office; Hangzhou Off" }
    ] },
  { id:"playstation", name:"PlayStation", vertical:"gaming",
    sub:"Sony Interactive Entertainment",
    stage:"Public (Sony)", raised:"NYSE: SONY", lead:"\u2014",
    badges:["Sony"],
    totalRoles:2,
    notes:"Global first-party art org. Big board, so worth scanning even though NYC reqs are occasional.",
    jobs:[
      { title:"Senior Cinematic Animator (CONTRACT)", url:"https://job-boards.greenhouse.io/sonyinteractiveentertainmentglobal/jobs/6164400004", level:"senior", added:"2026-09-19", posted:"2026-09-11", remote:true, loc:"United States, Remote" },
      { title:"Senior Gameplay Animator", url:"https://job-boards.greenhouse.io/sonyinteractiveentertainmentglobal/jobs/6216380004", level:"senior", added:"2026-10-09", posted:"2026-10-08", remote:true, loc:"United States, Remote", pay:{"min":76.92,"max":86,"interval":"hour"}, paySource:"posted" }
    ] },
  { id:"thatgamecompany", name:"thatgamecompany", vertical:"gaming",
    sub:"Journey / Sky: Children of the Light",
    stage:"Series B", raised:"$160M", lead:"Sequoia China",
    badges:["Sequoia","TPG"],
    totalRoles:2,
    notes:"Small art-led team; character and environment craft is the whole product.",
    jobs:[
      { title:"Technical Game Designer", url:"https://jobs.ashbyhq.com/thatgamecompany/22deed1d-6098-45eb-a04d-41634b23ec30", level:"mid", added:"2026-09-19", posted:"2026-07-07", remote:true, loc:"Remote - US" },
      { title:"3D Character Artist (Mid-Senior)", url:"https://jobs.ashbyhq.com/thatgamecompany/36e101a4-c7ba-4884-8999-cd04abb979ee", level:"senior", added:"2026-09-19", posted:"2026-09-02", remote:true, loc:"Remote - US" }
    ] },
  { id:"thatsnomoonentertainment", name:"That's No Moon", vertical:"gaming",
    sub:"Unannounced narrative action game",
    stage:"Series A", raised:"$100M", lead:"Smilegate",
    badges:["Smilegate"],
    totalRoles:1,
    notes:"Veteran-heavy new studio staffing a AAA narrative title from zero.",
    jobs:[
      { title:"Senior Narrative Gameplay Animator (Project Hire)", url:"https://job-boards.greenhouse.io/thatsnomoonentertainment/jobs/6186777004", level:"senior", added:"2026-09-19", posted:"2026-09-16", remote:true, loc:"Los Angeles or Remote (United States)" }
    ] },
  { id:"vrchat", name:"VRChat", vertical:"immersive",
    sub:"Social VR worlds",
    stage:"Series D", raised:"$100M", lead:"Anthos Capital",
    badges:["Anthos","Makers Fund"],
    totalRoles:1,
    notes:"Avatar + world art for a user-generated 3D platform.",
    jobs:[
      { title:"Unity Technical Artist, Event Pipeline", url:"https://jobs.lever.co/vrchat/e9aecc1d-9e3f-4232-95ea-01fff6dfe222", level:"mid", added:"2026-09-19", posted:"2026-09-10", remote:true, loc:"Anywhere Anywhere" }
    ] },
  { id:"tripledot", name:"Tripledot Studios", vertical:"gaming",
    sub:"Mobile puzzle + casual games",
    stage:"Series B", raised:"$116M", lead:"Access Industries",
    badges:["Access Industries","Eldridge"],
    totalRoles:1,
    notes:"Mobile casual at scale \u2014 2D/UI art and ad-creative motion work.",
    jobs:[
      { title:"Senior Game Designer - Wordscapes - Peoplefun", url:"https://job-boards.eu.greenhouse.io/tripledotstudios/jobs/5040702101", level:"senior", added:"2026-12-09", posted:"2026-11-23", remote:true, loc:"Remote USA", years:3 }
    ] },
  { id:"voodoo", name:"Voodoo", vertical:"gaming",
    sub:"Hypercasual + casual mobile",
    stage:"Private", raised:"$200M+", lead:"Goldman Sachs",
    badges:["Goldman Sachs","Tencent"],
    totalRoles:1,
    notes:"Huge mobile board; game art and playable-ad art roles turn over constantly.",
    jobs:[
      { title:"2D Artist - Puzzle Unit", url:"https://jobs.ashbyhq.com/voodoo/44fbdad4-60c3-4794-9ab6-a34aba07ce5c", level:"mid", added:"2026-12-09", posted:"2026-11-28", remote:true, loc:"Remote – CET (Paris time zone)" }
    ] }
];

/* ---------- COMPANY DOMAINS (favicon CDN lookup) ---------- */
const COMPANY_DOMAINS = {
  believer:"believer.com", gismart:"gismart.com", insomniac:"insomniacgames.com",
  neteasegames:"neteasegames.com", playstation:"playstation.com", seconddinner:"seconddinner.com",
  thatgamecompany:"thatgamecompany.com", thatsnomoonentertainment:"thatsnomoon.com", tripledot:"tripledotstudios.com",
  voodoo:"voodoo.io", vrchat:"vrchat.com",
};

window.SEAN_DATA = { COMPANIES, COMPANY_DOMAINS, COMPANIES_VERIFIED_AT };
