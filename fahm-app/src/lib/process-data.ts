import type { MapLink, MapNode } from "../components/scenes.tsx";

/** Personas are composites from published news reports. They are assumptions until the team's interviews confirm or change them. */
export const PERSONAS = [
  { id: "arrival", name: "The 48-hour arrival", img: "persona-arrival", who: "New to Dubai, needs an address before the job starts.", seen: "A newcomer found a flat within a week, signed and paid. The lease was never registered, so electricity, internet and Emirates ID were blocked.", src: ["Gulf News, January 2026", "https://gulfnews.com/business/property/new-to-dubai-rented-a-flat-then-missing-ejari-lands-him-in-trouble-1.500417737"],
    map: { Says: "“I just need the keys.”", Thinks: "If I ask too much, they will give it to someone else.", Does: "Pays first, reads later.", Feels: "Rushed and grateful." }, pain: "Learns the rules only after something is refused.", gain: "An address that works for visa, power and bank." },
  { id: "room", name: "The room sharer", img: "persona-room", who: "Early career, renting a room through an agent.", seen: "A 26-year-old paid Dh2,800 expecting one flatmate and found six women and a partitioned hall. The agent stopped answering.", src: ["Khaleej Times, July 2025", "https://www.khaleejtimes.com/business/property/dubai-rental-scam-agents-deposits-disappear"],
    map: { Says: "“The agent said it was fine.”", Thinks: "Everyone lives like this.", Does: "Transfers money before seeing a contract.", Feels: "Uneasy, then trapped." }, pain: "May have no contract in their own name.", gain: "To know if this room can legally be rented to them." },
  { id: "change", name: "The tenant whose plans change", img: "persona-change", who: "Signed a year, then lost the job.", seen: "A tenant signed in January 2026 and lost their job the same month. The two-month exit penalty could be waived only if the landlord agreed.", src: ["Khaleej Times, April 2026", "https://www.khaleejtimes.com/uae/dubai-lost-job-exit-rental-contract-without-penalty"],
    map: { Says: "“Surely there is an exception.”", Thinks: "I never thought that line would matter.", Does: "Opens the contract for the first time.", Feels: "Anxious about money and visa." }, pain: "The cost was written down, but never weighed.", gain: "A fair way out, agreed at the start." },
] as const;

export const NODES: (MapNode & { group: string; want: string; power: string })[] = [
  { id: "renter", name: "Young renter", ring: 0, group: "User", want: "A home, quickly, without losing money.", power: "Low before signing, because others want the same home." },
  { id: "flatmates", name: "Flatmates", ring: 1, group: "Close to the user", want: "A reliable person to share costs.", power: "They know what really happens in the home." },
  { id: "family", name: "Family and friends", short: "Family", ring: 1, group: "Close to the user", want: "The renter to be safe.", power: "Often the first people asked for advice." },
  { id: "employer", name: "Employer or university", short: "Employer", ring: 1, group: "Close to the user", want: "A settled employee or student.", power: "Could offer Fahm at arrival. A channel to test." },
  { id: "agent", name: "Letting agent", ring: 2, group: "Market", want: "A signed contract.", power: "Explains the contract to the renter. May be paid when it is signed. To confirm in interviews." },
  { id: "landlord", name: "Landlord", ring: 2, group: "Market", want: "Rent on time and few repairs.", power: "Writes the additional terms." },
  { id: "main", name: "Main tenant who sublets", short: "Main tenant", ring: 2, group: "Market", want: "Help with the rent.", power: "Cannot lawfully lease shared housing." },
  { id: "dld", name: "Dubai Land Department", short: "DLD", ring: 3, group: "Public", want: "A trusted, registered market.", power: "Owns Ejari, the official contract and the rental index." },
  { id: "rdc", name: "Rental Disputes Centre", short: "RDC", ring: 3, group: "Public", want: "Fewer avoidable disputes.", power: "Decides cases. Warns tenants to read every clause." },
  { id: "dm", name: "Dubai Municipality", short: "Municipality", ring: 3, group: "Public", want: "Safe, uncrowded homes.", power: "Issues shared housing permits." },
];
export const LINKS: MapLink[] = [
  { a: "renter", b: "agent", type: "conflict" }, { a: "renter", b: "landlord", type: "conflict" }, { a: "renter", b: "main", type: "conflict" },
  { a: "renter", b: "flatmates", type: "info" }, { a: "renter", b: "family", type: "info" }, { a: "renter", b: "employer", type: "info" },
  { a: "agent", b: "landlord", type: "info" }, { a: "landlord", b: "dld", type: "rule" }, { a: "agent", b: "dld", type: "rule" }, { a: "renter", b: "rdc", type: "rule" }, { a: "landlord", b: "rdc", type: "rule" }, { a: "main", b: "dm", type: "rule" }, { a: "landlord", b: "dm", type: "rule" },
];

