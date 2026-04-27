// Customer voice quotes — sampled from cleaned_reviews_categorised.csv
// Selected for clarity and representativeness across sentiment extremes
export const VOC_QUOTES = {
  Product: {
    negative: [
      { rating: 1, text: "Bad internet pass choices, bad combos, not user friendly. Maxis at this point just forces you to buy their monthly pass which offers are very manipulative. The daily pass only offers very little data." },
      { rating: 1, text: "This is a huge scam. The 52 ringgit pass advertises 24Mbps but the internet barely passes 1Mbps at home. Hotlink service didn't even try to fix it." },
      { rating: 1, text: "Things are tricky here, and bills cannot be self-checked. When I registered, staff told me one price — when the bills came out, they were always different." },
      { rating: 1, text: "I pay all my overdue amount, but they still block my digital spending. I pay my bills on time. I don't understand why you guys block my digital spending." },
      { rating: 1, text: "This app is so useless. Every time I try to use a discount coupon it gets refused, and even when it gets accepted the payment doesn't go through. Please fix this." },
    ],
    positive: [
      { rating: 5, text: "I love it!! Easy to make a payment and the data is great — it stays longer than I expected! Making payments is so easy here." },
      { rating: 5, text: "Great experience using this app. Hope Hotlink will come up with new plans that are more affordable." },
      { rating: 5, text: "More convenient telco — affordable, cheaper price but more data. Loving it." },
      { rating: 4, text: "Really good app, except some of the active internet passes still display information in a mix of English and Malay. Would be great to standardise that." },
    ],
  },
  App: {
    negative: [
      { rating: 1, text: "This app crashes every single time I want to register a new number. I uninstalled, cleared cache and data and installed again — same problem. CS emailed but no reply yet." },
      { rating: 1, text: "I had a 35 RM data plan with 4 days left and suddenly out of nowhere the whole thing vanished. This has happened twice now. I have no idea where my data went." },
      { rating: 1, text: "I'm extremely disappointed. My sister gets unlimited plan with 900GB for RM50 every month, while I only get 210GB for the same price. On top of that the app keeps crashing." },
      { rating: 4, text: "Very horrible and terrible app. Before this it was okay, but now it's much slower and can't open — always showing the nonsense 'unexpected error' reason." },
      { rating: 1, text: "App constantly logs me out every week. What kind of security method kicks all users out like this? Please find someone more competent to fix this." },
    ],
    positive: [
      { rating: 5, text: "I'm seriously impressed with how fast the internet is compared to other telcos in Malaysia. The only letdown is how fast the 200GB data cap runs out." },
      { rating: 5, text: "Easy to use, all the features are useful. Does exactly what I need." },
      { rating: 5, text: "Better than most service provider apps — smoother and works faster with not many issues. Any problems can be resolved at the nearest Maxis store." },
      { rating: 4, text: "I like Hotlink. The network is stable. Would love multi-account management so I don't have to use two phones for two numbers." },
    ],
  },
  Network: {
    negative: [
      { rating: 1, text: "As a long-time user I'm really disappointed. Signal is unstable day by day and getting pricier. Better to use other telco rather than Maxis." },
      { rating: 1, text: "I feel regret choosing Hotlink. It's the worst connection ever. Thank God I have U Mobile as well — every time Hotlink connection fails I switch over." },
      { rating: 1, text: "Weak connection at home. When I'm at college or work there's no problem at all — it's only at home. Very frustrating to pay full price for patchy signal." },
      { rating: 3, text: "At first internet speed was very fast. But suddenly it started getting slower and became very bad since end of last year in Kuala Lumpur." },
      { rating: 1, text: "The app is useless. No proper way to make a complaint — only hidden steps with pointless troubleshooting. I raised over 5 complaints and NEVER got a single response." },
    ],
    positive: [
      { rating: 5, text: "Best number one. I've used Hotlink for almost 4 years — always great. I go anywhere and there's no problem with the network." },
      { rating: 5, text: "Hotlink gives me great coverage and fast internet without breaking the bank. Easy to top up and manage everything in the app. Perfect for staying connected on the go!" },
      { rating: 3, text: "The network is stable, but the app could be better. Would love multi-account management so I don't need two phones for two Hotlink numbers." },
      { rating: 5, text: "This app is very good and I'm enjoying the Hotlink network." },
    ],
  },
};

