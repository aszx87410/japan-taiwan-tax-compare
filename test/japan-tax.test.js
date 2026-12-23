const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

const context = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(__dirname, '..', 'tax-rules.js'), 'utf8'), context);
const { calculateJapanTax } = context.window.TaxRules;
const family = 'married_one_child_age_3';

test('2025 salary income follows Income Tax Act Appendix 5 at bracket boundaries', () => {
    // Gross salary and income after the standard salary deduction, in yen.
    for (const [gross, expected] of [
        [0, 0], [650999, 0], [651000, 1000],
        [1899999, 1249999], [1900000, 1250000], [1903999, 1250000], [1904000, 1252800],
        [3599999, 2437200], [3600000, 2440000], [3603999, 2440000], [3604000, 2443200],
        [6599999, 4836800], [6600000, 4840000], [8500000, 6550000], [10000000, 8050000]
    ]) {
        const result = calculateJapanTax(gross);
        assert.equal(result.meta.salaryIncome, expected, String(gross));
        const row = result.sections[0].rows.find(r => r.labelKey === 'details.jp_salary_deduction');
        assert.equal(row.amount, gross - expected);
        assert.equal(row.bracketTable.rows.filter(r => r.active).length, 1);
    }
    assert.equal(calculateJapanTax(10000000, family).meta.salaryIncome, 7900000);
});

test('Tokyo family levy uses the salary table, then the cap, then two separate truncations', () => {
    // 2026 resident tax on 2025 earnings. Each row covers a 4,000 yen salary band.
    // Gross lower bound, Appendix 5 income, capped Tokyo and ward shares after truncation.
    for (const [from, salary, tokyo, ward] of [
        [2212000, 1468400,    0,     0],
        [2216000, 1471200,  400,   700],
        [2220000, 1474000, 1600,  2400],
        [2224000, 1476800, 2700,  4000],
        [2228000, 1479600, 3800,  5700],
        [2232000, 1482400, 4900,  7400],
        [2236000, 1485200, 6000,  9100],
        [2240000, 1488000, 7200, 10800],
        [2244000, 1490800, 8300, 12400]
    ]) {
        for (let gross = from; gross < from + 4000; gross += 100) {
            const result = calculateJapanTax(gross, family);
            assert.equal(result.meta.salaryIncome, salary, String(gross));
            assert.equal(result.residentTax, tokyo + ward + 5000, String(gross));
        }
    }
});

test('resident tax handles full exemption, small excesses and uncapped income', () => {
    assert.equal(calculateJapanTax(2059999, family).residentTax, 0);
    assert.equal(calculateJapanTax(2060000, family).residentTax, 5000);
    assert.equal(calculateJapanTax(1770100, 'married_no_child').residentTax, 5000);
    // 113,800 less 2,500 in adjustment gives 44,520 and 66,780 before truncation.
    assert.equal(calculateJapanTax(3004000).residentTax, 44500 + 66700 + 5000);
});

test('Tokyo health insurance rounds the payroll share monthly, with half yen down', () => {
    // Standard monthly remuneration and payroll deduction from the Tokyo 2026 table.
    for (const [standard, premium] of [
        [88000, 4334], [98000, 4826], [1030000, 50727], [1090000, 53682], [1390000, 68457]
    ]) {
        assert.equal(calculateJapanTax(standard * 12).healthInsurance, premium * 12, String(standard));
    }
    assert.equal(calculateJapanTax(88000 * 12 - 1).healthInsurance, 0);
    assert.equal(calculateJapanTax(12700000).healthInsurance, 644184);
});