export const FIVE_WH = [
  { q: "Who", ask: "Who was in the room when you signed?", why: "Finds who explains the contract, and what they gain." },
  { q: "What", ask: "What had you already paid by then?", why: "Money already paid makes it harder to walk away." },
  { q: "When", ask: "When did you next open the contract?", why: "Shows when understanding starts to matter." },
  { q: "Where", ask: "Where were you when you read it, and on what?", why: "A phone in a lobby is not a desk." },
  { q: "Why", ask: "Why did you choose not to ask about a line you disliked?", why: "Separates not knowing from not daring." },
  { q: "How", ask: "How would you find out if a room is allowed?", why: "Tests whether the new law has reached renters." },
];

export const JTBD = [
  { round: "First try", when: "I find a home I like", want: "to sign fast", so: "nobody else gets it", learn: "Explains why people skip the contract. The job is the home." },
  { round: "Second try", when: "the agent hands me the contract", want: "to know if anything in it is unusual", so: "I can sign without looking difficult", learn: "Adds the social cost of asking." },
  { round: "Final", when: "I am about to pay", want: "to know the two or three things to ask about", so: "I protect my deposit and my right to stay", learn: "Gives the product its moment and its limit." },
];

export const HMW = [
  { t: "How might we improve access to justice for tenants?", lane: "broad", why: "A national programme, not a product." },
  { t: "How might we get everyone to read contracts?", lane: "broad", why: "Reading alone does not show which terms are allowed." },
  { t: "How might we help a first-time renter find, understand and question the riskiest terms before they pay?", lane: "right", why: "One person, one moment, a result we can measure." },
  { t: "How might we help a room sharer know if the room can be rented to them?", lane: "right", why: "Became step one of Fahm." },
  { t: "How might we add a red icon to the eviction clause?", lane: "narrow", why: "Already a solution." },
] as const;

export const IDEAS = [
  { t: "Clause scanner", original: 1, proof: 2, note: "At least three UAE scanners already exist.", keep: "Supporting step" },
  { t: "Understanding check", original: 3, proof: 2, note: "No UAE tool found with one. ClearSign, outside the UAE, has a general one.", keep: "Core" },
  { t: "Letting legality check", original: 3, proof: 3, note: "No checking tool found. The rule comes from an official summary.", keep: "Core" },
  { t: "Promise to writing", original: 3, proof: 3, note: "The RDC names spoken promises as a cause of disputes.", keep: "Core" },
  { t: "Message to landlord", original: 1, proof: 1, note: "Several tools already draft letters.", keep: "Supporting step" },
  { t: "Comic contract", original: 2, proof: 1, note: "No controlled study of a comic lease found.", keep: "Parked" },
  { t: "Cooling-off timer", original: 2, proof: 0, note: "No test for leases found.", keep: "Parked" },
] as const;

export const CARDS = ["intimidating", "frustrating", "complex", "slow", "boring", "inconsistent", "simple", "easy to use", "helpful", "comfortable", "intuitive", "innovative"];

