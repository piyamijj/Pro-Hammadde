/* Hammadde Pro – cins bazlı sayfalar (PP, HDPE, LDPE, LLDPE, Film, ABS, PS/HIPS, PVC, PET).
   Veri: data/cins.json (kaynak+tarihli). Elle girişler cihazda (localStorage) saklanır. Hesap, ana hesaplayıcıdan bağımsızdır. */
(function(){
'use strict';
var FA=false;try{FA=localStorage.getItem('lang')==='fa';}catch(e){}
var $=function(id){return document.getElementById(id);};
var f=function(n,d){d=d||0;return isFinite(n)&&n!==null?Number(n).toLocaleString('tr-TR',{minimumFractionDigits:d,maximumFractionDigits:d}):'–';};
var usd=function(n,d){return n===null||!isFinite(n)?'–':(n<0?'-$':'$')+f(Math.abs(n),d||0);};
var T={
home:['Hesaplayıcı','ماشین‌حساب'],
s1:['1) VİRGİN – İran borsa ve serbest piyasa','۱) ویرجین – بورس و بازار آزاد ایران'],
s2:['2) HAZIR KOMPAUND – İran','۲) کامپاند آماده – ایران'],
s3:['3) ÇAPAK (hurda / regrind) – İran','۳) ضایعات (خرده/آسیاب‌شده) – ایران'],
s4:['4) TÜRKİYE SATIŞ FİYATLARI','۴) قیمت‌های فروش در ترکیه'],
s5:['5) İKİ YOL KARŞILAŞTIRMASI','۵) مقایسه دو مسیر'],
s6:['6) PÜF NOKTALARI','۶) نکات کاربردی'],
serbest:['Serbest (doğrudan)','آزاد (مستقیم)'],borsa:['Borsa (ortak üzerinden)','بورس (از طریق شریک)'],
grade:['Kalite','گرید'],producer:['Üretici','تولیدکننده'],market:['Piyasa','بازار'],date:['Tarih','تاریخ'],tmn:['Toman/kg','تومان/کیلو'],usdt:['USD/ton','دلار/تن'],use:['Ne basılır / nereye gider','کاربرد'],
nodata:['veri yok','داده‌ای نیست'],manual:['elle (USD/ton)','دستی (دلار/تن)'],fresh:['Güncel','به‌روز'],mid:['Orta','متوسط'],old:['Eski','قدیمی'],est:['Tahmini','تخمینی'],
natural:['natürel','طبیعی'],beyaz:['beyaz','سفید'],siyah:['siyah','مشکی'],gri:['gri','طوسی'],mavi:['mavi','آبی'],sari:['sarı','زرد'],yesil:['yeşil','سبز'],kirmizi:['kırmızı','قرمز'],karisik:['karışık','مخلوط'],
std:['Natürel standart fiyat (serbest piyasa medyanı)','قیمت استاندارد طبیعی (میانه بازار آزاد)'],range:['satıcı aralığı','بازه فروشندگان'],
deal:['Anlaşmalı / pazarlık fiyatı (USD/ton) – elle','قیمت توافقی / چانه‌زنی (دلار/تن) – دستی'],
dealnote:['Geçmiş referans: 2 ay önce yaklaşık 267 USD/ton natürel (yalnızca not, GÜNCEL DEĞİL).','مرجع گذشته: حدود ۲ ماه پیش تقریباً ۲۶۷ دلار/تن طبیعی (فقط یادداشت، به‌روز نیست).'],
cmpnote:['Borsa fiyatı Türk vatandaşı için doğrudan alınamaz; İranlı ortak çeker. Yalnız serbest piyasayı kendiniz alabilirsiniz. Borsa baz fiyatı ihracat fiyatı değildir.','قیمت بورس را شهروند ترکیه مستقیم نمی‌تواند بخرد؛ شریک ایرانی می‌خرد. فقط بازار آزاد را خودتان می‌توانید بخرید. قیمت پایه بورس قیمت صادراتی نیست.'],
tr_virgin:['Virgin (referans)','ویرجین (مرجع)'],tr_unit:['TL/kg ise USD/ton’a canlı kurla çevrilir; KDV hariç varsayın, kaynakta KDV belirtilmemişse not düşülür.','اگر لیر/کیلو باشد با نرخ زنده به دلار/تن تبدیل می‌شود؛ بدون مالیات فرض کنید.'],
colorrow:['Renk','رنگ'],sub:['Tip','نوع'],a_buy:['Yol A alış (kompaund)','مسیر A خرید (کامپاند)'],b_scrap:['Yol B çapak','مسیر B ضایعات'],trsale:['TR satış','فروش ترکیه'],
pa:['Yol A','مسیر A'],pb:['Yol B','مسیر B'],profA:['A kâr/ton','A سود/تن'],profB:['B kâr/ton','B سود/تن'],mA:['A marj','A حاشیه'],mB:['B marj','B حاشیه'],best:['Kazançlı yol','مسیر سودآور'],batch:['Parti kârı','سود محموله'],warn:['Uyarı','هشدار'],
none:['Kazanç yok','بدون سود'],low:['Düşük marj (<%10)','حاشیه کم (<۱۰٪)'],missing:['Eksik veri','داده ناقص'],
pdf:['Bu sayfayı PDF indir','دانلود PDF این صفحه'],
};
var COL=[['natural','natürel'],['beyaz','beyaz'],['siyah','siyah'],['gri','gri'],['mavi','mavi'],['sari','sarı'],['yesil','yeşil'],['kirmizi','kırmızı'],['karisik','karışık']];
var COLKG={'natürel':0,'beyaz':25,'siyah':20,'gri':15,'mavi':20,'sarı':20,'yeşil':20,'kırmızı':20,'karışık':20};
var RECTYPE={pp_homo:'PP enjeksiyon/homopolimer',pp_ko:'PP kopolimer',hdpe:'HDPE enjeksiyon',ldpe:'LDPE film',lldpe:'LLDPE film',film:'LDPE film',pet:'PET'};
var DEF_PRICE=[1.6,4.5,5,3.5,0.25,6]; // MFI, AO, UV, pigment, CaCO3, PPA USD/kg (ana hesaplayıcı ile aynı tahmini değerler)
var D=null,cur=null,subs=[],state={};
function t(k){var a=T[k];return a?a[FA?1:0]:k;}
function L(o){if(o==null)return '';if(typeof o==='string'){if(D&&D.notes&&D.notes[o])return L(D.notes[o]);if(D&&D.uses&&D.uses[o])return L(D.uses[o]);return o;}return FA?(o.fa||o.tr||''):(o.tr||'');}
function lg(k){try{return parseFloat(localStorage.getItem(k))||0;}catch(e){return 0;}}
function sv(k,v){try{if(v===''||v==null)localStorage.removeItem(k);else localStorage.setItem(k,v);}catch(e){}}
function gv(id){var e=$(id);return e?(parseFloat(e.value)||0):0;}
function liveFree(){return gv('usdtmn')||(D&&D.rates?D.rates.free:0);}
function tryRate(){return gv('usdtry');}
function ageDays(iso){if(!iso)return null;var d=new Date(iso+'T00:00:00Z');return Math.floor((Date.now()-d.getTime())/86400000);}
function badge(iso){var a=ageDays(iso);if(a===null)return '';var c=a<=7?['b-a','fresh']:a<=30?['b-m','mid']:['b-r','old'];return ' <span class="badge '+c[0]+'">'+t(c[1])+'</span><span class="hint"> '+a+(FA?' روز پیش':' gün önce')+'</span>';}
function rowUsd(r){
 if(r.price==null)return null;
 var p=r.priceHigh?(r.price+r.priceHigh)/2:r.price;
 var un=r.unit||'toman/kg';if(un==='USD/ton')return p;
 if(un==='USD/kg')return p*1000;
 if(un==='TRY/kg'){var y=tryRate();return y>0?p*1000/y:null;}
 var rate=r.rate||(r.market==='serbest'?liveFree():(D&&D.rates?D.rates.exchange:0));
 if(r.market==='serbest'&&!r.rate)rate=liveFree();
 return rate>0?p*1000/rate:null;}
function subLabel(id){var s=subs.filter(function(x){return x.id===id;})[0];return s?L(s):'';}
function colLabel(trname){var c=COL.filter(function(x){return x[1]===trname;})[0];return c?t(c[0]):trname;}
function rows(seg,sub){return D.rows.filter(function(r){return r.cins===cur.id&&r.seg===seg&&(sub==null||r.sub===sub||(sub==='ko'&&(r.sub==='blok'||r.sub==='random'||r.sub==='ko')));});}
function median(a){a=a.slice().sort(function(x,y){return x-y;});var n=a.length;return n?(n%2?a[(n-1)/2]:(a[n/2-1]+a[n/2])/2):null;}
function inp(k,w){return '<input class="cpi" style="width:'+(w||92)+'px" type="number" step="any" data-k="'+k+'" value="'+(lg(k)||'')+'" placeholder="'+t('manual')+'">';}
/* ---- recipe ---- */
function recipe(subId,color){
 var key=cur.recipe?(cur.recipe[subId]||cur.recipe['']):null,ty=key&&typeof TYPER!=='undefined'?TYPER[RECTYPE[key]||key]:null;
 var z=[0,0,0,0,0,0],kg=ty?[ty[0],ty[1],ty[2],COLKG[color]||0,ty[3],ty[4]]:[0,0,0,COLKG[color]||0,0,0];
 var pr=typeof RP!=='undefined'?RP.map(function(r){return r[2];}):DEF_PRICE;
 var tot=0,usdT=0,items=[];kg.forEach(function(k,i){tot+=k;usdT+=k*pr[i];items.push({kg:k,pr:pr[i],name:['MFI','Antioksidan MB','UV MB','Pigment/renk MB','CaCO3','PPA'][i]});});
 return {kg:tot,usd:usdT,items:items,defined:!!ty};}
/* ---- params ---- */
var PAR=[['p_tons','Satış tonu (ton ürün)','تناژ فروش (تن محصول)',24],['p_inland','İran içi nakliye (USD/ton ürün)','حمل داخلی ایران (دلار/تن محصول)',0],['p_frt','Sınır + Türkiye nakliyesi (USD/ton ürün)','حمل مرز + ترکیه (دلار/تن محصول)',0],['p_duty','Gümrük vergisi (%) – CIF üzerinden','عوارض گمرکی (٪) – روی CIF',6.5],['p_ek','Ek yük (USD/ton ürün)','بار مالی اضافی (دلار/تن محصول)',200],
['p_fire','Fire (%) – yalnız Yol B','ضایعات (٪) – فقط مسیر B',8],['p_fas','Fason ücreti (USD/ton girdi) – Yol B','کارمزد (دلار/تن ورودی) – مسیر B',130],['p_ene','Enerji (USD/ton girdi)','انرژی (دلار/تن ورودی)',0],['p_ftr','Fason nakliye (USD/ton girdi)','حمل کارگاه (دلار/تن ورودی)',0],['p_addx','Ek katkı maliyeti (USD/ton ürün)','هزینه افزودنی اضافی (دلار/تن محصول)',0],
['p_fin','Finansman (yıllık %)','هزینه مالی (سالانه ٪)',0],['p_delay','Bekleme/gecikme (gün)','تأخیر/انتظار (روز)',0],['p_risk','Kapalı yol/gecikme riski (USD/ton ürün)','ریسک بسته‌شدن راه/تأخیر (دلار/تن محصول)',0]];
function pdef(p){return p[0]==='p_ek'&&cur.defEk!==undefined?cur.defEk:p[3];}
function par(id){var d=PAR.filter(function(p){return p[0]===id;})[0],k='cp_'+cur.id+'_'+id,v=localStorage.getItem(k);return v===null||v===''?(d?pdef(d):0):(parseFloat(v)||0);}
function parHtml(){return PAR.map(function(p){var k='cp_'+cur.id+'_'+p[0],v=localStorage.getItem(k);return '<div><label>'+(FA?p[2]:p[1])+'</label><input class="cpp" type="number" step="any" data-k="'+k+'" value="'+(v===null?pdef(p):v)+'"></div>';}).join('');}
/* ---- section builders ---- */
function sec(id,title,body){return '<section class="card" id="'+id+'"><h2>'+title+'</h2>'+body+'</section>';}
function s1(){
 var h='';var sl=subs.filter(function(s){return s.seg!==false;});
 sl.forEach(function(s){
  var rs=D.rows.filter(function(r){return r.cins===cur.id&&r.seg==='virgin'&&r.sub===s.id;});
  h+='<h3 style="margin:10px 0 4px">'+L(s)+'</h3>';
  if(s.note)h+='<div class="warn" style="margin:4px 0">'+L(s.note)+'</div>';
  if(!rs.length){h+='<div><span class="badge b-r">'+t('nodata')+'</span></div>';return;}
  ['serbest','borsa'].forEach(function(m){var xs=rs.filter(function(r){return r.market===m;}).map(rowUsd).filter(function(x){return x!==null;});if(xs.length&&m==='serbest')h+='<div class="hint"><b>'+t('std')+':</b> '+usd(median(xs))+'/ton ('+t('range')+' '+usd(Math.min.apply(null,xs))+'–'+usd(Math.max.apply(null,xs))+', n='+xs.length+')</div>';});
  h+='<div class="tw"><table><tr><th>'+t('market')+'</th><th>'+t('grade')+'</th><th>'+t('producer')+'</th><th>'+t('date')+'</th><th class="n">'+t('tmn')+'</th><th class="n">'+t('usdt')+'</th><th>'+t('use')+'</th></tr>';
  rs.sort(function(a,b){return a.market<b.market?-1:a.market>b.market?1:a.price-b.price;}).forEach(function(r){var u=rowUsd(r);
   h+='<tr><td>'+t(r.market)+(r.kind==='islem'?' <span class="hint">(IME işlem)</span>':'')+'</td><td>'+r.grade+'</td><td>'+(r.producer||'')+'</td><td>'+(r.date||'–')+badge(r.iso)+'</td><td class="n">'+f(r.price)+'</td><td class="n">'+(u===null?t('nodata'):f(u))+'</td><td class="hint">'+L(r.use)+(r.src?' <a style="color:var(--ac)" href="'+(D.srcmap[r.src]||r.src)+'" target="_blank" rel="noopener">src</a>':'')+'</td></tr>';});
  h+='</table></div>';});
 h+='<div class="grid" style="margin-top:8px"><div><label>'+t('deal')+'</label><input class="cpi" type="number" step="any" data-k="cp_'+cur.id+'_deal" value="'+(lg('cp_'+cur.id+'_deal')||'')+'" placeholder="USD/ton"><div class="hint">'+t('dealnote')+'</div></div></div>';
 h+='<div class="warn">'+t('cmpnote')+'</div>';
 h+=L(cur.teach)?'<div class="warn ok" style="margin-top:8px"><b>'+(FA?'آموزش':'Öğretmen notu')+':</b><br>'+L(cur.teach).split('|').join('<br>')+'</div>':'';
 return h;}
function colSubs(){return cur.csubs||[{id:'',tr:'',fa:''}];}
function s2(){
 var h='<div class="warn">'+t('cmpnote')+'</div><div class="tw"><table><tr><th>'+t('colorrow')+'</th><th>'+t('sub')+'</th><th>'+t('serbest')+'</th><th>'+t('borsa')+'</th></tr>';
 colSubs().forEach(function(s){COL.forEach(function(c){
  var cell=function(m){var rs=D.rows.filter(function(r){return r.cins===cur.id&&r.seg==='kompaund'&&r.color===c[1]&&r.market===m&&(s.id===''||r.sub===s.id||(s.id==='ko'&&(r.sub==='blok'||r.sub==='random')));});
   var k='cp_'+cur.id+'_ka_'+s.id+'_'+c[1]+'_'+m;var d=rs.length?rs.map(function(r){var u=rowUsd(r);return '<div class="hint">'+(r.grade||'')+' '+f(r.price)+' '+(r.unit==='TRY/kg'?'TL/kg':'toman/kg')+' ≈ '+(u===null?'–':usd(u))+' · '+(r.date||'')+badge(r.iso)+'</div>';}).join(''):'<span class="badge b-r">'+t('nodata')+'</span>';
   return d+inp(k);};
  h+='<tr><td>'+t(c[0])+'</td><td>'+L(s)+'</td><td>'+cell('serbest')+'</td><td>'+cell('borsa')+'</td></tr>';});});
 var ex2=D.rows.filter(function(r){return r.cins===cur.id&&r.seg==='kompaund'&&!COL.some(function(c){return c[1]===r.color;});});
 if(ex2.length){h+='<tr class="tot"><td colspan="4">'+(FA?'سایر (رنگ نامشخص)':'Diğer hazır granül / kompaund (renk belirtilmemiş)')+'</td></tr>';ex2.forEach(function(r){var u=rowUsd(r);h+='<tr><td colspan="2">'+(r.grade||'')+' <span class="hint">'+(r.sub||'')+' · '+(r.producer||'')+' '+(r.color||'')+'</span></td><td colspan="2">'+f(r.price)+(r.priceHigh?'–'+f(r.priceHigh):'')+' '+(r.unit||'toman/kg')+' ≈ '+(u===null?'–':usd(u))+'/ton · '+(r.date||'')+badge(r.iso)+(r.note?' <span class="hint">'+L(r.note)+'</span>':'')+'</td></tr>';});}
 return h+'</table></div>';}
function s3(){
 var h='<div class="tw"><table><tr><th>'+t('colorrow')+'</th><th>'+t('sub')+'</th><th>'+t('tmn')+' / '+t('date')+'</th><th>'+t('manual')+'</th></tr>';
 colSubs().forEach(function(s){COL.forEach(function(c){
  var rs=D.rows.filter(function(r){return r.cins===cur.id&&r.seg==='capak'&&r.color===c[1]&&(s.id===''||r.sub===s.id||r.sub===''||(s.id==='ko'&&(r.sub==='blok'||r.sub==='random')));});
  var d=rs.length?rs.map(function(r){var u=rowUsd(r);return '<div class="hint">'+(r.grade||'')+(r.form?' ('+r.form+')':'')+': '+f(r.price)+' ≈ '+(u===null?'–':usd(u))+'/ton · '+(r.date||'')+badge(r.iso)+'</div>';}).join(''):'<span class="badge b-r">'+t('nodata')+'</span>';
  h+='<tr><td>'+t(c[0])+'</td><td>'+L(s)+'</td><td>'+d+'</td><td>'+inp('cp_'+cur.id+'_ca_'+s.id+'_'+c[1])+'</td></tr>';});});
 var extra=D.rows.filter(function(r){return r.cins===cur.id&&r.seg==='capak'&&!COL.some(function(c){return c[1]===r.color;});});
 if(extra.length){h+='<tr class="tot"><td colspan="4">'+(FA?'سایر ضایعات (رنگ نامشخص)':'Diğer çapak/hurda (renk dışı sınıflar)')+'</td></tr>';extra.forEach(function(r){var u=rowUsd(r);h+='<tr><td colspan="2">'+(r.grade||'')+(r.form?' <span class="hint">'+r.form+'</span>':'')+'</td><td colspan="2">'+f(r.price)+' ≈ '+(u===null?'–':usd(u))+'/ton · '+(r.date||'')+badge(r.iso)+'</td></tr>';});}
 return h+'</table></div>';}
function s4(){
 var h='<div class="hint">'+t('tr_unit')+'</div><div class="tw"><table><tr><th>'+t('colorrow')+'</th><th>'+t('sub')+'</th><th>'+t('trsale')+'</th><th>'+t('manual')+'</th></tr>';
 var vr=D.rows.filter(function(r){return r.cins===cur.id&&r.seg==='tr'&&r.color==='virgin';});
 var line=function(lbl,sid,col,rs){var d=rs.length?rs.map(function(r){var u=rowUsd(r);return '<div class="hint">'+(r.grade||'')+': '+(r.priceHigh?f(r.price)+'–'+f(r.priceHigh):f(r.price))+' '+(r.unit||'toman/kg')+' ≈ '+(u===null?'–':usd(u))+' · '+(r.date||'')+badge(r.iso)+(r.est?' <span class="badge b-m">'+t('est')+'</span>':'')+(r.src?' <a style="color:var(--ac)" href="'+(D.srcmap[r.src]||r.src)+'" target="_blank" rel="noopener">src</a>':'')+(r.note?' <span class="hint">'+L(r.note)+'</span>':'')+'</div>';}).join(''):'<span class="badge b-r">'+t('nodata')+'</span>';
  return '<tr><td>'+lbl+'</td><td>'+(sid==null?'':subLabel(sid)||sid)+'</td><td>'+d+'</td><td>'+inp('cp_'+cur.id+'_tr_'+(sid||'')+'_'+col)+'</td></tr>';};
 colSubs().forEach(function(s){h+=line(t('tr_virgin'),s.id,'virgin',vr.filter(function(r){return s.id===''||r.sub===s.id||(s.id==='ko'&&(r.sub==='blok'||r.sub==='random'))||r.sub===''&&false;}));});
 colSubs().forEach(function(s){COL.forEach(function(c){var rs=D.rows.filter(function(r){return r.cins===cur.id&&r.seg==='tr'&&r.color===c[1]&&(s.id===''||r.sub===s.id||r.sub===''||(s.id==='ko'&&(r.sub==='blok'||r.sub==='random')));});h+=line(t(c[0]),s.id,c[1],rs);});});
  var ex3=D.rows.filter(function(r){return r.cins===cur.id&&r.seg==='tr'&&r.color!=='virgin'&&!COL.some(function(c){return c[1]===r.color;});});
 if(ex3.length){h+='<tr class="tot"><td colspan="4">'+(FA?'مرجع ضایعات/گرانول بازیافتی ترکیه':'Türkiye hurda / geri dönüşüm referansı (satış fiyatı değildir)')+'</td></tr>';ex3.forEach(function(r){var u=rowUsd(r);h+='<tr><td colspan="2">'+(r.grade||'')+'</td><td colspan="2">'+f(r.price,1)+(r.priceHigh?'–'+f(r.priceHigh,1):'')+' '+(r.unit||'toman/kg')+' ≈ '+(u===null?'–':usd(u))+'/ton · '+(r.date||'')+badge(r.iso)+(r.src?' <a style="color:var(--ac)" href="'+(D.srcmap[r.src]||r.src)+'" target="_blank" rel="noopener">src</a>':'')+(r.note?' <span class="hint">'+L(r.note)+'</span>':'')+'</td></tr>';});}
 return h+'</table></div>';}
/* ---- section 5: karşılaştırma ---- */
function val(manKey,dataFn){var m=lg(manKey);if(m>0)return m;var d=dataFn();return d>0?d:null;}
function dataMed(rs){var xs=rs.map(rowUsd).filter(function(x){return x!==null;});return median(xs);}
function aBuy(s,c){var mk=($('cp_amk')&&$('cp_amk').value)||'serbest';var k='cp_'+cur.id+'_ka_'+s.id+'_'+c+'_'+mk;return val(k,function(){return dataMed(D.rows.filter(function(r){return r.cins===cur.id&&r.seg==='kompaund'&&r.color===c&&r.market===mk&&(s.id===''||r.sub===s.id||(s.id==='ko'&&(r.sub==='blok'||r.sub==='random')));}));});}
function scrapFor(s,c){var map={'natürel':['natürel','beyaz','karışık'],'beyaz':['beyaz','natürel','karışık'],'siyah':['karışık','siyah'],'gri':['karışık','gri'],'mavi':['karışık','beyaz'],'sarı':['karışık'],'yeşil':['karışık'],'kırmızı':['karışık'],'karışık':['karışık']}[c]||['karışık'];
 for(var i=0;i<map.length;i++){var k='cp_'+cur.id+'_ca_'+s.id+'_'+map[i];var v=val(k,function(){return dataMed(D.rows.filter(function(r){return r.cins===cur.id&&r.seg==='capak'&&r.color===map[i]&&(s.id===''||r.sub===s.id||r.sub===''||(s.id==='ko'&&(r.sub==='blok'||r.sub==='random')));}));});if(v)return {p:v,from:map[i]};}return null;}
function trSale(s,c){var k='cp_'+cur.id+'_tr_'+s.id+'_'+c;var v=val(k,function(){return dataMed(D.rows.filter(function(r){return r.cins===cur.id&&r.seg==='tr'&&r.color===c&&(s.id===''||r.sub===s.id||r.sub===''||(s.id==='ko'&&(r.sub==='blok'||r.sub==='random')));}));});return v;}
function calcRow(s,c,P,variant){
 var out={color:c,sub:s.id},sale=trSale(s,c),A=aBuy(s,c),sc=scrapFor(s,c);out.sale=sale;
 var ekA=(variant==='both'||variant==='A')?P.ek:0,ekB=(variant==='both'||variant==='B')?P.ek:0;
 if(A){var cifA=A+P.inland+P.frt,dutyA=cifA*P.duty/100,fin=A*P.fin/100*P.delay/365;out.A={buy:A,cif:cifA,duty:dutyA,ek:ekA,fin:fin,risk:P.risk,total:cifA+dutyA+ekA+fin+P.risk};}
 if(sc){var r=recipe(s.id,c),kg=r.kg,sb=(1-kg/1000)/(1-P.fire/100);if(!(kg<1000)||P.fire>=95){out.Bbad=true;}else{
  var cs=sc.p*sb,cf=P.fas*sb,ce=P.ene*sb,cft=P.ftr*sb,add=r.usd+P.addx,iran=cs+cf+ce+cft+add,cifB=iran+P.inland+P.frt,dutyB=cifB*P.duty/100,finB=iran*P.fin/100*P.delay/365;
  out.B={scrap:sc.p,scrapFrom:sc.from,cs:cs,cf:cf,ce:ce,cft:cft,add:add,iran:iran,cif:cifB,duty:dutyB,ek:ekB,fin:finB,risk:P.risk,total:cifB+dutyB+ekB+finB+P.risk,kgAdd:kg,defined:r.defined,sb:sb};}}
 ['A','B'].forEach(function(w){if(out[w]&&sale>0){out[w].profit=sale-out[w].total;out[w].margin=out[w].profit/sale;}});
 return out;}
function s5(){
 var h='<div class="warn"><b>'+(FA?'بار مالی اضافی ۲۰۰ دلار و عوارض ۶٫۵٪: تأییدنشده':'200 USD ek yük ve %6,5 gümrük: DOĞRULANMAMIŞ varsayım')+'</b> '+(FA?'قابل تغییر دستی است؛ با مشاور گمرکی بر اساس کد GTİP تأیید کنید. فقط برای رزین PET (3907.61) اقدام حمایتی ۱۲۰ دلار/تن یافت شد (RG 11.07.2026، اجرا 19.07.2026، فهرست سهمیه ایران). برای PE/PP تصمیم ۲۰۰/۱۲۰ دلار تأیید نشد. اینکه ۲۰۰ دلار بر کامپاند آماده بار می‌شود یا بر محصول پس از کارمزد معلوم نیست؛ ابزار هر دو حالت را نشان می‌دهد (پیش‌فرض: هر دو مسیر).':'Elle değiştirilebilir; kesin vergi değildir, gümrük müşaviriyle GTİP üzerinden teyit ettirin. Yalnızca PET reçinesi (3907.61) için 120 USD/ton korunma önlemi bulundu (RG 11.07.2026, yürürlük 19.07.2026, İran kontenjan listesinde). PE/PP için 200/120 USD kararı doğrulanamadı. 200 USD’nin hazır kompaunda mı, fason sonrası ürüne mi bindiği de belirsiz: araç iki varyantı da gösterir (varsayılan: Türkiye’ye giren her kompaund ürün, yani A ve B).')+'</div>';
 h+='<div class="grid">'+parHtml()+'<div><label>'+(FA?'بازار خرید مسیر A':'Yol A alış piyasası')+'</label><select id="cp_amk" class="cpp2"><option value="serbest">'+t('serbest')+'</option><option value="borsa">'+t('borsa')+'</option></select></div><div><label>'+(FA?'بار اضافی روی کدام مسیر':'Ek yük kime biner')+'</label><select id="cp_var" class="cpp2"><option value="both">'+(FA?'A و B (پیش‌فرض)':'A ve B (varsayılan)')+'</option><option value="A">'+(FA?'فقط A':'Yalnız A (hazır kompaund)')+'</option><option value="B">'+(FA?'فقط B':'Yalnız B (fason sonrası)')+'</option><option value="none">'+(FA?'هیچ‌کدام':'Hiçbiri (0)')+'</option></select></div></div>';
 h+='<div class="warn">'+(FA?'مقدارهای تعیین‌نشده (حمل، مالی، تأخیر) صفر در نظر گرفته می‌شوند؛ نتیجه خوش‌بینانه است. مقادیر پیش‌فرض کارمزد/افزودنی تخمینی‌اند.':'Girilmeyen nakliye, finansman ve gecikme kalemleri 0 sayılır; sonuç iyimser olur. Fason ve katkı varsayılanları tahminidir (kaynak yok), kendi teklifinizle değiştirin.')+'</div>';
 h+='<div class="tw" id="cp_cmp"></div><div id="cp_goal"></div><div id="cp_var2"></div><div id="cp_opt"></div>';
 return h;}
function renderCmp(){
 var P={};PAR.forEach(function(p){P[p[0].slice(2)]=par(p[0]);});
 var variant=$('cp_var')?$('cp_var').value:'both';
 var h='<table><tr><th>'+t('colorrow')+'</th><th>'+t('sub')+'</th><th class="n">'+t('trsale')+'</th><th class="n">A: '+(FA?'هزینه در ترکیه':'TR maliyet')+'</th><th class="n">B: '+(FA?'پس از فرآوری':'işlem sonrası')+'</th><th class="n">B: '+(FA?'با حمل':'nakliyeli')+'</th><th class="n">B: '+(FA?'هزینه در ترکیه':'TR maliyet')+'</th><th class="n">'+t('profA')+'</th><th class="n">'+t('profB')+'</th><th class="n">'+t('mA')+' / '+t('mB')+'</th><th>'+t('best')+'</th><th class="n">'+t('batch')+'</th><th>'+t('warn')+'</th></tr>';
 var all=[],S=P.tons;
 colSubs().forEach(function(s){COL.forEach(function(c){var r=calcRow(s,c[1],P,variant);r.cname=t(c[0]);r.sname=L(s);all.push(r);
  var w=[];if(!r.A&&!r.B)w.push(t('missing'));if(!r.sale)w.push(t('missing')+' (TR)');
  var best=null,bp=-1e18;['A','B'].forEach(function(k){if(r[k]&&r[k].profit!==undefined&&r[k].profit>bp){bp=r[k].profit;best=k;}});
  if(best&&bp<=0){w.push(t('none'));}else if(best&&r[best].margin<0.10){w.push(t('low'));}
  if(r.B&&r.B.defined===false)w.push(FA?'دستورالعمل تعریف‌نشده':'reçete tanımsız (yalnız renk MB)');
  r.best=best;r.bp=bp;
  var cls=function(x){return x===undefined?'':(x>0?'pos':'neg');};
  if(!r.A&&!r.B&&!r.sale)return; // tamamen boş satırı gösterme
  h+='<tr><td>'+r.cname+'</td><td>'+r.sname+'</td><td class="n">'+(r.sale?usd(r.sale):'–')+'</td><td class="n">'+(r.A?usd(r.A.total):'–')+'</td><td class="n">'+(r.B?usd(r.B.iran):'–')+'</td><td class="n">'+(r.B?usd(r.B.cif):'–')+'</td><td class="n">'+(r.B?usd(r.B.total):'–')+'</td><td class="n '+(r.A?cls(r.A.profit):'')+'">'+(r.A&&r.A.profit!==undefined?usd(r.A.profit):'–')+'</td><td class="n '+(r.B?cls(r.B.profit):'')+'">'+(r.B&&r.B.profit!==undefined?usd(r.B.profit):'–')+'</td><td class="n">'+(r.A&&r.A.margin!==undefined?'%'+f(r.A.margin*100,1):'–')+' / '+(r.B&&r.B.margin!==undefined?'%'+f(r.B.margin*100,1):'–')+'</td><td>'+(best&&bp>0?t(best==='A'?'pa':'pb'):'–')+'</td><td class="n">'+(best?usd(bp*S):'–')+'</td><td class="hint">'+w.join('; ')+'</td></tr>';});});
 h+='</table>';
 var any=all.some(function(r){return r.A||r.B;});
 $('cp_cmp').innerHTML=any?h:'<div class="warn bad">'+(FA?'قیمت خرید (کامپاند) یا ضایعات و قیمت فروش ترکیه را در بخش‌های ۲ تا ۴ وارد کنید؛ داده‌ای برای محاسبه نیست.':'Karşılaştırma için bölüm 2–4’e hazır kompaund alış, çapak alış ve Türkiye satış fiyatlarını girin; veri yok, hesaplanamadı. Uydurma fiyat kullanılmaz.')+'</div>';
 window.CPLAST={cins:cur.id,variant:variant,rows:all,P:P};
 /* kullanıcı hedef kartı */
 var ex=all.filter(function(r){return r.B&&r.sale;})[0]||all.filter(function(r){return r.B;})[0];
 var g='<h3 style="margin:10px 0 4px">'+(FA?'هدف شما':'Kullanıcı hedefi (örnek hedef; veri değil)')+'</h3><table><tr><th>'+(FA?'مورد':'Kalem')+'</th><th class="n">'+(FA?'هدف':'Hedef')+'</th><th class="n">'+(FA?'محاسبه (اولین ردیف B)':'Hesap (ilk dolu Yol B satırı)')+'</th><th></th></tr>';
 var chk=function(lbl,tg,lo,hi,v){var ok=v!=null&&v>=lo&&v<=hi;return '<tr><td>'+lbl+'</td><td class="n">'+tg+'</td><td class="n">'+(v==null?'–':usd(v))+'</td><td>'+(v==null?'':'<span class="badge '+(ok?'b-a':'b-m')+'">'+(ok?(FA?'در هدف':'hedefte'):(FA?'خارج از هدف':'hedef dışı'))+'</span>')+'</td></tr>';};
 g+=chk(FA?'قیمت ضایعات':'Çapak alışı','~120',100,140,ex&&ex.B?ex.B.scrap:null)+chk(FA?'هزینه پس از فرآوری':'İşlem sonrası maliyet','350–400',350,400,ex&&ex.B?ex.B.iran:null)+chk(FA?'با حمل':'Nakliyeli maliyet','500–550',500,550,ex&&ex.B?ex.B.cif+ex.B.duty:null)+chk(FA?'فروش ترکیه':'Türkiye satış','800–900',800,900,ex?ex.sale:null)+chk(FA?'سود هر تن':'Ton kârı','~500',450,600,ex&&ex.B?ex.B.profit:null)+'</table><div class="hint">'+(FA?'«با حمل» = هزینه پس از فرآوری + حمل + عوارض.':'“Nakliyeli” = işlem sonrası + nakliye + gümrük (ek yük, finansman ve risk hariç). Hedefler kullanıcının verdiği örnektir.')+'</div>';
 $('cp_goal').innerHTML=g;
 /* ek yük varyantları */
 if(ex){var vh='<h3 style="margin:10px 0 4px">'+(FA?'مقایسه حالت‌های بار اضافی':'Ek yük varyantları (ilk dolu satır: '+ex.cname+' '+ex.sname+')')+'</h3><table><tr><th>'+(FA?'حالت':'Varyant')+'</th><th class="n">'+t('profA')+'</th><th class="n">'+t('profB')+'</th></tr>';
  [['both',FA?'A و B':'A ve B'],['A',FA?'فقط A':'Yalnız A'],['B',FA?'فقط B':'Yalnız B'],['none',FA?'هیچ‌کدام':'Ek yük yok']].forEach(function(v){var cs=colSubs().filter(function(s){return s.id===ex.sub;})[0]||colSubs()[0];var q=calcRow(cs,ex.color,P,v[0]);vh+='<tr><td>'+v[1]+'</td><td class="n">'+(q.A&&q.A.profit!==undefined?usd(q.A.profit):'–')+'</td><td class="n">'+(q.B&&q.B.profit!==undefined?usd(q.B.profit):'–')+'</td></tr>';});
  $('cp_var2').innerHTML=vh+'</table>';}else $('cp_var2').innerHTML='';
 /* katkı optimizasyonu */
 var o='<h3 style="margin:10px 0 4px">'+(FA?'بهینه‌سازی افزودنی (بدون افت کیفیت)':'Katkı optimizasyonu (kaliteyi bozmadan)')+'</h3><div class="warn">'+(FA?'کف کیفیت: مقدار افزودنی را زیر حداقل نبرید. ضایعات بی‌کیفیت هرگز پیشنهاد نمی‌شود؛ مشتری از دست می‌رود.':'Kalite alt sınırı uyarısı: katkıyı alt sınırın altına çekmeyin; kötü/kirli çapak asla önerilmez (müşteri kaybı riski). Alt sınır = tipik değerin %80’i TAHMİNİDİR; tedarikçi/laboratuvar ile doğrulayın.')+'</div>';
 var ref=ex?{s:colSubs().filter(function(s){return s.id===ex.sub;})[0]||colSubs()[0],c:ex.color}:{s:colSubs()[0],c:'natürel'};var rc=recipe(ref.s.id,ref.c);
 o+='<table><tr><th>'+(FA?'جزء':'Bileşen')+'</th><th class="n">kg/t</th><th class="n">USD/kg</th><th class="n">'+(FA?'تیپیک':'Tipik USD/t')+'</th><th class="n">'+(FA?'حداقل (٪۸۰)':'Alt sınır USD/t')+'</th><th class="n">'+(FA?'پتانسیل':'Potansiyel tasarruf')+'</th></tr>';var tt=0,tm=0;
 rc.items.forEach(function(i){if(i.kg>0){var a=i.kg*i.pr,b=a*0.8;tt+=a;tm+=b;o+='<tr><td>'+i.name+'</td><td class="n">'+f(i.kg,1)+'</td><td class="n">'+f(i.pr,2)+'</td><td class="n">'+usd(a,1)+'</td><td class="n">'+usd(b,1)+'</td><td class="n">'+usd(a-b,1)+'</td></tr>';}});
 o+='<tr class="tot"><td>'+(FA?'جمع':'Toplam')+' ('+ref.s.id+' '+ref.c+')</td><td class="n"></td><td></td><td class="n">'+usd(tt,1)+'</td><td class="n">'+usd(tm,1)+'</td><td class="n">'+usd(tt-tm,1)+'/ton · '+usd((tt-tm)*P.tons)+' / '+f(P.tons,0)+' t</td></tr></table><div class="hint">'+(FA?'پیشنهادهای بدون افت کیفیت: ضایعات تمیزتر (کاهش ضایعات)، مذاکره کارمزد، خرید عمده مستربچ.':'Kalite kaybı olmadan öneriler: daha temiz çapak (fire düşer), fason ücreti pazarlığı, masterbatch toplu alım, fire hedefini ölçüp düşürme. Katkı oranını sürekli düşürmek ürün kalitesini bozabilir.')+'</div>';
 $('cp_opt').innerHTML=o;}
function s6(){var tips=cur.tips?L(cur.tips).split('|'):[];return tips.length?'<ul style="margin:6px 0 0 18px;padding:0">'+tips.map(function(x){return '<li>'+x+'</li>';}).join('')+'</ul>':'<span class="badge b-r">'+t('nodata')+'</span>';}
function src(){var s=(D.sources||[]).map(function(x){return '<div class="hint">• '+x+'</div>';}).join('');var g=(D.gaps&&D.gaps[cur.id]||[]).map(function(x){return '<li>'+L(x)+'</li>';}).join('');return '<section class="card"><h2>'+(FA?'منابع و داده‌های ناموجود':'Kaynaklar ve bulunamayanlar')+'</h2>'+s+(g?'<div class="warn"><b>'+(FA?'پیدا نشد / از شریک ایرانی بخواهید:':'Bulunamadı / İranlı ortaktan istenecekler:')+'</b><ul style="margin:6px 0 0 18px;padding:0">'+g+'</ul></div>':'')+'</section>';}
function render(){
 var r=$('cinsroot');
 r.innerHTML='<div class="card"><div class="row" style="justify-content:space-between"><h2 style="margin:0">'+L(cur)+'</h2><button class="pr" onclick="CINS.pdf()">'+t('pdf')+'</button></div><div class="hint">'+L(cur.sub_title)+' · '+(FA?'داده‌ها: ':'Veri: ')+(D.updated||'')+'</div></div>'
  +sec('cp_s1',t('s1'),s1())+sec('cp_s2',t('s2'),s2())+sec('cp_s3',t('s3'),s3())+sec('cp_s4',t('s4'),s4())+sec('cp_s5',t('s5'),s5())+sec('cp_s6',t('s6'),s6())+src();
 [].forEach.call(r.querySelectorAll('.cpi'),function(e){e.addEventListener('input',function(){sv(e.dataset.k,e.value);renderCmp();});});
 [].forEach.call(r.querySelectorAll('.cpp'),function(e){e.addEventListener('input',function(){sv(e.dataset.k,e.value);renderCmp();});});
 [].forEach.call(r.querySelectorAll('.cpp2'),function(e){e.addEventListener('change',renderCmp);});
 renderCmp();}
function show(id){
 var m=document.querySelector('main'),root=$('cinsroot');
 if(!root){root=document.createElement('div');root.id='cinsroot';var rb=$('ratebox');m.insertBefore(root,rb?rb.nextSibling:m.firstChild);}
 [].forEach.call(m.children,function(el){if(el===root||el.id==='ratebox')return;if(id){if(el.dataset.cpHid===undefined)el.dataset.cpHid=el.style.display||'';el.style.display='none';}else if(el.dataset.cpHid!==undefined){el.style.display=el.dataset.cpHid;delete el.dataset.cpHid;}});
 root.style.display=id?'':'none';
 [].forEach.call(document.querySelectorAll('#cpnav button'),function(b){b.classList.toggle('on',b.dataset.id===(id||'home'));});
 if(id){cur=D.cins.filter(function(c){return c.id===id;})[0];subs=cur.subs||[{id:'',tr:'',fa:''}];render();window.scrollTo(0,0);try{history.replaceState(null,'','#'+id);}catch(e){}}else{try{history.replaceState(null,'','#');}catch(e){}}}
function pdf(){
 var root=$('cinsroot');if(!root||!cur)return;var c=root.cloneNode(true);
 [].forEach.call(c.querySelectorAll('input'),function(i){var s=document.createElement('span');s.textContent=i.value||'';i.parentNode.replaceChild(s,i);});
 [].forEach.call(c.querySelectorAll('select'),function(i){var s=document.createElement('span');s.textContent=i.options[i.selectedIndex]?i.options[i.selectedIndex].text:'';i.parentNode.replaceChild(s,i);});
 [].forEach.call(c.querySelectorAll('button,.badge'),function(b){if(b.tagName==='BUTTON')b.remove();});
 [].forEach.call(c.querySelectorAll('.card'),function(s){s.className='';});
 $('rep').innerHTML='<h1>Hammadde Pro – '+L(cur)+' / '+(FA?'گزارش':'Cins raporu')+'</h1><div class="s">'+new Date().toLocaleString('tr-TR')+' · USD/TRY '+($('usdtry')?$('usdtry').value:'')+' · USD/toman '+($('usdtmn')?$('usdtmn').value:'')+'</div>'+c.innerHTML+'<div class="w">'+(FA?'ابزار مشاوره حقوقی/سرمایه‌گذاری نیست؛ فرض‌ها تخمینی‌اند.':'Fason, katkı ve ek yük değerleri tahmini/doğrulanmamış varsayımlardır. Yatırım/hukuk danışmanlığı değildir.')+'</div>';
 setTimeout(function(){window.print();},150);}
function nav(){
 var st=document.createElement('style');st.textContent='#cpnav{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px}#cpnav button{padding:6px 12px;font-size:.85rem}#cpnav button.on{background:var(--ac);color:#061224;border-color:var(--ac)}.cpi{padding:6px!important;font-size:14px!important}#cinsroot h3{font-size:.92rem}';document.head.appendChild(st);
 var h=document.querySelector('header'),n=document.createElement('nav');n.id='cpnav';
 n.innerHTML='<button data-id="home">'+t('home')+'</button>'+D.cins.map(function(c){return '<button data-id="'+c.id+'">'+L(c.short||c)+'</button>';}).join('');
 h.appendChild(n);n.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;show(b.dataset.id==='home'?null:b.dataset.id);});
 var hh=(location.hash||'').slice(1);if(hh&&D.cins.some(function(c){return c.id===hh;}))show(hh);else n.querySelector('button').classList.add('on');}
window.CINS={show:show,pdf:pdf,render:function(){if(cur)render();}};
Promise.all(['data/cins.json','data/cins-rows1.json','data/cins-rows2.json'].map(function(u){return fetch(u).then(function(r){return r.json();});})).then(function(a){var j=a[0];j.rows=a[1].rows.concat(a[2].rows);D=j;var add=[];j.rows.forEach(function(r){if(r.seg==='virgin'&&r.sub==='film'&&(r.cins==='hdpe'||r.cins==='ldpe'||r.cins==='lldpe')||(r.seg==='tr'&&r.color==='virgin'&&(r.cins==='ldpe'||r.cins==='lldpe'||(r.cins==='hdpe'&&r.sub==='film')))){var q=JSON.parse(JSON.stringify(r));q.cins='film';q.sub=r.cins;add.push(q);}});j.rows=j.rows.concat(add);nav();var ff=$('usdtmn');if(ff)ff.addEventListener('input',function(){if(cur)render();});}).catch(function(){});
})();
