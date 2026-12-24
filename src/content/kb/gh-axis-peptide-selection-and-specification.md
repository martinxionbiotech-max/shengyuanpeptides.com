---
title: "GH Axis Peptide Selection: Specification Guide"
description: "How to choose GH axis research peptides by receptor target, exposure profile and specification, with a comparison table and a pre-order checklist."
pubDate: 2026-11-30
draft: false
---

Choosing a GH axis peptide is often framed as a brand question: which analogue is strongest, which is best value, which one other laboratories use. Those are the wrong first questions. The useful sequence is receptor target, then exposure profile, then specification, then documentation. Get the first two wrong and no purity improvement will rescue the study.

This guide is the selection companion to the [GH axis peptides category hub](/gh-axis-peptides/). The hub explains the biology and the product range; this page turns that into a decision path you can take into a quotation request.

## Start With the Receptor Question

Write down the receptor your study is designed to interrogate. If the answer is "growth hormone" rather than a receptor, the design is not yet specific enough, because GH release can be driven through at least two distinct pituitary receptors and can also be bypassed entirely.

| If the question is about | The tool acts at | Candidate |
| --- | --- | --- |
| GHRH receptor activation and its downstream release | GHRH receptor on somatotrophs | Sermorelin, tesamorelin, CJC-1295 |
| Ghrelin receptor signalling, independent of GHRH | GHS-R1a | Ipamorelin |
| IGF-1 receptor effects without pituitary involvement | IGF-1 receptor | IGF-1 LR3 |

A study that mixes a GHRH analogue and a ghrelin-receptor agonist without separating the arms cannot attribute a change in GH output to either receptor. That is a design problem, not a sourcing problem, and it is cheaper to fix before ordering.

## Define the Exposure Variable

The second question is what the experiment needs to observe: a short stimulation window or a sustained presence of the peptide. This is where the GHRH analogues diverge most.

Sermorelin, GHRH(1–29) amide, is the short reference agonist. It has no albumin-binding component and no extended N-terminal modification beyond the amide. When the readout is receptor activation over a defined window, its short behaviour is an advantage: the stimulus is easier to start and stop.

Tesamorelin is the full-length GRF(1–44) sequence with a trans-3-hexenoyl N-terminal group. The modification slows enzymatic degradation, so the peptide persists longer in experimental systems than the unmodified fragment. It is the appropriate choice when the comparison depends on the full-length sequence context rather than the truncated core.

CJC-1295 exists in two forms. The DAC version carries a maleimide that binds serum albumin in experimental systems, extending circulation time; the no-DAC version is a modified GRF(1–29) that behaves as a short-acting analogue. Ordering "CJC-1295" without specifying which form is a documentation failure waiting to happen, because the two items differ in mass, handling and exposure profile.

## GHRH Analogue Comparison

| Item | Backbone | Modification | Practical consequence |
| --- | --- | --- | --- |
| Sermorelin acetate | GHRH(1–29) amide | N-terminal amide | Short reference agonist; minimal sequence context |
| Tesamorelin | GRF(1–44) | trans-3-hexenoyl N-terminus | Full-length context; slowed N-terminal degradation |
| CJC-1295 without DAC | Modified GRF(1–29) | Substitutions for enzymatic resistance | Short-acting modified analogue |
| CJC-1295 with DAC | Modified GRF(1–29) plus maleimide | Albumin-binding DAC | Extended presence in experimental systems |

Mass differs across all four, and so does the counterion contribution. A milligram quantity of one is not a molar equivalent of another. Convert using the peptide content and molecular weight on the batch certificate before comparing prices per vial.

## Choosing Ipamorelin

Ipamorelin is a pentapeptide and the smallest item in the category at roughly 712 Da. Its value is selectivity at GHS-R1a: it does not act through the GHRH receptor, so it can separate ghrelin-pathway effects from GHRH-pathway effects in a parallel-arm design.

Two selection cautions apply. First, a pentapeptide has few chromophores and a short sequence; impurity profiles are correspondingly compressed on a chromatogram, so method detail matters more than the headline percentage. Second, the small mass means weighing error has a larger relative effect on molar concentration than it does for a 5 kDa analogue. A balance and a documented dilution scheme are part of the experiment, not administrative overhead.

Ipamorelin is also the component most often requested in a blend. That convenience has a cost, described below.

## When IGF-1 LR3 Is the Right Tool

IGF-1 LR3 is the only item in the category that acts downstream of the pituitary. Its 13-residue N-terminal extension and Arg3 substitution reduce binding to IGF-binding proteins in experimental systems, which is why it is used when the question concerns IGF-1 receptor signalling rather than GH release.

Select it when the study design deliberately bypasses pituitary control. Do not select it as a "stronger" alternative to a secretagogue, and do not interpret its results as evidence about GHRH or ghrelin receptor activity. At 9.1 kDa with multiple cysteines, it is also the most demanding item to handle; aggregation is a real risk and a purity figure alone does not rule it out. For aggregation-sensitive work, ask for supplementary data on the reconstituted solution rather than relying on release purity.

## Blends: The Attribution Cost

A two-component blend is a formulation, not a shortcut. Once the components are in one vial, an observed effect cannot be assigned to either peptide, and dose-response interpretation becomes ambiguous. That is acceptable when the combination itself is the object of study — a comparability or reformulation question — and unacceptable when the goal is mechanism.

