---
title: "Healing & Recovery Peptide Specification Guide"
description: "How to choose healing and recovery research peptides by readout and model, with analytical risk, specification fields and a COA review checklist."
pubDate: 2026-12-07
draft: false
---

Healing and recovery peptides are usually compared by name and price: BPC-157 against TB-500, a single vial against a blend, one supplier's 99% against another's. That comparison skips the two decisions that determine whether the material is fit for a study: which readout the model actually measures, and which specification fields the certificate must prove.

This guide is the selection companion to the [healing and recovery category hub](/healing-and-recovery/). The hub covers the biology, the product range and the batch documentation; this page turns that into a decision path you can take into a quotation request.

## Start With the Readout

Write down the endpoint the experiment will measure before choosing a peptide. "Healing" is not an endpoint. Scratch closure, transendothelial migration, tube formation, collagen deposition, transepithelial electrical resistance and cytokine release are endpoints, and they do not respond to the same molecules in the same way.

A study that measures migration and a study that measures barrier integrity may both be described as recovery research, but they require different controls, different time courses and often different peptides. Starting from the compound name reverses the logic and makes the result harder to interpret.

## Match the Item to the Model

The table below maps common laboratory readouts to the catalog items most often used with them. It is a starting point for study design, not a claim that an item is effective in that model.

| Readout | Candidate items | Why it is considered | Control to plan |
| --- | --- | --- | --- |
| Scratch closure or transwell migration | BPC-157, TB-500 | Both are used in cell-migration and cytoskeletal studies | Serum lot, matrix coating, passage number |
| Endothelial tube formation | BPC-157, GHK-Cu, TB-500 | Angiogenesis-related signalling is a shared research theme | Co-culture ratio, growth-factor-reduced matrix |
| Collagen or matrix deposition | GHK-Cu, BPC-157 | Matrix remodelling and collagen biology are reported endpoints | Staining quantification and blinded scoring |
| Barrier integrity (TEER, permeability) | KPV, BPC-157 | Epithelial barrier and inflammatory signalling are studied | Cell type, confluency, cytokine challenge |
| Actin organisation or polymerisation | TB-500 | Thymosin beta-4 is an actin-binding protein | Imaging settings and fixation method |

Two practical cautions follow. First, an item that appears in a migration study is not automatically appropriate for a tube-formation study; the assay system, not the catalog category, decides. Second, a positive result in one cell type does not establish the same response in another. The model section of a quotation request should name the cell type and readout, because those details determine which analytical and handling questions matter.

## Single Peptides Before Blends

A blend is a formulation decision, not a shortcut. Once two or more peptides share a vial, an observed effect cannot be attributed to one component, and a dose-response curve describes the mixture. That is acceptable when the combination itself is the object of study — a fixed-ratio preclinical protocol, a comparability question, a formulation study — and inappropriate when the goal is to identify a pathway.

