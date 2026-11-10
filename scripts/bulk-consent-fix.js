#!/usr/bin/env node
/**
 * Bulk consent-basis updater for targeted validation packages.
 * Adds/updates consent_basis in each package's framework.json sidecar.
 *
 * Usage: node scripts/bulk-consent-fix.js [targetDir] [newConsentBasis]
 *
 * Warning: Only set consent_basis if you have actual legal consent
 * (POPIA/GDPR). Setting this without consent violates privacy law.
 */
'use strict';

const fs = require('fs');
const path = require('path');

const targetDir = process.argv[2] || './deliverables/targeted';
const newConsent = process.argv[3] || 'OPT_IN';

if (!fs.existsSync(targetDir)) {
  console.error(`Target directory not found: ${targetDir}`);
  process.exit(1);
}

const entries = fs.readdirSync(targetDir, { withFileTypes: true });
const packageFolders = entries
  .filter((e) => e.isDirectory() && e.name.includes('_validation_package_'))
  .map((e) => e.name);

if (packageFolders.length === 0) {
  console.error(`No *_validation_package_* folders found in ${targetDir}`);
  process.exit(1);
}

let updated = 0;
let skipped = 0;
let errors = 0;

for (const folder of packageFolders.sort()) {
  const folderPath = path.join(targetDir, folder);
  const metaPath = path.join(folderPath, 'framework.json');

  if (!fs.existsSync(metaPath)) {
    console.error(`ERROR ${folder}: no framework.json`);
    errors++;
    continue;
  }

  let meta;
  try {
    meta = JSON.parse(fs.readFileSync(metaPath, 'utf8'));
  } catch (err) {
    console.error(`ERROR ${folder}: invalid JSON: ${err.message}`);
    errors++;
    continue;
  }

  const old = meta.consent_basis || 'MISSING';

  if (old === newConsent) {
    console.log(`SKIP ${folder}: consent_basis=${old} (already set)`);
    skipped++;
    continue;
  }

  meta.consent_basis = newConsent;
  meta.consent_basis_updated_at = new Date().toISOString();

  try {
    fs.writeFileSync(metaPath, JSON.stringify(meta, null, 2), 'utf8');
    console.log(`UPDATED ${folder}: consent_basis ${old} -> ${newConsent}`);
    updated++;
  } catch (err) {
    console.error(`ERROR ${folder}: write failed: ${err.message}`);
    errors++;
  }
}

console.log(`\nSummary: ${updated} updated, ${skipped} skipped, ${errors} errors out of ${packageFolders.length} packages`);
process.exit(errors > 0 ? 1 : 0);
