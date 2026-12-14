/* Saf hesap çekirdeği: tarayıcıda window.CalcCore, Node testlerinde module.exports. */
(function (root, factory) {
  var api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.CalcCore = api;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  function num(x) { var n = Number(x); return isFinite(n) ? n : 0; }
  function legalEk(hs) {
    if (hs === 'hdpe') return 200;      // HDPE compound (3901.20)
    if (hs === 'ldpe') return 120;      // LDPE/LLDPE compound (3901.10)
    if (hs === 'flat') return 0;        // düz/virgin/çapak senaryosu
    return null;                        // elle senaryo
  }
  function convertBuy(value, from, to, tomanPerUsd) {
    var v = num(value), r = num(tomanPerUsd);
    if (from === to) return v;
    if (!(r > 0)) return null;
    if (from === 'usd' && to === 'tmn') return v * r / 1000;
    if (from === 'tmn' && to === 'usd') return v * 1000 / r;
    return null;
  }
  function dateOnly(s) {
    if (!s) return null;
    var m = String(s).match(/(\d{4})-(\d{2})-(\d{2})/);
    if (!m) return null;
    return new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
  }
  function surveillance(o) {
    o = o || {};
    var cif = num(o.cif), threshold = num(o.threshold);
    var dutyRate = num(o.dutyRate), vatRate = num(o.vatRate);
    var today = dateOnly(o.today) || new Date();
    today = new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate()));
    var expiry = dateOnly(o.expiry);
    var expired = !!(o.hasDoc && expiry && expiry < today);
    var validDoc = !!(o.hasDoc && !expired);
    var diff = threshold > 0 ? Math.max(0, threshold - cif) : 0;
    var dutyPart = validDoc ? 0 : diff * dutyRate;
    var vatPart = validDoc ? 0 : (diff + dutyPart) * vatRate;
    return {
      validDoc: validDoc, expired: expired, diff: diff,
      dutyPart: dutyPart, vatPart: vatPart,
      costPerInputTon: dutyPart + vatPart
    };
  }
  function recipeOutput(goodTons, kgPerProductTon, usdPerProductTon) {
    var good = Math.max(0, num(goodTons));
    var kg = Math.max(0, num(kgPerProductTon));
    if (kg >= 1000) return { valid: false, out: 0, additiveTons: 0, additiveCost: 0 };
    var out = good / (1 - kg / 1000);
    return {
      valid: true, out: out,
      additiveTons: out * kg / 1000,
      additiveCost: out * num(usdPerProductTon)
    };
  }
  function tomanKgToUsdTon(tomanKg, tomanPerUsd) {
    var r = num(tomanPerUsd);
    return r > 0 ? num(tomanKg) * 1000 / r : null;
  }
  function ageDays(dateText, now) {
    var d = dateOnly(dateText);
    if (!d) return null;
    var n = now ? new Date(now) : new Date();
    var nd = new Date(Date.UTC(n.getUTCFullYear(), n.getUTCMonth(), n.getUTCDate()));
    return Math.round((nd - d) / 86400000);
  }
  function fxErosion(saleUsdPerProductTon, sharePct, officialToman, freeToman) {
    var sale = Math.max(0, num(saleUsdPerProductTon));
    var share = Math.min(100, Math.max(0, num(sharePct))) / 100;
    var official = num(officialToman), free = num(freeToman);
    if (!(free > 0) || !(official > 0)) return null;
    return sale * share * Math.max(0, 1 - official / free);
  }
  // 200 USD/t ek yükü telafi senaryosu. Tüm tasarruflar USD/ton ÜRÜN.
  // Kalemler sırayla uygulanır; çapak/nakliye indiriminin gümrük etkisi de dahildir.
  function compensation(o) {
    o = o || {};
    var Q = Math.max(0, num(o.inputTons));
    var buy = num(o.buyUsdPerInputTon), freight = num(o.freightUsdPerInputTon);
    var dutyRate = num(o.dutyRate), vatRate = num(o.vatRate), ek = Math.max(0, num(o.ekUsdPerInputTon));
    var toll = num(o.tollUsdPerInputTon), other = num(o.otherUsdPerInputTon);
    var kg = Math.max(0, num(o.additiveKgPerProductTon)), addUsd = num(o.additiveUsdPerProductTon);
    var fire = Math.min(95, Math.max(0, num(o.firePct))) / 100;
    var sell = num(o.sellUsdPerProductTon), salesTons = Math.max(0, num(o.salesTons));
    if (!(Q > 0) || !(buy > 0) || !(sell > 0) || kg >= 1000) return { valid: false };
    var scrapDiscount = num(o.scrapDiscountUsdPerInputTon);
    if (o.scrapDiscountUnit === 'tmn') {
      var conv = tomanKgToUsdTon(num(o.scrapDiscountTomanKg), o.freeToman);
      if (conv === null) return { valid: false, reason: 'rate' };
      scrapDiscount = conv;
    }
    function state(s) {
      var cif = s.buy + s.freight;
      var goz = surveillance({ cif: cif, threshold: o.surveillanceThreshold, hasDoc: o.hasSurveillanceDoc, expiry: o.surveillanceExpiry, today: o.today, dutyRate: dutyRate, vatRate: vatRate });
      var rec = recipeOutput(Q * (1 - s.fire), kg, s.addUsd);
      if (!rec.valid || !(rec.out > 0)) return null;
      var perInput = s.buy + s.freight + cif * dutyRate + ek + goz.costPerInputTon + s.toll + other;
      var total = perInput * Q + rec.additiveCost;
      return { out: rec.out, total: total, costT: total / rec.out, gozPer: goz.costPerInputTon };
    }
    var base = { buy: buy, freight: freight, fire: fire, toll: toll, addUsd: addUsd };
    var steps = [
      ['scrap', { buy: Math.max(0, buy - Math.max(0, scrapDiscount)) }],
      ['fire', { fire: Math.min(95, Math.max(0, num(o.newFirePct))) / 100 }],
      ['toll', { toll: Math.max(0, toll - Math.max(0, num(o.tollDiscountUsdPerInputTon))) }],
      ['freight', { freight: Math.max(0, freight - Math.max(0, num(o.freightDiscountUsdPerInputTon))) }],
      ['additive', { addUsd: Math.max(0, addUsd - Math.max(0, num(o.additiveSavingUsdPerProductTon))) }]
    ];
    var cur = Object.assign({}, base), prev = state(cur);
    if (!prev) return { valid: false };
    var baseCostT = prev.costT, baseOut = prev.out, parts = {};
    for (var i = 0; i < steps.length; i++) {
      cur = Object.assign({}, cur, steps[i][1]);
      var st = state(cur);
      if (!st) return { valid: false };
      parts[steps[i][0]] = prev.costT - st.costT;
      prev = st;
    }
    var sellIncrease = Math.max(0, num(o.sellIncreaseUsdPerProductTon));
    var erosionNow = fxErosion(sell, o.fxShareNowPct, o.officialToman, o.freeToman);
    var erosionTarget = fxErosion(sell + sellIncrease, o.fxShareTargetPct, o.officialToman, o.freeToman);
    if (erosionNow === null || erosionTarget === null) return { valid: false, reason: 'rate' };
    parts.sell = sellIncrease;
    parts.fx = erosionNow - erosionTarget;
    var costSaving = baseCostT - prev.costT;
    var totalCompensation = costSaving + sellIncrease + parts.fx;
    var burdenPerProduct = ek * Q / baseOut;
    var covered = Math.min(Math.max(totalCompensation, 0), burdenPerProduct);
    var newMarginT = (sell + sellIncrease) - prev.costT - erosionTarget;
    var baseMarginT = sell - baseCostT - erosionNow;
    return {
      valid: true, parts: parts, costSaving: costSaving,
      totalCompensation: totalCompensation, burdenPerProduct: burdenPerProduct,
      covered: covered, remaining: Math.max(0, burdenPerProduct - covered),
      coveredPct: burdenPerProduct > 0 ? covered / burdenPerProduct * 100 : 100,
      baseCostT: baseCostT, newCostT: prev.costT, baseOut: baseOut, newOut: prev.out,
      erosionNow: erosionNow, erosionTarget: erosionTarget,
      baseMarginT: baseMarginT, newMarginT: newMarginT,
      newSalesTotal: newMarginT * salesTons, salesTons: salesTons,
      scrapDiscountUsdPerInputTon: scrapDiscount
    };
  }
  function arbitrageTons(inputTons, firePct) {
    var input = Math.max(0, num(inputTons));
    var fire = Math.min(95, Math.max(0, num(firePct))) / 100;
    return { input: input, fire: fire, output: input * (1 - fire) };
  }
  return {
    legalEk: legalEk, convertBuy: convertBuy, surveillance: surveillance,
    recipeOutput: recipeOutput, tomanKgToUsdTon: tomanKgToUsdTon,
    ageDays: ageDays, arbitrageTons: arbitrageTons,
    fxErosion: fxErosion, compensation: compensation
  };
});