/* ---- Added boards. Everything about users here is a hypothesis until the interviews are done. ---- */
export const JOURNEY = [
  { stage: "Search", today: 1, fahm: 1, doing: "Scrolls listings, messages agents.", pain: "Too many listings, little about terms.", chance: "None for Fahm. Portals do this well." },
  { stage: "Viewing", today: 2, fahm: 2, doing: "Visits the home, hears what is “included”.", pain: "Promises are spoken, not written.", chance: "Note each promise during the viewing." },
  { stage: "Hold payment", today: -1, fahm: 0, doing: "Pays a booking fee to keep the home.", pain: "Pays before seeing any contract.", chance: "Check who may rent the space out before paying." },
  { stage: "Contract arrives", today: -1, fahm: 1, doing: "Opens two pages on a phone, with the agent waiting.", pain: "Cannot tell normal terms from costly ones.", chance: "Fahm's main moment: explain, check understanding, prepare questions." },
  { stage: "Sign", today: 0, fahm: 1, doing: "Signs, hands over cheques.", pain: "Signs to avoid looking difficult.", chance: "One polite message with every question." },
  { stage: "Move in", today: 1, fahm: 1, doing: "Connects power and internet.", pain: "Finds out if Ejari was registered.", chance: "A reminder list of official checks." },
  { stage: "A problem", today: -2, fahm: -1, doing: "Deposit, repair or early exit dispute.", pain: "Reads the contract properly for the first time.", chance: "Fewer surprises, because the cost was weighed earlier." },
];

export const ANALOGIES = [
  { from: "Medicine: teach-back", idea: "A nurse asks the patient to explain the dose in their own words.", took: "Situations you answer before you see the rule." },
  { from: "Food labels: traffic lights", idea: "Three colours let a shopper judge a product in seconds.", took: "Three labels: conflicts with the law, legal but costly, normal." },
  { from: "Driving theory test", idea: "You face realistic situations, not definitions.", took: "Questions use your own rent and deposit figures." },
  { from: "Pilot's checklist", idea: "Experts still read a short list before take-off.", took: "A final list of open points and official checks." },
];

export const HILLS = [
  { who: "A first-time renter", what: "can find the three terms that could cost them most", wow: "in under five minutes, before paying anything." },
  { who: "A room or bed-space renter", what: "can tell whether the person offering the room may rent it out", wow: "by answering three questions, before sending a deposit." },
  { who: "Any renter", what: "can turn every spoken promise into a written request", wow: "in one message, without sounding difficult." },
];

export const SCAMPER = [
  { letter: "S", name: "Substitute", prompt: "What can we swap?", idea: "Swap the legal summary for questions the renter answers first.", keep: "Kept", why: "Became the understanding check. Reading aids alone can raise confidence without understanding.", evidence: 2, original: 3 },
  { letter: "C", name: "Combine", prompt: "What can we join?", idea: "Join the contract check with the official checks on the owner, agent and rental index.", keep: "Kept", why: "The last screen links six official checks.", evidence: 3, original: 1 },
  { letter: "A", name: "Adapt", prompt: "What can we borrow?", idea: "Borrow teach-back from medicine and traffic-light labels from food packaging.", keep: "Kept", why: "Gave Fahm its three labels and its situations.", evidence: 2, original: 2 },
  { letter: "M", name: "Modify", prompt: "What can we enlarge or shrink?", idea: "Enlarge the “Additional Terms”, where the risk sits, and shrink the standard terms.", keep: "Later", why: "Needs the official form's layout to be recognised reliably.", evidence: 3, original: 2 },
  { letter: "P", name: "Put to another use", prompt: "Who else could use it?", idea: "Use the same engine for employment contracts, and show regulators which clauses confuse people.", keep: "Later", why: "Out of scope for the micro-level problem.", evidence: 1, original: 2 },
  { letter: "E", name: "Eliminate", prompt: "What can we remove?", idea: "Remove the account, the upload and the “safe or unsafe” score.", keep: "Kept", why: "No sign-up, nothing stored, and no score that could give false comfort.", evidence: 2, original: 2 },
  { letter: "R", name: "Reverse", prompt: "What can we turn around?", idea: "Check the letting before the contract, and have the renter ask the questions.", keep: "Kept", why: "Step 1 asks who may rent the space out. The message is the renter's own.", evidence: 3, original: 3 },
  { letter: "R", name: "Reverse", prompt: "What can we turn around?", idea: "Let the landlord run Fahm and send a “clean” certificate.", keep: "Dropped", why: "The landlord would control what the renter sees. Fahm must stay on the renter's side.", evidence: 0, original: 2 },
] as const;

