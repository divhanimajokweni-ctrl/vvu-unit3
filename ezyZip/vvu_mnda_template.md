# SOUTH AFRICAN MUTUAL NON-DISCLOSURE AGREEMENT (Ref: VVU-NDA-AUT-001)

**MUTUAL NON-DISCLOSURE AND CONFIDENTIALITY AGREEMENT**  
*(Incorporating Anti-Reverse-Engineering & POPIA Compliance Protocols)*

---

## 1. PARTIES TO THE AGREEMENT

This Mutual Non-Disclosure Agreement (the "Agreement") is entered into and made effective as of the date of final signature ("Effective Date"), by and between:

1. **VAGUELY VANITY LLC (PTY) LTD t/a VENTURE VISION UBUNTU (VVU)**  
   * Registration Number (CIPC): **2026/259053/07**  
   * SARS Tax Reference Number: **9106703292**  
   * Procurement Recognition: **Level 1 B-BBEE (135% Recognition)**  
   * Domicilium Citandi et Executandi: **14 Bird Street, Central, Gqeberha, 6001, Eastern Cape, South Africa**  
   * Representative: **Mihle Iviwe Majokweni** (Founder & Chief Executive Officer)  
   *(hereinafter referred to as "VVU" or "Disclosing Party")*

AND

2. **THE RECIPIENT ENTITY**  
   * Full Registered Legal Name: **[INSERT FULL REGISTERED COMPANY / INSTITUTION NAME]**  
   * Registration Number (CIPC / Statutory Body): **[INSERT REGISTRATION NUMBER]**  
   * Domicilium Citandi et Executandi: **[INSERT PHYSICAL ADDRESS]**  
   * Representative & Title: **[INSERT AUTHORIZED SIGNATORY NAME & TITLE]**  
   *(hereinafter referred to as "Counterparty" or "Receiving Party")*

*(VVU and Counterparty are individually referred to as a "Party" and collectively as the "Parties".)*

---

## 2. PREAMBLE & PURPOSE OF DISCLOSURE

**WHEREAS** VVU is the developer and sole proprietor of proprietary hardware-rooted cryptographic telemetry architectures, edge intelligence systems, and the Kariega Two-Board Epistemic Edge System (comprising Board 1 Field Nodes and Board 2 Host Translation Dongles);

**WHEREAS** the Parties desire to share confidential technical, operational, and commercial information for the sole purpose of evaluating, establishing, and conducting a 30-Day Passive Read-Only Shadow Pilot and technical feasibility review in Gqeberha, South Africa (the "Permitted Purpose");

**NOW THEREFORE**, in consideration of the mutual covenants contained herein and the exchange of confidential information, the Parties agree as follows:

---

## 3. DEFINITION OF CONFIDENTIAL INFORMATION

3.1. "Confidential Information" shall mean all non-public, proprietary, or trade secret information disclosed by one Party ("Disclosing Party") to the other Party ("Receiving Party"), whether orally, visually, electronically, or in writing, including but not limited to:
* Hardware blueprints, schematics, KiCAD circuit designs, pinout maps, and enclosure BOM specifications.
* Embedded firmware source code, C++ headers, assembly routines, and binary hex files.
* Cryptographic keys, HMAC-SHA256 signing algorithms, WORM ledger state structures, and Merkle Mountain Range (MMR) verification logic.
* Mathematical models, including the Hydro-Bayesian Kernel (HBK Mk-III), Sequential Monte Carlo (SMC) particle filtering algorithms, and Modal Participation Ratio ($N_{ind}$) equations.
* Operational, financial, and pricing structures, pilot performance benchmarks, customer lists, and strategic roadmaps.

3.2. Confidential Information does NOT include information that:
* Is or becomes publicly known through no breach of this Agreement by the Receiving Party.
* Was already in the lawful possession of the Receiving Party prior to disclosure, as proven by written records.
* Is independently developed by the Receiving Party without reference to or reliance upon the Disclosing Party's Confidential Information.
* Is required to be disclosed by law or court order, provided prompt written notice is given to the Disclosing Party prior to disclosure.

---

## 4. OBLIGATIONS & PURPOSE LIMITATION

4.1. **Strict Purpose Lock**: The Receiving Party shall use the Disclosing Party's Confidential Information solely for the Permitted Purpose and for no other commercial, competitive, or research purpose whatsoever.

4.2. **Standard of Care**: The Receiving Party agrees to protect Confidential Information using the same degree of care it uses for its own highly sensitive trade secrets, but in no event less than a reasonable standard of care.

4.3. **Restricted Access**: Access to Confidential Information shall be restricted strictly to employees, legal counsel, and technical personnel who have a direct "need-to-know" for the Permitted Purpose and who are bound by written confidentiality obligations no less restrictive than those set forth herein.

---

## 5. EXPRESS ANTI-REVERSE-ENGINEERING CLAUSE

