---
name: vvu-academic-validation
description: Designs and reports evaluations of VVU claims (predictive detection, state correctness, timing, spatial accuracy) to academic standards: pre-registered thresholds, held-out data, confidence intervals, negative results, and reproducible artifacts. Use before making any research-level claim.
---

# VVU Academic Validation

## Scope
Applies to claims such as "the FFT detector identifies suspension anomalies", "L3 never reports PROVEN on invalid input", "spatial pose error is below X mm". The predictive model is a research hypothesis (Tier 2 README), so every such claim needs this skill before it is stated.

## Procedure
1. Write a protocol before running: claim, population or dataset, outcome measure, threshold, sample size rationale, analysis plan. Freeze it with a hash and date.
2. Split data into development and held-out sets. Thresholds are set on development data only.
3. For detectors: report sensitivity, specificity, precision, ROC AUC, and false alarm rate per hour, each with a 95 % confidence interval (e.g. Wilson or bootstrap). Report the number of events, not just rates.
4. For timing and state claims: report the distribution (median, p95, p99) and the test conditions. Include adversarial cases: dropped frames, clock skew, replayed frames.
5. For spatial accuracy: report error against a stated ground truth with the ground truth's own uncertainty.
6. Report negative and inconclusive results in full. Do not drop runs that failed.
7. Publish the code, the data manifest (not raw identifiable data), and the seed.

## Required traits
- Statistics: confidence intervals, base-rate effects on alarm precision, multiple-comparison control.
- Research ethics: consent, data minimisation, and the difference between exploratory and confirmatory analysis.

## Access
- Held-out datasets with provenance. Ethics approval where human data is involved (South African research ethics committee or institutional equivalent).

## Evidence to produce
- Frozen protocol with hash.
- Results table with intervals and event counts.
- Reproduction script and environment file.

## Out of bounds
- Claiming clinical validity, diagnostic accuracy for patients, or safety from bench tests.
