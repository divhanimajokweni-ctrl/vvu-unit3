#!/usr/bin/env node
/**
 * GDPR/POPIA consent-basis gate check for targeted validation packages.
 * Scans deliverables/targeted/ for package folders containing framework.json
 * and reports consent_basis status for each.
 *
 * Usage: node scripts/gdpr-rule-checker.js [targetDir]
 */
'use strict';

const fs = require('fs');
const path = require('path');

const targetDir = process.argv[2] || './deliverables/targeted';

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

let pass = 0;
let fail = 0;

for (const folder of packageFolders.sort()) {
  const folderPath = path.join(targetDir, folder);
  const metaPath = path.join(folderPath, 'framework.json');
  const zipPath = path.join(folderPath, `${folder}.zip`);

  if (!fs.existsSync(metaPath)) {
    console.log(`FAIL ${folder}: no framework.json sidecar`);
    fail++;
    continue;
  }

  let meta;
  try {
    meta = JSON.parse(fs.readFileSync(metaPath, 'utf8'));
  } catch (err) {
    console.log(`FAIL ${folder}: invalid JSON in framework.json`);
    fail++;
    continue;
  }

  const consent = meta.consent_basis || 'MISSING';
  const ok = consent && consent !== 'NONE' && consent !== 'MISSING';
  const zipExists = fs.existsSync(zipPath) ? '' : ' [NO ZIP]';
  console.log(`${ok ? 'PASS' : 'FAIL'} ${folder}: consent_basis=${consent}${zipExists}`);
  ok ? pass++ : fail++;
}

console.log(`\nSummary: ${pass} passed, ${fail} failed out of ${packageFolders.length} packages`);
process.exit(fail > 0 ? 1 : 0);
