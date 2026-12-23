const assert = require('node:assert/strict');
const test = require('node:test');
const { calculateTaiwanTax, calculateJapanTax, PROFILE_ORDER } = require('./rules');

const family = 'married_one_child_age_3';
const amount = (result, key) => result.details.find(row => row.labelKey === 'details.' + key).amount;

test('Taiwan 114 exemptions, standard and salary deductions and first preschool child', () => {
    for (const [profile, exempt, standard, preschool] of [
        ['single', 97000, 131000, 0],
        ['married_no_child', 194000, 262000, 0],
        [family, 291000, 262000, 150000]
    ]) {
        const result = calculateTaiwanTax(1500000, profile);
        assert.equal(amount(result, 'tw_exemptions'), exempt);
        assert.equal(amount(result, 'tw_standard_deduction'), standard);
        assert.equal(amount(result, 'tw_preschool_deduction'), preschool);
        assert.equal(result.meta.basicLivingExtraDeduction, 0);
        assert.equal(result.meta.taxableIncome, 1500000 - exempt - standard - 218000 - preschool);
        assert.equal(amount(calculateTaiwanTax(150000, profile), 'tw_salary_special_deduction'), 150000);
    }
});

test('Taiwan 114 progressive tax agrees with the MOF schedule at each boundary', () => {
    // Add 97,000 + 131,000 + 218,000 back to a single filer’s taxable amount.
    for (const [taxable, tax] of [
        [0, 0], [9, 0], [10, 0], [19, 0], [20, 1], [365192, 18259], [590000, 29500], [590100, 29512],
        [1330000, 118300], [1330100, 118320], [2660000, 384300],
        [2660100, 384330], [4980000, 1080300], [4980100, 1080340]
    ]) {
        assert.equal(calculateTaiwanTax(446000 + taxable).incomeTax, tax, String(taxable));
    }
});

test('Japanese 2025 basic and spouse deductions depend on income after the salary deduction', () => {
    for (const [gross, basic, resident] of [
        [1999999, 950000, 430000], [2004000, 880000, 430000],
        [4751999, 880000, 430000], [4752000, 680000, 430000],
        [6655556, 680000, 430000], [6655557, 630000, 430000],
        [8500000, 630000, 430000], [8500001, 580000, 430000],
        [25450000, 580000, 430000], [25450001, 480000, 430000],
        [25950000, 480000, 430000], [25950001, 320000, 290000],
        [26450000, 320000, 290000], [26450001, 160000, 150000],
        [26950000, 160000, 150000], [26950001, 0, 0]
    ]) {
        const result = calculateJapanTax(gross);
        assert.equal(amount(result, 'jp_basic_deduction'), basic, String(gross));
        assert.equal(amount(result, 'jp_resident_basic_deduction'), resident, String(gross));
        assert.equal(amount(result, 'jp_resident_adjustment'), gross > 26950000 ? 0 : 2500);
    }
    for (const [gross, national, local] of [
        [10950000, 380000, 330000], [10950001, 260000, 220000],
        [11450000, 260000, 220000], [11450001, 130000, 110000],
        [11950000, 130000, 110000], [11950001, 0, 0]
    ]) {
        const result = calculateJapanTax(gross, 'married_no_child');
        assert.equal(amount(result, 'jp_spouse_deduction'), national);
        assert.equal(amount(result, 'jp_resident_spouse_deduction'), local);
    }
    for (const [gross, adjustment] of [[8500000, 0], [8500001, 1], [9999999, 150000], [11000000, 150000]]) {
        assert.equal(amount(calculateJapanTax(gross, family), 'jp_income_adjustment'), adjustment);
    }
});

test('Japanese national tax matches marginal slices and reconstruction tax drops fractions of a yen', () => {
    // Integrate marginal slices independently of the quick deduction constants.
    const bands = [[1950000, 5], [3300000, 10], [6950000, 20], [9000000, 23],
        [18000000, 33], [40000000, 40], [Infinity, 45]];
    for (const gross of [1800000, 3000000, 5500000, 8000000, 12000000, 16000000, 30000000, 50000000]) {
        const result = calculateJapanTax(gross);
        let base = 0;
        let lower = 0;
        for (const [limit, rate] of bands) {
            base += Math.max(0, Math.min(result.meta.taxableIncome, limit) - lower) * rate / 100;
            lower = limit;
        }
        assert.equal(result.baseIncomeTax, base);
        assert.equal(result.incomeTax, Math.floor(base * 1021 / 1000));
    }
});

test('Tokyo single filer at ¥10M includes combined premiums in both taxable bases', () => {
    const result = calculateJapanTax(10000000);
    // Monthly health with levy 41,832, pension 59,475, employment 4,167.
    // Salary income 8,050,000 less premiums 1,265,688 and respective basic deductions.
    assert.equal(amount(result, 'jp_basic_deduction'), 580000);
    assert.equal(result.meta.taxableIncome, 6204000);
    assert.equal(result.meta.residentTaxableIncome, 6354000);
    assert.equal(result.incomeTax, 813300 + 17079);
    assert.equal(result.residentTax, 253100 + 379700 + 5000);
    assert.equal(result.netIncome, 7266133);
});

test('tax, premiums, net, breakdown and annual salary reconcile in all household scenarios', () => {
    for (const profile of PROFILE_ORDER) {
        for (const gross of [0, 1, 250001, 1200000, 2216000, 8500001, 12700000, 40000000]) {
            for (const calculate of [calculateTaiwanTax, calculateJapanTax]) {
                const r = calculate(gross, profile);
                const premiums = r.healthInsurance + (r.childSupport || 0)
                    + r.laborInsurance + r.pensionInsurance + r.employmentInsurance;
                assert.equal(r.totalTax, r.incomeTax + r.residentTax);
                assert.equal(r.totalDeduction, premiums + r.totalTax);
                assert.equal(r.netIncome + r.totalDeduction, gross);
                assert.equal(amount(r, 'net_income'), r.netIncome);
                assert.equal(r.sections.at(-1).rows.at(-1).amount, r.netIncome);
                if (gross === 0) assert.equal(r.totalDeduction, 0);
            }
        }
    }
});

test('zero and minimum tax bases show the correct rate and active bracket', () => {
    for (const [result, key, taxable, rate] of [
        [calculateJapanTax(1200000), 'details.jp_base_income_tax', 0, '0.00%'],
        [calculateJapanTax(1883000), 'details.jp_base_income_tax', 1000, '5.00%'],
        [calculateTaiwanTax(446000), 'details.income_tax', 0, '5.00%']
    ]) {
        const row = result.sections.flatMap(section => section.rows).find(r => r.labelKey === key);
        assert.equal(result.meta.taxableIncome, taxable);
        assert.ok(row.formula.includes(rate));
        const active = row.bracketTable.rows.filter(r => r.active);
        assert.equal(active.length, rate === '0.00%' ? 0 : 1);
        if (active.length) assert.equal(active[0].cells[1], rate);
    }
});
