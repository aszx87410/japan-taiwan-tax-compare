const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const context = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(__dirname, '..', 'tax-rules.js'), 'utf8'), context);
module.exports = context.window.TaxRules;
