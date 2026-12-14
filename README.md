# Pro-Hammadde

Plastik çapak/granül ithalat, fason ve kompaund hesaplayıcısı (statik site + Vercel serverless API).

- `index.html` ana hesaplayıcı (kur, katkı, fason, satış tonu, gözetim, 200 USD ek yük senaryosu, PDF, TR/FA).
- `cins.js` + `data/cins.json`: cins bazılı sayfalar (PP, HDPE, LDPE, LLDPE, Film, ABS, PS/HIPS, PVC, PET): virgin, hazır kompaund, çapak, Türkiye fiyatları, iki yol karşılaştırması, püf noktaları.
- `data/iran-prices.json`: önceki İran fiyat listesi (ana hesaplayıcıdaki tablo).
- `api/rates.js`, `api/prices.js`: kur ve Türkiye virgin referans fiyatı.

Veri kuralı: bulunamayan veri uydurulmaz, "veri yok" gösterilir ve elle girilir. Her fiyatın tarihi ve kanagı satırda yızılır. 200 USD ek yük ve %6,5 gümrük doğrulanmamış varsayımıdır; gümürk mýşavirine GTİP ile teyit ettirin.
