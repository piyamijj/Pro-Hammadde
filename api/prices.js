// b2bPolymers.com herkese açık, göstergesel Türkiye fiyat tablosunu (USD/MT, KDV hariç) okur.
// Ayrıştırılamazsa uydurma yok: ok:false döner.
const URL_ = 'https://b2bpolymers.com/fiyatlar.html';
module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 's-maxage=21600, stale-while-revalidate=3600');
  try {
    const r = await fetch(URL_, { headers: { 'User-Agent': 'Mozilla/5.0' } });
    let t = (await r.text()).replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;?/g, ' ').replace(/\s+/g, ' ');
    const names = ['LDPE', 'LLDPE', 'HDPE', 'PPH', 'PPC', 'PPR', 'GPPS', 'HIPS', 'ABS'];
    const m = t.match(/(\d\d\.\d{4}) b2bPolymers\.com ((?:[\d,]+-[\d,]+ ?){9})/);
    const d = t.match(/(\d\d\.\d\d\.\d{4}) ~ LDPE/);
    if (!m) throw new Error('parse');
    const vals = m[2].trim().split(/ +/);
    if (vals.length !== 9) throw new Error('parse');
    const prices = {};
    names.forEach((n, i) => { const [lo, hi] = vals[i].split('-').map(x => parseFloat(x.replace(/,/g, ''))); prices[n] = { low: lo, high: hi, mid: (lo + hi) / 2 }; });
    res.status(200).json({ ok: true, month: m[1], spotDate: d ? d[1] : null, unit: 'USD/ton, KDV hariç, aylık ortalama, göstergesel', grade: 'virgin', source: 'b2bPolymers.com', url: 'https://b2bpolymers.com/fiyatlar.html', prices, fetchedAt: new Date().toISOString() });
  } catch (e) {
    res.status(200).json({ ok: false, error: 'Veri yok: b2bPolymers tablosu okunamadı.', source: 'b2bPolymers.com', url: URL_, fetchedAt: new Date().toISOString() });
  }
};
