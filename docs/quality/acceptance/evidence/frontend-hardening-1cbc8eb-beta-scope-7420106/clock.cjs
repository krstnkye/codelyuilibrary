const fs = require('node:fs');
Date.now = () => Number(fs.readFileSync(process.env.QA_CLOCK_FILE, 'utf8'));
