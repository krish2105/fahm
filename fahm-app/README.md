# Fahm

Helps young renters in Dubai understand a tenancy contract before they sign it. Student prototype for SDG 16. Information, not legal advice.

## Run it

```bash
npm install
```
```bash
npm run build
```
```bash
npm start
```

Then open http://localhost:3210. On a Mac you can double-click `Start Fahm.command` in the folder above instead.

## What it does

1. Asks what you are renting and who is renting it out, because rooms and bed spaces follow Law No. 4 of 2026.
2. Reads a contract you type, paste or open as a Word, PDF or text file. The file is read on your device.
3. Runs eleven steps and shows them: hide personal details, match 27 cited rules, read for meaning with a trained model, check its own work, check the sums, search a small law library, list what is missing, then stop and hand over.
4. Checks that you understood, using situations built from your own figures.
5. Turns spoken promises into a message for the landlord.
6. Answers questions from the law library and shows its sources.

Design process boards (seven tabs), evidence charts and a pilot test recorder are included. Every 3D view has a 2D, list or table version.

## Words we use carefully

Standard mode is a **workflow**: a fixed plan runs the steps, and the search cites passages without writing new text. Live mode is an **agent with RAG**: Claude chooses which tools to call and writes the answer from retrieved passages, and code removes any citation that was not really retrieved.

## Live AI (optional)

Copy `.env.example` to `.env.local`, paste your own Anthropic key there, and restart. An "Also ask Claude" box then appears at step 2. Set `FAHM_MODEL` to choose another Claude model. Live mode has been tested with a simulated service only, not with a real key.

## Commands

| Command | What it does |
|---|---|
| `npm test` | 43 checks on the rules, agent steps, search, privacy masking, rent limits and answers |
| `npm run train` | Retrains the clause model from `scripts/train-data*.ts` |
| `npm run eval` | Scores the model on two held-out sets and the law search on its question set, and writes `data/eval.json` |
| `npm run html` | Builds the single offline HTML file in `dist-html/` |

## How it works

`src/lib/rules.ts` holds the rules with sources. `src/lib/classifier.ts` is a logistic regression model over words and word pairs. `src/lib/analyse.ts` joins them. `src/components/pages/` holds the screens, shared by the web app and the HTML file.

## Known limits

- Final test: the model found 28 of 40 reworded risky clauses and wrongly flagged 3 of 14 ordinary ones. The law search put a correct passage in the top three for 16 of 20 questions. We wrote every test item ourselves.
- No lawyer has reviewed the rules. The official text of Law No. 4 of 2026 was not available to us.
- Hindi and Arabic text is machine-written and unchecked.
- Reads typed text, Word files and text-based PDFs. It cannot read scans or photos, and it does not check dates.
- The online copy is a course demo for assessment. It is hidden from search engines and is not a public service. Do not promote it to renters before a legal review.
