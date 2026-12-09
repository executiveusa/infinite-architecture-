# Field knowledge contract

## Source of truth and access
- Git/MDX: versioned agent contracts, approved public material catalog, safe published build packages and claims. Existing registries are `data/materials.json` and `data/build-systems.json`; do not fork them.
- Authorized private workspace: owner/project context, raw notes, photos, receipts, supplier quotes, inventory, actual costs, test logs, working drawings and client files. Supabase and private object storage are the proposed operational store, not a confirmed deployed field database. Existing migration covers inquiries; inspect before adding schema. Never store private records in public Git or public object buckets.
- Chat is a capture interface, not authoritative storage. Agents must report the destination, record ID, evidence status and save confirmation. If no private destination is authorized, prepare a local draft and report unsaved state.
- ICM is the routing and stage contract, not a new database. Authorized agents load only necessary context. Access is scoped and credentials remain outside prompts and Git.

## Private record contracts (proposed, not migrated)
| Record | Required fields |
|---|---|
| Site / owner brief | ID, consent/access, goals, constraints, current state, last verified, source |
| Build | ID, site, dimensions and units, use, support/substrate, exposure, stage, safety class, photos, linked materials/tests |
| Material / inventory | canonical material ID, exact SKU and product data sheet, quantity/unit, storage, condition, purchase reference, last counted |
| Purchase / quote | material ID, supplier and branch, date, MXN or original currency, unit/package, tax/delivery, quantity, total, receipt/quote reference, expiry and verification |
| Experiment | ID, build ID, batch quantities by mass/volume, substrate/prep, controls, conditions, cure, criteria, measurements, defects, photos, outcome and reviewer |
| Plan / build package | ID/revision, design intent, dimensions/tolerances, diagrams, cut list, hardware, BOM, labor, assembly/disassembly, maintenance, safety/approval, evidence IDs |
| Decision / next action | ID, build ID, rationale, alternatives, dependencies, owner, status, date, rollback and evidence |
All records retain stable IDs, timestamps, provenance, permission and revision history. Unknown values stay unknown, not zero. Quote and purchase are distinct. Never assume previous prices remain valid.

## Evidence and release
Evidence states: proposed → reported → measured → repeated → independently reviewed. A failed result remains searchable and is never relabeled successful. Record the exact scope, conditions and limits of each claim. No generic lifespan promises or structural equivalence from cosmetic trials. Review existing field-tested labels and historical price estimates before reusing in sales. For structural or regulated work, qualified local professionals and applicable approvals are required.

Public projection: approved photos and non-sensitive summary, reusable plans within allowed scope, dated estimates with assumptions, maintenance, risks and evidence status. Human approval before publishing or purchasing. Existing 07_proof owns publication.

## Initial bounded experiment: cement countertop finish
Target: a low-cost attractive, maintainable finish for an existing stable substrate; prioritize stock materials before buying. No assumed substrate, finish or product SKU.
Capture: dimensions, substrate, age/cure, cracking, previous coatings, indoor/outdoor, food contact, photos, available materials and budget.
Test candidates on separate small representative samples: original gray with compatible sealer; white cement/mineral oxide pigment finish; compatible cementitious resurfacing system if existing surface is sound. Follow product instructions, verify adhesion/compatibility, cure and sealing; food-contact use requires suitable cured system. No dry sanding without silica controls. Compare appearance, material cost per m², adhesion, water/stain resistance and repairability; screening tests do not establish certification.
Park new structural systems until this slice has usable evidence.

## Product direction
Reuse existing Site-to-Stay offer and 04_concept / 06_delivery / 07_proof workflows. Design for modularity, lightweight components where safe, standard fasteners, replaceability, transport and disassembly. Deliver concept drawings and priced BOMs; qualified professionals own regulated construction documents and engineering. Test and review before claiming install-ready, quote-specific or proven. Do not conflate design fees, contractor estimates, and actual costs.
