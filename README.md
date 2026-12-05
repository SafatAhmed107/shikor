# শিকড় · Shikor

*Every plot has a root. Shikor traces it.*

Shikor reads a property's land documents (deed, khatians, mutation record, tax receipt), rebuilds the ownership and inheritance chain, and reports in Bangla wherever the documents contradict each other. It also warns a lender if the plot is already mortgaged elsewhere.

**Team Blue Code** · Safat Ahmed, AKM Ashikul Islam · Aethermind 2026 (BRAC University Computer Club)

## Problem and solution

- 1 in 7 Bangladeshi households is in a land dispute, and over 70% of court cases are land related.
- Heirs (often one brother) sell or mortgage more than their inherited share; sisters and widows lose out. Women own about 4% of rural land.
- Banks accept land as collateral after slow manual checks; the same plot is sometimes mortgaged to several banks.

Land fraud is rarely one fake paper. Each document looks valid alone; the fraud is a **contradiction between documents**. Shikor builds a title-chain graph from the whole folder, computes each heir's legal share, checks a shared pledge register, and returns a Land Health Report in Bangla with red, amber and green flags.

## Category and SDGs

- **Category:** 2.5 Industry and Enterprise Automation
- **Primary SDG:** Target 1.4 (indicator 1.4.2). Supporting: 5.a, 16.3

## Current status

Round 1 static frontend mockup. All data is fictional mock data. No backend or AI code until the build window opens (Dec 11, 12:00 PM), per competition rules.

## Live demo and running locally

- Live demo: _Vercel URL to be added_

```bash
cd web && npm install && npm run dev
```

The app is a Next.js (App Router) + TypeScript + Tailwind CSS static export (`output: "export"`).

## Planned architecture (build phase)

During the build phase, a phone photo or PDF of each page goes through a document classifier (fine-tuned EfficientNet-B0) that labels it as a deed, a CS/SA/RS/BS khatian, a mutation record, a DCR or a tax receipt. A field detector (YOLOv8n trained on synthetic renders) locates owner tables, plot tables and header boxes. Bangla OCR (Tesseract `ben` with domain post-correction) reads them, and a fine-tuned BanglaBERT model extracts entities such as owner, father's name, share, area, dag number, khatian number, mouza, JL number, date and deed number. A Bangla name-matching model links spelling variants of the same person across documents.

The extracted records form a title-chain graph. A deterministic Faraiz (Muslim inheritance) rules engine and unit normaliser compute shares and areas, rule checks look for contradictions (share exceeded, seller not the recorded owner, broken chains, impossible dates, missing mutation and others), and a gradient-boosted risk scorer ranks the findings with explanations. A shared pledge register stores only keyed hashes of plot identity (survey, JL number and dag number), so a lender can learn that a plot is already pledged without seeing who pledged it.

## Datasets (planned)

- B-NER
- BanNERD
- BN-HTRd
- Team-generated synthetic land documents

All demo and training documents are synthetic. Real records are used only privately to study formats and are not included in this repository.

## AI tools used

- Claude (Anthropic): planning, concept brief and pitch deck
- Claude Code (Anthropic): coding agent used to set up and build the frontend

## License

[MIT](LICENSE)
