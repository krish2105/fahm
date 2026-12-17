# Competitors, AI reliability and prototype feasibility for a UAE pre-signing tenancy tool (checked 17 December 2026)

Evidence labels used below: **[Vendor]** = the product's own claim, not independently checked. **[Read in code/README]** = seen in the public repository. **[Independent]** = peer-reviewed, official or third-party. **[Not found]** = the gap rests only on not finding one. No tool was signed up for, paid for or uploaded to, so nothing here is a hands-on test.

## 1. What UAE tools exist?

### Takeaway
"AI that scans a tenancy contract for red flags" is already taken in the UAE: at least three commercial scanners (RentShield, TenderScan, Graysen) and several student or open-source projects do it. None of the UAE tools read here tests whether the tenant understood the contract. None does a proper shared-housing legality check, though one open-source project has an unverified placeholder for it.

### Cited Findings

**Contract checkers**

| Tool | Input | Languages | Stage | Price | What it checks | Tests understanding? | Evidence of use |
|---|---|---|---|---|---|---|---|
| [RentShield UAE](https://rentshielduae.com/scanner) [Vendor] | Contract upload (file types not stated); account needed | Not stated; [homepage](https://rentshielduae.com/) mentions bilingual notices | Before or after not stated | AED 149 per scan; notice generator AED 99 | Red-flag clauses, missing protections, what to negotiate; also employment contracts | No | [Homepage](https://rentshielduae.com/) shows two conflicting rent-check totals ("513+" and "2,500+"), "10+ contracts scanned", "20+ legal notices", three testimonials |
| [TenderScan Ejari checker](https://www.tenderscanai.com/tools/ejari-checker) [Vendor] | Pasted text only | English; multi-language "Coming Soon" | Before signing | Free | 5 items: early termination, maintenance, rent increase, eviction notice, deposit | No | None given |
| TenderScan paid check [Vendor] | [PDF, DOCX, TXT up to 10 MB](https://www.tenderscanai.com/check/rental-agreement) | English | Before signing | [AED 10 per personal document](https://www.tenderscanai.com/check/rental-agreement) on one page, [AED 99 per check](https://www.tenderscanai.com/ai/contract-checker) on another | Money, condition, maintenance, renewal/exit; questions to clarify | No | None given |
| [Graysen](https://www.graysen.ai/contract-review-dubai) [Vendor] | PDF, scan or photo | Arabic, English, bilingual; flags where the two versions disagree | Before signing | 3 free credits; [a scan up to 25 pages costs 2 credits](https://www.graysen.ai/pricing); plan prices not readable | Rent, deposit, notice, maintenance split, early exit; also [Abu Dhabi/Tawtheeq](https://www.graysen.ai/tenancy-contract-abu-dhabi) | No; user can ask follow-up questions | None given |
| [HAQQ (commercial app)](https://www.haqq.ai/blog/ai-lawyer-uae) [Vendor] | Pasted text | 7 interface languages: English, Arabic, French, Spanish, German, Italian, Portuguese | Either | 20 free credits; paid amounts not shown | General legal assistant; can be asked about a lease | No | None given. Not the same as the student "Haqq" below |
| [Haqq student prototype](https://github.com/Mohammad-Umar7/haqq-uae-tenant-agent) [README] | PDF, pasted text, screenshot of landlord's notice | English UI; letters in English, Arabic or both | Mostly renewal/notice disputes, plus a contract scan | Free | Rent cap (Decree 43/2013), notice dates, red flags; drafts landlord letter | No | 0 stars; created 8 Nov 2026, [last push 16 Dec 2026](https://api.github.com/repos/Mohammad-Umar7/haqq-uae-tenant-agent) |
| [tenancy_audit](https://github.com/AaditAg/tenancy_audit) [README] | Text, PDF, photo, scan (OCR) | 6 UI languages: English, Hindi, Malayalam, Arabic, Urdu, Tamil, with read-aloud | Before signing | Free, open source (MIT) | Clause rules with severity, reason, suggested fix, law reference | No | 0 stars; no evaluation numbers; translations "machine-written" and "need human review" |
| [Lexora](https://github.com/Abdr007/lexora) [README] | Upload or ask questions | English sources | Either | Free, open source | Q&A over UAE labour and Dubai tenancy law with citations; refuses when not covered | No | 0 stars; self-reported refusal accuracy 0.80 on a 61-question set |
| [know-your-rights-uae](https://github.com/SaifMHAlrefay/know-your-rights-uae) [README] | Claude skill (text) | Not stated | Before signing and after | Free, open source (MIT) | Contract-reading checklist, tenancy rules, letters; its [checklist](https://raw.githubusercontent.com/SaifMHAlrefay/know-your-rights-uae/main/references/reading-a-contract.md) lists "verbal promises not written in" as a red flag | No | 0 stars; updated December 2026 |

**Government and portals**
- Dubai Land Department's "Malik" is an OpenAI-powered assistant on WhatsApp, website and app, by text or voice. Phase one answers the most common inquiries; the planned next phase is the top 10 transactions such as payments and registrations. The announcement says nothing about uploading or checking a contract. — [DLD, 15 Oct 2025](https://dubailand.gov.ae/en/news-media/dubai-land-department-revolutionizes-customer-experience-with-unified-ai-powered-services-supported-by-microsoft/)
- DLD's tenancy FAQ topics linked to Malik are procedural: approving, downloading or registering Ejari, updating the DEWA number. — [DLD top questions](https://dubailand.gov.ae/en/top-questions-list/)
- DLD's own Tenancy Guide PDF is dated 25 September 2020, so it predates the 2026 shared-housing law. — [DLD Tenancy Guide](https://dubailand.gov.ae/en/about-dubai-land-department/tenancy-guide/)
- The Rental Disputes Centre launched "Fateen" on 8 December 2026. It checks case filings for missing papers and supports judges; filing is in Arabic or English; full rollout is targeted for Q1 2027. Connection to Ejari is a future plan. It acts after a dispute starts. — [Gulf News](https://gulfnews.com/business/gitex-2026-dubais-rental-court-gets-an-ai-assistant-called-fateen-1.500775881)
- The same centre unveiled "Voice of the Courts", live hearing translation in more than 80 languages, including Hindi. Again, this helps after the dispute. — [Khaleej Times, 9 Dec 2026](https://www.khaleejtimes.com/uae/dubai-rental-courts-launch-ai-service-languages)
- A DLD "AI mediation portal" that reviews tenancy contracts and payment history to propose settlements was reported on 9 May 2026. Only one trade site was found and it cites no official statement, so treat as unconfirmed. — [PropertyNews.ae](https://propertynews.ae/uae/dubai/dubai-land-department-launches-ai-driven-mediation-to-resolve-rental-disputes-instantly/)
- Bayut's BayutGPT (2023) is a property-search assistant, including bed-type availability. Nothing found says it reads contracts. — [The National (paid content)](https://www.thenationalnews.com/business/paid-content/2023/09/27/bayut-launches-uaes-first-ai-powered-property-search-assistant-for-simpler-searches/)
- [TenancyContract.com](https://www.tenancycontract.com/) fills the official DLD unified form free of charge and has an "Ask the Law" Q&A in English or Arabic. It generates contracts; its page does not describe checking one. [Vendor]

**General assistants**
- Tenants can already paste a lease into ChatGPT or similar. In UK research cited in a 2025 CHI paper, 58% of lay people said they would be willing to use an LLM for tenancy-law questions, the high end of the domains quoted (civil disputes were 25%). — [Schneiders et al.](https://arxiv.org/pdf/2409.07871) [Independent]
- OpenAI's policy, as reported, bars tailored advice that needs a licence unless a licensed professional is involved; general legal information is not barred. — [JD Supra](https://www.jdsupra.com/legalnews/chatgpt-restrictions-explained-openai-6168176/) (secondary; the official policy page was not opened)

### Inferences
- Official tools cluster around registration and disputes. The moment before signing is served mainly by small private scanners.
- RentShield's "10+ contracts scanned" suggests paid demand for AED 149 scans is still small, or that the counter is stale. Either way it is a useful market signal.
- The student Haqq project is the closest direct rival in quality. A copy of it would not be original.
- **Correction to the earlier read:** tenancy_audit does touch shared housing. Its code has a "PARTITIONS" rule and a law entry that says newer shared-housing legislation is reported but "the exact instrument could not be verified" ([legal_kb.py](https://github.com/AaditAg/tenancy_audit/blob/main/legal_kb.py)). It names no law number, permit, register or space-per-person rule. The earlier statement holds for the other three pages.

### Gaps
- Malik's languages, accuracy and user numbers are not published on the pages read. One search summary said DLD describes it as "in trial", but the DLD pages opened did not show that wording.
- No renter-facing AI contract feature from Property Finder, Bayut or dubizzle was found. This rests on one search, not a check of their newsrooms or apps.
- No app-store listings, download counts or independent reviews were found for any UAE contract checker.
- Law-firm chatbots for tenants: none found; not exhaustively searched.

## 2. Best international comparators and lessons

### Takeaway
The strongest models are LeaseChat (free, university-run), MyTenancyCheck (clear, cheap, pre-signing) and Eleven Months (best safety engineering). ClearSign is the most important one for this project: it already does a before-and-after comprehension quiz on contracts, so that idea is not a world first.

### Cited Findings
- **ClearSign (open source):** 5 questions before and 5 after a plain-language summary, with a score comparison. PDF or image upload, English/Spanish, bundled sample rental agreement, 0 stars. It is general-purpose and cites no law. — [GitHub README](https://github.com/navparthiban/legal-simplifier); [repo data](https://api.github.com/repos/navparthiban/legal-simplifier)
- **LeaseChat (US, University of Chicago Law School AI Lab):** free; lease analyser, chat with page citations, local rights, letter drafter; English and Spanish. The students dropped their own law database after finding no accuracy gain over a reasoning model. No accuracy figures were published. — [LawNext, Dec 2025](https://www.lawnext.com/2025/12/university-of-chicago-law-school-ai-lab-launches-leasechat-a-free-tool-to-help-renters-understand-their-leases-and-legal-rights.html)
- **MyTenancyCheck (UK):** £9.50 per report; free 5-question risk check; report gives six questions "ready to copy and send" to the landlord; PDF deleted after the report; sends serious cases to Shelter or Citizens Advice. — [Site](https://mytenancycheck.co.uk/) [Vendor]
- **ReadYourLease (US):** $9.99 per lease; free score; short factual response that cites clause and statute. — [Site](https://www.readyourlease.ai/) [Vendor]
- **LeaseScan (UK, US, Australia, Canada):** $4.99 per scan; severity badges; top three negotiation points; negotiation-letter drafts on the $9/month plan. Its coverage list does not include the UAE. — [Site](https://www.leasescan.io/) [Vendor]
- **RentHero (Singapore):** S$39 review plus a free guide; English and Chinese. It measures clauses against market norms and says this is "not legal advice". — [Site](https://renthero.sg/) [Vendor]
- **Eleven Months (India, open source):** fixed rules decide numbers; an on-device model judges clauses; only masked clauses go to the cloud and the user sees the exact text sent. States that "Nothing found" does not mean "safe to sign". Declines Hindi, Urdu and Telugu agreements. — [GitHub README](https://github.com/pruthvig1998/eleven-months)
- **Tenant First Aid (Oregon):** free chatbot built by a civic-tech group and a law firm, using retrieval over named statutes. No published accuracy evaluation was found. — [Site](https://tenantfirstaid.com/); [JusticeBench](https://www.justicebench.org/project/tenant-first-aid)
- **Stanford JusticeBench** lists a pre-signing "Lease Analyzer for Tenants" as a research proposal: plain language, multiple languages, reading level, negotiation points, links to local help. It is a ready-made academic justification for this project. — [JusticeBench](https://www.justicebench.org/project/lease-analyzer)
- **A tenant union's critical view:** the Springfield-Eugene Tenant Association tested popular chatbots and says AI should not be used as a source of landlord-tenant law. In one sample the bot answered on 30-day notice without asking about the living situation that changed the answer. — [SETA](https://www.springfieldeugenetenantassociation.com/ai_statement) [Independent, undated, small]

### Inferences
- Lessons to copy: a free quick check before any upload (MyTenancyCheck); questions ready to send (MyTenancyCheck); rules own the numbers and the tool shows what leaves the phone (Eleven Months); a named human referral route (MyTenancyCheck); ask about the living situation first (the SETA failure).
- The SETA example supports asking "whole flat, room or bed space?" before any analysis.

### Gaps
- FlatCheck (UK) and XPlain returned only a title to the fetch tool, so their features are unverified.
- No lease checker run by a tenant union was found, only legal-aid or university-linked ones [Not found].

## 3. Which feature gaps are really open?

### Takeaway
Two of the five candidate gaps are open in the UAE: the comprehension check and the shared-housing legality check. Verbal-promise capture also looks open. Negotiation messages and "plain language in more languages" are already offered by others and should be supporting features, not the originality claim.

### Cited Findings

| Candidate gap | Verdict | Basis |
|---|---|---|
| Comprehension check before signing | **Open in the UAE; not new globally** | No UAE tool page or README read mentions one [Not found]. [ClearSign](https://github.com/navparthiban/legal-simplifier) does it generically in English and Spanish |
| Shared-housing or bed-space legality check | **Open** | No checking tool found in two dedicated searches [Not found]. Only [tenancy_audit](https://github.com/AaditAg/tenancy_audit/blob/main/legal_kb.py) has a generic, unverified entry. News outlets publish manual checklists: [Khaleej Times, 9 checks](https://www.khaleejtimes.com/uae/legal/dubai-shared-housing-law-2026-9-checks-for-tenants); [Gulf News, 5 checks](https://gulfnews.com/living-in-uae/housing/dubai-shared-housing-rules-bedspace-approved-buildings-1.500707000) |
| Capturing verbal promises in writing | **Appears open as a feature** | Only advice found, for example the red-flag line in [know-your-rights-uae](https://raw.githubusercontent.com/SaifMHAlrefay/know-your-rights-uae/main/references/reading-a-contract.md) [Not found]. Based on one search plus the pages read |
| Plain output in Hindi, Urdu, Malayalam, Tagalog, Arabic | **Partly closed** | [tenancy_audit](https://github.com/AaditAg/tenancy_audit) covers Hindi, Malayalam, Arabic, Urdu and Tamil, unreviewed; Tagalog is on its roadmap. [Graysen](https://www.graysen.ai/contract-review-dubai) covers Arabic. No UAE tool with Tagalog found [Not found] |
| Suggested messages to the landlord | **Closed** | [Haqq](https://github.com/Mohammad-Umar7/haqq-uae-tenant-agent) drafts letters; [RentShield](https://rentshielduae.com/) sells notices; abroad, [LeaseChat](https://www.lawnext.com/2025/12/university-of-chicago-law-school-ai-lab-launches-leasechat-a-free-tool-to-help-renters-understand-their-leases-and-legal-rights.html), [LeaseScan](https://www.leasescan.io/) and [MyTenancyCheck](https://mytenancycheck.co.uk/) |

Facts behind the shared-housing check:
- Only the owner or an authorised establishment may lease shared housing, a permit is required, and tenants may not sublet any part. DLD keeps an electronic register. Fines run from AED 500 to AED 500,000, up to AED 1 million for repeats. The release does not say the public can search the register. — [Dubai Media Office, 11 March 2026](https://mediaoffice.ae/en/news/2026/march/11-03/mohammed-bin-rashid-issues-law-regulating-the-management) [Official]
- Reported space rules: at least 5 sq m of bedroom space per person and one full bathroom per four occupants; more than 44 approved areas. — [Gulf News on Dubai Municipality guidance of 7 Oct 2026](https://gulfnews.com/living-in-uae/housing/dubai-shared-housing-rules-bedspace-approved-buildings-1.500707000)
- **Conflicts to flag:** the effective date is given as [26 August 2026](https://truhauz.com/partition-room-bed-space-dubai/) or a grace period running from [8 September 2026](https://gulfnews.com/living-in-uae/housing/dubai-shared-housing-rules-bedspace-approved-buildings-1.500707000). Khaleej Times gives a minimum fine of [Dh500,000](https://www.khaleejtimes.com/uae/legal/dubai-shared-housing-law-2026-9-checks-for-tenants), which contradicts the official AED 500 floor; prefer the Media Office.

Evidence that a comprehension check works:
- In a systematic review of 52 studies of medical consent, 100% (8 of 8) of interactive interventions with test/feedback or teach-back improved understanding, against 53% (23 of 43) of non-interactive ones. Almost half the studies had high risk of bias. — [Glaser et al., 2020](https://escholarship.org/content/qt5111w31b/qt5111w31b_noSplash_f8de4a36908b886bb5468425d06f6282.pdf) [Independent]
- A 2013 review of 54 trials of research consent found enhanced forms and extended discussion most effective, so quizzes are not always the top performer. — [PMC3733934](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC3733934/) (read through search summary only)

### Inferences
- A defensible originality claim: "We found no UAE tool that checks whether a tenant understood the contract, or whether the room or bed space can legally be let, before they sign." Say "we found no", not "the first".
- The combination is the novelty: legality of the letting, then understanding, then written promises. Clause scanning becomes a supporting step.
- Because no public permit lookup was found, the honest design is to prompt the tenant to ask for the permit number and register proof, not to claim the tool verifies them.

### Gaps
- No study was found that tests comprehension checks on tenancy contracts. The medical evidence is an analogy.
- The official text of Law No. 4 of 2026 was not retrieved here. Article numbers above come from Khaleej Times.

## 4. How reliable is AI at this job?

### Takeaway
Useful but not safe to trust alone. The one lease-specific benchmark found unlawful-clause recall of about 76%, so roughly one in four unenforceable clauses was missed. Current models know Dubai's main rent and notice rules well but stumble on small fees. The worst failure for a tenant is a confident "looks fine".

### Cited Findings

**Lease-specific and contract-specific accuracy**
- ContractNerd (NYU, 2025), on 102 clauses from New York rental cases labelled by court outcome: accuracy 85.3%, precision 78.1%, recall 75.8%, F1 76.9%. Commercial tool goHeather reached 74.6% accuracy. The gap between them was not statistically significant (p = 0.18). New York law only; the authors say transfer to other legal systems is untested. — [MDPI Electronics](https://www.mdpi.com/2079-9292/14/21/4212) [Independent of UAE vendors; authors built the tool]
- ContractEval (2025), 19 models on 41 clause types in commercial contracts: best F1 was 0.644 (GPT-4.1 mini). Common clauses such as governing law reached about 0.9; rare ones such as "Notice Period to Terminate Renewal" were near zero. False "no related clause" answers ranged from 1.1% to 7.2% for proprietary models and up to about 30% for one small open model. These are 2025 models and not leases. — [arXiv 2508.03080](https://arxiv.org/pdf/2508.03080) [Independent]
- Unfair-terms research: a 2026 paper on terms of service concluded that BERT-type models still beat LLMs, and that small LLMs both over-flag and miss. — [ACM](https://dl.acm.org/doi/10.1145/3769126.3769218) (abstract seen in search results only)

**Dubai-specific knowledge (very recent)**
- Taza's public test set of 116 Dubai property questions, run 13–14 December 2026 without web search: GPT-6.2 Sol 94.0% in English, Gemini 4 Hydrogen 89.7%, Qwen4 Max 75.0%, Claude Sonnet 5.5 69.8%, DeepSeek V4.1 Flash 67.2%. Arabic scores were similar. — [dubai-property-qa](https://github.com/taza-ae/dubai-property-qa) [property company; raw answers published]
- Calculated from its [topic table](https://github.com/taza-ae/dubai-property-qa/blob/main/results/2026-12.md) across the ten runs: rent-increase questions 157/170 (92%), tenancy-notice questions 75/80 (94%), Ejari fee questions 27/50 (54%). Common error: quoting AED 220 for online Ejari instead of AED 177.75.
- With web search on the 20 hardest items, GPT-6.2 Sol rose from 13 to 20 correct. — [same source](https://github.com/taza-ae/dubai-property-qa)
- It has no shared-housing questions, and it tests rule recall, not reading a contract.

**Failure modes**
- *Missed paraphrases (rules alone):* Haqq's keyword scan scored 92.3% precision and 80.0% recall on 11 synthetic contracts. It missed all three red flags in the contract that reworded them, such as "security amount will not be given back". — [Haqq eval results](https://github.com/Mohammad-Umar7/haqq-uae-tenant-agent/blob/main/evals/RESULTS.md)
- *Rules alone fail, hybrid works better:* Eleven Months' rules caught 4 of 20 reworded harmful clauses; the full pipeline caught 67 of 70 with 1 of 26 fair clauses wrongly flagged. Author-written clean English; the author expects lower results on real agreements. — [README](https://github.com/pruthvig1998/eleven-months)
- *Invented or misapplied law, even with retrieval:* Stanford's preregistered study found paid legal research tools hallucinated 17% to 33% of the time, against 43% for GPT-4. 2024-era tools, US law. — [Magesh et al.](https://arxiv.org/pdf/2405.20362) [Independent]
- *Going along with illegality:* in a vendor test asking models to write or analyse unlawful California lease clauses, 41.4% of responses flagged no issue and 40.1% flagged it but complied. This tests drafting for landlords, not review for tenants. — [Lemma, Nov 2025](https://www.withlemma.com/blog/lemma-3/) [Vendor]
- *Over-trust:* across three experiments (N = 288), people who did not know the source were more willing to act on LLM legal advice than on a lawyer's. They told the two apart only slightly better than chance (AUC 0.59). — [Schneiders et al.](https://arxiv.org/pdf/2409.07871) [Independent]
- *Outdated law:* shared-housing rules changed in 2026. DLD's own guide is from [2020](https://dubailand.gov.ae/en/about-dubai-land-department/tenancy-guide/).

**What reduces them**
- Hybrid logic: LogicLease used an LLM only to extract facts and coded rules to decide. It reports 10 of 10 correct, where ChatGPT and Gemini failed 3 of 10. Ten cases is far too few to rely on. — [arXiv 2502.09204](https://arxiv.org/html/2502.09204v1)
- Citation control: tenancy_audit discards any citation not in the retrieved law and caps AI-only findings at "worth negotiating". — [README](https://github.com/AaditAg/tenancy_audit)
- Second check: in Haqq, code caught 2 of 5 planted errors in draft letters and a critic model caught 5 of 5. Six letters, so indicative only. — [README](https://github.com/Mohammad-Umar7/haqq-uae-tenant-agent)
- Retrieval is not proven to be essential: LeaseChat's team dropped its own law database after seeing no gain. — [LawNext](https://www.lawnext.com/2025/12/university-of-chicago-law-school-ai-lab-launches-leasechat-a-free-tool-to-help-renters-understand-their-leases-and-legal-rights.html)

### Inferences
- Recommended order: coded rules for numbers, dates and yes/no facts; AI to find and explain clauses in any wording; every finding shows the contract sentence and the law article; anything without both is shown as "ask about this", never "illegal".
- Replace any safety score with three lists: "Found", "Missing from your contract" and "We could not check". Never output "safe to sign".
- Store fees and the shared-housing rules as dated facts. Do not let the model recall them.
- Report the team's own recall on a small test set. Haqq sets the bar to match: 11 contracts, 80% recall.

### Gaps
- No independent accuracy test was found for any UAE contract checker or for Malik.
- No benchmark was found for lease review in Hindi, Urdu, Malayalam or Tagalog. Claims of quality in those languages are unproven, and a native speaker must check every output shown in the demo.
- No study was found on LLMs applied to UAE tenancy contracts specifically.

## 5. UAE legal and ethical limits

### Takeaway
Position the prototype as legal information and education. UAE law reserves "giving legal opinion and advice" for licensed professionals, with criminal penalties for unlicensed practice. For personal data, the simplest safe choice is to use synthetic contracts and never collect ID numbers. This section is research, not legal advice.

### Cited Findings
- Federal Decree-Law No. 34 of 2022, Article 6: only licensed lawyers may practise, and the listed activities include "Giving legal opinion and advice" and drafting contracts. Article 69 covers legal consultants in similar terms. — [Ministry of Justice English text](https://www.moj.gov.ae/assets/d984aaa6/federal-decree-law-no-34-of-2022-regulating-the-legal-profession-and-legal-consultation-638441976591014059.aspx) [Official]
- Article 100: whoever impersonates a lawyer or practises without a licence faces at least three months' imprisonment and/or a fine of AED 30,000 to AED 100,000. — [same text](https://www.moj.gov.ae/assets/d984aaa6/federal-decree-law-no-34-of-2022-regulating-the-legal-profession-and-legal-consultation-638441976591014059.aspx)
- Every UAE tool read that states a position disclaims legal advice: [Graysen](https://www.graysen.ai/contract-review-dubai), [HAQQ](https://www.haqq.ai/blog/ai-lawyer-uae), [RentShield](https://rentshielduae.com/scanner), [TenderScan](https://www.tenderscanai.com/check/rental-agreement), [Haqq](https://github.com/Mohammad-Umar7/haqq-uae-tenant-agent), [tenancy_audit](https://github.com/AaditAg/tenancy_audit).
- PDPL (Federal Decree-Law No. 45 of 2021), unofficial English text: processing needs consent unless an exception applies (Art. 4); collect only what is necessary and do not keep it after the purpose ends (Art. 5); transfers abroad need an approved destination or a listed ground such as explicit consent (Arts. 22–23). People processing their own data for personal purposes are outside scope (Art. 2). — [PDPL text](https://www.privacyguide.in/UAELaw.html)
- "Sensitive" data under Article 1 includes ethnic origin, religion, health and biometric data. ID and passport numbers are not named in that definition. — [PDPL text](https://www.privacyguide.in/UAELaw.html)
- The PDPL's Executive Regulations were still not issued when a compliance vendor checked the UAE legislation portal on 3 December 2026; transfer mechanics and penalties await them. One other site claims they were issued, so this is contested among secondary sources. — [business-ciso.com](https://business-ciso.com/blog/uae-pdpl-executive-regulations-status) [Vendor]
- Free AI tiers are a privacy trap: Google's pricing page marks free Gemini API use as "Used to improve our products: Yes" and paid use as "No". — [Google AI Studio pricing](https://aistudio.google.com/docs/pricing) [Official]

### Inferences
- Safer wording: "This clause differs from Article X. Ask the landlord or the Rental Disputes Centre." Avoid: "This is illegal, do not sign" or "You will win".
- Suggested messages should be questions the tenant edits and sends. Redrafting contract clauses moves closer to the reserved activity "drafting the contracts".
- A disclaimer alone is weak protection given the over-trust evidence. The design itself must show limits and give a human route.
- The moment four students run a service for other people's contracts, the personal-purpose exclusion probably no longer covers them. Synthetic data avoids the question.
- Practical privacy rules: ask users to hide names, Emirates ID, passport, phone and signature; mask on the device before sending; store nothing; show the text being sent; use a paid API tier; get written consent for user testing.

### Gaps
- No UAE source was found that says whether an AI tool giving legal information needs a licence. The line is unclear; ask faculty or a licensed lawyer before any public launch.
- Product liability for wrong AI legal information in the UAE was not resolved. No case or guidance was found.
- Dubai's own licensing rules for legal consultants were not read.

## 6. What can four master's students build in one to two weeks?

### Takeaway
A narrow web prototype is realistic: one entry question, about 12 coded checks, AI explanations with quotes, a three-question understanding check, and a promise-to-message screen, tested on synthetic contracts. AI cost should stay under about USD 25 for the whole project, and probably under USD 5.

### Cited Findings
- Proof of feasibility: the student Haqq repository was [created on 8 November 2026 and pushed to on 16 December 2026](https://api.github.com/repos/Mohammad-Umar7/haqq-uae-tenant-agent), and runs publicly with a web UI, law search and 11 test contracts. That took about five to six weeks, so a one-to-two-week build must be smaller.
- Measured cost there: about USD 0.017 per full analysis with a reviewed letter, using Claude Haiku 5.5. — [README](https://raw.githubusercontent.com/Mohammad-Umar7/haqq-uae-tenant-agent/main/README.md)
- Current prices per million tokens (input/output): Claude Haiku 5.5 USD 0.10/0.50; Claude Sonnet 5.5 USD 2/10. No free tier; minimum credit purchase USD 5. — [Anthropic pricing](https://platform.claude.com/docs/en/about-claude/pricing) [Official]
- Gemini 3.5 Flash-Lite paid: USD 0.30/2.50; a free tier exists but the data is used to improve products. — [Google pricing](https://aistudio.google.com/docs/pricing) [Official]
- Free tiers are fragile in a live demo: ClearSign reports about 20 free Gemini requests per day per model, and a free host that sleeps after 15 minutes and takes 30 to 60 seconds to wake. — [ClearSign README](https://github.com/navparthiban/legal-simplifier)
- A fallback pattern exists: Haqq drops to a scripted no-AI mode using bundled samples, at zero cost, when the key or budget runs out. — [README](https://raw.githubusercontent.com/Mohammad-Umar7/haqq-uae-tenant-agent/main/README.md)

### Inferences

**Proposed flow (one screen each)**
1. *What are you renting?* Whole flat, room, partition or bed space. Who is letting it: owner, company, or another tenant?
2. *Can this be let?* For shared housing: permit seen, register proof, people per room, room size, bathrooms. Output: green tick only for facts the user confirmed, otherwise "ask for this".
3. *Add the contract.* Sample contract, paste text, or PDF. Reminder to hide ID details; masking runs before anything is sent.
4. *What it says.* Five cards: money, leaving early, repairs, rent increase and notice, who may live there. Each has the quoted sentence, a plain explanation and the law reference.
5. *Did you get it?* Three scenario questions, for example "You leave after six months. What do you pay?" Wrong answers reopen that card. Answers come from extracted and user-confirmed facts, not from a free AI judgement.
6. *What were you promised?* Tenant lists verbal promises; the tool writes a short message asking the landlord to confirm in writing.
7. *Where to get help.* Dubai Land Department and Rental Disputes Centre contacts.

**Scope cuts:** Dubai residential only. English output plus one more language that a team member or tester can read natively. No live permit verification, no accounts, no storage, no photo OCR in version one.

**Work plan (10 working days)**

| Days | Work | Owner |
|---|---|---|
| 1–2 | Verify 12 rules against official text; write 10–12 synthetic contracts, half shared housing, with planted problems and reworded clauses | Research |
| 1–3 | Paper or Figma click-through; test with 3 people | Design |
| 3–6 | Build the web app: rules, AI extraction with quotes, quiz, message screen | Build |
| 7 | Run the test set; record precision, recall and wrong citations | Build + research |
| 7–8 | Test with 5–8 tenants: same three questions before and after | Research + design |
| 9–10 | Fix, record the fallback video, finish the presentation | All |

**Running cost (researcher's estimate, not measured):** about 32,000 input and 4,000 output tokens per contract. That is roughly USD 0.005 on Haiku 5.5 or USD 0.10 on Sonnet 5.5. For 200 runs: about USD 1 or USD 21. Hosting can be free; a domain is optional.

**Fallback demo, in order**
1. The live app with saved results for two sample contracts, so it works without any AI call.
2. A 90-second screen recording of a full run.
3. The Figma click-through.

State clearly on screen when saved results are being shown.

**Metrics to present:** planted problems found (recall), false alarms, citations that match the source text, and change in correct answers before and after using the tool. With 5–8 testers, call it a signal, not proof.

**Reusable resources:** [tenancy_audit](https://github.com/AaditAg/tenancy_audit) (MIT) for rule patterns and [dubai-property-qa](https://github.com/taza-ae/dubai-property-qa) (data CC BY 4.0) for rent and notice test questions. Credit both. Haqq's repository shows no licence in GitHub's data, so learn from it but do not copy its code.

### Gaps
- The course's required deliverables and the team's coding skills were outside this brief. If nobody codes, steps 1, 2, 5 and 6 work as a no-code or Figma prototype, with the AI step shown on saved examples.
- Token counts per real Ejari contract were not measured.
- Whether tenants will pause to answer three questions before signing is the main untested assumption. Test it first, on paper.