If a blend is the right unit, the specification must be written per component: identity of each peptide, individual purity result, ratio, homogeneity of the mixed powder and a certificate that reports both sets of results. A single combined purity number for a two-component blend is not a release criterion.

## Specification Fields to Fix Before Ordering

| Field | What to specify | Why it changes the experiment |
| --- | --- | --- |
| Identity | Sequence or structural identifier, expected mass, confirming method | A mass match alone does not prove sequence fidelity for modified peptides |
| Purity | Column, mobile phase, gradient, wavelength, integration rule | The same sample reports differently under different methods |
| Peptide content | Net content basis and assay | Converts weighed mass into peptide mass |
| Counterion | Acetate, TFA or other, with residual level | Affects mass, pH behaviour and assay compatibility |
| Water | Karl Fischer limit | Affects weighing, stability and content calculation |
| Endotoxin | Method, unit and limit, only where required | A generic "endotoxin controlled" phrase is not a result |
| Fill and packaging | Vial size, fill mass, closure, label content | Determines how the material is stored and identified |

Add the retest period and a change-control notification clause. A supplier can change a purification step and still meet the same numerical specification while producing material that behaves differently in a sensitive assay.

## Reading the Certificate Against the Specification

A certificate is only useful when it can be read against something. Take the specification you agreed, then check the certificate field by field: does the batch number match the vial, does the purity result name the method, is peptide content reported separately, is the counterion stated, and is there a release decision rather than a list of numbers?

Two failures are common and both are visible without a laboratory. The first is a certificate that reports purity but not content, which leaves the peptide mass in the vial unknown. The second is a method description too thin to reproduce — "HPLC 99%" with no column, gradient or wavelength. Either one is a documentation finding, not a formatting preference. The [batch-specific COA field guide](/knowledge-base/batch-specific-coa-fields-buyers-should-check/) lists the fields in review order.

## Pre-Order Checklist

1. Name the receptor the study interrogates.
2. Decide whether the design needs short or sustained peptide presence.
3. Confirm the exact item, including DAC or no-DAC where the name is ambiguous.
4. State purity method requirements, not only a percentage.
5. Require peptide content, water and counterion on the certificate.
6. Fix fill mass, vial size and label content.
7. Agree the retest period and change-control notification.
8. Request a sample certificate from a recent batch before placing the order.

## Our position

**Name the receptor before you choose the analogue.** Sermorelin, tesamorelin and CJC-1295 differ in length, N-terminal modification and persistence, not in a single rankable potency, so a "strongest" comparison is a design question in disguise. Fix the receptor and the exposure window and the item mostly selects itself.

**Blends trade attribution for convenience, and that trade is only worth making when the combination is the object of study.** For mechanism work the per-component specification — individual purity, ratio, homogeneity, two sets of results — costs less than an effect you cannot assign. And write DAC or no-DAC on the order: the two differ in mass and handling.

## Frequently Asked Questions

### Is tesamorelin stronger than sermorelin?

That framing does not survive contact with the data. They differ in length, N-terminal modification and persistence, not in a single ranked potency. Choose based on whether the design needs full-length sequence context and slower degradation, or a short reference agonist.

### Which CJC-1295 form should I order?

Order the form the design requires: with DAC for extended presence through albumin binding, without DAC for a short-acting modified GRF(1–29). Specify it explicitly in the purchase order and confirm the label matches.

### Can I compare prices per milligram across these peptides?

Only after converting to peptide content and molecular weight. Counterion and water content differ, and the DAC modification adds mass. Price per milligram of powder is not price per mole of peptide.

### Do I need endotoxin testing for every GH axis peptide?

No. The requirement follows the research system. Where a stated limit is needed, the certificate must give the method, unit and result; a generic claim is not sufficient.

### Why does the certificate report a purity I cannot reproduce?

Different columns, gradients, wavelengths and integration rules produce different area percentages. Ask for the method details; without them the result is not comparable across laboratories.

### Should I buy a blend to simplify handling?

Only if the combination is the object of study. A blend removes the ability to attribute an effect to a component and adds per-component specification work. Separate vials preserve attribution at the cost of extra handling.

### Can the specification be changed after the batch is made?

Sometimes, but not retroactively in a meaningful sense. The batch was released against the original specification; a new acceptance criterion requires re-evaluation and, where relevant, additional testing. Agree the specification before the batch is scheduled.

<p><strong>Next step.</strong> If your work is on repair endpoints rather than the GH axis, the [healing and recovery selection guide](/knowledge-base/healing-recovery-peptide-selection-and-specification/) applies the same decision path to BPC-157, TB-500, GHK-Cu and KPV. Return to the [GH axis category hub](/gh-axis-peptides/) for the receptor map and the full product range, or send the receptor target, assay system and required quantity through the [contact form](/contact/) for a specification-matched quotation. Custom sequences and salt forms are handled through [custom peptide synthesis](/custom-peptide-synthesis/).

Peptides are supplied for laboratory research only, not for human or veterinary use.

## References

- [ICH Q6B: Specifications — Test Procedures and Acceptance Criteria for Biotechnological/Biological Products](https://database.ich.org/sites/default/files/Q6B%20Guideline.pdf) — the specification-field framework used in the selection tables.
- [ICH Q2(R2): Validation of Analytical Procedures](https://database.ich.org/sites/default/files/ICH_Q2%28R2%29_Guideline_2023_1130.pdf) — the validation framework behind the analytical methods listed.