// VOC data from 10,149 app store reviews — Jan 2025 to Mar 2026
export const VOC_OVERVIEW = [
  { app: "CelcomDigi", reviews: 3483, rating: 1.26, pos: 21.8, neg: 41.0, neutral: 37.2, nss: -19.3 },
  { app: "Hotlink",    reviews: 3228, rating: 2.94, pos: 46.6, neg: 20.4, neutral: 33.0, nss:  26.3 },
  { app: "MyYes",      reviews:  827, rating: 2.88, pos: 48.7, neg: 23.0, neutral: 28.3, nss:  25.8 },
  { app: "U Mobile",   reviews: 2611, rating: 1.86, pos: 27.7, neg: 36.4, neutral: 35.9, nss:  -8.7 },
];

// VOB data from 234,807 NPS + CES survey responses — Jan 2025 to Mar 2026
export const VOB_CARDS = [
  { source: "Hotlink", category: "App",     nps: 64.0, detractor: 10.0, worst: "Change Rate Plan"  },
  { source: "Hotlink", category: "Product", nps: 59.2, detractor: 13.6, worst: "Download Bill"      },
  { source: "Maxis",   category: "App",     nps: 70.5, detractor:  7.8, worst: "Buy Internet Pass"  },
  { source: "Maxis",   category: "Product", nps: 68.1, detractor:  7.8, worst: "Download Bill"      },
];

export const VOB_DETRACTOR = [
  { activity: "Download Bill",     source: "Hotlink", category: "Product", detractor: 31.9, nps: 21.9, action: "URGENT"  },
  { activity: "Download Bill",     source: "Maxis",   category: "Product", detractor: 20.9, nps: 44.0, action: "URGENT"  },
  { activity: "Buy Internet Pass", source: "Maxis",   category: "App",     detractor: 16.0, nps: 52.0, action: "MONITOR" },
  { activity: "Download Deal",     source: "Hotlink", category: "Product", detractor: 13.1, nps: 62.5, action: "MONITOR" },
  { activity: "Change Rate Plan",  source: "Hotlink", category: "App",     detractor: 12.6, nps: 59.3, action: "MONITOR" },
  { activity: "Pay Bill",          source: "Hotlink", category: "App",     detractor: 11.1, nps: 59.8, action: "MONITOR" },
  { activity: "Reload / Top Up",   source: "Hotlink", category: "App",     detractor:  7.4, nps: 72.5, action: "MAINTAIN"},
  { activity: "Pay Bill",          source: "Maxis",   category: "App",     detractor:  7.8, nps: 70.5, action: "MAINTAIN"},
  { activity: "Download Deal",     source: "Maxis",   category: "Product", detractor:  6.3, nps: 72.8, action: "MAINTAIN"},
  { activity: "Buy Roaming Pass",  source: "Hotlink", category: "Product", detractor:  6.5, nps: 73.3, action: "MAINTAIN"},
  { activity: "Buy Roaming Pass",  source: "Maxis",   category: "Product", detractor:  3.9, nps: 73.3, action: "MAINTAIN"},
  { activity: "Manage Data Pool",  source: "Maxis",   category: "App",     detractor:  4.6, nps: 78.5, action: "MAINTAIN"},
];

export const VOB_EFFORT = [
  { activity: "Download Bill",     source: "Hotlink", category: "Product", effort: 18.8, ces: 3.75, action: "URGENT"  },
  { activity: "Download Bill",     source: "Maxis",   category: "Product", effort: 15.0, ces: 3.80, action: "URGENT"  },
  { activity: "Download Deal",     source: "Hotlink", category: "Product", effort: 16.5, ces: 3.82, action: "URGENT"  },
  { activity: "Change Rate Plan",  source: "Hotlink", category: "App",     effort: 12.7, ces: 3.95, action: "MONITOR" },
  { activity: "Buy Internet Pass", source: "Maxis",   category: "App",     effort: 11.2, ces: 4.07, action: "MONITOR" },
  { activity: "Reload / Top Up",   source: "Hotlink", category: "App",     effort:  9.2, ces: 4.17, action: "MONITOR" },
  { activity: "Pay Bill",          source: "Hotlink", category: "App",     effort:  6.0, ces: 4.25, action: "MAINTAIN"},
  { activity: "Pay Bill",          source: "Maxis",   category: "App",     effort:  4.8, ces: 4.38, action: "MAINTAIN"},
  { activity: "Manage Data Pool",  source: "Maxis",   category: "App",     effort:  5.0, ces: 4.42, action: "MAINTAIN"},
  { activity: "Buy Roaming Pass",  source: "Hotlink", category: "Product", effort:  3.3, ces: 4.48, action: "MAINTAIN"},
];