export const SCENARIOS = [
  { name: "Human renaissance", axis: "Slow AI adoption, high trust", world: "People use AI as a careful helper beside human advisers.", fahm: "Used with a university housing officer or a friend. The quiz becomes a talking point." },
  { name: "Algorithmic paradise", axis: "Fast AI adoption, high trust", world: "A contract check is built into the official signing step.", fahm: "The summary is no longer special. The understanding check matters more, because people trust too easily." },
  { name: "Digital retreat", axis: "Slow AI adoption, low trust", world: "Renters prefer people and paper.", fahm: "Printed as a one-page checklist. The rule base still helps advisers." },
  { name: "Algorithmic chaos", axis: "Fast AI adoption, low trust", world: "Landlords draft with AI and tenants check with AI.", fahm: "Sources and an independent rule base become the main value." },
];

export const WHEEL = {
  centre: "AI reads every tenancy contract before signing",
  rings: [
    ["Tenants ask more questions", "Fewer unread clauses", "Landlords tidy up their standard terms"],
    ["Harsh terms move into new wording or spoken deals", "Disputes shift from court to negotiation", "Some renters trust the tool too much"],
    ["Regulators ask for machine-readable contracts", "People without a phone or the language fall further behind", "A public, shared rule base becomes necessary"],
  ],
};

export const STEEP = [
  { k: "Social", t: "Young expats keep arriving, and many share homes." },
  { k: "Technological", t: "Public bodies now run AI assistants: Malik at the Land Department and Fateen at the Rental Disputes Centre." },
  { k: "Economic", t: "The value of registered tenancy contracts rose 17% in 2025." },
  { k: "Environmental", t: "Little direct link. Ejari signing is already paperless." },
  { k: "Political and legal", t: "Three changes in 2026: the shared housing law, the new Civil Transactions Law and Ejari signing in DubaiNow." },
];

export const RISKS = [
  { risk: "Fahm misses a harmful clause", control: "Never says “safe”. Lists what is missing and what it could not check. Miss rate is published.", owner: "Krishna Mathur" },
  { risk: "People trust it too much", control: "Ask before telling. Compare confidence with answers. Show sources.", owner: "Neha" },
  { risk: "It works better for some wording or languages", control: "Test recall on formal and informal wording, and have native speakers check Hindi and Arabic.", owner: "Krishna Patel" },
  { risk: "Private details leak", control: "Details are hidden on the device. Nothing is stored. Live AI is off unless the user turns it on.", owner: "Krishna Mathur" },
  { risk: "It is taken as legal advice", control: "Gives information and questions only. Points to the Rental Disputes Centre and lawyers.", owner: "Anurag" },
  { risk: "The law changes", control: "Every rule has a source and date. Review every three months.", owner: "Anurag" },
];

export const TALENT = [
  { q: "Who is the primary user?", a: "The renter. TalentAI was built for recruiters' speed, and candidates paid for it. Fahm is free for renters and is not paid for by landlords." },
  { q: "Which human needs were overlooked?", a: "TalentAI gave no reasons. Fahm shows the clause, the rule, the source and the closest example it learned from." },
  { q: "How could past data create bias?", a: "Our model learned from clauses we wrote in formal English. It may miss informal or translated wording, so we test that and say so." },
  { q: "How do we balance efficiency, fairness and explanation?", a: "Fahm adds a little friction on purpose: you answer before you see the rule." },
  { q: "What does responsible oversight look like?", a: "Recruiters accepted TalentAI's answers without question. Fahm stops and hands the decision to the renter every time." },
];

export const LADDER = [
  { level: "Fahm does alone", items: ["Hide personal details", "Match rules and read for meaning", "Check sums", "Search its law library"] },
  { level: "Fahm asks you first", items: ["Which kind of letting this is", "Whether to add a question to your message", "Whether to send text to a live AI service"] },
  { level: "Only you can do", items: ["Send the message", "Decide whether to sign", "Seek legal advice"] },
];
