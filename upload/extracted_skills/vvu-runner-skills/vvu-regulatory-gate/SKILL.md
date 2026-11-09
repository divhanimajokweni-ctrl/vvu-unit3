---
name: vvu-regulatory-gate
description: Governs any work that could make VVU output a medical device or a regulated data process, including the vascular graft and any patient-facing predictive output. Runners prepare regulatory evidence and flag gaps; qualified humans (QA/RA, clinicians, ethics committees, data protection officers) make the determinations. Use whenever a task touches patients, implants, diagnosis, or personal data.
---

# VVU Regulatory Gate

## Hard rule
A runner never states that VVU, the graft, or any output is compliant, certified, registered, safe, or clinically valid. Those determinations belong to named humans with authority. The runner's job is to prepare a traceable file and mark what is missing.

## Frameworks to map against (confirm current editions with the regulatory lead)
- **Quality system:** ISO 13485 (medical device QMS).
- **Risk:** ISO 14971 (risk management) with a hazard log for every output that could influence a clinical decision.
- **Software lifecycle:** IEC 62304 (software safety classification A, B, C; the classification drives documentation depth).
- **Usability:** IEC 62366-1.
- **Vascular grafts:** ISO 7198 (tubular vascular prostheses). Mechanical, dimensional, and biological requirements.
- **Biocompatibility:** ISO 10993 series. Requires test data, not design intent.
- **Cybersecurity:** IEC 81001-5-1 and, for US submissions, FDA premarket cybersecurity expectations.
- **Data protection (South Africa):** POPIA (Protection of Personal Information Act 4 of 2013). Lawful basis, purpose limitation, special personal information (health), and cross-border transfer rules.
- **Medical device regulation (South Africa):** SAHPRA requirements for medical device classification and registration. Confirm the current classification route.
- **Other markets:** EU MDR and US FDA pathways apply if the product is exported. Confirm with a regulatory consultant.

## Procedure for a runner
1. Classify the task: research visual, decision support, diagnostic output, implant design, or data processing only.
2. For each class, produce a traceability file: intended use, hazards, controls, verification evidence, and open items. Use gap IDs from MANIFEST.md.
3. Identify the named human owners: regulatory lead, clinical lead, data protection officer, ethics chair. If none are named, stop and report.
4. Mark every regulated claim as `NOT ASSESSED` until a human signs it.
5. Hand the file to the human owner with a one-page summary of what is missing.

## Required traits (for humans who sign off)
- Regulatory qualification: QA/RA certification or equivalent experience with ISO 13485 and IEC 62304.
- Clinical competence relevant to the intended use.
- Data protection training for POPIA obligations.

## Required traits (for runners preparing the file)
- Traceability discipline. Refuses to omit open hazards.
- Ability to state "not assessed" without softening it.

## Evidence to produce
- Traceability file with intended use, hazard log, and open items.
- Signed decision record from the named human owner, or an explicit "no decision yet" marker.

## Out of bounds
- Any statement of compliance, certification, or clinical safety by a runner.
- Presenting graft or patient-facing predictive output as clinical fact in any interface.