export const VOB_TREND = [
  { month: "Jan 25", ha: 62.1, ma: 68.2, hp: 55.0, mp: 64.0 },
  { month: "Feb 25", ha: 63.5, ma: 69.0, hp: 56.2, mp: 65.1 },
  { month: "Mar 25", ha: 65.0, ma: 70.1, hp: 58.0, mp: 66.0 },
  { month: "Apr 25", ha: 62.8, ma: 68.9, hp: 55.8, mp: 64.8 },
  { month: "May 25", ha: 63.2, ma: 69.5, hp: 56.5, mp: 65.5 },
  { month: "Jun 25", ha: 65.8, ma: 71.0, hp: 58.2, mp: 67.0 },
  { month: "Jul 25", ha: 63.0, ma: 69.2, hp: 56.0, mp: 65.2 },
  { month: "Aug 25", ha: 62.5, ma: 68.8, hp: 55.5, mp: 64.8 },
  { month: "Sep 25", ha: 62.2, ma: 68.5, hp: 55.2, mp: 64.5 },
  { month: "Oct 25", ha: 61.0, ma: 67.5, hp: 54.0, mp: 63.5 },
  { month: "Nov 25", ha: 63.8, ma: 69.8, hp: 57.0, mp: 66.0 },
  { month: "Dec 25", ha: 63.5, ma: 69.5, hp: 56.8, mp: 65.8 },
  { month: "Jan 26", ha: 61.5, ma: 67.2, hp: 54.5, mp: 63.2 },
  { month: "Feb 26", ha: 68.2, ma: 73.5, hp: 62.0, mp: 70.5 },
  { month: "Mar 26", ha: 66.0, ma: 73.0, hp: 60.5, mp: 70.0 },
];

export const COMP_GAP = [
  { competitor: "CelcomDigi", maxis: 2.94, comp: 1.26, gap: 1.68, risk: "Low",    maxis_nss: 26.3, comp_nss: -19.3, note: "Post-merger migration spike — temporary advantage" },
  { competitor: "U Mobile",   maxis: 2.94, comp: 1.86, gap: 1.08, risk: "Medium", maxis_nss: 26.3, comp_nss:  -8.7, note: "Watch for app improvements in 2026" },
  { competitor: "MyYes",      maxis: 2.94, comp: 2.88, gap: 0.06, risk: "High",   maxis_nss: 26.3, comp_nss:  25.8, note: "0.06 gap is statistically negligible" },
];

export const VOC_SV_SUMMARY = [
  { app: "Hotlink", category: "App",     reviews:  833, rating: 1.77, pos: 25.3, neg: 31.7, nss:  -6.4 },
  { app: "Hotlink", category: "Network", reviews:  322, rating: 1.75, pos: 26.7, neg: 49.1, nss: -22.4 },
  { app: "Hotlink", category: "Product", reviews:  161, rating: 2.50, pos: 37.9, neg: 26.1, nss:  11.8 },
  { app: "Hotlink", category: "General", reviews: 1912, rating: 3.72, pos: 60.1, neg:  9.4, nss:  50.8 },
];

// Source: Parliamentary reply by Deputy Communications Minister, 25 August 2025
// Jan to Jul 2025 enforcement period
export const MCMC_DATA = [
  { operator: "YTL/Yes",    directives: 154 },
  { operator: "CelcomDigi", directives:  50 },
  { operator: "TM",         directives:  38 },
  { operator: "U Mobile",   directives:  27 },
  { operator: "Maxis",      directives:  10 },
];

