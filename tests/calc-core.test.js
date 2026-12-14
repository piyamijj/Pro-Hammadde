'use strict';
const assert = require('assert');
const C = require('../calc-core.js');
const near = (a, b, eps = 1e-9) => assert.ok(Math.abs(a - b) < eps, `${a} != ${b}`);

// Ek yük mamule göredir; gözetim belgesi HDPE 200'ü 120 yapmaz.
assert.strictEqual(C.legalEk('hdpe'), 200);
assert.strictEqual(C.legalEk('ldpe'), 120);
assert.strictEqual(C.legalEk('flat'), 0);
assert.strictEqual(C.legalEk('own'), null);

// Para birimi dönüşümü canlı kurla ve geri dönüşte korunur.
near(C.convertBuy(816, 'usd', 'tmn', 287750), 234804);
near(C.convertBuy(234804, 'tmn', 'usd', 287750), 816);
assert.strictEqual(C.convertBuy(816, 'usd', 'tmn', 0), null);

// CIF 600, gözetim kıymeti 1000: fark 400; gümrük %6,5=26;
// indirilemeyen KDV varsayımı (400+26)*%20=85,2; toplam 111,2 USD/t girdi.
let g = C.surveillance({ cif: 600, threshold: 1000, hasDoc: false, dutyRate: 0.065, vatRate: 0.20 });
near(g.diff, 400); near(g.dutyPart, 26); near(g.vatPart, 85.2); near(g.costPerInputTon, 111.2);
g = C.surveillance({ cif: 600, threshold: 1000, hasDoc: true, expiry: '2027-06-13', today: '2026-12-13', dutyRate: 0.065, vatRate: 0.20 });
assert.strictEqual(g.validDoc, true); near(g.costPerInputTon, 0);
g = C.surveillance({ cif: 600, threshold: 1000, hasDoc: true, expiry: '2026-12-12', today: '2026-12-13', dutyRate: 0.065, vatRate: 0.20 });
assert.strictEqual(g.expired, true); assert.strictEqual(g.validDoc, false); near(g.costPerInputTon, 111.2);

// Katkı kg/ton ÜRÜN: 22,08 t iyi malzeme + 12 kg/t ürün => out=22,08/0,988.
let r = C.recipeOutput(22.08, 12, 54);
near(r.out, 22.348178137651822, 1e-12);
near(r.additiveTons, r.out * 0.012, 1e-12);
near(r.additiveCost, r.out * 54, 1e-9);
assert.strictEqual(C.recipeOutput(10, 1000, 1).valid, false);

// İran liste değeri canlı serbest kurla.
near(C.tomanKgToUsdTon(248000, 287750), 861.8592528236317, 1e-9);

// Arbitraj: 24 t girdi %8 fireyle 24 t ürün değildir.
let t = C.arbitrageTons(24, 8);
near(t.output, 22.08);
assert.strictEqual(C.ageDays('2026-12-04', '2026-12-13T12:00:00Z'), 9);

// Döviz erimesi: 750 * %25 * (1 - 200723/287750) ≈ 56,7 USD/t ürün.
near(C.fxErosion(750, 25, 200723, 287750), 56.707, 0.01);
near(C.fxErosion(750, 10, 200723, 287750), 22.683, 0.01);
assert.strictEqual(C.fxErosion(750, 25, 200723, 0), null);

// Telafi senaryosu: varsayılan kaldıraçlar toplamı ve kalan yük tutarlı olmalı.
let cmp = C.compensation({
  inputTons: 24, buyUsdPerInputTon: 292, freightUsdPerInputTon: 110,
  dutyRate: 0.065, vatRate: 0.20, ekUsdPerInputTon: 200,
  tollUsdPerInputTon: 130, otherUsdPerInputTon: 40,
  additiveKgPerProductTon: 12, additiveUsdPerProductTon: 54,
  firePct: 8, sellUsdPerProductTon: 750, salesTons: 24,
  scrapDiscountUnit: 'tmn', scrapDiscountTomanKg: 10000, freeToman: 287750,
  newFirePct: 5, tollDiscountUsdPerInputTon: 20, freightDiscountUsdPerInputTon: 30,
  additiveSavingUsdPerProductTon: 10, sellIncreaseUsdPerProductTon: 50,
  fxShareNowPct: 25, fxShareTargetPct: 10, officialToman: 200723
});
assert.strictEqual(cmp.valid, true);
near(cmp.scrapDiscountUsdPerInputTon, 34.755, 0.01);
assert.ok(cmp.parts.scrap > 35 && cmp.parts.scrap < 45, 'çapak tasarrufu: ' + cmp.parts.scrap);
assert.ok(cmp.parts.fire > 0 && cmp.parts.toll > 0 && cmp.parts.freight > 0);
near(cmp.parts.additive, 10);
near(cmp.parts.sell, 50);
assert.ok(cmp.parts.fx > 25 && cmp.parts.fx < 40, 'döviz kazancı: ' + cmp.parts.fx);
near(cmp.totalCompensation, cmp.costSaving + cmp.parts.sell + cmp.parts.fx, 1e-9);
near(cmp.newMarginT - cmp.baseMarginT, cmp.totalCompensation, 1e-9);
near(cmp.covered + cmp.remaining, cmp.burdenPerProduct, 1e-9);
assert.ok(cmp.burdenPerProduct > 200, 'ek yük ürün tonuna çevrilince 200 üstü: ' + cmp.burdenPerProduct);
near(cmp.newSalesTotal, cmp.newMarginT * 24, 1e-9);
// Boş alış/satışta sahte sonuç yok.
assert.strictEqual(C.compensation({ inputTons: 24, buyUsdPerInputTon: 0, sellUsdPerProductTon: 750 }).valid, false);
assert.strictEqual(C.compensation({ inputTons: 24, buyUsdPerInputTon: 292, sellUsdPerProductTon: 0 }).valid, false);

console.log('calc-core: tüm testler geçti');
