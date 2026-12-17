# Agentic AI, retrieval-augmented generation (RAG) and UAE AI governance for a Dubai tenant-information prototype

Research date: 17 December 2026. Reading conventions used in these notes:

- **[read]** = the page itself was fetched and read in this session.
- **[search summary]** = seen only in a search-result summary; not opened. Verify before citing in a graded deliverable.
- **[self-reported]** = number comes from the organisation that runs or sells the tool, not from an independent evaluation.
- **[prior knowledge]** = well-known source cited from memory with its URL; not re-read in this session.
- Definitions are paraphrased closely, not quoted, unless marked as a quote. Principle names are given exactly as the official page lists them.

---

## 1. What is the accepted definition of an AI agent and agentic AI, and when is a fixed-planner pipeline a "workflow" and not an "agent"?

### Takeaway
There is no single standard definition, but the main industry sources agree on one test: a system is an agent only when a model (normally an LLM) decides at run time which steps and tools to use; if the order of steps is fixed in code, it is a workflow. The prototype's default on-device mode (rule-based planner, fixed tool chain, human decides) is accurately described as a deterministic tool pipeline or workflow with a human decision gate; only the optional mode where an LLM chooses the tools can fairly be called an agent, and even then it is a low-autonomy one.

### Cited Findings
- Anthropic (Erik Schluntz and Barry Zhang, 19 December 2024) separates two things under the umbrella term agentic systems. Workflows are systems where LLMs and tools are orchestrated through predefined code paths. Agents are systems where the LLM dynamically directs its own process and tool use and keeps control over how the task is done. [read] — [Anthropic, Building effective agents](https://www.anthropic.com/engineering/building-effective-agents)
- The same article advises finding the simplest solution possible and adding complexity only when needed, says this can mean not building an agentic system at all, and says that for many applications a single LLM call with retrieval and in-context examples is enough. Agents are the better choice when flexibility and model-driven decisions are needed at scale. [read] — [Anthropic, Building effective agents](https://www.anthropic.com/engineering/building-effective-agents)
- Anthropic's basic building block is the augmented LLM: an LLM with retrieval, tools and memory. Its three principles for agents are: keep the design simple, be transparent by showing the agent's planning steps, and carefully design and test the agent-computer interface (tool documentation). [read] — [Anthropic, Building effective agents](https://www.anthropic.com/engineering/building-effective-agents)
- OpenAI's practical guide (page dated 15 January 2026) gives the one-line definition (quote): "Agents are systems that independently accomplish tasks on your behalf." It says applications that use LLMs without letting them control workflow execution are not agents, and names simple chatbots, single-turn LLMs and sentiment classifiers as examples. Two core characteristics: an LLM manages workflow execution and decisions (and can stop and hand back to the user), and it selects tools dynamically within guardrails. [read] — [OpenAI, A practical guide to building AI agents](https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/)
- The OpenAI guide recommends a human-intervention mechanism: hand control to a person when the agent exceeds failure thresholds or before high-risk actions, until reliability is proven. [read] — [OpenAI, A practical guide to building AI agents](https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/)
- Google Cloud defines AI agents as software systems that use AI to pursue goals and complete tasks for users, showing reasoning, planning and memory with a level of autonomy. It ranks three types by autonomy: agents (highest, decide independently), AI assistants (less autonomous; they can recommend actions but the user decides), and bots (least autonomous; typically follow pre-programmed rules). [read] — [Google Cloud, What are AI agents?](https://cloud.google.com/discover/what-are-ai-agents)
- NIST has no formal standalone definition of an AI agent that I could find. Its topic page describes agentic AI as systems acting as autonomous agents that independently make decisions, learn from interactions and adapt. NIST's Center for AI Standards and Innovation (CAISI) announced an AI Agent Standards Initiative on 17 February 2026 with three pillars (industry-led standards, community-led protocols, research on agent security and identity). [search summary] — [NIST agentic AI topic page](https://www.nist.gov/agentic-ai); [NIST AI Agent Standards Initiative](https://www.nist.gov/caisi/ai-agent-standards-initiative)
- Academic taxonomy: Sapkota, Roumeliotis and Karkee (arXiv May 2025; published in Information Fusion, 2025) distinguish AI Agents (modular, LLM-driven systems for task-specific automation using tools) from Agentic AI (a further shift marked by multi-agent collaboration, dynamic task decomposition, persistent memory and coordinated autonomy). [read: abstract] — [arXiv 2505.10468](https://arxiv.org/abs/2505.10468)
- The UAE federal government's own framing (23 April 2026) describes agentic AI as systems that analyse, decide, execute and improve in real time, i.e. autonomous execution and decision-making. [read] — [Khaleej Times, 23 April 2026](https://www.khaleejtimes.com/uae/government/sheikh-mohammed-announces-50-of-uae-govt-services-to-run-on-ai-agents-in-2-years)
- The Model Context Protocol (MCP), which DLD Connect uses (see section 7), is an open protocol introduced by Anthropic in November 2024 for connecting AI assistants to data sources and tools. [prior knowledge] — [Anthropic, Introducing the Model Context Protocol](https://www.anthropic.com/news/model-context-protocol)

### Inferences
- Mapping the prototype to the definitions:
  - Default on-device mode: a rule-based planner calls a fixed set of tools (mask personal data, split clauses, classifier, keyword retrieval, arithmetic checks, self-check) and stops for the human. No LLM directs the process. Under Anthropic's wording this is not an agent; strictly it is not even an LLM workflow because no LLM is in the loop. Under OpenAI's test it is not an agent (no LLM controls execution). Under Google's ladder it sits between a bot (pre-programmed rules) and an assistant (recommends; user decides).
  - Optional API-key mode: if the LLM actually chooses which tool to call next and when to stop, it meets Anthropic's and OpenAI's definitions of an agent. If the LLM only fills in text at fixed steps, it remains a workflow.
- Suggested accurate wording for the team (own wording, safe to use in the report and slides):
  - For the default mode: "an agent-style, deterministic tool pipeline: a rule-based planner runs a fixed sequence of on-device tools and then stops for the tenant to decide. Under Anthropic's (2024) distinction this is a workflow, not an autonomous agent."
  - For the optional mode: "an optional LLM-planned mode in which a language model selects the tools; this is the only mode we call an agent, and it has the same stop-for-human gate."
  - For retrieval: "keyword retrieval over a small, curated corpus of Dubai tenancy law" in the default mode. Call it "retrieval-augmented generation (RAG)" only when an LLM writes text from the retrieved passages. Without a generator it is retrieval with citation, not RAG.
  - Avoid: "autonomous agent", "AI lawyer", "legal advice", "hallucination-free", "100% accurate".
- Calling the default mode "agentic AI" without qualification would overclaim against every definition above and against the UAE government's own description, which centres on autonomous decision and execution. Being precise here is also a design strength: Anthropic explicitly recommends the simplest design that works.
- The sector's two-level vocabulary (workflow vs agent; AI agent vs agentic AI) is still unsettled; the team should cite one definition (Anthropic 2024 is the most widely used for the workflow/agent split) and say which they adopt.

### Gaps
- No formal NIST or ISO definition of "AI agent" was found; NIST's agent work in 2026 is voluntary and in progress (search summary only).
- I did not locate the Google agents white paper (Wiesinger, Marlow, Vuskovic, 2024) in this session; the Google Cloud explainer page was used instead.
- The OpenAI guide's page shows a January 2026 date; I did not confirm the date of its first release.

---

## 2. What does the evidence say about RAG for legal questions (accuracy, hallucination, citation faithfulness, failure modes), and which design choices reduce errors?

### Takeaway
Independent evidence shows RAG lowers but does not remove hallucination in legal tasks: the best-known preregistered study found commercial legal RAG tools hallucinated on roughly 17% to 33% of queries, and a 2026 study of eight legal RAG systems still found rates from under 10% to nearly half. The dominant failures are retrieval of the wrong or inapplicable authority, citations that do not support the claim (misgrounding), reasoning errors, and accepting false premises; the supported mitigations are a small trusted corpus, lexical plus semantic search, showing sources, checking citations, abstaining when nothing relevant is retrieved, and human verification.

### Cited Findings

Stanford "Hallucination-Free?" (the anchor study)
- Magesh, Surani, Dahl, Suzgun, Manning and Ho; arXiv preprint 30 May 2024; published in the Journal of Empirical Legal Studies vol. 22, pp. 216-242 (2025). The authors describe it as the first preregistered empirical evaluation of AI legal research tools. [read: arXiv abstract and HTML; journal details from search summary] — [arXiv 2405.20362](https://arxiv.org/abs/2405.20362); [JELS record](https://econpapers.repec.org/RePEc:wly:empleg:v:22:y:2025:i:2:p:216-242)
- Dataset: 202 queries in four categories: general legal research 80, jurisdiction or time-specific 70, factual recall 30, false premise 22. [read] — [arXiv HTML 2405.20362](https://arxiv.org/html/2405.20362)
- Results in the arXiv version: Lexis+ AI about 65% accurate, 18% incomplete, hallucinated on over 1 in 6 queries (about 17%); Westlaw AI-Assisted Research about 41-42% accurate, 25% incomplete, hallucinated on about one-third; Ask Practical Law AI about 19-20% accurate, 62% incomplete, hallucinated on over 1 in 6. Abstract headline: the tools each hallucinate between 17% and 33% of the time, and vendors' hallucination-free claims are overstated. [read] — [arXiv HTML 2405.20362](https://arxiv.org/html/2405.20362)
- The paper cites earlier work finding general-purpose LLMs hallucinate on 58% to 82% of legal queries, so RAG is a real improvement, which the authors call promising. [read] — [arXiv HTML 2405.20362](https://arxiv.org/html/2405.20362)
- Definitions the team can reuse: a response is correct if factually right and relevant; grounded if key propositions validly cite relevant legal documents; misgrounded if a source is cited but does not support the claim; ungrounded if key propositions are uncited. Hallucination = incorrect or misgrounded. Accurate = correct and grounded. Incomplete = refusal or ungrounded. [read] — [arXiv HTML 2405.20362](https://arxiv.org/html/2405.20362)
- Failure-cause shares among hallucinated responses (categories overlap; Lexis / Westlaw / Practical Law): naive retrieval 0.47 / 0.20 / 0.34; inapplicable authority 0.38 / 0.23 / 0.34; reasoning error 0.28 / 0.61 / 0.49; sycophancy 0.06 / 0.00 / 0.03. [read] — [arXiv HTML 2405.20362](https://arxiv.org/html/2405.20362)
- Method detail useful for a student evaluation: inter-rater reliability was checked on a random sample of 48 responses (Cohen's kappa 0.77; 85.4% agreement). [read] — [arXiv HTML 2405.20362](https://arxiv.org/html/2405.20362)
- Conclusions: AI legal research tools have not eliminated hallucinations; users must keep verifying that key propositions are supported by the cited sources; the authors call for rigorous, transparent public benchmarking; tools may be useful as a first step in research and not the last word. Stated limits: three products, a point-in-time snapshot, 202 queries is small, groundedness is a spectrum, query set may not be representative. [read] — [arXiv HTML 2405.20362](https://arxiv.org/html/2405.20362)

Later studies (2024-2026)
- Das, Abualhaija and Bianculli, "How Much Do Legal RAG Systems Still Hallucinate?" (arXiv, 14 August 2026): eight legal RAG systems tested on the GDPR (English) and a French civil-law corpus, validated with 142 expert-written questions. Hallucination ranged from under 10% of responses for the best systems to nearly half for the worst; false-premise questions produced high hallucination rates. [read: abstract] — [arXiv 2608.14210](https://arxiv.org/abs/2608.14210)
- The same paper is reported to conclude that hallucinations are more often isolated than pervasive within an answer, but severe multi-claim hallucinations persist, and that better retrieval alone is unlikely to fix the problem. [search summary] — [arXiv HTML 2608.14210](https://arxiv.org/html/2608.14210v1)
- LegalBench-RAG (Pipitone and Houir Alami, August 2024): first benchmark aimed only at the retrieval step in legal RAG; 6,858 query-answer pairs over a corpus of more than 79 million characters, annotated by legal experts; built from PrivacyQA, CUAD, MAUD and ContractNLI. [read] — [arXiv 2408.10343](https://arxiv.org/abs/2408.10343)
- LegalBench-RAG headline numbers (all datasets): naive 500-character chunks, no reranker: precision@1 2.40%, recall@64 76.39%. Recursive character splitter, no reranker: precision@1 6.41%, recall@64 62.22%. Adding a general-purpose reranker (Cohere) did not help overall. Difficulty varied by dataset: PrivacyQA easiest (recall@64 84.19%), MAUD hardest (recall@64 28.28%). [read] — [arXiv HTML 2408.10343](https://arxiv.org/html/2408.10343)
- CLERC (Hou et al., June 2024): legal case-retrieval and retrieval-augmented generation dataset. Zero-shot retrieval models reached only 48.3% recall@1000, and GPT-4o produced the highest ROUGE scores while also hallucinating the most. [read: abstract] — [arXiv 2406.17186](https://arxiv.org/abs/2406.17186)
- Zhang et al. (arXiv, June 2025) built an automated pipeline measuring faithfulness, factor use and abstention for LLM-generated legal arguments and found that following negative constraints such as abstaining is a critical weakness of current LLMs. [search summary] — [arXiv 2506.00694](https://arxiv.org/abs/2506.00694)
- Other 2025-2026 work found in search but not opened: a claim-level legal RAG benchmark (arXiv 2605.21071), HalluGraph, a knowledge-graph hallucination detector for legal RAG reporting AUC of about 0.89 (arXiv 2512.01659), and L-MARS, a legal multi-agent system with a citation-faithfulness audit (arXiv 2509.00761). [search summary] — [arXiv 2605.21071](https://arxiv.org/html/2605.21071v4); [arXiv 2512.01659](https://arxiv.org/pdf/2512.01659); [arXiv 2509.00761](https://arxiv.org/pdf/2509.00761)
- Vals Legal AI Report (VLAIR): February 2025 edition tested four vendor products on seven tasks against a lawyer baseline; an October 2025 legal-research edition reported that legal-specific and general LLMs can match or exceed lawyers on research accuracy, with several vendors withdrawing and the methodology disputed. [search summary] — [Vals VLAIR](https://www.vals.ai/industry-reports/vlair); [LawNext, October 2025](https://www.lawnext.com/2025/10/vals-ais-latest-benchmark-finds-legal-and-general-ai-now-outperform-lawyers-in-legal-research-accuracy.html); [Artificial Lawyer, October 2025](https://www.artificiallawyer.com/2025/10/vals-legal-ai-research-eval-the-aftermath/)
- Real-world consequence in the UAE: the Oxford AI Justice Atlas (as at March 2026) notes an ADGM civil case in which fictitious AI-generated legal authorities led to wasted-costs sanctions. [read] — [Oxford Tech and Justice, UAE page](https://www.techandjustice.bsg.ox.ac.uk/research/united-arab-emirates)

Design choices with evidence
- Hybrid lexical plus semantic search: Anthropic's contextual-retrieval tests (19 September 2024; metric = 1 minus recall@20) cut the top-20 retrieval failure rate from 5.7% to 3.7% with contextual embeddings, to 2.9% when BM25 keyword search was added, and to 1.9% with reranking. BM25 is noted as especially effective for exact identifiers and technical terms. This is a vendor engineering report across several domains, not a legal-specific or peer-reviewed study. [read] — [Anthropic, Contextual Retrieval](https://www.anthropic.com/news/contextual-retrieval)
- Small corpus: the same article says that for knowledge bases under about 200,000 tokens the whole corpus can be placed in the prompt and retrieval skipped. [read] — [Anthropic, Contextual Retrieval](https://www.anthropic.com/news/contextual-retrieval)
- Showing sources: a preregistered experiment (N=308, CHI 2025) found people relied less on incorrect LLM answers when sources were provided. [read: abstract] — [Kim et al., arXiv 2502.08554](https://arxiv.org/abs/2502.08554)
- Curated corpus and scope limits in deployed tools: Beagle+ answers from People's Law School's own content; NYC's Roxanne pulls only from Housing Court Answers' own documents; Tenant First Aid states it draws only on Oregon laws. See section 3 for sources.

### Inferences
- The prototype's corpus (Dubai tenancy statutes and decrees) is tiny and statute-based. That removes the hardest problems seen in the US studies (millions of cases, overruled precedent, jurisdiction mix-ups) but not misgrounding (citing a real article that does not support the statement), outdated text, or false-premise questions.
- Keyword (lexical) retrieval is a defensible default for statute lookup because article numbers and defined terms are exact strings, which is where BM25-style search is strongest. Its known weakness is vocabulary mismatch (tenant says "kicked out", law says "eviction"), so a synonym list or an optional embedding layer is the honest next step.
- In default mode the prototype shows retrieved law text verbatim and does not generate prose, so classic generative hallucination cannot occur there. The remaining risks are wrong retrieval, wrong classifier label and stale corpus. The team should say exactly this and not claim "no hallucination" for the LLM mode.
- Design rules the evidence supports for the prototype: (1) every statement shown to the user carries the article number and the quoted source text; (2) a deterministic citation check that the cited article exists in the corpus and that the quoted span appears in it; (3) abstain with a clear message when retrieval score is below a threshold or the question is out of scope; (4) include false-premise questions in testing, since they are a documented weak spot; (5) date-stamp the corpus and show the last-updated date; (6) keep the human decision gate.
- General-purpose rerankers should not be assumed to help in legal text (LegalBench-RAG found no gain); test before adding.

### Gaps
- No published evaluation of RAG on UAE or Dubai tenancy law, or on Arabic-English bilingual legal retrieval, was found.
- GPT-4 baseline figures from the Stanford study were not captured from the fetched text; the journal version may differ slightly from the preprint (for example 41% vs 42% for Westlaw accuracy). Cite the journal version after checking it.
- The 2026 Das et al. abstract does not say which design choices lower hallucination; full text not read.
- I found no independent head-to-head test of abstention thresholds for legal RAG in a consumer setting.

---

## 3. Which real tools use retrieval or agents for tenants or lay legal help, and what did evaluations find?

### Takeaway
The best-documented comparators are JusticeBot (Quebec; rule-based pathways plus case retrieval, 20,000+ uses, small survey), Beagle+ (British Columbia; GPT-4 with retrieval, tested on 42 real questions by three lawyers) and US court or legal-aid bots audited by Duke Law (Nevada: 1,462 sessions, about 46% of answers rated helpful and actionable, about 1% harmful). Most usage and accuracy figures are self-reported; independent audits are rare and show that curated content, lawyer review, narrow scope and high-risk detection matter more than model choice.

### Cited Findings

JusticeBot (Quebec, Cyberjustice Laboratory, Universite de Montreal)
- Launched July 2021 with the Tribunal administratif du logement (TAL). Between 20 July 2021 and 5 May 2023 it recorded over 20,000 uses and over 140,000 page views; about 90% of users arrived from the tribunal's website. In the most recent 60 days measured, 65% of users were tenants and 35% landlords. [read] — [Westermann and Benyekhlef, arXiv 2308.02032](https://ar5iv.labs.arxiv.org/html/2308.02032)
- Survey: only 35 respondents. 63% said it helped them understand their situation, 66% said it helped them understand next steps, 89% would recommend it. [read; authors' own survey] — [arXiv 2308.02032](https://ar5iv.labs.arxiv.org/html/2308.02032)
- Design: hybrid of rule-based pathways (a reasoning schema drawn from legislation and case law) and retrieval of past cases indexed to that schema. Deterministic, flowchart-like, not generative; LLMs appear only as future work. The authors call this augmented intelligence: the tool supports the user's own assessment and is described as never aiming to predict the user's case or tell them what to do. It states it does not give legal advice. [read] — [arXiv 2308.02032](https://ar5iv.labs.arxiv.org/html/2308.02032)
- Limits reported by the authors: users must self-assess correctly or the end information is wrong; 52% of both tenants and landlords chose "Other" at the first step (their issue was not covered) and those users left after about 30 seconds; the method suits high-volume, lower-intensity disputes. [read] — [arXiv 2308.02032](https://ar5iv.labs.arxiv.org/html/2308.02032)
- Westermann's 2023 thesis is reported as giving over 17,000 uses and 86% would-recommend. [search summary] — [Westermann thesis](https://cyberjustice.openum.ca/files/sites/102/Westermann_Hannes_2023_these.pdf)

Beagle+ (People's Law School, British Columbia)
- Testing write-up dated 18 March 2025: 42 hard questions from real people in five buckets (8 high-risk, 8 unanswered nuanced, 9 unanswered on covered topics, 5 needing up-to-date law, 12 common problems). Three lawyer reviewers rated every answer for safety (safe / unsafe / very unsafe) and value (very valuable / valuable / not valuable) and wrote comments. Seven configurations were compared. [read; self-reported] — [People's Law School, How to test a GenAI chatbot](https://www.peopleslawschool.ca/news/testing-genai-chatbot/)
- Results out of 42: GPT-3.5-turbo with prompt v1: 35 safe, 6 unsafe, 1 very unsafe. GPT-4 with prompt v2: 41 safe, 0 unsafe, 1 very unsafe. GPT-4-turbo with prompt v3: 41 safe, 1 very unsafe; 25 very valuable, 14 valuable, 3 not valuable. Safe rate rose from about 83% to about 98% as prompts, content chunks and model improved. [read; self-reported] — [People's Law School](https://www.peopleslawschool.ca/news/testing-genai-chatbot/)
- Reported elsewhere: internal evaluations found 99% of responses legally accurate; 79% of 6,000+ users in 2024 rated it helpful (a later talk cites 81% on 3,200+ data points); architecture is GPT-4 with a vector database; the 42-question dataset is public and is used with automated evaluators for live monitoring. No independent audit or published review-sample size was found. [search summary; self-reported] — [JusticeBench, Beagle+](https://www.justicebench.org/project/beagle); [Beagle+ explainer](https://www.peopleslawschool.ca/about/beagle/)

Rentervention (Chicago, Law Center for Better Housing)
- Reported as having helped about 50,000 renters since 2019; a project director is quoted second-hand as saying about 90% of users' informational needs were met through the tool. Limited to renters in Chicago city limits and not available for subsidised housing. LCBH issued a request for proposals for an AI chatbot rebuild in December 2024. No formal independent evaluation was found. [search summary; self-reported] — [LCBH](https://lcbh.org/renny-is-a-renters-best-friend-are-you/); [Medium, Justice Rising](https://medium.com/justice-rising/using-generative-a-i-to-expand-legal-aid-the-case-of-rentervention-88df92e477c1); [LCBH RFP](https://lcbh.org/wp-content/uploads/2024/12/Rentervention-Request-for-Proposal-1.pdf)

US court and legal-aid chatbots audited by Duke Law
- Nevada Administrative Office of the Courts family-law chatbot: Professor Keith Porcaro's algorithmic-auditing class rated answers from 1,462 user sessions on a five-point scale from helpful and actionable down to harmful. About 46% were helpful and actionable and about 1% harmful. Main recommendation: better detection of high-risk situations and more specific resources (for example directing users to emergency services). Article dated 6 July 2026. [read; independent academic audit] — [Duke Law News](https://law.duke.edu/news/making-ai-legal-self-help-tools-more-useful)
- LIA (Legal Information Assistant, Legal Aid of North Carolina, built with LawDroid; English and Spanish): audited by the same Duke class using session data from its first six months; the audit report (Porcaro et al., Spring 2025, Duke Center on Law and Technology) is public. The news article gives no percentages. [read: news article and report landing page; report PDF not opened] — [Duke Law News](https://law.duke.edu/news/making-ai-legal-self-help-tools-more-useful); [Audit Report for LIA](https://scholarship.law.duke.edu/dclt/1/)
- Alaska Virtual Assistant (AVA; probate; LawDroid with a National Center for State Courts grant) is being audited by a Duke course; no results found. [search summary] — [Duke Law course page](https://law.duke.edu/academics/course/648/)

Other tenant tools
- Roxanne (New York City; Housing Court Answers, NYU School of Law and Josef; launched January 2025): answers tenant repair questions from Housing Court Answers' own material; reviewed for about six months by attorneys, technologists and tenant advocates before launch; carries an information-only disclaimer; a journalist's test found it occasionally answered unrelated questions. [search summary] — [LawNext, January 2025](https://www.lawnext.com/2025/01/ai-powered-tool-launches-to-help-new-york-tenants-enforce-their-repair-rights.html); [Brick Underground](https://www.brickunderground.com/live/housing-court-answers-josef-chatbot-roxanne-answers-nyc-tenant-repair-questions)
- Tenant First Aid (Oregon; volunteer-built by Code PDX with Qiu-Qiu Law): AI chatbot for housing and eviction questions, stated to draw only on Oregon laws and to use an OpenAI model; Oregon Law Help lists it but notes it does not maintain it. No evaluation found. [search summary] — [Oregon Law Help](https://oregonlawhelp.org/resources/tenant-first-aid-ai-chat-tool)
- Teny (Cornell Tenants Advocacy Program; built on Josef) warns users that their text is sent to remote servers to generate an answer. [search summary] — [Cornell Tenants Advocacy](https://sites.lawschool.cornell.edu/tenants-advocacy/tenants-rights-guide/)

### Inferences
- The prototype's default design is closest to JusticeBot: deterministic logic plus retrieval of source law, framed as helping the tenant assess their own situation. JusticeBot's "augmented intelligence" framing and its explicit refusal to predict outcomes are a citable precedent for the stop-for-human gate.
- Lessons that transfer directly:
  1. Coverage is the main failure in practice. Half of JusticeBot's users fell outside covered pathways. Log "not covered" cases and show a clear referral (Rental Disputes Centre, DLD) instead of a guess.
  2. Use real user questions for the test set and have legally trained reviewers rate safety separately from usefulness (Beagle+).
  3. Detect high-risk situations (eviction deadlines, safety) and route them to a human service (Nevada audit).
  4. Keep the corpus curated and say so (Beagle+, Roxanne, Tenant First Aid).
  5. Tell users when text leaves the device (Teny). The prototype's on-device default is a privacy advantage worth stating.
- Realistic expectations for the report: even well-run tools show survey samples in the tens (JusticeBot n=35) and test sets in the tens (Beagle+ n=42). A student pilot with similar numbers is in line with the field as long as it is labelled a pilot.

### Gaps
- No information found on LeaseChat, on a UK Law Centres Network chatbot evaluation, or on Tenant First Aid's accuracy.
- Rentervention and Beagle+ usage and accuracy figures are self-reported and were seen only in search summaries, apart from the Beagle+ test table.
- The Duke LIA audit PDF (over 60 pages) was not opened; its findings should be read before citing specifics.
- No comparable tenant-information tool with a published evaluation was found for the UAE or wider Gulf.

---

## 4. How should a small team evaluate retrieval and an agent pipeline, and what sample sizes are typical?

### Takeaway
Use a small labelled gold set and report component metrics separately: retrieval (recall@k, precision@k), answer groundedness or faithfulness, abstention on out-of-scope and false-premise items, end-to-end task success, and a human safety review with a second rater. Published pilot and practitioner work uses 20 to 50 tasks to start, about 40 to 200 expert-written questions for a study, 5 or so users per usability round, and surveys of a few dozen respondents.

### Cited Findings
- Retrieval metrics in legal benchmarks: LegalBench-RAG reports precision@k and recall@k for k from 1 to 64. [read] — [arXiv HTML 2408.10343](https://arxiv.org/html/2408.10343)
- Retrieval failure rate defined as 1 minus recall@20 in Anthropic's retrieval tests. [read] — [Anthropic, Contextual Retrieval](https://www.anthropic.com/news/contextual-retrieval)
- RAGAS (Es, James, Espinosa-Anke, Schockaert; arXiv September 2023, revised April 2025) proposes reference-free metrics along three dimensions: whether retrieval finds relevant, focused passages; whether the LLM uses those passages faithfully; and the quality of the generated answer. [read: abstract] — [arXiv 2309.15217](https://arxiv.org/abs/2309.15217)
- Correctness and groundedness as two separate labels, with hallucination defined as incorrect or misgrounded; second-rater check on 48 of the responses gave kappa 0.77. [read] — [arXiv HTML 2405.20362](https://arxiv.org/html/2405.20362)
- Agent evaluation vocabulary (Anthropic, 9 January 2026): a task is one test with defined inputs and success criteria; a trial is one attempt; a grader scores one aspect; a transcript is the full record including tool calls; the outcome is the final state. Grader types: code-based (fast, objective, brittle), model-based (flexible, needs calibration against humans), human (gold standard, slow). [read] — [Anthropic, Demystifying evals for AI agents](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents)
- Same article: 20 to 50 simple tasks drawn from real failures is a good start; read transcripts to check graders; build balanced sets that test both when a behaviour should happen and when it should not; keep capability evals (low pass rate at first) separate from regression evals (near 100%). [read] — [Anthropic, Demystifying evals for AI agents](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents)
- Sample sizes seen in comparable work:
  - 42 real-user questions, 3 lawyer reviewers, 7 configurations (Beagle+). [read] — [People's Law School](https://www.peopleslawschool.ca/news/testing-genai-chatbot/)
  - 202 queries, with 48 double-coded (Stanford). [read] — [arXiv HTML 2405.20362](https://arxiv.org/html/2405.20362)
  - 142 expert-written validation questions (Das et al. 2026). [read: abstract] — [arXiv 2608.14210](https://arxiv.org/abs/2608.14210)
  - 1,462 live sessions rated on a five-point helpful-to-harmful scale (Nevada audit by a university class). [read] — [Duke Law News](https://law.duke.edu/news/making-ai-legal-self-help-tools-more-useful)
  - 35 survey respondents (JusticeBot). [read] — [arXiv 2308.02032](https://ar5iv.labs.arxiv.org/html/2308.02032)
  - N=288 across three experiments (lay trust in LLM legal advice) and N=308 (reliance on LLM answers). [read: abstracts] — [arXiv 2409.07871](https://arxiv.org/abs/2409.07871); [arXiv 2502.08554](https://arxiv.org/abs/2502.08554)
- Usability testing: Nielsen Norman Group's long-standing guidance is that about five users per round find most usability problems, with several small rounds preferred over one large one. [prior knowledge] — [NN/g, Why You Only Need to Test with 5 Users](https://www.nngroup.com/articles/why-you-only-need-to-test-with-5-users/)

### Inferences
- A proportionate evaluation plan for the prototype (each line maps to a tool in the pipeline):
  - Personal-data masking: precision and recall on a hand-labelled set of synthetic contracts (no real personal data). A miss here is a privacy failure, so report recall first.
  - Clause splitting: boundary accuracy on 10 to 20 sample contracts.
  - Classifier: accuracy, per-class precision, recall and F1 on a held-out set; a confusion matrix; and agreement between two human labellers (Cohen's kappa) on a subset of 40 to 50 items, following the Stanford approach.
  - Retrieval: recall@k and precision@k (k = 1, 3, 5) on 30 to 50 questions, each labelled with the correct article(s). Include paraphrased and lay-language questions to expose keyword mismatch.
  - Arithmetic checks: unit tests with exact expected values (100% expected; this is a code-based grader).
  - Abstention: a set of out-of-scope and false-premise questions (for example 10 to 15); report the share correctly declined and the share of in-scope questions wrongly declined (over-refusal).
  - Groundedness: for every output statement, does the cited article exist and support it? Report the misgrounded share.
  - End-to-end task success: 20 to 50 scripted scenarios with a pass or fail rubric; keep the transcripts of tool calls.
  - Human review: 2 to 3 reviewers rate each end-to-end output on Beagle+'s two scales (safety, value). Ideally one reviewer has UAE legal training; if not, state that as a limit.
  - User testing: about 5 tenants per round for usability, plus a short survey; report as a pilot.
- Reporting rule: give counts next to percentages (for example 27 of 30), say who labelled the gold set, and present every number as a pilot result. With 30 to 50 items, confidence intervals are wide (for example, 45 of 50 correct is 90% with a 95% interval of roughly 79% to 96%), so avoid claims such as "90% accurate" without the interval.
- If the LLM mode is evaluated, run each task several times because outputs vary between runs, and report the default and LLM modes separately.

### Gaps
- No source gives a statistically justified minimum sample size specifically for student legal-tech pilots; the figures above are what comparable projects actually used.
- The RAGAS metric names and formulas were not visible on the abstract page; consult the paper before naming specific metrics.
- The confidence-interval example is my own calculation (Wilson interval), not from a source.

---

## 5. Human oversight and explainability: what do the guidelines recommend for high-stakes information tools, and what is the evidence on automation bias and over-reliance?

### Takeaway
The main frameworks converge on the same design duties: state what the system can and cannot do and how reliable it is, explain why it produced an output, make correction and dismissal easy, fail gracefully, and keep a human in control. Experimental evidence shows fluent explanations increase reliance on wrong answers as well as right ones, that showing sources and surfacing inconsistencies reduce over-reliance, and that lay people are more willing to act on LLM legal advice than on a lawyer's when the source is hidden, so a human decision gate must be designed as an active check and not a rubber stamp.

### Cited Findings

Microsoft HAX: the 18 Guidelines for Human-AI Interaction
- Exact names: G1 Make clear what the system can do; G2 Make clear how well the system can do what it can do; G3 Time services based on context; G4 Show contextually relevant information; G5 Match relevant social norms; G6 Mitigate social biases; G7 Support efficient invocation; G8 Support efficient dismissal; G9 Support efficient correction; G10 Scope services when in doubt; G11 Make clear why the system did what it did; G12 Remember recent interactions; G13 Learn from user behavior; G14 Update and adapt cautiously; G15 Encourage granular feedback; G16 Convey the consequences of user actions; G17 Provide global controls; G18 Notify users about changes. [read] — [Microsoft HAX Design Library](https://www.microsoft.com/en-us/haxtoolkit/library/)
- The guidelines are organised by four phases: initially, during interaction, when the system is wrong, and over time. [read] — [Microsoft HAX Toolkit, Guidelines](https://www.microsoft.com/en-us/haxtoolkit/ai-guidelines/)

Google PAIR People + AI Guidebook
- Chapters include Mental Models, Explainability + Trust, Feedback + Control, and Errors + Graceful Failure. The Explainability + Trust chapter's aim is calibrated trust: users should neither trust the system blindly nor reject it outright, and designers must decide if, when and how to show model confidence. Errors + Graceful Failure covers diagnosing errors and communicating a way forward. [search summary] — [PAIR Guidebook chapters](https://pair.withgoogle.com/guidebook/chapters); [Explainability + Trust chapter PDF](https://pair.withgoogle.com/chapter/People%20+%20AI%20Guidebook%20-%20Explainability%20+%20Trust.pdf)

NIST
- AI Risk Management Framework 1.0 (January 2023) is voluntary and built on four functions: Govern, Map, Measure, Manage. [read] — [NIST AI RMF](https://www.nist.gov/itl/ai-risk-management-framework)
- NIST's Generative AI Profile (NIST AI 600-1, July 2024) lists confabulation and human-AI configuration (including over-reliance and automation bias) among generative-AI risks. [prior knowledge] — [NIST AI 600-1](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf)
- NIST released an initial public draft of a version 2.0 of the framework on 9 December 2026 (NIST SP 2400-101), with comments open to 8 February 2027. The fetched NIST page and law-firm commentary both use the title "Super Intelligence Risk Management Framework (SI RMF 2.0)"; this renaming is unusual, so check the NIST page directly before citing the title. [read: NIST page; search summary for the rest] — [NIST AI RMF page](https://www.nist.gov/itl/ai-risk-management-framework); [Foley, December 2026](https://www.foley.com/insights/publications/2026/12/from-ai-to-si-what-nists-draft-risk-management-framework-2-0-means-for-your-ai-governance-program/)

ISO/IEC
- ISO/IEC 42001:2023 specifies requirements for establishing, implementing, maintaining and continually improving an AI management system; its clauses cover AI policy, AI risk assessment, AI risk treatment and AI system impact assessment. ISO/IEC 42005 (first edition May 2025) gives guidance on AI system impact assessments across the lifecycle. Both are organisation-level standards. [search summary] — [ISO/IEC 42001](https://www.iso.org/standard/42001); [ISO/IEC 42005](https://www.iso.org/standard/42005)

EU AI Act (not applicable in the UAE; useful as a benchmark)
- Annex III point 8(a) lists as high-risk AI systems intended to be used by a judicial authority, or on its behalf, to assist in researching and interpreting facts and law and applying the law to concrete facts, or used similarly in alternative dispute resolution. [read] — [EU AI Act Annex III](https://artificialintelligenceact.eu/annex/3/)
- Timing after the 2026 Digital Omnibus (Regulation (EU) 2026/1744, in force 27 July 2026): Annex III high-risk obligations moved to 2 December 2027; Article 50 transparency duties (for example telling people they are interacting with an AI system) were not postponed and have applied since 2 August 2026. [search summary] — [Gibson Dunn](https://www.gibsondunn.com/eu-ai-act-omnibus-agreement-postponed-high-risk-deadlines-and-other-key-changes/); [Cooley](https://cdp.cooley.com/digital-ai-omnibus-delays-key-deadlines-introduces-new-rules/)

Evidence on over-reliance and automation bias
- Kim, Wortman Vaughan, Liao, Lombrozo and Russakovsky (CHI 2025; preregistered; N=308): explanations increased reliance on both correct and incorrect LLM responses; providing sources reduced reliance on incorrect responses; inconsistencies in explanations also reduced over-reliance. [read: abstract] — [arXiv 2502.08554](https://arxiv.org/abs/2502.08554)
- Schneiders et al. (CHI 2025; three experiments, total N=288): when the source was unknown, lay participants were significantly more willing to act on LLM-generated legal advice than on lawyer-written advice (replicated), even though they could tell the two apart at above-chance rates. The studies measured stated willingness to act, not real outcomes. [read: abstract] — [arXiv 2409.07871](https://arxiv.org/abs/2409.07871)
- A 2026 study of Reddit users' handling of AI-generated legal advice reports that reliance without consulting counsel rose from 0% to 9.5% across the periods compared, and argues that low verification with high reliance produces miscalibrated trust. [search summary] — [arXiv 2608.13369](https://arxiv.org/pdf/2608.13369v1)
- Automation bias, the tendency to follow automated advice without verification, is documented in a systematic review of decision-support systems (Goddard, Roudsari and Wyatt, 2012). [prior knowledge] — [JAMIA / PMC3240751](https://pmc.ncbi.nlm.nih.gov/articles/PMC3240751/)
- The Stanford study notes that verifying a legal AI answer requires clicking through to the cited source, reading it, judging its authority and comparing it with the claim, which is real effort users may skip. [read] — [arXiv HTML 2405.20362](https://arxiv.org/html/2405.20362)

### Inferences
- A tenant-facing information tool is not a system used by or for a judicial authority, so it would most likely fall outside Annex III 8(a) and sit in the EU's transparency tier (tell users it is AI). A judge-facing assistant such as the Rental Disputes Centre's Fateen (section 7) is the kind of system 8(a) describes. This is my reading, not a legal opinion, and the EU Act does not apply in Dubai.
- HAX guidelines mapped to prototype features (useful as a design-thinking traceability table):
  - G1, G2: a scope card stating what the tool covers, that it gives information and not legal advice, and its measured pilot accuracy with counts.
  - G10: abstain or ask a clarifying question when retrieval confidence is low.
  - G11: show the pipeline trace (which tools ran, which article was retrieved, the classifier label and score).
  - G8, G9: let the tenant dismiss or correct a clause label; record the correction.
  - G16: before any next step (for example drafting a message to a landlord), state what will and will not happen.
  - G17: a global switch for LLM mode and for any data leaving the device.
  - G15: per-clause feedback buttons.
- Because explanations raise reliance on wrong answers too, the tool should not rely on persuasive prose. Evidence-backed alternatives: show the source article text beside each flag (sources reduced over-reliance), surface disagreements (for example classifier says risky but no matching article was retrieved), show uncertainty plainly, and make the human gate active (the tenant confirms they have read the cited article) instead of a single "accept" button.
- The lay-trust finding is a reason to label AI output clearly and to state its limits at the point of decision, not only in a disclaimer page.
- NIST AI RMF and ISO/IEC 42001 are organisation-level; a student team can borrow their structure (a one-page risk register organised as Govern, Map, Measure, Manage; a short impact assessment) without claiming conformance.

### Gaps
- No controlled study was found that tests which interface designs reduce over-reliance specifically in lay legal or tenancy settings.
- The PAIR Guidebook pages did not render in this session; its content was seen only in search summaries, and the guidebook has been updated for generative AI since 2019.
- ISO standards are paywalled; only public summaries were seen.
- EU Commission draft high-risk classification guidelines (reported as published 19 May 2026) were not read.

---

## 6. UAE and Dubai AI governance (as of December 2026)

### Takeaway
The UAE has no comprehensive binding AI law; governance rests on non-binding principles (the 2024 federal Charter with twelve named principles, Dubai's AI Principles and Ethical AI Toolkit), sector and free-zone rules (DIFC Regulation 10), and the federal data-protection law (PDPL), whose executive regulations were still reported as unpublished in late 2026. In 2026 the federal government created a single AI and data authority (14 June) and announced a framework to run 50% of government sectors, services and operations on agentic AI within two years (23 April), which makes human oversight and transparency the most relevant Charter principles for a student tool to cite.

### Cited Findings

UAE Charter for the Development and Use of Artificial Intelligence (2024)
- The twelve principles, named exactly as on the official portal: (1) **Strengthening Human-Machine Ties**; (2) **Safety**; (3) **Algorithmic Bias**; (4) **Data Privacy**; (5) **Transparency**; (6) **Human Oversight**; (7) **Governance and Accountability**; (8) **Technological Excellence**; (9) **Human Commitment**; (10) **Peaceful Coexistence with AI**; (11) **Promoting AI Awareness for an Inclusive Future**; (12) **Commitment to Treaties and Applicable Laws**. [read; page updated 3 July 2026] — [u.ae, UAE Charter for the Development and Use of AI](https://u.ae/en/about-the-uae/strategies-initiatives-and-awards/policies/Ai/The-UAE-Charter-for-the-Development-and-Use-of-Artificial-Intelligence)
- Portal summaries relevant to the prototype: Human Oversight stresses that human judgment is needed to correct AI errors or biases; Transparency aims for clear understanding of how AI systems operate and decide; Data Privacy keeps community members' privacy a top priority while supporting innovation; Safety supports modifying or removing systems that pose risks. [read] — [u.ae Charter page](https://u.ae/en/about-the-uae/strategies-initiatives-and-awards/policies/Ai/The-UAE-Charter-for-the-Development-and-Use-of-Artificial-Intelligence)
- Official PDF from the AI Office (file path dated July 2024). [not opened] — [ai.gov.ae Charter PDF](https://ai.gov.ae/wp-content/uploads/2024/07/UAEAI-Methaq-EN2-3.pdf)
- Status: issued in 2024 (the Oxford atlas gives July 2024; one search source says June). Law-firm commentary dated 30 August 2024 notes the Charter does not set out an enforcement mechanism or penalties. The Oxford atlas lists it among non-binding instruments. [read] — [Pinsent Masons, Out-Law](https://www.pinsentmasons.com/out-law/news/uae-launches-ai-charter-with-focus-on-human-wellbeing); [Oxford Tech and Justice, UAE](https://www.techandjustice.bsg.ox.ac.uk/research/united-arab-emirates)

Dubai AI Principles and Ethical AI Toolkit
- Dubai's AI Principles have four headings: **Ethics**, **Security**, **Humanity**, **Inclusiveness**. Under Ethics, AI should be fair, accountable, transparent and as explainable as technically possible; Security: safe, secure and controllable by humans; Humanity: beneficial to society and aligned with human values; Inclusiveness: governance as a shared global effort. [search summary of ITU case study and Smart Dubai page] — [ITU U4SSC Dubai case study](https://www.itu.int/en/publications/Documents/tsb/2024-U4SSC-Case-study-Dubai-United-Arab-Emirates/files/basic-html/page10.html); [Digital Dubai, AI Principles and Ethics](https://www.digitaldubai.ae/initiatives/ai-principles-ethics)
- The Ethical AI Toolkit was launched by Smart Dubai (now Digital Dubai) on 8 January 2019. It contains principles, AI Ethics Guidelines expanding the Ethics principle (fairness, transparency, accountability, explainability) and an AI Ethics Self-Assessment Tool for developers and operators to rate their systems. Its wording is advisory (it encourages and guides). [read: Gulf News 2019] — [Gulf News, 8 January 2019](https://gulfnews.com/technology/smart-dubai-launches-guidelines-on-ethical-use-of-artificial-intelligence-1.61317752)
- Example of use: DEWA reported applying the toolkit to 13 AI use cases with an average compliance score of 89.95% (2020). [search summary; self-reported] — [Dubai Media Office, November 2020](https://www.mediaoffice.ae/en/news/2020/november/18-11/dubai-electricity-and-water-authority-dewa-adopts-smart-dubais-ethical-ai-toolkit-on-ai-projects)
- Other non-binding federal instruments listed by the Oxford atlas: AI Ethics Principles and Guidelines (2022), AI Adoption Guideline in Government Services (2023), Deepfake Guide (2021). [read] — [Oxford Tech and Justice, UAE](https://www.techandjustice.bsg.ox.ac.uk/research/united-arab-emirates)

UAE National Strategy for Artificial Intelligence 2031 and Dubai Universal Blueprint for AI
- The strategy was launched in October 2017 with the aim of making the UAE a global AI leader by 2031. It has eight strategic objectives, one of which is to ensure strong governance and effective regulation; others cover reputation as an AI destination, deployment in priority sectors, and talent. [search summary] — [UAE National Strategy for AI 2031 PDF](https://u.ae/-/media/AI-publications/UAE-National-Strategy-for-Artificial-Intelligence-2031.pdf); [UN ESCWA record](https://andp.unescwa.org/plans/1493)
- Dubai Universal Blueprint for Artificial Intelligence (DUB.AI): launched April 2024 by Sheikh Hamdan bin Mohammed as an annual plan to speed up AI adoption; first-phase items include a Chief AI Officer in each Dubai government entity (22 were appointed), AI and Web3 incubators, an AI week in schools and a Dubai commercial licence for AI; tied to the D33 agenda target of AED 100 billion a year from digital transformation. [search summary] — [u.ae, Dubai Universal Blueprint for AI](https://u.ae/en/about-the-uae/strategies-initiatives-and-awards/strategies-plans-and-visions/Ai/dubai-universal-blueprint-for-ai); [Dubai Protocol, launch](https://www.protocol.dubai.ae/en/media-listing/news-events/hamdan-bin-mohammed-launches-dubai-universal-blueprint-for-artificial-intelligence/); [Dubai Protocol, 22 CAIOs](https://www.protocol.dubai.ae/en/media-listing/news-events/hamdan-bin-mohammed-appoints-22-chief-ai-officers-across-government-entities-in-dubai/)

2026 federal developments
- Agentic AI framework: on 23 April 2026 Sheikh Mohammed bin Rashid announced that 50% of UAE government sectors, services and operations would run on agentic AI within two years. Sheikh Mansour bin Zayed oversees implementation; a taskforce chaired by Mohammad Al Gergawi drives execution; rollout is phased with continuous performance and impact assessment; every federal employee is to be trained; the stated principle is that people come first. [read] — [Khaleej Times, 23 April 2026](https://www.khaleejtimes.com/uae/government/sheikh-mohammed-announces-50-of-uae-govt-services-to-run-on-ai-agents-in-2-years); official release (returned an access error when fetched): [UAE Cabinet](https://uaecabinet.ae/en/news/under-directives-of-uae-president-and-in-world-first-mohammed-bin-rashid-reveals-new-uae-government-framework-to-deploy-agentic-ai-across-50-of-government-sectors-operations-within-two-years)
- Reported follow-ups: a kickoff on 10 August 2026 and a training launch on 27 November 2026 with more than 80,000 federal employees and nine technology partners; one portal phrasing gives the deadline as "by 2028". [search summary; secondary sources] — [Arabian Business](https://www.arabianbusiness.com/business/technology/uae-targets-50-government-ai-automation-in-two-years-with-new-agentic-ai-framework); [MIT Sloan Management Review Middle East](https://www.mitsloanme.com/article/uae-plans-to-run-50-of-government-on-agentic-ai-within-two-years/)
- New regulator: on 14 June 2026 Sheikh Mohammed approved an Artificial Intelligence and Data Authority (also reported as the Federal Authority for Artificial Intelligence and Data), reporting to the Cabinet and chaired by Omar Sultan Al Olama. It merges the AI Office, TDRA's digital government sector and the UAE Data Office. Commentators say it does not itself create new legal obligations yet and is focused on federal government. [search summary] — [Dubai Media Office, 14 June 2026](https://mediaoffice.ae/en/news/2026/june/14-06/mohammed-bin-rashid-approves-establishing-artificial-intelligence-and-data-authority); [Morgan Lewis, June 2026](https://www.morganlewis.com/pubs/2026/06/uae-establishes-federal-authority-for-artificial-intelligence-and-data)

Personal data: PDPL (Federal Decree-Law No. 45 of 2021)
- In force since 2 January 2022. As of an article dated 10 August 2026 the Executive Regulations had not been issued, so the compliance grace period (reported as six months after publication) had not started. Other search sources say they were still unpublished on 20 November 2026 and in December 2026; one outlier source claims they have been issued. [read: one compliance-firm article; search summary for the rest] — [Business Dubai, 10 August 2026](https://www.businessdubai.ae/blogs/uae-pdpl-data-protection); [ITSEC, 2026](https://itsecnow.com/post/uae-pdpl-in-2026-the-executive-regulations-still-arent-issued-heres-what-applies-today); outlier: [PromptQuorum](https://www.promptquorum.com/local-llms/uae-pdpl-data-sovereignty-local-ai-2026)
- Core duties described: consent or a listed exception for processing, purpose limitation, data minimisation, security, data-subject rights, and conditions on cross-border transfer (adequacy list and procedures unpublished). Scope follows the location of the data subject, so tenants in the UAE bring an app into scope even if hosted abroad. Exclusions: government data; security, judicial and law-enforcement processing; DIFC and ADGM, which have their own laws. [read: secondary source, not the statute] — [Business Dubai, 10 August 2026](https://www.businessdubai.ae/blogs/uae-pdpl-data-protection)
- The Oxford atlas confirms that the PDPL excludes government and security or judicial authorities. [read] — [Oxford Tech and Justice, UAE](https://www.techandjustice.bsg.ox.ac.uk/research/united-arab-emirates)

DIFC Regulation 10 (autonomous and semi-autonomous systems)
- Enacted September 2023 as part of the DIFC Data Protection Regulations under DIFC Data Protection Law No. 5 of 2020. It governs personal data processed through autonomous and semi-autonomous systems; assigns duties to deployers (accountable, like controllers) and operators; requires that affected individuals are told such systems are in use; and restricts high-risk processing unless certification requirements exist, processing is for human-defined or human-approved purposes, and an autonomous systems officer is appointed. A later consultation proposed refinements and a new Regulation 11 on accreditation and certification; enactment not confirmed. [search summary] — [Clyde & Co, September 2023](https://www.clydeco.com/en/insights/2023/09/difc-enacts-landmark-regulation-autonomous-systems); [Mayer Brown, 19 January 2026](https://www.mayerbrown.com/en/insights/publications/2026/01/ai-regulation-in-the-difc-personal-data-processed-through-autonomous-and-semi-autonomous-systems); [Hadef & Partners](https://hadefpartners.com/news-insights/insights/ai-and-data-privacy-proposed-changes-to-the-difc-data-protection-regulations/)
- January 2026 commentary: Regulation 10 requires controllers and processors to assess, document and mitigate privacy risks before high-risk processing, and to give individuals enough information to evaluate risks and object or withdraw consent. [read] — [Clyde & Co, 14 January 2026](https://www.clydeco.com/en/insights/2026/01/regulation-10-of-the-difc-data-protection-law)

Justice-sector gap
- The Oxford AI Justice Atlas (as at March 2026) reports no dedicated legislation on AI in criminal proceedings and no comprehensive AI regulation; it notes it is unclear whether litigants must be told when AI is used, and that the DIFC Courts' Practical Guidance Note No. 2 of 2023 on AI covers civil proceedings without binding disclosure duties. [read] — [Oxford Tech and Justice, UAE](https://www.techandjustice.bsg.ox.ac.uk/research/united-arab-emirates)

### Inferences
- Charter-to-feature mapping the team can present (own mapping):
  - Human Oversight: stop-for-human gate; tool never files, sends or decides.
  - Transparency: visible pipeline trace and cited law text.
  - Data Privacy: on-device processing and personal-data masking before any optional LLM call.
  - Algorithmic Bias: test the classifier on contracts in different styles and languages; report per-class errors.
  - Safety: abstention and referral for high-risk situations; ability to switch off LLM mode.
  - Governance and Accountability: a named owner for the corpus, a change log and a last-updated date.
  - Promoting AI Awareness for an Inclusive Future: plain-language, bilingual explanations for tenants.
  - Commitment to Treaties and Applicable Laws: information-only positioning; PDPL-aligned data handling.
- For Dubai's toolkit, the honest claim is "we completed the Ethical AI self-assessment as a design exercise", if they actually do so, not "certified" or "compliant". The toolkit is advisory.
- PDPL applies in principle to a mainland app that processes tenants' personal data. The on-device default keeps data with the user (strong minimisation). The optional LLM mode sends text to a provider outside the UAE, which raises consent and cross-border questions; masking first and asking for explicit opt-in is the prudent design. Because the Executive Regulations are reported as still pending, the team should say "designed to align with PDPL principles" and not claim compliance.
- DIFC Regulation 10 binds only entities in the DIFC free zone. It is still a useful local model of concrete duties for autonomous systems (notice, human-approved purposes, accountable officer).
- The federal agentic-AI programme shows strong policy pull for agent-based public services, while the Charter and the public statements around the programme stress people-first and human oversight. A student tool that is deliberately low-autonomy fits the oversight side of that policy and should not borrow the "autonomous" language.

### Gaps
- The Charter's official issue date is not shown on the portal page; the PDF was not opened. Sources give June or July 2024.
- The eight objectives of the AI Strategy 2031 were not captured word for word (ai.gov.ae returned an access error). Read the official PDF before quoting them.
- The Digital Dubai AI principles page returned a not-found error in this session; exact official sub-statements were seen only via the ITU summary. I did not find a 2025-2026 update to the Ethical AI Toolkit.
- PDPL Executive Regulations status rests on law-firm and compliance-vendor articles with one contradicting source; check the official legislation portal (uaelegislation.gov.ae). I did not read the decree-law text itself.
- No published federal rules or guidelines specific to AI agents (beyond the announced framework and training) were found; the framework document itself was not located.
- DIFC Regulation 10's exact text and any amendments enacted in 2025 were not confirmed.

---

## 7. What do Dubai public bodies already run in this space in 2026, and what does that imply for feasibility and partnership?

### Takeaway
Dubai's official bodies moved into this space at GITEX Global 2026 (8-11 December 2026): the Rental Disputes Centre unveiled Fateen, an in-house assistant trained on ten years of its rulings for judges and for checking litigants' filings, and the Dubai Land Department showcased DLD Connect, which uses the Model Context Protocol to link AI assistants to official real-estate data. These confirm the technical approach and the demand, and they leave a gap the student tool can occupy honestly: independent, pre-dispute, tenant-side information before signing or renewing, positioned as a complement and a possible proof-of-concept partner, not a rival to official services.

### Cited Findings

Rental Disputes Centre (RDC): Fateen
- Unveiled at GITEX Global on 8 December 2026. Built in-house and trained on ten years of the RDC's own rulings. For judges it summarises cases, links facts to applicable laws and judicial principles and offers recommendations that judges can adjust or overrule. For tenants and landlords it reads uploaded documents, checks them against filing requirements and flags duplicates or missing papers, in Arabic or English, replacing a manual review step. [read] — [Gulf News, GITEX 2026](https://gulfnews.com/business/gitex-2026-dubais-rental-court-gets-an-ai-assistant-called-fateen-1.500775881)
- Claims and status: Senior First Instance Judge Yousef Al Mansouri said it should save around 90% of current processing time for these transactions; no supporting data was given. It began as a pilot on payment-related cases, with full rollout targeted for the first quarter of 2027. He said the final decision is for the judge only, that the system is internal, does not mix data with internet systems, and follows Dubai government information-security rules. Future links to Ejari and other departments are planned, with no date. [read; official claim, not independently verified] — [Gulf News, GITEX 2026](https://gulfnews.com/business/gitex-2026-dubais-rental-court-gets-an-ai-assistant-called-fateen-1.500775881)
- The RDC also showed an AI interpretation service for hearings in more than 80 languages, expected in 2027. [search summary] — [Khaleej Times](https://www.khaleejtimes.com/uae/dubai-rental-courts-launch-ai-service-languages); [WAM](https://www.wam.ae/en/article/17ke8fl-new-technologies-reinforce-the-rental-disputes)

Dubai Land Department (DLD)
- At GITEX Global 2026 (release dated 8 December 2026) DLD showcased eight initiatives. DLD Connect is described as using Model Context Protocol (MCP) technology to connect AI-powered assistants with DLD's official real-estate data. No public availability date, access terms or developer documentation were found. DLD's own release says "showcased"; some press said "launched". [read: press-release copy; search summary of DLD's own page] — [Dubai PR Network](https://www.dubaiprnetwork.com/local-news/195554-dubai-land-department-showcases-eight-smart-initiatives-and-services-at-gitex-gl); [DLD news](https://dubailand.gov.ae/en/news-media/dubai-land-department-showcases-eight-smart-initiatives-and-services-at-gitex-global-2026-to-enhance-real-estate-sector-efficiency-and-customer-experience/)
- Tenant-relevant items in the same showcase: Smart Rental Valuation (AI estimate of annual rental value, reports in seconds); Monthly Rent Payment with Emirates NBD (eligible tenants pay monthly by card when registering or renewing Ejari in the Dubai REST app, landlord paid upfront); and an advertisement-monitoring programme that checks listings against permit records. [read] — [Dubai PR Network](https://www.dubaiprnetwork.com/local-news/195554-dubai-land-department-showcases-eight-smart-initiatives-and-services-at-gitex-gl)
- Malik: DLD's contact page describes Malik as DLD's virtual assistant powered by OpenAI, offering answers around the clock. A search summary says DLD's enquiry page describes Malik as in trial; the contact page I read carries no trial wording. No usage or accuracy figures found. [read: contact page] — [DLD Contact Us](https://dubailand.gov.ae/en/contact-us/); [DLD enquiry page](https://dubailand.gov.ae/en/contact-us/support-inquiry/)
- Partnership signals: on 9 December 2026 DLD announced memoranda of cooperation with Khalifa University Enterprises Company (AI applications, data governance, digital twins, pilot projects and proofs of concept) and with Netways (priority AI use cases, prototypes, pilots, staff training). A memorandum with Digital Dubai on real-estate data is reported for 10 December 2026. [read: DLD release; search summary for Digital Dubai item] — [DLD news, 9 December 2026](https://dubailand.gov.ae/en/news-media/dubai-land-department-advances-ai-and-advanced-technology-adoption-in-the-real-estate-sector-through-two-cooperation-agreements/)
- Third-party MCP servers for Dubai property data also exist (for example PropertyIndex, Dubai Real Estate Data); they are not DLD products. [search summary] — [PropertyIndex](https://www.propertyindex.ae/ai-for-dubai-real-estate); [Dubai Real Estate Data MCP](https://www.dubairealestatedata.com/mcp)

Courts, police and federal justice bodies
- DIFC Courts launched CourtX at GITEX on 8 December 2026, backed by Microsoft, with three assistants: judicial research, registry, and a public assistant for website visitors. Targets: halve filing completion time, cut rejected filings by up to 40% and routine registry enquiries by up to 35%. Deputy director Amna Al Owais said a human is always in the loop and that registrars and judges keep full authority. [read; official targets] — [The National, 8 December 2026](https://www.thenationalnews.com/future/technology/2026/12/08/gitex-2026-difc-courts-unveils-courtx-digital-assistant-and-plans-ai-reviews-for-non-muslim-wills/)
- Ministry of Justice: Aisha, a generative-AI assistant offering legal information and drafting court applications; a Court of the Future concept shown at GITEX 2025; Interactive Case Registration in Abu Dhabi and Sharjah courts; a Federal Public Prosecution AI system launched October 2024 with AI71. [read] — [Oxford Tech and Justice, UAE](https://www.techandjustice.bsg.ox.ac.uk/research/united-arab-emirates)
- Dubai Police: at GITEX 2026, Amna was presented as an assistant supporting employees' daily tasks; earlier coverage described a public-facing virtual officer answering service queries in several languages. Smart Police Stations offer 45 digital services at 27 locations. [search summary for Amna; read for Smart Police Stations] — [WAM, Dubai Police at GITEX 2026](https://www.wam.ae/en/article/c3p597h-dubai-police-showcase-four-innovations-gitex-2026); [Oxford Tech and Justice, UAE](https://www.techandjustice.bsg.ox.ac.uk/research/united-arab-emirates)

### Inferences
- Feasibility: official bodies are now building the same components the prototype uses (document reading and checking, retrieval over law and rulings, human-final decisions). That validates the approach and means evaluators will compare the student tool with official ones.
- Differentiation (own analysis):
  - Fateen works at the filing and adjudication stage, inside the court, with court data. The student tool works before a dispute, on the tenant's own device, to help the tenant understand a contract and the published law. It has no access to judgments and should not imply it predicts outcomes.
  - DLD's Smart Rental Valuation and the official rental index are the authoritative sources for rent levels. The prototype's arithmetic checks should point to those official tools for the definitive figure and present its own calculation as an explanation of the published rule.
  - Malik and the DIFC public assistant are service-navigation assistants run by the authority. An independent tenant-side explainer with visible citations and an explicit information-only stance is a different role.
- Partnership route (realistic order):
  1. University channel first: DLD's December 2026 memoranda explicitly cover pilots and proofs of concept with research institutions, so a faculty-sponsored approach to DLD's innovation team or the RDC is the credible path.
  2. Ask about DLD Connect access for a read-only academic proof of concept (for example, verified rental-index data through MCP) once terms are published. The prototype's tool-calling design is compatible in principle with MCP tools.
  3. Offer the tool as a pre-filing triage and referral aid that sends users to official channels (Ejari, Dubai REST, RDC), with content reviewed by a qualified UAE lawyer or legal clinic.
  4. Do not use third-party property-data MCP servers as if they were official data.
- Governance alignment helps the pitch: Fateen's and CourtX's public messaging both stress that humans make the final decision, the same principle as the prototype's stop-for-human gate and the Charter's Human Oversight principle.
- Risk to flag honestly: if Fateen's customer-facing document checker or a DLD assistant expands to contract explanation, the student tool's unique value narrows to independence, privacy (on-device) and pre-contract education.

### Gaps
- No independent evaluation, accuracy data or user numbers were found for Fateen, Malik, DLD Connect, CourtX or Aisha; all figures are official statements or targets.
- No public documentation of DLD Connect's data scope (whether it includes rental index or Ejari data), access terms or launch date was found.
- No evidence was found of a public-facing Dubai Courts (onshore) litigant assistant beyond the RDC tools, or of whether the public version of Dubai Police's Amna is still active.
- No published route for students or startups to obtain RDC or DLD data was found beyond the cooperation memoranda; a real partnership would need direct contact, which was outside this research.
