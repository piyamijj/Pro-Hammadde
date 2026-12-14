// Vercel serverless: USD/TRY ve USD/toman. Çekilemezse null döner (uydurma değer yok).
const SOURCES = [
  async () => {
    const r = await fetch('https://open.er-api.com/v6/latest/USD');
    const j = await r.json();
    if (j.result !== 'success' || !j.rates || !j.rates.TRY) throw new Error('er-api');
    return { usdTry: j.rates.TRY, source: 'open.er-api.com (ExchangeRate-API)', providerUpdated: j.time_last_update_utc };
  },
  async () => {
    const r = await fetch('https://api.frankfurter.dev/v1/latest?base=USD&symbols=TRY');
    const j = await r.json();
    if (!j.rates || !j.rates.TRY) throw new Error('frankfurter');
    return { usdTry: j.rates.TRY, source: 'frankfurter.dev (ECB verisi)', providerUpdated: j.date };
  },
];
async function tgju(){
  const r = await fetch('https://api.tgju.org/v1/market/indicator/summary-table-data/price_dollar_rl',{headers:{'User-Agent':'Mozilla/5.0'}});
  const j = await r.json();
  const row = j.data && j.data[0];
  if(!row) throw new Error('tgju');
  const rial = parseFloat(String(row[3]).replace(/,/g,''));
  if(!(rial>0)) throw new Error('tgju');
  return { usdToman: rial/10, source:'tgju.org (serbest piyasa USD, rial/10)', providerUpdated: row[6] };
}
module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 's-maxage=600, stale-while-revalidate=300');
  let try_ = null, tmn = null;
  for (const s of SOURCES) { try { try_ = await s(); break; } catch (e) {} }
  try { tmn = await tgju(); } catch (e) {}
  res.status(200).json({ ok: !!(try_||tmn), usdTry: try_, usdToman: tmn, fetchedAt: new Date().toISOString() });
};
