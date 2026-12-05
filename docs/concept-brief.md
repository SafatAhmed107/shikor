# শিকড় · Shikor

### *Every plot has a root. Shikor traces it.*

**Aethermind 2026 · Category 2.5 Industry & Enterprise Automation (with a Fintech customer)**
**SDG targets 1.4 · 5.a · 16.3**

---

## 0. One-line pitch

**Shikor reads the whole stack of Bangladeshi land papers (deed, khatians from each survey, mutation record, tax receipt), rebuilds the plot's ownership and inheritance chain, and shows in plain Bangla any place where the papers contradict each other. It also warns a lender when the same plot has already been pledged somewhere else.**

---

## 1. TL;DR

| | |
|---|---|
| **Problem** | Land is the biggest source of conflict in Bangladesh. Disputes clog the courts, families lose land through forged or overreaching deeds, and banks lend against collateral nobody can verify quickly. |
| **Insight** | Land fraud rarely looks like one obviously fake paper. Each document looks fine on its own; the fraud is in the **mismatches between documents**: a seller selling more than they own, a name that doesn't match the record, an heir selling the whole family's land, a plot pledged twice. |
| **Product** | Photograph the paper folder. Shikor builds the **title chain**, computes **each heir's legal share**, checks **shared pledge history**, and returns a one-page **Land Health Report** in Bangla with red, amber and green flags. Each flag points to the exact line in the exact document. |
| **Customers** | Banks, NBFIs and MFIs (collateral vetting) pay per check. Real-estate developers subscribe. Buyers and overseas Bangladeshis pay per report. |
| **AI** | Six components: document classifier, field detector, Bangla OCR with domain correction, fine-tuned BanglaBERT entity extraction, Bangla name-matching model, and an anomaly scorer. Deterministic engines for inheritance (Faraiz) and units sit around them. Not a wrapper. |
| **Moat** | The shared pledge index gets more useful with every lender that joins, plus a growing library of real fraud patterns and Bangla land-document models. |
| **Demo** | Three prepared paper folders. One is clean, one has a sister's inheritance taken by her brother, and one is a double pledge caught live when a second "bank" checks the same plot. |

---

## 2. The problem

### 2.1 Land disputes are Bangladesh's biggest civil problem
- A BRAC study found **one in seven households** involved in a land dispute. Land cases make up **more than 70% of all litigation**, and an average case stays pending **about eight years**.
- Courts had **over 4.5 million pending cases** at the end of 2024, up from about 1.8 million in 2008. Inheritance conflicts and forged documents are among the main causes.

### 2.2 Women lose their inherited share quietly
- Muslim personal law and the Constitution both give women inheritance rights, yet a widely cited study by Prof. Abul Barkat estimates women effectively own **only about 4% of rural land**.
- The usual pattern: a father dies, brothers stay on the land, sisters marry and move away, and years later one brother sells or mortgages the **entire** plot as if it were his alone. The deed looks valid. Only the **inheritance arithmetic** shows the fraud.

### 2.3 Banks lend against land they can't verify
- One reported borrower mortgaged the same 18 decimals to IFIC Bank, then to Islami Bank, then used it again at Padma Bank.
- In another case a group chairman got a Tk 270 crore loan against land **already sold to other parties**.
- A Bangladesh Bank lawyer said roughly **70% of ~1,000 CIB-listed defaulters** had overvalued their mortgages, and some had mortgaged property that doesn't exist.
- Bangladesh Bank is building a **collateral database** because forged papers and re-used collateral have become common.
- Pubali Bank, this event's main sponsor, has said publicly that it plans an **AI lab to assess loan proposals**.

### 2.4 Today's fix is slow, manual and expensive
- Land "vetting" is done by lawyers and agents who **manually** match khatian names to deed names, pull CS/SA/RS/BS records and visit land offices. It takes days, costs thousands of taka and depends on one person's diligence.
- The government's new **Bhumi app** lets citizens scan the QR code on a single khatian, DCR or tax receipt to check it's genuine. That helps, but it checks **one document at a time**. It cannot tell you that a genuine khatian and a genuine deed contradict each other.

