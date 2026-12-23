const assert = require('node:assert/strict');
const test = require('node:test');
const { calculateTaiwanTax, calculateJapanTax } = require('./rules');

// BLI 115, 30-day employee columns. Insured pay, labor and employment.
// https://www.bli.gov.tw/Files/25696 (combined), https://www.bli.gov.tw/Files/25690 (employment)
const labor = [
    [11100, 255, 22],
    [12540, 288, 25],
    [13500, 311, 27],
    [15840, 364, 32],
    [16500, 380, 33],
    [17280, 397, 35],
    [17880, 411, 36],
    [19047, 438, 38],
    [20008, 460, 40],
    [21009, 483, 42],
    [22000, 506, 44],
    [23100, 531, 46],
    [24000, 552, 48],
    [25250, 581, 51],
    [26400, 607, 53],
    [27600, 635, 55],
    [28590, 658, 57],
    [29500, 679, 59],
    [30300, 697, 61],
    [31800, 731, 64],
    [33300, 766, 67],
    [34800, 800, 70],
    [36300, 835, 73],
    [38200, 879, 76],
    [40100, 922, 80],
    [42000, 966, 84],
    [43900, 1010, 88],
    [45800, 1053, 92]
];

// NHIA 115, https://www.nhi.gov.tw/ch/cp-19421-f9533-2569-1.html
const nhi = [
    29500, 30300, 31800, 33300, 34800, 36300, 38200, 40100, 42000, 43900,
    45800, 48200, 50600, 53000, 55400, 57800, 60800, 63800, 66800, 69800,
    72800, 76500, 80200, 83900, 87600, 92100, 96600, 101100, 105600, 110100,
    115500, 120900, 126300, 131700, 137100, 142500, 147900, 150000, 156400, 162800,
    169200, 175600, 182000, 189500, 197000, 204500, 212000, 219500, 228200, 236900,
    245600, 254300, 263000, 273000, 283000, 293000, 303000, 313000
];

// https://www.kyoukaikenpo.or.jp/assets/R8_13tokyo.pdf
// Lower limit in this scenario, standard pay, employee health, combined
// health and support, pension. Use the table's split amounts before rounding.
const tokyo = [
    [88000, 88000, 4334, 4435, 8052],
    [93000, 98000, 4826, 4939, 8967],
    [101000, 104000, 5122, 5242, 9516],
    [107000, 110000, 5417, 5544, 10065],
    [114000, 118000, 5811, 5947, 10797],
    [122000, 126000, 6205, 6350, 11529],
    [130000, 134000, 6599, 6754, 12261],
    [138000, 142000, 6993, 7157, 12993],
    [146000, 150000, 7387, 7560, 13725],
    [155000, 160000, 7880, 8064, 14640],
    [165000, 170000, 8372, 8568, 15555],
    [175000, 180000, 8865, 9072, 16470],
    [185000, 190000, 9357, 9576, 17385],
    [195000, 200000, 9850, 10080, 18300],
    [210000, 220000, 10835, 11088, 20130],
    [230000, 240000, 11820, 12096, 21960],
    [250000, 260000, 12805, 13104, 23790],
    [270000, 280000, 13790, 14112, 25620],
    [290000, 300000, 14775, 15120, 27450],
    [310000, 320000, 15760, 16128, 29280],
    [330000, 340000, 16745, 17136, 31110],
    [350000, 360000, 17730, 18144, 32940],
    [370000, 380000, 18715, 19152, 34770],
    [395000, 410000, 20192, 20664, 37515],
    [425000, 440000, 21670, 22176, 40260],
    [455000, 470000, 23147, 23688, 43005],
    [485000, 500000, 24625, 25200, 45750],
    [515000, 530000, 26102, 26712, 48495],
    [545000, 560000, 27580, 28224, 51240],
    [575000, 590000, 29057, 29736, 53985],
    [605000, 620000, 30535, 31248, 56730],
    [635000, 650000, 32012, 32760, 59475],
    [665000, 680000, 33490, 34272, 59475],
    [695000, 710000, 34967, 35784, 59475],
    [730000, 750000, 36937, 37800, 59475],
    [770000, 790000, 38907, 39816, 59475],
    [810000, 830000, 40877, 41832, 59475],
    [855000, 880000, 43340, 44352, 59475],
    [905000, 930000, 45802, 46872, 59475],
    [955000, 980000, 48265, 49392, 59475],
    [1005000, 1030000, 50727, 51912, 59475],
    [1055000, 1090000, 53682, 54936, 59475],
    [1115000, 1150000, 56637, 57960, 59475],
    [1175000, 1210000, 59592, 60984, 59475],
    [1235000, 1270000, 62547, 64008, 59475],
    [1295000, 1330000, 65502, 67032, 59475],
    [1355000, 1390000, 68457, 70056, 59475]
];

test('all Taiwan labor and employment employee shares match the full-month tables', () => {
    let previous = 0;
    for (const [base, laborFee, employmentFee] of labor) {
        for (const gross of [previous * 12 + 1, base * 12]) {
            const result = calculateTaiwanTax(gross);
            assert.equal(result.meta.laborBase, base, String(gross));
            assert.equal(result.laborInsurance, laborFee * 12, String(base));
            assert.equal(result.employmentInsurance, employmentFee * 12, String(base));
        }
        previous = base;
    }
    assert.equal(calculateTaiwanTax(45800 * 12 + 1).meta.laborBase, 45800);
});

test('Taiwan NHI uses all 58 grades and rounds the employee share monthly', () => {
    let previous = 0;
    for (const base of nhi) {
        for (const gross of [previous * 12 + 1, base * 12]) {
            const result = calculateTaiwanTax(gross);
            assert.equal(result.meta.healthBase, base);
            assert.equal(result.healthInsurance, Math.floor((base * 1551 + 50000) / 100000) * 12);
        }
        previous = base;
    }
    assert.equal(calculateTaiwanTax(313000 * 12 + 1).meta.healthBase, 313000);
});

test('Tokyo health, support and pension match all covered table rows at both ends', () => {
    const below = calculateJapanTax(88000 * 12 - 1);
    assert.equal(below.healthWithSupport + below.pensionInsurance, 0);
    assert.ok(below.employmentInsurance > 0);
    for (const [i, [from, standard, health, combined, pension]] of tokyo.entries()) {
        const last = (tokyo[i + 1]?.[0] || 5000000) * 12 - 1;
        for (const gross of [from * 12, last]) {
            const result = calculateJapanTax(gross);
            assert.equal(result.meta.healthStandardMonthly, standard, String(gross));
            assert.equal(result.meta.pensionStandardMonthly, Math.min(standard, 650000));
            assert.equal(result.healthInsurance, health * 12);
            assert.equal(result.healthWithSupport, combined * 12);
            assert.equal(result.childSupport, (combined - health) * 12);
            assert.equal(result.pensionInsurance, pension * 12);
        }
    }
});

test('employment withholding rounds each monthly payment, including extra yen', () => {
    // At 200,100 yen the employee share is exactly 1,000.50 yen.
    for (const extra of [0, 1, 5, 11, 12]) {
        assert.equal(calculateJapanTax(200100 * 12 + extra).employmentInsurance, 12000 + extra);
    }
});