// VERIFIED FACT: Hotlink app does NOT consume data in Malaysia.
// Source: Hotlink official FAQ — "usage of the Hotlink app is 100% data FREE when in Malaysia"
export const APP_ACCESS_FINDING = {
  verified_fact: "The Hotlink app is already 100% data-free in Malaysia. Confirmed by Hotlink official FAQ.",
  real_barrier_1: "Certain app functions are restricted when the account is in inactive status. Source: Hotlink SOS Top Up FAQ — 'SOS Top Up fulfilment will not allow mobile internet usage in inactive status.'",
  real_barrier_2: "Users are not aware the app works without consuming data. This is an awareness and onboarding gap, not a technical infrastructure gap.",
  implication: "The fix is a product and CX decision — not a network infrastructure decision. Faster and cheaper to resolve than zero-rating would have been.",
};

// VERIFIED FACTS — Halodoc reference
// Sources: Pharmaboardroom interview with Jonathan Sudharta, Australia Awards Indonesia profile, CompassList
export const HALODOC_PARALLEL = [
  {
    dimension: "Parent company background",
    halodoc: "Jonathan Sudharta worked 14 years at Mensa Group — his family's pharmaceutical company covering raw materials trading, manufacturing, distribution, and channels.",
    hotlink: "Maxis owns the network infrastructure end to end. The supply chain already exists — connectivity is manufactured, distributed, and sold.",
  },
  {
    dimension: "The middleman problem",
    halodoc: "Patients accessed healthcare through clinics and pharmacies. Mensa Group lost visibility of the patient and margin to intermediaries.",
    hotlink: "Users reload through dealers and retailers. Maxis loses the customer interaction, pays dealer commission, and gets no usage data.",
  },
  {
    dimension: "What the app eliminates",
    halodoc: "The intermediary between patient and medicine. Jonathan confirmed: 'Halodoc creates access for the patient to the entire healthcare ecosystem in the fastest possible way.'",
    hotlink: "The intermediary between user and reload. Every transaction that moves in-app eliminates dealer cost and gives Maxis direct customer data.",
  },
  {
    dimension: "What makes it sticky",
    halodoc: "Health records, prescription history, trusted doctor relationships. Users stay because switching means losing their health data.",
    hotlink: "Reload history, personalised plan recommendations, usage data, Hotlink Rewards. Users stay because the app knows their usage patterns.",
  },
  {
    dimension: "The business outcome",
    halodoc: "Halodoc has over 20 million users in Indonesia. Source: Australia Awards Indonesia, verified 2023. The app is the distribution channel — not a support tool.",
    hotlink: "Target state: every reload, every plan upgrade, every support interaction flows through the app. The app becomes the core product — not a companion to the network.",
  },
  {
    dimension: "The strategic lesson",
    halodoc: "Halodoc did not build features on top of an existing business. It restructured how the business reaches its customers. The app IS the distribution strategy.",
    hotlink: "Making the Hotlink app the core product is not a UX project. It is a structural decision about how Maxis distributes connectivity and owns the customer relationship.",
  },
];

// VERIFIED: MyTelkomsel reference
// Source: Google Cloud case study — 40 million MAU (NOT 160M — that is total Telkomsel subscriber base)
// MyTelkomsel Basic is a separate lightweight app, confirmed on App Store and Google Play
export const MYTELKOMSEL_REFERENCE = {
  mau: "40 million monthly active users. Source: Google Cloud / Telkomsel case study, 2024.",
  basic_app: "Telkomsel built a separate lightweight app called MyTelkomsel Basic focused on balance check, package purchase, and quota monitoring. Confirmed: available on App Store and Google Play.",
  lesson: "Telkomsel's approach shows that a telco app can evolve from a simple account management tool to a platform with 40M monthly active users. The starting point was fixing the core transactional experience first.",
};

