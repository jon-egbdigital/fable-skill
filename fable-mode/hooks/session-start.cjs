#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');

// On any failure, emit an empty result and exit 0 — a broken hook must
// never block the user's session.
try {
  const contractPath = path.join(__dirname, '..', 'contract', 'CORE.md');
  const contract = fs.readFileSync(contractPath, 'utf8');
  process.stdout.write(
    JSON.stringify({
      hookSpecificOutput: {
        hookEventName: 'SessionStart',
        additionalContext: contract,
      },
    })
  );
} catch (err) {
  process.stdout.write('{}');
}
process.exit(0);
