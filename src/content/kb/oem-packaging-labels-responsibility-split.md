---
title: "OEM Packaging, Labels and Responsibility Split"
description: "Who owns the vial, the carton, the label claim and the batch record in an OEM peptide program, and how to approve artwork without leaving gaps."
pubDate: 2026-11-16
draft: false
---

# OEM Packaging, Labels and Responsibility Split

**Direct answer.** In an OEM peptide program, the manufacturer owns the physical packaging operation and the batch record; the brand owns the specification, the label content and the market-specific claims. The quality agreement should say so before artwork is approved. Most packaging disputes are not printing errors — they are unassigned decisions.

This guide accompanies the [OEM and private label peptide manufacturing guide](/oem/). It covers the packaging decisions a buyer should control, the label fields that need sign-off and the checks to run on receipt.

## Why Packaging Belongs in the Specification

Packaging is often treated as the last step before shipping, but it changes the product definition: vial size determines the fill, the fill determines the label quantity, and the carton determines the shipping configuration.

A useful rule: if a packaging choice can change what the customer receives, it belongs in the specification, not in a separate design file. That includes the vial, closure, fill mass and tolerance, label dimensions, carton and inserts. When these live only in an email thread, the first production run becomes the specification by accident.

Packaging also affects analytical work: an amber vial makes cake inspection harder, and a new closure may require a container closure integrity check. The specification should say which requirements apply.

## The Responsibility Split, Written Down

The manufacturing agreement and the quality agreement should allocate each packaging decision to a named function. The table below is a working template; the actual split depends on the product and the destination market.

| Packaging area | Manufacturer | Brand / buyer |
|---|---|---|
| Vial and closure selection | Proposes formats compatible with the process; confirms availability | Approves the format and any change |
| Fill mass and tolerance | Sets capability limits; fills within the approved range | Approves nominal fill and acceptance limits |
| Lyophilisation and cake appearance | Runs the cycle; records batch-specific appearance | Approves the acceptance description |
| Label artwork | Prints the approved file; checks variable data | Owns content, claims and final approval |
| Carton and insert | Produces to the approved specification | Approves text, translations and layout |
| Tamper evidence | Applies the agreed feature; records the batch | Approves the feature and its inspection criteria |
| Market compliance | Supplies documentation in the agreed format | Confirms destination requirements and registration |
| Receiving inspection | Provides packing list and batch documentation | Checks quantity, identity and condition on receipt |

Two rows cause most friction: label artwork, where a template may come from the manufacturer but the brand owns the words, and market compliance, where a supplier can provide documents but cannot confirm a label suits a market it does not sell into.

## Primary Packaging: Vials, Closures and Fill

Primary packaging is the container in direct contact with the peptide. The main choices are vial material and colour, vial size, closure type and fill volume.

Clear glass allows inspection of the cake; amber glass reduces light exposure but makes inspection harder. The buyer should decide which matters more and record the choice.

Closure type is often overlooked. A crimped aluminium closure, a flip-off cap and a screw-thread closure behave differently in handling and shipping. The buyer should confirm the closure drawing, the opening method and whether a container closure integrity test is required. “Standard vial” identifies neither the dimensions nor the stopper or seal.

Fill mass needs the same precision. State the nominal fill, the tolerance and whether the number refers to total powder mass or net peptide content. A 10 mg fill of powder is not 10 mg of peptide once water and counterions are counted. If the label says “10 mg”, the specification should define the basis and the COA should report it.

Headspace and lyophilisation cycle also belong in the record. A cake that collapses in transit may meet a purity specification but not the appearance criterion, so approve a written description, not a photograph alone.

## Secondary Packaging: Cartons, Inserts and Tamper Evidence

Secondary packaging protects the vial and carries the information the customer needs. It is also where brand presentation and regulatory text collide.

A carton should be specified by dimensions, board grade, printing method and closure. If it carries a batch number, expiry or storage statement, those fields need a defined print and verification step. An insert adds space for handling text but also adds a document to version-control.

Tamper evidence is a quality feature. The buyer should approve the feature and the inspection criterion. A shrink band, a sealed carton or a void label can each work, provided the receiving check is defined.

For a multi-component kit, the bill of materials is part of the specification: each component needs an identity, quantity and label field, checked against the approved configuration.

## Label Fields the Brand Must Approve

A research peptide label normally carries the following fields. The exact list depends on the destination market, but the brand should approve every field before the first print run.

| Label field | Why the brand must approve it |
|---|---|
| Product name | It is the primary identifier and must match the order and COA |
| Sequence or identifier | Distinguishes similar peptides and supports technical review |
| Batch or lot number | Connects the vial to the release record |
| Quantity and basis | States fill mass or peptide content, and which basis applies |
| Storage conditions | Defines handling after receipt |
| Manufacturer or distributor | Identifies the responsible entity for the market |
| Country of origin | Required in some markets; must be accurate |
| Research-use-only statement | Sets the intended use and limits claims |
| Warnings and handling | Market-specific and product-specific |
| Artwork version | Allows traceability of the printed label |