### 2.5 The timing is right
- **8+ crore khatians** are now in the government's digital database, searchable online.
- The **Evidence (Amendment) Act 2022** lets electronic land records serve as evidence.
- The Ministry of Land says it plans to use **AI to detect forged documents and stop the same land being sold more than once**. That's exactly what Shikor does, and it gives a route to government customers later.

---

## 3. The insight

> **A land fraud is a contradiction between documents.**
> A forged signature is hard for software to catch. A seller transferring **33 decimals** when his recorded inherited share is **21** is just arithmetic, once the papers are read correctly.

Shikor turns a folder of papers into a **graph of ownership over time** and checks the graph for consistency. The hard engineering is *reading* Bangladeshi land documents reliably (mixed Bangla/English, Bangla numerals, fractional shares, several survey eras, spelling variants of names). The value is *reasoning* across them.

---

## 4. What Shikor does

### 4.1 Three ways to use it, one engine

| Mode | User | Question it answers |
|---|---|---|
| **ঋণ যাচাই · Lender Check** | Bank, NBFI or MFI credit officer | "Can this plot safely be taken as collateral, and is it already pledged elsewhere?" |
| **ওয়ারিশ হিসাব · Family Share** | Heirs, especially daughters and widows; NGOs and legal-aid clinics | "What is each heir's legal share, and has anyone transferred more than theirs?" |
| **ক্রেতা যাচাই · Buyer Check** | Individual buyers, overseas Bangladeshis, developers | "Does this seller actually own what they're selling?" |

### 4.2 User flow (Lender Check)
1. The credit officer creates a case and photographs or uploads the folder: deed(s), CS/SA/RS/BS khatians, mutation khatian, DCR and tax receipt.
2. Shikor **classifies** each page, **reads** it and **extracts** the key fields: owners, father's names, shares, khatian number, dag (plot) number, mouza, JL number, area, dates and deed number.
3. Shikor builds the **title chain graph** (who owned what, when, and how it passed on: by inheritance, sale, gift (heba) or mutation).
4. The **checks** run: chain consistency, area and share arithmetic, inheritance shares, name matching, date order, mutation status, and the pledge index.
5. The officer gets a **Land Health Report**: an overall verdict (🟢 / 🟡 / 🔴), a list of flags in Bangla, and for each flag the source snippet highlighted on the document image.
6. If the loan is approved, the plot is **registered as pledged** in the shared index.

---

## 5. Five upgrades over the basic idea

### ① Title-chain reasoning, not single-document checks
Shikor's core output is a **graph**: nodes are owners and records, edges are transfers. Every check runs on the graph, so it catches contradictions that no single document reveals.

### ② The inheritance engine (Faraiz), which protects women's shares
Most disputes start with an inheritance. Shikor includes a **deterministic inheritance calculator** for Muslim personal law (core Faraiz rules) and flags any heir who transfers more than their computed share.

- Covered: spouse, sons, daughters, father, mother. Grandchildren of a deceased son or daughter are covered under **Section 4 of the Muslim Family Laws Ordinance 1961**.
- Complex cases (Hindu Dayabhaga succession, wills/osiyatnama, missing heirs) are marked **"needs lawyer review"**. Shikor never guesses.
- This makes Shikor more than an anti-fraud tool for banks. It's a **women's land-rights tool** (SDG 5.a) that NGOs and legal-aid clinics can use for free.