// Action items for the product team — derived from VOB + VOC data above
export const NBA_ACTIONS = [
  {
    flag: "CRITICAL",
    app: "Hotlink",
    category: "Product — Download Bill",
    metric: "VOB Detractor: 31.9% | NPS: 21.9 | High Effort: 18.8% | CES: 3.75/5",
    action: "Audit and redesign the bill download journey end to end. This single journey generates the highest detractor rate of any activity across both apps. Map every step, identify the failure point, fix before next quarter.",
    owner: "Digital Product Team",
    source: "VOB — 4,309 Hotlink survey responses",
  },
  {
    flag: "CRITICAL",
    app: "Hotlink",
    category: "App — Stability",
    metric: "VOC Rating: 1.77 | Negative Reviews: 31.7% | NSS: -6.4",
    action: "Raise P1 stability ticket. Top VOC keywords from 833 app reviews are slow, crash, and load. App instability is generating a 31.7% negative review rate and dragging the overall Hotlink rating.",
    owner: "Digital Product Team",
    source: "VOC — 833 Hotlink app reviews",
  },
  {
    flag: "CRITICAL",
    app: "Hotlink",
    category: "App — Inactive Account Access",
    metric: "Verified: app is 100% data-free. Barrier is inactive account state, not data cost.",
    action: "Investigate and fix the inactive account state UX. The Hotlink app already does not consume data — confirmed by Hotlink FAQ. The real barrier is that certain functions are blocked when the account is inactive. Fix the UX to allow reload from inactive state. Run an awareness campaign informing users the app is data-free.",
    owner: "Digital Product Team + CX",
    source: "Hotlink FAQ (official) + Hotlink SOS Top Up FAQ (official)",
  },
  {
    flag: "CRITICAL",
    app: "Maxis",
    category: "Product — Download Bill",
    metric: "VOB Detractor: 20.9% | NPS: 44.0 | High Effort: 15.0%",
    action: "Investigate shared infrastructure with Hotlink bill download. Both apps have the same root failure on Download Bill — likely a shared backend. Fix at the root rather than patching each app separately.",
    owner: "Digital Product Team",
    source: "VOB — 5,484 Maxis survey responses",
  },
  {
    flag: "HIGH",
    app: "Hotlink",
    category: "App — Change Rate Plan",
    metric: "VOB Detractor: 12.6% | High Effort: 12.7% | CES: 3.95/5",
    action: "Simplify the rate plan change flow. Every failed self-serve attempt is a call centre call or a churn risk. Reduce steps and improve confirmation clarity.",
    owner: "Digital Product Team",
    source: "VOB — 6,698 Hotlink survey responses",
  },
  {
    flag: "HIGH",
    app: "Hotlink",
    category: "Network — Perception Gap",
    metric: "MCMC Directives: 10 (lowest industry) | VOC Network Negative: 49.1%",
    action: "Maxis network compliance is best in class per MCMC enforcement data. The 49.1% negative network review rate reflects a perception problem caused by app instability, not actual network failure. Fix app stability first — monitor network review sentiment over the next two quarters.",
    owner: "Digital Product Team + Network Operations",
    source: "MCMC Parliamentary reply Aug 2025 + VOC 322 reviews",
  },
  {
    flag: "HIGH",
    app: "Hotlink",
    category: "Product — Plan Discovery",
    metric: "VOC Product Negative: 26.1% | Rating: 2.50",
    action: "Run A/B test on plan discovery flow. In-app plan upgrade is the highest-margin self-serve transaction. Users cannot find or compare plans easily. Fix the discovery path before the upgrade path.",
    owner: "Product & Commercial Team",
    source: "VOC — 161 Hotlink product reviews",
  },
  {
    flag: "MONITOR",
    app: "Hotlink",
    category: "App — Reload / Top Up",
    metric: "VOB Detractor: 7.4% | High Effort: 9.2% | NPS: 72.5",
    action: "Reload is the best-performing journey but effort is still above target. Priority action: run awareness campaign confirming the app is 100% data-free in Malaysia. Ensure reload works seamlessly from inactive account state.",
    owner: "Digital Product Team + Marketing",
    source: "VOB — 29,668 Hotlink survey responses",
  },
];

export const chartConfig = {
  gridColor:     "rgba(255,255,255,0.04)",
  axisColor:     "#3D5245",
  textColor:     "#7A9080",
  tooltipBg:     "#0F1711",
  tooltipBorder: "rgba(0,168,80,0.25)",
  fontSize:      11,
  fontFamily:    "'DM Sans', sans-serif",
  green:         "#00A850",
  greenLight:    "#00C261",
  amber:         "#D4920A",
  amberDark:     "#8B6A2E",
  red:           "#E84040",
  dim:           "rgba(255,255,255,0.15)",
};
