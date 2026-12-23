const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');
const TaxRules = require('./rules');
const dictionary = require('../translations.json');

function ui(locale) {
    const fields = {};
    const context = vm.createContext({
        window: { TaxRules, APP_LOCALE: locale },
        document: {
            getElementById(id) {
                return fields[id] ??= {
                    addEventListener(type, callback) { this[type] = callback; }
                };
            },
            addEventListener() {},
            querySelector() { return null; }
        },
        dictionary,
        fetch: async () => ({ json: async () => ({ rates: { TWD: 0.22 } }) })
    });
    const run = code => vm.runInContext(code, context);
    run(fs.readFileSync(path.join(__dirname, '..', 'script.js'), 'utf8'));
    run('translations = dictionary; EXCHANGE_RATE = 0.20371; bindEvents()');
    return { fields, run };
}

for (const locale of Object.keys(dictionary)) {
    test(locale + ' preserves the salary entered across conversions, profile and rate changes', async () => {
        const { fields, run } = ui(locale);
        const scale = locale === 'en' ? 1 : 10000;
        // ¥2,216,000 -> NT$451,421 -> ¥2,215,998 would drop one Appendix 5 band.
        fields['jpy-income'].value = String(2216000 / scale);
        fields['jpy-income'].input();
        run("currentProfileId = 'married_one_child_age_3'; calculateAndDisplay()");
        assert.equal(run('latestTaxResults.japan.totalIncome'), 2216000);
        assert.equal(run('latestTaxResults.japan.residentTax'), 6100);
        assert.equal(fields['twd-income'].value, String(Math.round(2216000 * 0.20371) / scale));
        assert.equal(run('summaryRowsForTaxInfo(latestTaxResults.japan)[3].amount'),
            run('latestTaxResults.japan.healthWithSupport'));
        run("comparisonCurrency = 'native'; calculateAndDisplay()");
        const row = run('buildComparisonSharePayload().rows[1].cells');
        assert.equal(row[2], '¥6,100');
        assert.equal(row[3], dictionary[locale].results.not_applicable);
        run("comparisonCurrency = 'JPY'; calculateAndDisplay()");
        assert.equal(run('buildComparisonSharePayload().rows[1].cells[3]'), '¥6,100');

        fields['twd-income'].value = String(300001 / scale);
        fields['twd-income'].input();
        await run('fetchExchangeRate()');
        assert.equal(run('latestTaxResults.taiwan.totalIncome'), 300001);
        assert.equal(run('latestTaxResults.japan.totalIncome'), Math.round(300001 / 0.22));
        assert.equal(run('usingDefaultRate'), false);
    });
}

test('each official source and calculation row has a translation in every language', () => {
    const keys = new Set(TaxRules.SOURCES.map(item => item.labelKey));
    for (const calculate of [TaxRules.calculateTaiwanTax, TaxRules.calculateJapanTax]) {
        for (const gross of [0, 2216000, 10000000]) {
            for (const section of calculate(gross, 'married_one_child_age_3').sections) {
                keys.add(section.titleKey).add(section.introKey);
                for (const row of section.rows) {
                    keys.add(row.labelKey);
                    if (row.noteKey) keys.add(row.noteKey);
                    if (row.bracketTable) keys.add(row.bracketTable.titleKey);
                }
            }
        }
    }
    for (const [locale, text] of Object.entries(dictionary)) {
        for (const key of keys) {
            assert.ok(key.split('.').reduce((o, k) => o?.[k], text), locale + ' ' + key);
        }
    }
});

test('half a yen at a salary boundary and half a basis point round consistently', () => {
    for (const locale of Object.keys(dictionary)) {
        const { fields, run } = ui(locale);
        fields['jpy-income'].value = locale === 'en' ? '5,131,999.5' : '513.19995';
        fields['jpy-income'].input();
        assert.equal(run('latestTaxResults.japan.totalIncome'), 5132000);
        assert.equal(run('latestTaxResults.japan.incomeTax'), 126093);
        fields['twd-income'].value = locale === 'en' ? '720000' : '72';
        fields['twd-income'].input();
        assert.equal(run('formatRate(12636, 720000)'), '1.76%');
        assert.equal(run('percentage(12636, 720000)'), 1.76);
        assert.equal(run('buildSummarySharePayload("taiwan").rows[3].cells[2]'), '1.76%');
    }
});

test('FX refresh also updates an open calculation and share preview', async () => {
    const { fields, run } = ui('en');
    fields['jpy-income'].value = '10000000';
    run(`
        document.getElementById('calculation-modal').open = true;
        document.getElementById('calculation-modal').dataset = { country: 'taiwan' };
        document.getElementById('share-modal').open = true;
        document.getElementById('share-modal').dataset = { target: 'comparison' };
        let refreshedIncome, refreshedTitle, closed;
        openCalculationModal = country => { refreshedIncome = latestTaxResults[country].totalIncome; };
        openShareModal = target => { refreshedTitle = target + shareSubtitle(); };
        document.getElementById('bracket-modal').close = () => { closed = 'bracket-modal'; };
    `);
    assert.ok(run('shareSubtitle()').includes(dictionary.en.main.default_rate));
    await run('fetchExchangeRate()');
    assert.equal(run('refreshedIncome'), 2200000);
    assert.equal(run('closed'), 'bracket-modal');
    assert.equal(run('refreshedTitle'), 'comparison' + run('shareSubtitle()'));
    assert.ok(!run('refreshedTitle').includes(dictionary.en.main.default_rate));
});
