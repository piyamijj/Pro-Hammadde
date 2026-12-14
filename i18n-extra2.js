/* Satış senaryoları ve İran listesi için ek FA çevirileri (i18n-extra.js'in yanında çalışır). */
(function(){
if((function(){try{return localStorage.getItem('lang')}catch(e){return null}})()!=='fa')return;
var FA={
'PE/PP için 200/120 USD ek yük kararı doğrulanamadı; yalnızca PET reçinesi (GTİP 3907.61) için 120 USD/ton korunma önlemi bulundu (RG 11.07.2026, yürürlük 19.07.2026, İran kontenjan listesinde). Bu tutarlar ve gümrük %6,5 doğrulanmamış varsayımdır, elle değiştirilebilir; gümrük müşavirine GTİP ile teyit ettirin, kesin vergi gibi okumayın. ':'برای PE/PP تصمیم ۲۰۰/۱۲۰ دلار تأیید نشد؛ فقط برای رزین PET (3907.61) اقدام حمایتی ۱۲۰ دلار/تن یافت شد (RG 11.07.2026؛ اجرا 19.07.2026). این مبالغ و عوارض ۶٫۵٪ فرض تأییدنشده‌اند، قابل تغییر دستی‌اند؛ با مشاور گمرکی بر اساس GTİP تأیید کنید و آن را مالیات قطعی نگیرید. ',
'Türkiye satış senaryoları (ürettiğiniz kompaund)':'سناریوهای فروش در ترکیه (کامپاند تولیدی شما)',
'Oranlar tahmini':'نسبت‌ها تخمینی',
'Virgin referans fiyat (USD/ton)':'قیمت مرجع نو (دلار/تن)',
'Kötü senaryo (virgin %)':'سناریوی بد (٪ نو)',
'Orta senaryo (virgin %)':'سناریوی متوسط (٪ نو)',
'İyi senaryo (virgin %)':'سناریوی خوب (٪ نو)',
'Hedef satış (virgin %)':'فروش هدف (٪ نو)',
'Katkı sonrası maliyet (USD/ton)':'هزینه پس از افزودنی (دلار/تن)',
'Kâr / ton':'سود / تن',
'Marj (satış üzerinden)':'حاشیه (از فروش)',
'Toplam kâr (':'کل سود (',
'Başabaş':'سربه‌سر',
'virgin referansın':'مرجع نو',
'Orta senaryoda bile zarar; alış fiyatını, fason veya katkıyı gözden geçirin.':'حتی در سناریوی متوسط زیان؛ قیمت خرید، هزینه قراردادی یا افزودنی را بازبینی کنید.',
'Kullanım alanına göre hedef satış aralığı (virgin referansa göre)':'بازه فروش هدف بر اساس کاربرد (نسبت به مرجع نو)',
'Kullanım alanı':'کاربرد',
'Virgin ref.':'مرجع نو',
'Ne kaynaklı, ne tahmini:':'چه چیز منبع‌دار و چه چیز تخمینی است:',
'Virgin referans fiyat b2bPolymers\'tan (kaynaklı, ay ortalaması, göstergesel). Kötü/orta/iyi yüzdeleri':'قیمت مرجع نو از b2bPolymers است (منبع‌دار، میانگین ماه، شاخص). درصدهای بد/متوسط/خوب',
'benim sektör varsayımım':'فرض صنعتی من هستند',
'; Türkiye\'de geri dönüşüm veya kompaund satış fiyatı için açık, güvenilir bir kaynak bulunamadı. Gerçek alıcı teklifiyle değiştirin. Maliyet yukarıdaki hesaplamadan gelir (katkı, fason, gümrük dahil).':'؛ منبع عمومی معتبر برای قیمت فروش بازیافتی/کامپاند در ترکیه پیدا نشد. با پیشنهاد واقعی خریدار تغییر دهید. هزینه از محاسبه بالا می‌آید (افزودنی، قراردادی، گمرک).',
'Satış senaryoları (oranlar tahmini; virgin referans b2bPolymers)':'سناریوهای فروش (نسبت‌ها تخمینی؛ مرجع نو b2bPolymers)',
'Tarih':'تاریخ',
'IME işlem fiyatı (kapanış)':'قیمت معامله IME (پایانی)',
'Geri dönüşüm granül (perakende)':'گرانول بازیافتی (خرده‌فروشی)',
'IME işlem':'معامله IME',
'geri dönüşüm':'بازیافتی',
'Veri yok':'داده‌ای نیست'
};
var keys=Object.keys(FA).sort(function(a,b){return b.length-a.length});
function tx(s){if(!s)return s;var o=s;for(var i=0;i<keys.length;i++){if(o.indexOf(keys[i])>-1)o=o.split(keys[i]).join(FA[keys[i]]);}return o;}
var EX={'Tür':'نوع','Renk':'رنگ','KDV':'ارزش افزوده','Kötü':'بد','İyi':'خوب','Orta':'متوسط'};
function walk(n){
 if(n.nodeType===3){var p=n.parentNode&&n.parentNode.nodeName;if(p==='SCRIPT'||p==='STYLE')return;var t=EX[n.nodeValue.trim()]||tx(n.nodeValue);if(t!==n.nodeValue)n.nodeValue=t;return;}
 if(n.nodeType!==1||n.nodeName==='SCRIPT'||n.nodeName==='STYLE')return;
 for(var c=n.firstChild;c;c=c.nextSibling)walk(c);
}
function go(){walk(document.body);var busy=false;new MutationObserver(function(ms){if(busy)return;busy=true;ms.forEach(function(m){if(m.type==='characterData')walk(m.target);m.addedNodes.forEach(walk);});busy=false;}).observe(document.body,{childList:true,characterData:true,subtree:true});}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
})();