For early mechanism work, separate vials preserve attribution at the cost of extra handling. If a blend is the right unit, specify it per component: identity of each peptide, individual purity, ratio with a tolerance, homogeneity of the finished powder and a certificate that reports each result separately. A single combined purity number is not a release criterion for a multi-component product. The [category hub](/healing-and-recovery/#blends) explains how the three catalog blends differ.

## Sequence Length and Analytical Risk

Short peptides compress chromatographic signals. A tripeptide has few retention anchors and can elute near the solvent front; a proline-rich pentadecapeptide produces deletion products that sit close to the target. The smaller the molecule, the more the method details matter.

| Item | Length or composition | Main analytical risk | What to ask for |
| --- | --- | --- | --- |
| KPV | 3 residues | Deletion peptides, no aromatic chromophore, residual TFA | Content by nitrogen or amino acid analysis; counterion result |
| GHK-Cu | 3 residues plus Cu(II) | Peptide purity does not prove copper stoichiometry | Copper content by ICP or validated colorimetric method |
| BPC-157 | 15 residues, proline-rich | Deletion peptides, diketopiperazine formation, weak A280 signal | 214 nm HPLC method; content assay other than A280 |
| TB-500 | Thymosin beta-4-derived, length varies by product | Trade name covers different lengths; surface adsorption | Exact sequence, expected mass, low-binding handling |
| Blends | Two to four components | Ratio accuracy, homogeneity, component-specific release | Per-component purity, ratio confirmation, copper where relevant |

The TB-500 row deserves emphasis. The name has been used for full-length thymosin beta-4 and for shorter actin-binding fragments. Those are different molecules with different masses, and a price per milligram comparison between them is meaningless until the sequence and mass are fixed. Put the exact length in the purchase order and confirm it on the certificate.

## Counterions, Copper and Content

A milligram of powder is not a milligram of peptide. The difference comes from water, counterions and — for GHK-Cu — copper. Convert weighed mass to molar amount using the peptide content and molecular weight on the batch certificate, not the catalog molecular weight alone:

molar amount = weighed mass × peptide content fraction ÷ molecular weight

For a 342 Da tripeptide, a small weighing error produces a larger relative error in molar concentration than it does for a 5 kDa peptide. For GHK-Cu, the copper result determines whether the complex is stoichiometric or whether free copper is present. For KPV and other cell-culture work, residual trifluoroacetate can affect membrane and viability readouts, so an acetate salt and a stated residual limit are worth specifying.

Water content belongs in the same calculation. A hygroscopic powder that has taken up moisture weighs more than the peptide it contains, and a certificate that reports purity without water and content leaves the conversion unresolved.

## Specification Fields to Fix Before Ordering

| Field | What to write | Why it changes the experiment |
| --- | --- | --- |
| Identity | Exact sequence or structural identifier, expected mass, confirming method | A trade name alone does not define the molecule, especially for TB-500 |
| Purity | Column, mobile phase, gradient, wavelength, integration rule | The same sample reports differently under different methods |
| Peptide content | Net content basis and assay, separate from purity | Converts weighed mass into peptide mass |
| Counterion | Acetate, TFA or other, with residual limit | Affects mass, pH behaviour and cell-assay compatibility |
| Water | Karl Fischer method and limit | Affects weighing, stability and content calculation |
| Copper | Molar ratio and assay for GHK-Cu | Peptide purity does not establish complex integrity |
| Blend ratio | Per component, with tolerance and verification method | A combined figure cannot detect a ratio error |
| Fill and packaging | Vial size, fill mass, closure, label content | Determines storage, handling and identification |

Add the retest period and a change-control notification clause. A supplier can change a purification step or a lyophilisation cycle and still meet the same numerical specification while producing material that behaves differently in a sensitive assay. The [product specification guide](/knowledge-base/peptide-product-specification/) shows how these fields fit into a purchase specification.

## Reading the COA Against the Specification

A certificate is only useful when it can be read against something. Take the agreed specification and check it field by field: does the batch number match the vial, does the purity result name the method, is peptide content reported separately, is the counterion stated, is water reported, and is there a release decision rather than a list of numbers?

Three failures are common and all are visible without a laboratory. The first is a certificate that reports purity but not content, which leaves the peptide mass in the vial unknown. The second is a method description too thin to reproduce — "HPLC 99%" with no column, gradient or wavelength. The third is a copper-containing item with no copper result, which means the complex has not been characterized as a complex. Each is a documentation finding, not a formatting preference. The [batch-specific COA field guide](/knowledge-base/batch-specific-coa-fields-buyers-should-check/) lists the fields in review order.

## Pre-Order Checklist

1. Name the readout and the model, including cell type where relevant.
2. Decide whether the design needs single peptides or a fixed-ratio blend.
3. Confirm the exact item, including the TB-500 length and any salt form.
4. State the purity method requirements, not only a percentage.
5. Require peptide content, water and counterion on the certificate.
6. Require copper content for GHK-Cu and for blends that contain it.
7. Fix fill mass, vial size, label content and storage instructions.
8. Agree the retest period and change-control notification.
9. Request a sample certificate from a recent batch before placing the order.

## Our position

**"Healing" is not an endpoint, and a trade name is not a molecule.** Before comparing BPC-157 with TB-500, or one supplier's 99% with another's, fix the readout the model measures and the exact sequence you are ordering — the TB-500 name has covered different lengths, and a milligram of one is not a molar equivalent of the other.

**A purity figure for GHK-Cu says nothing about the copper.** For a 3-residue item, ask for content and counterion rather than A280; for the copper complex, ask for the copper result separately, because a backbone purity number cannot show whether the complex is stoichiometric.

## Frequently Asked Questions

### Which peptide should I use for a migration assay?

BPC-157 and TB-500 are the items most often used in migration and cytoskeletal studies, but the choice depends on the question: TB-500 is associated with actin-binding biology, while BPC-157 appears in broader tissue-repair models. Run separate arms if the goal is attribution.

### Is a blend easier than ordering separate vials?

It is easier to handle, not easier to interpret. A blend removes the ability to attribute an effect to a component and adds per-component specification work. Choose it when the combination itself is the object of study.

### Why is peptide content lower than HPLC purity?

Purity is an area percentage of detected material. Content is peptide mass by weight after correcting for water and counterions. A 99% pure powder can have a substantially lower peptide content, which is why both numbers belong on the certificate.

### Does a GHK-Cu purity result cover the copper?

No. A peptide purity result describes the backbone. Copper content requires a separate assay, and the molar ratio should be reported against the peptide content. Without it, free copper cannot be ruled out.

### Can TB-500 and thymosin beta-4 be compared directly?

Only after confirming that the products have the same sequence and mass. The TB-500 name has covered different lengths, and a milligram of one is not a molar equivalent of the other.

### What if the certificate lacks method details?

Ask for them before accepting the batch. Without column, gradient, wavelength and integration basis, the purity number is not reproducible and cannot be compared with another supplier's result. If the details are unavailable, treat the certificate as incomplete.

## Next Step

For a GH-axis question instead, the [GH axis selection guide](/knowledge-base/gh-axis-peptide-selection-and-specification/) uses the same receptor-first sequence. Return to the [healing and recovery category hub](/healing-and-recovery/) for the research themes, product range and batch documentation, or send the readout, model and required quantity through the [contact form](/contact/) for a specification-matched quotation. Custom sequences, salt forms and blend ratios are handled through [custom peptide synthesis](/custom-peptide-synthesis/).

Peptides are supplied for laboratory research only, not for human or veterinary use.

## References

- [ICH Q6B: Specifications — Test Procedures and Acceptance Criteria for Biotechnological/Biological Products](https://database.ich.org/sites/default/files/Q6B%20Guideline.pdf) — the specification-field framework used in the selection tables.
