# Fahm: understand it, then sign it

Fahm (فهم, "understanding" in Arabic) helps young renters in Dubai understand a tenancy contract before they sign it. It is a student project for **SDG 16: Peace, Justice and Strong Institutions** (targets 16.3 and 16.10).

Design Thinking final group project, Master of Artificial Intelligence in Business, S P Jain School of Global Management, Dubai.

**Team:** Anurag Devarakonda, Krishna Mathur, Krishna Patel, Neha Thapa

> Fahm is a student prototype. It gives information, not legal advice. It can miss things and it never says a contract is safe to sign.

## Live demo

**https://fahm-ten.vercel.app**

A five-minute tour:

1. **Home**: the problem, the renter's journey in 3D, and the six checks.
2. **Check a contract**: choose "A whole home", then "The owner", pick the studio flat sample and press "Check this contract". Click a highlighted line to see the rule beside it.
3. **Design process**: seven tabs from Empathise to Govern, including the SCAMPER board, journey map and storyboard.
4. **Evidence**: the research behind the idea, as charts.
5. **Pilot test**: the recorder we use to test Fahm with real people.

## What is in this repository

| Item | What it is |
|---|---|
| `fahm-app/` | The web app (Next.js, React, three.js). See its own README to run it. |
| `Fahm report.pdf` and `.docx` | The full report, with Harvard references |
| `Fahm presentation.pdf` and `.pptx` | 12 slides plus backup slides |
| `Fahm interactive prototype.html` | The whole prototype in one offline file. Download it and open it in a browser. |
| `Fahm demo recording.mp4` | A 76-second recording of the demo |
| `Fahm speaker script.docx`, `Fahm team kit.docx` | Presentation script, interview guide, consent form and pilot test plan |
| `Pilot test/` | Two sample leases with planted problems, used in the pilot |
| `research_notes/` | Our research notes with sources |

## How Fahm works

Fahm does four things, in the order a renter needs them:

1. **Can this space be rented to you at all?** Rooms and bed spaces follow Dubai's 2026 shared housing law.
2. **What does the contract really say?** 27 cited rules and a small trained model flag risky lines, and plain code checks the sums.
3. **Did you understand it?** Fahm asks a question before it shows the answer.
4. **Is every promise in writing?** Spoken promises are compared with the contract.

The standard check runs in the browser. Nothing you type is sent to a server.

## How well it works, honestly

- After we froze the model, we wrote 40 new risky clauses in unusual wording. Keyword rules found 7. The trained model found 28, so it missed 12. It wrongly flagged 3 of 14 ordinary clauses.
- The law search put a correct passage in the top three for 16 of 20 questions, and stayed silent on 10 of 10 off-topic questions.
- We wrote every test item ourselves, so real contracts will score lower.
- No lawyer has reviewed the rules. The Hindi and Arabic text has not been checked by native speakers.
- Our interviews and pilot test are still in progress. The report and slides leave those results blank until we have them.

## Run it on your computer

```bash
cd fahm-app
npm install
npm run build
npm start
```

Then open http://localhost:3210.