### ③ A shared pledge index that doesn't share customer data
Lenders won't share customer data, and they don't need to. When a plot is pledged, Shikor stores only a **keyed hash** of its identity (survey + mouza JL number + dag number, using a consortium secret key so outsiders can't guess it) plus the pledge status and date. A second lender checking the same plot gets **"previously pledged — contact the consortium"** without seeing who the first lender or borrower was. This is the **network effect**: each new lender makes the index more valuable to all the others.

### ④ Cross-checking the government QR
Where a document carries a government QR code (new khatians, DCRs and tax receipts), Shikor reads it and compares it with the printed text it extracted. If the QR content disagrees with what's printed, the document may have been altered. *(The exact QR contents are to be confirmed during the build. This is a bonus check, not a core dependency.)*

### ⑤ An explainable report in Bangla
Every flag comes with: **what** is wrong, **where** (a highlighted crop of the source line), **why it matters**, and **what to do next** (for example, "collect the mutation khatian" or "get all heirs' consent"). The report is one page, in Bangla with English labels, and can be exported as a PDF for the bank's credit file.

---

## 6. Worked example: the sister's share

**The papers:**
- RS khatian: **Abdul Karim** owns **60 decimals** of dag 412, mouza Shimultoli.
- A succession certificate or family statement: Karim died leaving **wife Rahima, sons Jamal and Kamal, and daughter Salma**.
- A sale deed from 2025: **Jamal** sells **40 decimals** of dag 412 to a buyer, who now offers it to a bank as collateral.

**Shikor's inheritance calculation (Muslim personal law):**

| Heir | Rule | Share | Decimals |
|---|---|---|---|
| Rahima (wife) | 1/8 when there are children | 1/8 | **7.5** |
| Residue | 60 − 7.5 = 52.5, split sons : daughter = 2 : 2 : 1 | | |
| Jamal (son) | 2 parts of 5 | | **21** |
| Kamal (son) | 2 parts of 5 | | **21** |
| Salma (daughter) | 1 part of 5 | | **10.5** |
| **Total** | | | **60 ✓** |

**Report:**
- 🔴 **Share exceeded.** Jamal transferred **40 decimals**, but his inherited share is **21 decimals**. The extra **19 decimals** belong to the other heirs, including **Salma's 10.5 decimals**.
- 🟡 **Mutation missing.** No mutation khatian in Jamal's name was found for dag 412.
- 🟢 **Name match.** "মোঃ জামাল উদ্দিন" on the deed matches "জামাল উদ্দিন, পিতা আব্দুল করিম" in the records (similarity 0.94).
- **Recommendation:** do not accept as collateral without all heirs' registered consent or a partition deed.

---

## 7. The fraud pattern library (v1 red flags)

Each pattern is drawn from published court judgments and news reports, and is turned into a check.

| # | Pattern | Check |
|---|---|---|
| 1 | **Overselling a share** | Sum of transfers > recorded or inherited share |
| 2 | **Heir sells joint inheritance** | Transfer by one heir > their Faraiz share |
| 3 | **Seller ≠ recorded owner** | Name match below threshold, or a different father's name |
| 4 | **Double pledge** | Pledge index hit on the same plot identity |
| 5 | **Sold, then mortgaged** | A sale deed exists after which the seller still pledges the plot |
| 6 | **Broken chain** | A gap between survey records (e.g. owner in SA ≠ seller chain into RS) with no linking deed |
| 7 | **Date impossibility** | Transfer dated before the seller acquired the land, or after their death |
| 8 | **Area or unit mismatch** | Area across documents doesn't reconcile (decimal / katha / bigha / acre) |
| 9 | **Plot number mismatch** | Dag numbers inconsistent across surveys without a valid survey mapping |
| 10 | **No mutation / unpaid tax** | Missing mutation khatian or a stale DCR / tax receipt for the claimed owner |

---

## 8. AI and system architecture

### 8.1 Pipeline

```
 Phone photos / PDFs
        │
        ▼
 [M1] Document classifier ──► deed · khatian(CS/SA/RS/BS) · mutation · DCR · tax receipt
        │
        ▼
 [M2] Field / table detector (YOLO) ──► owner table, dag table, header boxes
        │
        ▼
 [M3] Bangla OCR (Tesseract-ben) + domain post-correction (lexicon of mouza names, land terms, Bangla numerals)
        │
        ▼
 [M4] Entity extraction (fine-tuned BanglaBERT): OWNER, FATHER, SHARE, AREA, DAG_NO, KHATIAN_NO, MOUZA, JL_NO, DATE, DEED_NO
        │
        ▼
 Normaliser: Bangla→Arabic numerals · fractions ("০.৩৩৩৩ অংশ") · units (decimal/katha/bigha/acre) · dates
        │
        ▼
 [M5] Name matcher (Bangla spelling variants, মোঃ/মোহাম্মদ, father-name context)
        │
        ▼
 Title-chain graph ──► Faraiz inheritance engine ──► Rule checks ──► [M6] Anomaly scorer
        │                                                               │
        ▼                                                               ▼
 Shared pledge index (keyed hash)                              Land Health Report (Bangla PDF)
```

### 8.2 Models and training data

| ID | Component | Approach | Training data |
|---|---|---|---|
| M1 | Document classifier | EfficientNet-B0, fine-tuned | Synthetic renders of each document type + phone re-photographs; real samples for private evaluation only |
| M2 | Field / table detector | YOLOv8n | Synthetic renders. **The generator produces bounding boxes automatically, so labelling is free** |
| M3 | OCR | Tesseract `ben` + post-correction | Domain lexicon; BN-HTRd for handwritten fields (stretch goal) |
| M4 | Entity extraction | BanglaBERT fine-tuned in two stages | Stage 1: public Bangla NER (**B-NER**, 22,144 sentences; **BanNERD**, 85k+ sentences). Stage 2: synthetic land-document text with land-specific tags |
| M5 | Name matcher | Siamese char-CNN or gradient-boosted features | Generated pairs of Bangla name variants (honorifics, spellings, transliteration) |
| M6 | Anomaly scorer | Gradient-boosted trees over chain features + rule outputs, calibrated, with per-flag explanations | Synthetic chains with injected frauds from §7 |

**Deterministic parts (by design):** the Faraiz engine, unit normaliser and chain arithmetic. Law and arithmetic should never be probabilistic.

**Where an LLM is allowed:** optionally, to rephrase already-computed flags into friendlier Bangla. Every decision comes from the models and rules above. *(This is deliberate: the rulebook heavily penalises AI wrappers.)*

### 8.3 Stack
- **Frontend:** Next.js PWA with camera capture and a Bangla-first UI (Hind Siliguri / Noto Sans Bengali), deployed on Vercel
- **Backend:** FastAPI (Python) on Render or Railway
- **ML:** PyTorch, Hugging Face Transformers (BanglaBERT), Ultralytics YOLO, Tesseract, OpenCV, rapidfuzz
- **Graph and rules:** NetworkX + a typed rule engine
- **Database:** Postgres (Supabase / Neon), with the pledge index as a separate table of keyed hashes
- **Reports:** WeasyPrint with an embedded Bangla font

---

## 9. Data strategy and ethics

| Source | Use | Rule |
|---|---|---|
| **Government portals** (dlrms.land.gov.bd, settlement.gov.bd, land.gov.bd). Search is public and needs no NID | Study real khatian layouts across CS/SA/RS/BS | Look up ~30–50 records by hand. **No bulk scraping.** |
| **Team families' papers** (with permission) | Real-world messiness: stamps, folds, handwriting, name changes | **Private folder only. Never committed** to the public repo. |
| **Synthetic generator** (built from Dec 11) | All training data and all demo folders | Fictional mouzas, owners and chains, with labelled injected frauds |
| **Public NLP datasets** (B-NER, BanNERD, BN-HTRd) | Base models | Cite in the README |
| **Supreme Court judgments + news reports** | Source of the fraud pattern library | Summarise patterns; don't copy text |

**README disclosure (required by rulebook §7.2):** *"All demo and training documents are synthetic. Real records were used only privately to study formats and are not included in this repository. AI tools used: [list]."*

**Product guardrails:**
- Shikor gives **risk flags for a human reviewer, not legal opinions**. Every report says so.
- Complex succession goes to **"needs lawyer review"**.
- No personal data in the pledge index (keyed hashes only).
- Case files are encrypted and deleted after a retention period the lender chooses.

---

## 10. Business model

### 10.1 Customers

| Segment | Pain | Offer | Pricing hypothesis (*validate in interviews*) |
|---|---|---|---|
| **Banks and NBFIs** (primary) | Slow manual vetting, forged and double-pledged collateral, NPLs | Per-check API + dashboard, pledge index membership | ৳300–800 per check; volume tiers |
| **MFIs** (SME and housing loans) | Same as banks, smaller tickets | Lighter per-check tier | ৳100–300 per check |
| **Real-estate developers** | Buying land from many heirs for one project | Monthly subscription for unlimited checks + heir-consent tracker | ৳15k–40k / month |
| **Buyers and overseas Bangladeshis** | Can't verify a seller from far away, depend on relatives | Pay-per-report in the app | ৳199–499 per report |
| **NGOs and legal-aid clinics** | Helping women claim inheritance | **Free** Family Share mode (impact channel, drives awareness) | Free / grant-funded |

### 10.2 Why lenders would pay
- It **replaces** part of an existing cost (lawyer and agent vetting) and **cuts turnaround from days to minutes** for a first screen.
- **One** double-pledged or overreaching collateral caught can be worth more than years of fees.
- It fits Bangladesh Bank's direction (a collateral database) and the Ministry of Land's stated AI plans.

### 10.3 Go-to-market
1. **Pilot:** 1–2 bank branches plus one legal-aid NGO. Free for 3 months, in exchange for anonymised feedback and fraud cases.
2. **Consortium:** after 3–5 lenders join, the pledge index starts catching double pledges between them, which is the main selling point.
3. **Government:** offer the engine to the Ministry of Land's digital land services (QR + chain checks at mutation time).

### 10.4 Competition

| Alternative | Limit | Shikor's edge |
|---|---|---|
| Lawyers / vetting agents | Slow, costly, inconsistent, no shared memory between banks | Minutes, consistent, explainable, network memory |
| Government Bhumi QR check | Checks one document at a time | Checks consistency **across** documents, plus inheritance and pledges |
| Bangladesh Bank collateral database (in development) | Central registry; doesn't read documents | Complementary: Shikor can feed it and use it |
| Generic OCR tools | Read text, no land reasoning | Domain models + chain + Faraiz + fraud library |

### 10.5 Moat
1. **Network effect** of the pledge index.
2. **Proprietary fraud library and Bangla land-document models** that improve with every case.
3. **Domain depth** (survey eras, Faraiz, units, mutation logic) that generic AI teams don't have.

---

## 11. SDG alignment

| Target | How Shikor contributes | Measurable indicator for the pilot |
|---|---|---|
| **1.4**: equal rights to economic resources, including ownership and control over land and inheritance (indicator **1.4.2**: secure tenure rights) | Verifies title chains, protects buyers and owners | # plots verified; # transactions with a red flag resolved before money changed hands |
| **5.a**: women's equal rights to ownership of land and to inheritance | Faraiz engine shows and protects daughters' and widows' shares | # women heirs whose shares were computed; # flagged overreaching transfers involving a female heir |
| **16.3**: equal access to justice | Prevents disputes before they reach court; gives legal-aid clinics a tool | # cases referred to legal aid with a ready Land Health Report |

---

## 12. Mapping to the judging rubrics

### Round 1 (Dec 9)

| Criterion | Weight | How Shikor scores |
|---|---|---|
| Problem & solution fit | 30% | Specific to Bangladesh (CS/SA/RS/BS, khatian, Faraiz), urgent, addresses the root cause (contradictions between documents) |
| Market research | 25% | Court backlog, BRAC household data, women's land ownership, bank fraud cases + interviews with a lawyer and a credit officer |
| Business model | 20% | Lenders pay per check; clear segments; network-effect moat |
| Technical feasibility + mockup | 15% | Scoped to printed documents; static mockup shows the full flow |
| SDG | 10% | 1.4.2, 5.a and 16.3 with pilot indicators |

### Demo Day (Dec 21)

| Criterion | Weight | Plan |
|---|---|---|
| Working product | 35% | End-to-end on three demo folders; tested daily; offline fallback copies of all models |
| Business model | 30% | Lender economics, pilot plan, consortium flywheel |
| AI integration | 15% | Six trained components + deterministic engines; show accuracy metrics on a held-out synthetic set |
| Real problem & SDG | 10% | The sister's-share story; SDG indicators |
| Presentation | 10% | Story-led demo, Q&A preparation (§16) |

**Side awards to target:** Best Social Impact (Family Share / women's inheritance) and Best AI Innovation (graph reasoning over Bangla land documents).

---

## 13. Round 1 submission plan (due Dec 5)

> **Rule check:** before **Dec 11, 12:00 PM** the repo may contain **only the static frontend mockup and docs**. No backend, database or AI code.

### 13.1 Deck (≤7 slides, Google Drive PDF, "anyone with link")
1. **Problem:** one in seven households in a land dispute; over 70% of litigation is land; women own ~4% of rural land; banks lending against unverified collateral.
2. **Insight + product:** "Fraud is a contradiction between documents." Photo folder → title chain → Land Health Report.
3. **How it works:** the pipeline diagram (§8.1) and the six models.
4. **The sister's share:** the worked example (§6).
5. **Market & competition:** segments, the competition table, interview quotes.
6. **Business model & GTM:** pricing hypotheses, pilot, consortium flywheel.
7. **SDG & roadmap:** 1.4.2 / 5.a / 16.3 indicators; launch plan.

### 13.2 Video (≤3:00, YouTube unlisted)

| Time | Section | Content |
|---|---|---|
| 0:00–0:30 | Introduction | Team, "Shikor — every plot has a root", the sister's story in two lines |
| 0:30–2:25 | How it works & tech | Mockup walkthrough (upload → chain graph → flags → report), pipeline, models, datasets, pledge index |
| 2:25–2:45 | SDG | 1.4.2, 5.a, 16.3 and how they're measured |
| 2:45–3:00 | Future plan | Bank + NGO pilot → lender consortium → government integration |

### 13.3 Static mockup (Vercel)
Screens:
1. Case dashboard
2. Camera / upload
3. Document recognition (thumbnails with type labels)
4. **Title-chain graph**
5. Inheritance (Faraiz) table
6. **Land Health Report** with red/amber/green flags and source crops
7. "Previously pledged" alert

### 13.4 GitHub
Public repo created after Nov 25, MIT license, README (problem, plan, AI tools disclosure), `/mockup` only.

### 13.5 Validation (tomorrow morning)
One 10-minute call each with **a lawyer who does land vetting** and **a bank credit officer**. Ask: how long a vetting takes, what it costs, the most common fraud they see, and whether they'd use a first-screen tool. Put their quotes on slide 5.

---

## 14. 10-day build plan (Dec 11 12:00 PM → Dec 20 11:59 PM)

**Roles:** **A** Vision/ML (M1, M2, OCR) · **B** NLP (M4, M5) · **C** Backend, graph, rules, Faraiz, pledge index · **D** Frontend, report, data generator, business

> Commit **every day** from **each coder's own account**. The rule requires commits on at least 8 of 10 days.

| Day | A | B | C | D |
|---|---|---|---|---|
| **1 (Dec 11)** | Repo + ML env; start of synthetic renderer (with D) | Load B-NER/BanNERD; BanglaBERT baseline | FastAPI skeleton, DB schema, case API | Synthetic generator v0: mouzas, owners, chains → JSON |
| **2** | Renderer: khatian + deed templates → images + boxes | Land-entity tag set; generate text corpus | Normaliser (numerals, units, fractions) + tests | Next.js app shell, upload flow |
| **3** | Train M1 classifier; phone re-photo augmentation | Fine-tune M4 stage 2 | Faraiz engine (core heirs) + unit tests | Fraud injector (patterns 1–10) |
| **4** | Train M2 YOLO field detector | Name-variant generator; train M5 | Title-chain graph builder | Report page v1 (static data) |
| **5** | OCR + post-correction; field-level accuracy eval | Integrate M4 → structured records | Rule checks 1–10 on graph | Chain-graph visualisation |
| **6** | End-to-end image → fields; fix worst errors | Error analysis; retrain | M6 anomaly scorer + explanations | Wire frontend to API |
| **7** | Real-sample private evaluation; robustness | Name matcher threshold tuning | Pledge index (keyed hash) + "previously pledged" flow | Bangla PDF report export |
| **8** | Speed: model quantisation, caching | Accuracy metrics table for slides | QR cross-check (bonus) | Three demo folders printed + photographed |
| **9** | Freeze models; offline fallbacks | Freeze; document metrics | Hardening, logging, seed data | Deck v2, demo script rehearsal |
| **10 (Dec 20)** | Full rehearsal ×3 | README: datasets + AI disclosure | Deploy + backup deploy | Video backup of the demo; final deck |

**Demo Day morning (10:00–12:30):** integration check only. **Code freeze at 2:00 PM.**

---

## 15. Demo Day script (8-minute live demo)

1. **0:00 — The story (45s).** "Salma's father left 60 decimals. Her brother sold 40 and the buyer pledged it to a bank. Every paper was genuine. The fraud was in the arithmetic."
2. **0:45 — Folder 1, clean (1:15).** Photograph four papers. Classification → chain graph draws itself → all green. Shows it works and is fast.
3. **2:00 — Folder 2, the sister's share (2:30).** Photograph. The graph shows Karim → heirs → Jamal → buyer. **Faraiz table** appears. 🔴 *"Jamal transferred 40; his share is 21; 10.5 decimals belong to Salma."* Tap the flag to see the highlighted source line on the deed.
4. **4:30 — Folder 3, the double pledge (1:45).** "Bank A" approves a plot and pledges it. A teammate on a second laptop, logged in as "Bank B", checks the same plot. 🔴 *"Previously pledged."* No customer data revealed.
5. **6:15 — Under the hood (1:15).** Six models, accuracy table, why the law parts are deterministic, data strategy.
6. **7:30 — Close (30s).** Bangla PDF report. "Shikor: every plot has a root."

**Fallbacks:** pre-processed results cached for all three folders; screen recording of the full demo; second deployment URL.

---

## 16. Q&A preparation

| Likely question | Answer |
|---|---|
| *"Isn't this legal advice?"* | No. Shikor flags risks for a human reviewer, like a credit-scoring model flags borrowers. Complex succession is marked "needs lawyer review". |
| *"Where's your training data?"* | Public Bangla NER datasets for language; a synthetic generator for documents and frauds, which gives perfect labels at scale; real documents only for private evaluation. All disclosed in the README. |
| *"Can't fraudsters just forge consistent documents?"* | Some can. But overselling shares, unrecorded heirs and double pledges are the common, cheap frauds, and the pledge index catches re-use that no single forged folder can hide. The QR cross-check adds tamper detection. |
| *"Why would banks share pledge data?"* | They share only keyed hashes of plot identity, no customer data. Every member benefits from every other member's checks. Bangladesh Bank is already moving towards a collateral registry. |
| *"OCR on messy documents?"* | MVP is scoped to printed e-porcha khatians and typed deeds, which cover the modern stack. Handwritten deeds are on the roadmap (BN-HTRd). |
| *"Hindu inheritance?"* | Dayabhaga rules are on the roadmap. For now those cases are flagged for lawyer review instead of guessed. |
| *"How is this different from the government's Bhumi app?"* | Bhumi checks that one document is genuine. Shikor checks that *genuine documents agree with each other*. We use Bhumi's QR as an input. |
| *"Business model in numbers?"* | Per-check pricing for lenders (hypothesis ৳300–800), validated in pilot interviews; one prevented bad collateral covers years of fees. |
| *"Why you?"* | We grew up with these folders. We know what CS/SA/RS/BS, dag, mutation and Faraiz mean, which most tech teams don't. |
| *"What's the moat?"* | The pledge index network, the fraud library and Bangla land-document models, all of which improve with every case. |

---

## 17. Risks and mitigations

| Risk | Mitigation |
|---|---|
| OCR errors on real photos | Scope to printed documents; domain lexicon correction; human confirmation step for low-confidence fields |
| Faraiz edge cases | Cover core heirs with full tests; anything else goes to "needs lawyer review" |
| Synthetic data not realistic enough | Templates copied from real layouts; phone re-photography; private real-sample evaluation |
| Legal liability | Clear "risk flags, not legal opinion" framing; audit trail; lender keeps the decision |
| Privacy | No personal data in the pledge index; encrypted case files; retention controls |
| Live demo failure | Cached results, screen recording, backup deployment |
| Sponsor sensitivity | Use public cases from other banks in the deck; don't name sponsor-related incidents |

---

## 18. Brand

- **Name:** **শিকড় · Shikor**, meaning *root*. Every plot's ownership traces back to a root, and Shikor finds it.
- **Tagline:** *Every plot has a root. Shikor traces it.* / *প্রতিটি জমির একটি শিকড় আছে।*
- **Palette:** clay red `#B5452F` · paddy green `#3F6B3A` · rice-paper beige `#F4EBDD` · ink `#1F1A17` · flag amber `#E0A526`
- **Type:** Hind Siliguri (Bangla) + Inter (English)
- **Logo idea:** a square plot outline with a single root growing down from its base and branching like a family tree.

---

## 19. Sources

- One in seven households in land disputes; >70% of litigation; ~8-year average (BRAC study via The Daily Star): https://www.thedailystar.net/one-in-7-households-facing-land-disputes-36783
- 4.5 million pending cases as of 31 Dec 2024 (The Daily Observer): https://www.observerbd.com/news/552680
- Women own ~4% of rural land (Barkat study via The Daily Star): https://www.thedailystar.net/backpage/rural-women-deprived-land-ownership-80534
- Same 18 decimals mortgaged to three banks (TBS): https://www.tbsnews.net/bangladesh/ctg-businessman-faces-tk50cr-loan-fraud-allegations-across-8-banks-895176
- Tk 270 crore loan against already-sold land (Banglanews24): https://www.banglanews24.com/english/national/news/bd/132436.details
- ~70% of CIB-listed defaulters overvalued mortgages (TBS): https://www.tbsnews.net/node/238795
- Bangladesh Bank collateral database (The Financial Express): https://today.thefinancialexpress.com.bd/print/bb-developing-collateral-database-to-stop-forgery
- Pubali Bank plans an AI lab for loan assessment (bdnews24): https://bdnews24.com/business/j4j32jupsr
- 8+ crore khatians digitised (BSS, Nov 2026): https://www.bssnews.net/news-flash/440629
- Ministry plans AI to detect forged documents and repeat sales (BSS): https://www.bssnews.net/special-stories/386036
- Bhumi app QR verification against forged Dakhila/Khatian/DCR (The Financial Express): https://today.thefinancialexpress.com.bd/print/land-ministry-launches-bhumi-app-1768754532
- Evidence Amendment Act 2022 and e-porcha as evidence (The Daily Star): https://tds-images.thedailystar.net/supplements/your-property-guru/news/messy-reality-bangladeshs-online-land-registration-4100206
- Manual land vetting services (LegalSeba): https://legalseba.com/bd-services/land-document-review-service-in-bangladesh/
- Khatian search without NID (DLRMS guide): https://www.teachers.gov.bd/index.php/blog/details/849554
- B-NER dataset (IEEE Access 2023): https://ieee-dataport.org/documents/b-ner
- BanNERD dataset (NAACL Findings 2025): https://aclanthology.org/people/md-ekramul-islam/
- BN-HTRd handwriting dataset: https://data.mendeley.com/datasets/743k6dm543
- Aethermind 2026 sponsors and prizes: https://aethermind.bracucc.org