The sequence field is easy to omit and hard to defend later. Two similarly named products can differ in sequence or modification, and a trade name alone makes the receiving check depend on the packing list.

The quantity field needs care. “10 mg” is ambiguous unless the label or documentation states whether it is total mass or net peptide. The brand should choose one basis and ensure the COA matches.

## Research-Use-Only Statements and Market Variation

Every research peptide label should carry a clear research-use-only statement. The wording varies by market and by the brand's own compliance approach, but the meaning should be unambiguous: the material is not a medicine and is not intended for human or veterinary use.

A label should not imply therapeutic, diagnostic or curative use. It should also avoid unsupported quality claims. “GMP certified” requires a certificate with a defined scope; “sterile” requires a validated sterile process and supporting test results; “99%” requires a method, a specification and a batch link.

Where the manufacturer describes its system, “quality-managed and aligned with GMP principles” is defensible: it describes a management approach without claiming a certification that may not exist. The [quality documentation guide](/knowledge-base/peptide-quality-documentation/) explains how to check the records.

Some destinations require a local responsible entity, a specific warning format or a translated insert. The manufacturer can supply the product and batch documentation; the brand should confirm the label requirements for each market it serves.

## Artwork Approval and Version Control

Artwork approval is a controlled process, not a design review. A workable sequence is:

1. The brand issues a complete artwork brief with all label fields and market variants.
2. The manufacturer returns a proof with dimensions, colours and variable-data positions.
3. The brand checks the proof against the specification and the destination requirements.
4. The brand approves a named version in writing.
5. The manufacturer prints a first-article sample for the commercial run.
6. The approved file, proof and approval record are retained with the batch record.

Version control is the part that fails quietly. A change to a warning sentence, a translation or a batch field creates a new version. If the old file remains available on a shared drive, someone will eventually print it. The quality agreement should state who controls the master file, how changes are numbered and how obsolete versions are withdrawn.

Variable data needs a separate check. Batch number, fill quantity and expiry are usually overprinted at filling, so the buyer should confirm where the fields sit and how they are verified. A missing batch number breaks traceability even when every other field is correct.

## Receiving Checks and Deviation Handling

The receiving check is the buyer's last chance to catch a packaging problem before the product enters inventory. A practical checklist covers:

- the carton count and condition against the packing list;
- the product name, sequence and batch number on each vial;
- the label version against the approved artwork;
- the fill appearance and any visible damage;
- the tamper evidence and closure integrity;
- the storage condition during shipment, where data is available;
- the COA and batch documents against the order.

If something does not match, do not relabel or repack the material to make it fit. Record the deviation, quarantine the affected units and ask the manufacturer to investigate. Relabelling in the buyer's warehouse destroys the link between the vial and the batch record.

A deviation should also trigger a root-cause question: was the artwork wrong, was print verification skipped, or was the wrong carton used? The answer determines whether the fix is a new proof, a new check or a supplier change.

## Our position

**Most packaging disputes are unassigned decisions, not printing errors.** If a choice can change what the customer receives — vial, closure, fill basis, label wording — it belongs in the specification and under a named function in the quality agreement before artwork is approved.

**Do not relabel a mismatched shipment to make it fit.** Record the deviation, quarantine the units and let the manufacturer investigate: relabelling in your warehouse severs the vial from its batch record. The one exception is a controlled relabel agreed in writing with the manufacturer and recorded against the batch.

## Frequently Asked Questions

### Who owns the label content in an OEM program?

The brand owns the label content, including claims, warnings and market-specific text. The manufacturer prints the approved file and verifies variable data. A template supplied by the manufacturer is a starting point, not a transfer of responsibility.

### Can the manufacturer design the label for me?

A manufacturer can offer a layout and proof, but the brand still approves the content and confirms it meets destination requirements; design support is not regulatory review.

### Should the label state fill mass or peptide content?

Both can be stated, but the basis must be clear. The specification should define whether the quantity refers to total powder mass or net peptide content, and the COA should report the same basis.

### Is a batch number on the carton enough?

No. The batch number should appear on the vial or its immediate label so it remains connected to the material if the carton is discarded. The carton, packing list and COA should carry the same number.

### What should happen if the received labels do not match the approved artwork?

Quarantine the affected units, record the deviation and ask the manufacturer to investigate before release. Do not relabel vials without a controlled process, because it can break the link to the batch record.

## Next Step

Review the packaging section of the [OEM manufacturing guide](/oem/) alongside the [batch-specific COA field guide](/knowledge-base/batch-specific-coa-fields-buyers-should-check/). For a specific program, prepare the specification, the label fields and the destination list before requesting a packaging quotation. The [contact page](/contact/) is the place to start that review.

## References

- [21 CFR Part 211 — Current Good Manufacturing Practice for Finished Pharmaceuticals](https://www.ecfr.gov/current/title-21/chapter-I/subchapter-C/part-211) — the labelling and packaging controls referenced when agreeing responsibility.
- [ICH Q7: GMP Guide for Active Pharmaceutical Ingredients](https://database.ich.org/sites/default/files/Q7_Guideline.pdf) — the manufacturer-side documentation expectations behind the split.