5.1. **Prohibition of Decompilation**: The Counterparty explicitly agrees that it shall not, directly or indirectly through any third-party contractor, agent, or affiliate:
* Reverse engineer, decompile, disassemble, or derive the source code, hardware architecture, or underlying logic of any VVU hardware node, Host Dongle, firmware payload, or software module.
* Open, dismantle, modified-cut, or unseal any IP67/IP65 weatherproof hardware enclosure, potted sensor module, or cryptographic element provided by VVU during field demonstrations or shadow pilots.
* Extract, read, probe, or dump flash memory contents, EEPROM state, Non-Volatile Storage (NVS) blocks, or hardware secret keys from any micro-controller (ESP32-S3 / ESP32-C3) or cryptographic element (ATECC608B / TPM 2.0).
* Intercept, sniff, clone, or simulate ESP-NOW 2.4 GHz peer-to-peer packet formats or HMAC authentication handshakes for the purpose of creating unauthorized or unauthenticated hardware clones.

5.2. **Ownership Retention**: All prototypes, test units, Board 1 Field Nodes, Board 2 Host Dongles, software binaries, and documentation provided by VVU remain the exclusive intellectual property of VVU. Delivery of hardware for pilot evaluation does NOT constitute a sale, transfer, or license of underlying IP rights.

---

## 6. DATA PROTECTION & POPIA COMPLIANCE

6.1. Both Parties agree to comply with the South African Protection of Personal Information Act No. 4 of 2013 ("POPIA").

6.2. **Intended-Purpose & Non-Clinical Boundary**: The Parties explicitly acknowledge that VVU's hardware telemetry visual twins and sensor logs operate under a strict non-clinical, operational purpose boundary. Telemetry data captured during pilots shall never be utilized to diagnose, treat, or inform clinical medical decisions, thereby maintaining explicit exemption from SAHPRA Software as a Medical Device (SaMD) reclassification.

6.3. **Biometric & Financial Minimization**: Under POPIA Section 72 and Special Personal Information provisions, payment rails and financial transactions shall remain completely decoupled from biometric or physiological sensor payloads. VVU telemetry stores salted verification hashes and revocable consent receipts only, ensuring raw personal identifiers are never stored unencrypted.

---

## 7. THREE-TIER INTELLECTUAL PROPERTY HYGIENE

The Parties recognize and agree to VVU's 3-Tier IP Hygiene Strategy governing disclosures:

* **Tier 1 (Public Information)**: High-level executive summaries, commercial pricing sheets (e.g., R649 Hardware Bundle, R1,499 Shadow Pilot), WhatsApp group invite links, and non-enabling marketing flyers may be shared publicly without NDA execution.
* **Tier 2 (Confidential Information)**: Technical schematics, firmware headers, 11-step pipeline specs, and physical pilot hardware are disclosed strictly under this signed MNDA.
* **Tier 3 (Provisional Patent Rights)**: Core mathematical algorithms, two-board HMAC translation mechanics, and MMR WORM structures remain subject to formal CIPC / WIPO PCT patent filings, preserving full "Patent Pending" global priority.

---

## 8. DURATION AND TERM

8.1. This Agreement shall commence on the Effective Date and remain in force for a period of two (2) years.

8.2. The obligations of confidentiality and anti-reverse-engineering regarding trade secrets and hardware architecture shall survive termination of this Agreement and remain binding upon the Receiving Party in perpetuity, or for as long as permitted under South African law.

---

## 9. GOVERNING LAW AND JURISDICTION

9.1. This Agreement shall be governed by, construed, and enforced in accordance with the laws of the Republic of South Africa.

9.2. In the event of any dispute arising out of or in connection with this Agreement, the Parties irrevocably submit to the exclusive jurisdiction of the **High Court of South Africa, Eastern Cape Division, Gqeberha**.

---

## 10. EXECUTION & SIGNATURES

**IN WITNESS WHEREOF**, the Parties hereto have caused this Mutual Non-Disclosure Agreement to be executed by their duly authorized representatives in two original counterparts.

---

### FOR AND ON BEHALF OF:  
**VAGUELY VANITY LLC (PTY) LTD t/a VENTURE VISION UBUNTU**

Signature: ____________________________________  
Name: **Mihle Iviwe Majokweni**  
Title: **Founder & Chief Executive Officer**  
Date: ________________________________________  
Place: **Gqeberha, Eastern Cape, South Africa**  

*Witness 1:* __________________________________  
*Witness 2:* __________________________________  

---

### FOR AND ON BEHALF OF:  
**[INSERT COUNTERPARTY FULL LEGAL NAME]**

Signature: ____________________________________  
Name: **[INSERT AUTHORIZED SIGNATORY NAME]**  
Title: **[INSERT SIGNATORY TITLE]**  
Date: ________________________________________  
Place: ________________________________________  

*Witness 1:* __________________________________  
*Witness 2:* __________________________________  
