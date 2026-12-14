/* TR/FA dil değiştirici. Yalnızca ekrandaki metinleri çevirir; hesap kodu ve sayılar değişmez. */
(function(){
var FA={
'USD/ton, KDV hariç, aylık ortalama, göstergesel':'دلار/تن، بدون مالیات ارزش افزوده، میانگین ماهانه، شاخص',
'Karışık sepet':'سبد مخلوط','Siyah sepet':'سبد مشکی','Yeşil sepet':'سبد سبز','Kasa (tavuk kafesi)':'جعبه (قفس مرغ)','Kırmızı sepet':'سبد قرمز','Şişirme 4 renk':'بادی ۴ رنگ','Şişirme tek renk':'بادی تک‌رنگ','Şişirme berrak':'بادی شفاف','Boru 2. sınıf':'لوله درجه ۲','Boru 1. sınıf':'لوله درجه ۱',
'natürel/berrak':'طبیعی/شفاف','siyah/mavi':'مشکی/آبی','tek renk':'تک‌رنگ','natürel':'طبیعی','karışık':'مخلوط','yeşil':'سبز','kırmızı':'قرمز','siyah':'مشکی','LDPE/LLDPE (i20 varsayımı)':'LDPE/LLDPE (فرض i20)','PP/PE':'PP/PE','LDPE/LLDPE film':'LDPE/LLDPE فیلم',
'• Compound / geri dönüşüm granül: güncel fiyat bulunamadı, satıcıdan teklif alın.':'• کامپاند / گرانول بازیافتی: قیمت به‌روز پیدا نشد، از فروشنده پیشنهاد بگیرید.','• Öğütülmüş (regrind) çapak: kamuya açık güncel kg fiyatı yok.':'• ضایعات خردشده (ریگرایند): قیمت عمومی به‌روز هر کیلوگرم وجود ندارد.','• LDPE/LLDPE hurda: ayrı kalem yok.':'• قراضه LDPE/LLDPE: ردیف جداگانه‌ای نیست.','• Borsa gerçek kapanış fiyatları doğrulanmadı.':'• قیمت‌های واقعی پایانی بورس تأیید نشد.',
'IME/NPC baz fiyatı, 8 Azar 1405 haftası (Wikiplast/epic-polymer aynası). KDV ve nakliye hariç; gerçek kapanış doğrulanmadı.':'قیمت پایه IME/NPC، هفته ۸ آذر ۱۴۰۵ (آینه Wikiplast/epic-polymer). بدون مالیات ارزش افزوده و حمل؛ قیمت پایانی واقعی تأیید نشده.',
'Toosplast serbest piyasa virgin listesi, 12 Azar 1405 12:13 (bir gün önceki).':'لیست بازار آزاد نو توسپلاست، ۱۲ آذر ۱۴۰۵ ساعت ۱۲:۱۳ (یک روز قبل).',
'İranzayeat hurda fiyatları, 13 Azar 1405; öğütülmemiş hurda, gösterge.':'قیمت قراضه ایران‌ضایعات، ۱۳ آذر ۱۴۰۵؛ قراضه خردنشده، شاخص.',
'küçük parti–toptan ortalaması; regrind değil':'میانگین محموله کوچک تا عمده؛ ریگرایند نیست','listede HDPE inj. olarak geçiyor':'در لیست به‌عنوان HDPE تزریقی آمده',
'Wikiplast/Petropooyan: borsa baz kuru (8 Azar)':'Wikiplast/Petropooyan: نرخ پایه بورس (۸ آذر)','Alanchand, 13 Azar 1405':'Alanchand، ۱۳ آذر ۱۴۰۵','Fiyatlar kullanıcının':'قیمت‌ها','hariç':'بدون','göstergesel':'شاخص',
'Hammadde Pro':'هامادده پرو','Plastik çapak/granül · İran ithalatı · fason · marj':'ضایعات/گرانول پلاستیک · واردات از ایران · تولید قراردادی · حاشیه سود',
'Güncel kur':'نرخ ارز روز','USD/Toman (serbest piyasa)':'دلار/تومان (بازار آزاد)','Kuru yenile':'به‌روزرسانی نرخ','Yükleniyor…':'در حال بارگذاری…',
'Kurlar sunucudan otomatik gelir; çekilemezse elle girin. Alış fiyatları elle girilir (uydurulmaz).':'نرخ‌ها خودکار از سرور می‌آیند؛ اگر دریافت نشد دستی وارد کنید. قیمت خرید دستی وارد می‌شود (ساختگی نیست).',
'İran ithalat / fason':'واردات از ایران / تولید قراردادی','İran arbitraj (eski)':'آربیتراژ ایران (قدیمی)',
'İran fiyat tablosu (listeden)':'جدول قیمت ایران (از لیست)','Pazar':'بازار','Hepsi':'همه','Borsa (IME baz)':'بورس (پایه IME)','Serbest piyasa (virgin)':'بازار آزاد (نو)','Çapak / hurda':'ضایعات / قراضه',
'Tür ara':'جستجوی نوع','Yeni listeyi yükle (JSON)':'بارگذاری لیست جدید (JSON)','JSON yapıştır ile güncelle':'به‌روزرسانی با چسباندن JSON','Uygula':'اعمال',
'Cihazınızda saklanır. Kalıcı güncelleme için repodaki data/iran-prices.json dosyasını değiştirin.':'روی دستگاه شما ذخیره می‌شود. برای به‌روزرسانی دائمی فایل data/iran-prices.json را در مخزن تغییر دهید.',
'Girdiler (parti başına)':'ورودی‌ها (برای هر محموله)','Hammadde türü / kullanım':'نوع / کاربرد ماده اولیه','Renk sınıfı':'رده رنگ','Kalite':'کیفیت',
'Natürel':'طبیعی','Beyaz':'سفید','Gri':'خاکستری','Mavi':'آبی','Karışık':'مخلوط',
'A (temiz, yıkanmış)':'A (تمیز، شسته‌شده)','B (ortalama)':'B (متوسط)','C (düşük)':'C (پایین)',
'Türkiye Real satış (USD/ton) – elle':'قیمت فروش واقعی ترکیه (دلار/تن) – دستی','Ürün grubu / GTİP':'گروه کالا / کد تعرفه',
'Düz granül / çapak (ek yük yok)':'گرانول ساده / ضایعات (بدون هزینه اضافی)','Diğer (elle)':'سایر (دستی)',
'Parti (ton, girdi)':'محموله (تن، ورودی)','Alış para birimi':'واحد پول خرید','Alış (USD/ton)':'خرید (دلار/تن)','Alış (toman/kg)':'خرید (تومان/کیلوگرم)','Toman/kg':'تومان/کیلوگرم',
'Nakliye (USD/ton)':'حمل (دلار/تن)','Gümrük vergisi (%) – CIF üzerinden':'حقوق گمرکی (٪) – بر مبنای CIF','KDV (%) – indirilebilir':'مالیات بر ارزش افزوده (٪) – قابل کسر',
'Kompaund ek mali yük (USD/ton)':'بار مالی اضافی کامپاند (دلار/تن)','Varsayım, doğrulanmadı':'فرض، تأیید نشده','Fire (%)':'ضایعات/دورریز (٪)',
'Diğer masraf (USD/ton)':'سایر هزینه‌ها (دلار/تن)','Gümrükleme, antrepo, finansman vb.':'ترخیص، انبار، تأمین مالی و غیره','Satış fiyatı (USD/ton)':'قیمت فروش (دلار/تن)',
'Fason / kompaund dönüşüm':'تولید قراردادی / تبدیل کامپاند','Fason işlemi':'نوع فرایند قراردادی','Otomatik (renk/katkı varsa kompaund)':'خودکار (در صورت رنگ/افزودنی: کامپاند)',
'Kırma + yıkama':'خردایش + شستشو','Granülleme (ekstrüzyon)':'گرانول‌سازی (اکسترود)','Kompaundlama (katkılı)':'کامپاندسازی (با افزودنی)',
'Fason ücreti (USD/ton girdi)':'کارمزد تولید قراردادی (دلار/تن ورودی)','Tahmini':'تخمینی','Tahmini varsayım':'فرض تخمینی',
'Enerji (USD/ton girdi)':'انرژی (دلار/تن ورودی)','Fason ücretine dahil değilse girin':'اگر در کارمزد گنجانده نشده وارد کنید','Fason gidiş-dönüş nakliye (USD/ton)':'حمل رفت‌وبرگشت قراردادی (دلار/تن)',
'Katkı reçetesi':'دستورالعمل افزودنی‌ها','Oranlar ve birim fiyatlar sektör pratiğine dayalı':'نسبت‌ها و قیمت‌های واحد بر پایه رویه صنعت','tahmini başlangıç değerleridir':'مقادیر اولیه تخمینی هستند',
', kesin reçete değildir; tedarikçi ve laboratuvar sonucunuza göre düzenleyin. Tür ve renk seçince yeniden doldurulur (elle değişiklikler ezilir).':'، دستورالعمل قطعی نیستند؛ بر اساس تأمین‌کننده و نتیجه آزمایشگاه ویرایش کنید. با انتخاب نوع و رنگ دوباره پر می‌شوند (تغییرات دستی بازنویسی می‌شود).',
'Bileşen':'جزء','kg/ton ürün':'کیلوگرم/تن محصول','USD/kg':'دلار/کیلوگرم','USD/ton':'دلار/تن','Toplam':'جمع',
'MFI ayarlayıcı (virgin yüksek MFI harman / peroksit MB)':'تنظیم‌کننده MFI (مخلوط نو با MFI بالا / مستربچ پراکسید)','Antioksidan MB':'مستربچ آنتی‌اکسیدان','UV stabilizatör MB':'مستربچ پایدارکننده UV',
'Pigment / renk masterbatch':'رنگدانه / مستربچ رنگ','Dolgu (CaCO3)':'پرکننده (CaCO3)','İşlem yardımcısı (PPA/slip)':'کمک‌فرایند (PPA/اسلیپ)',
'Maliyet dökümü':'تفکیک هزینه','Kalem':'ردیف','USD/ton girdi':'دلار/تن ورودی','Parti USD':'دلار محموله','Hammadde alış':'خرید ماده اولیه','Nakliye':'حمل',
'Gümrük vergisi':'حقوق گمرکی','Kompaund ek mali yük (varsayım)':'بار مالی اضافی کامپاند (فرض)','Fason ücreti':'کارمزد تولید قراردادی','Enerji':'انرژی','Fason nakliye':'حمل قراردادی',
'Katkı reçetesi (':'دستورالعمل افزودنی (','ton ürün':'تن محصول','Diğer masraf':'سایر هزینه‌ها',
'Kompaund dönüşüm maliyeti (fason+enerji+nakliye+katkı) / ton ürün':'هزینه تبدیل کامپاند (قراردادی+انرژی+حمل+افزودنی) / تن محصول','Toplam maliyet':'کل هزینه',
'Satılacak ürün (ton) = girdi × (1−fire) + katkı':'محصول قابل فروش (تن) = ورودی × (۱−ضایعات) + افزودنی','Satış geliri':'درآمد فروش','Parti marjı':'حاشیه سود محموله','/ton':'/تن',
'KDV (indirilebilir, geçici nakit çıkışı)':'مالیات بر ارزش افزوده (قابل کسر، خروج موقت نقد)',
'Maliyet / ton ürün':'هزینه / تن محصول','Marj / ton':'حاشیه / تن','maliyete göre':'نسبت به هزینه','Kompaund dönüşüm / ton':'تبدیل کامپاند / تن','fason+enerji+nakliye+katkı':'قراردادی+انرژی+حمل+افزودنی',
'KDV nakit bağlama':'نقد مسدودشده مالیات ارزش افزوده','indirilebilir':'قابل کسر',
'Hesap için alış ve satış fiyatını elle girin. Bu değerler otomatik çekilmez.':'برای محاسبه قیمت خرید و فروش را دستی وارد کنید. این مقادیر خودکار دریافت نمی‌شوند.',
'Pozitif marj':'حاشیه مثبت','Negatif marj':'حاشیه منفی','parti':'محموله','ton başına':'به‌ازای هر تن','Ek mali yük':'بار مالی اضافی','USD/ton varsayılmıştır; doğrulanmamıştır. Düz granül/çapak için 0 olarak değerlendirilir; GTİP ve belge durumunu teyit edin.':'دلار/تن فرض شده و تأیید نشده است. برای گرانول/ضایعات ساده صفر در نظر گرفته می‌شود؛ تعرفه و وضعیت مدارک را تأیید کنید.','Fire':'ضایعات','yüksek.':'بالا است.',
'Hazır senaryolar':'سناریوهای آماده','1: Fason HDPE (%25 taahhüt)':'۱: HDPE قراردادی (۲۵٪ تعهد ارزی)','2: Fason + %0 kur kaybı + DİİB':'۲: قراردادی + ۰٪ زیان نرخ + DİİB','3: %100 resmi taahhüt tuzağı':'۳: تله ۱۰۰٪ تعهد رسمی','4: Orijinal LDPE 2420D':'۴: LDPE اصل 2420D','5: Orijinal Moblen PP 552R':'۵: PP اصل Moblen 552R',
'Ürün şablonu':'قالب محصول','-- Elle düzenlenen --':'-- ویرایش دستی --','Fason HDPE Granül (Mavi/Beyaz/Natural)':'گرانول HDPE قراردادی (آبی/سفید/طبیعی)','Orijinal Şişirme Elteks BL3 (235k T)':'اصل بادی التکس BL3 (۲۳۵ هزار ت)','Orijinal İğne/Nayleks X5 (235k T)':'اصل X5 نخ/نایلکس (۲۳۵ هزار ت)','Orijinal LDPE 2420D (250k T)':'LDPE اصل 2420D (۲۵۰ هزار ت)','Orijinal Moblen PP 552R (423k T)':'PP اصل Moblen 552R (۴۲۳ هزار ت)',
'Türkiye vergi / gözetim rejimi':'رژیم مالیات / نظارت ترکیه','DİİB (Dahilde İşleme — $0 vergi)':'DİİB (پردازش داخلی — مالیات ۰ دلار)',
'Fason granüle çevir (3915→3901): sınırda çapak reddi riskini önler':'تبدیل به گرانول (3915→3901): خطر رد ضایعات در مرز را کم می‌کند','Kompaund olarak beyan et (Mehr 1405 kısıtı ve İGV uyarısı)':'اظهار به‌عنوان کامپاند (محدودیت مهر ۱۴۰۵ و هشدار İGV)','Kârı sermayeye ekle (bileşik büyüme)':'افزودن سود به سرمایه (رشد مرکب)',
'Eski hesaplayıcı girdileri':'ورودی‌های ماشین‌حساب قدیمی','Varsayılan sayılar eski hesaplayıcıdan alınmıştır, güncel değildir. Fiyatlar toman cinsindendir.':'اعداد پیش‌فرض از ماشین‌حساب قدیمی گرفته شده و به‌روز نیستند. قیمت‌ها به تومان است.',
'Dolar serbest (toman)':'دلار آزاد (تومان)','Dolar ticari resmi (toman)':'دلار رسمی تجاری (تومان)','Tır tonajı (ton)':'تناژ کامیون (تن)','İran alış fiyatı (toman/kg)':'قیمت خرید ایران (تومان/کیلوگرم)','İran fason işçilik (toman/kg)':'دستمزد تولید قراردادی ایران (تومان/کیلوگرم)',
'Lojistik + çıkış gideri (USD/ton)':'لجستیک + هزینه خروج (دلار/تن)','Döviz taahhüdü payı (%)':'سهم تعهد ارزی (٪)','TR vergi + gözetim (USD/ton)':'مالیات + نظارت ترکیه (دلار/تن)','TR teslim satış (USD/ton)':'فروش تحویل ترکیه (دلار/تن)','Yıllık tur sayısı':'تعداد سفر در سال','Başlangıç sermaye (USD)':'سرمایه اولیه (دلار)',
'Canlı analiz':'تحلیل زنده','Maliyet şelalesi (USD/ton)':'آبشار هزینه (دلار/تن)','Sermaye büyümesi ve %280 hedef':'رشد سرمایه و هدف ۲۸۰٪','Döküm':'جزئیات','CSV indir':'دانلود CSV',
'İran çıkış':'خروج ایران','Lojistik':'لجستیک','Kur kaybı':'زیان نرخ','TR vergi':'مالیات ترکیه','Net kâr':'سود خالص','TR satış':'فروش ترکیه','Hedef %280':'هدف ۲۸۰٪','Başlangıç':'شروع','Tur ':'سفر ',
'İran çıkış maliyeti (B8)':'هزینه خروج ایران (B8)','Lojistik (B9)':'لجستیک (B9)','Döviz taahhüdü kur kaybı (B11)':'زیان نرخ تعهد ارزی (B11)','TR vergi + gözetim (B12)':'مالیات + نظارت ترکیه (B12)','Toplam maliyet (B14)':'کل هزینه (B14)','Satış (B13)':'فروش (B13)','Net kâr (B15)':'سود خالص (B15)','Sefer başı ROI (B16)':'بازده هر سفر ROI (B16)','Bir tır net kâr':'سود خالص یک کامیون','Yıl sonu sermaye':'سرمایه پایان سال','tur':'سفر','Değer':'مقدار',
'Net kâr / ton':'سود خالص / تن','Maliyet':'هزینه','Satış':'فروش','Sefer ROI':'ROI هر سفر','Tır net:':'خالص کامیون:','Yıllık getiri':'بازده سالانه','Toplam maliyet / ton':'کل هزینه / تن',
'Pozitif operasyon kârı':'سود عملیاتی مثبت','sefer başı getiri':'بازده هر سفر','tam tırda net nakit kâr':'سود نقد خالص یک کامیون کامل','Negatif marj':'حاشیه منفی','maliyet TR satış fiyatını aştı. Döviz taahhüdü, vergi rejimi veya alış fiyatını gözden geçirin.':'هزینه از قیمت فروش ترکیه بیشتر شد. تعهد ارزی، رژیم مالیاتی یا قیمت خرید را بازبینی کنید.',
'Güvenli gümrük hattı: 3901 granül.':'مسیر گمرکی امن: گرانول 3901.','Fasonla granüle çevirmek sınırda 3915 çapak reddi riskini azaltır.':'تبدیل به گرانول خطر رد ضایعات 3915 را در مرز کم می‌کند.','3915 çapak riski:':'ریسک ضایعات 3915:','doğrudan çapak/hurda çıkışı sınırda reddedilme veya ek inceleme riski taşır.':'صادرات مستقیم ضایعات/قراضه خطر رد یا بازرسی بیشتر در مرز دارد.',
'Kompaund beyanı uyarısı (Mehr 1405):':'هشدار اظهار کامپاند (مهر ۱۴۰۵):','İran çıkış kısıtına ve Türkiye\'de ilave gümrük vergisi (İGV) riskine takılabilir.':'ممکن است به محدودیت خروج ایران و ریسک حقوق گمرکی اضافی (İGV) در ترکیه برخورد کند.',
'%0 kur kaybı (tam mahsup):':'۰٪ زیان نرخ (تهاتر کامل):','resmi–serbest kur makasındaki erime sıfırlandı.':'فرسایش ناشی از اختلاف نرخ رسمی و آزاد صفر شد.','Döviz taahhüdü erimesi':'فرسایش تعهد ارزی','bedelin resmi kurdan bozdurulması ton başına kârı eritiyor.':'تبدیل بهای کالا با نرخ رسمی سود هر تن را کم می‌کند.',
'DİİB vergi kalkanı aktif ($0).':'سپر مالیاتی DİİB فعال است (۰ دلار).','DİİB\'li alıcıya dönmek marjı doğrudan artırır.':'روی آوردن به خریدار دارای DİİB حاشیه را مستقیم بالا می‌برد.',

'Türkiye referans fiyatları (virgin)':'قیمت‌های مرجع ترکیه (نو)','Ürün (virgin)':'محصول (نو)','Aralık':'بازه','Orta':'میانه','Satışa uygula':'اعمال به فروش','aylık ortalama':'میانگین ماهانه','spot':'لحظه‌ای','çekildi':'دریافت شد',
'Geri dönüşüm (çapak/regrind granül) ve renk bazlı (natürel/beyaz/gri/mavi/karışık) Türkiye fiyatı için doğrulanmış, herkese açık güvenilir kaynak bulunamadı:':'برای قیمت ترکیه‌ی بازیافتی (ضایعات/گرانول بازیافتی) و بر پایه رنگ (طبیعی/سفید/خاکستری/آبی/مخلوط) منبع عمومی و معتبر تأییدشده‌ای پیدا نشد:','veri yok':'داده‌ای نیست','. Virgin fiyat tavan referanstır; geri dönüşüm satış fiyatını kendiniz girin.':'. قیمت نو سقف مرجع است؛ قیمت فروش بازیافتی را خودتان وارد کنید.',
'Veri kaynakları ve durum':'منابع داده و وضعیت','Otomatik':'خودکار','Liste':'لیست','Veri yok':'داده‌ای نیست','Çekilemedi':'دریافت نشد',
'open.er-api.com, yedek frankfurter.dev (sunucu API, 10 dk önbellek)':'open.er-api.com، پشتیبان frankfurter.dev (API سرور، کش ۱۰ دقیقه)','tgju.org serbest piyasa; çekilemezse elle':'tgju.org بازار آزاد؛ در صورت عدم دریافت دستی','USD/toman':'دلار/تومان',
'İran borsa (IME), serbest piyasa, çapak':'بورس ایران (IME)، بازار آزاد، ضایعات','Kullanıcının verdiği liste (13 Azar 1405), data/iran-prices.json; otomatik çekilmez, yeni liste yüklenerek güncellenir':'لیست ارائه‌شده توسط کاربر (۱۳ آذر ۱۴۰۵)، data/iran-prices.json؛ خودکار دریافت نمی‌شود، با بارگذاری لیست جدید به‌روز می‌شود',
'Türkiye virgin fiyat':'قیمت نو ترکیه','b2bPolymers.com (sunucu, 6 saat önbellek)':'b2bPolymers.com (سرور، کش ۶ ساعت)','Türkiye geri dönüşüm / renk fiyatı':'قیمت بازیافتی / رنگ ترکیه','güvenilir açık kaynak yok; elle (cihazda saklanır)':'منبع عمومی معتبر نیست؛ دستی (روی دستگاه ذخیره می‌شود)','Petkim':'پتکیم','fiyat yayımlamıyor':'قیمت منتشر نمی‌کند',
'Fason ücreti (kırma/granülleme/kompaund)':'کارمزد قراردادی (خردایش/گرانول/کامپاند)',
'Yalnızca resmi borsa, kur sağlayıcıları ve bilinen sektör portalları kaynak kabul edilir; doğrulanamayan ilan sayfaları kullanılmaz. Fiyat uydurulmaz.':'فقط بورس رسمی، ارائه‌دهندگان نرخ ارز و پورتال‌های شناخته‌شده صنعت منبع پذیرفته می‌شوند؛ آگهی‌های تأییدنشده استفاده نمی‌شوند. قیمت ساختگی نیست.',
'Uyarı:':'هشدار:','Ek mali yük (HDPE 3901.20: 200, LDPE/LLDPE 3901.10: 120 USD/ton), gümrük %6,5 ve KDV %20 doğrulanmamış varsayımlardır; mevzuat değişebilir. Karar öncesi gümrük müşavirinizle teyit edin. KDV indirilebilir olduğu için maliyete eklenmez, yalnızca nakit bağlama olarak gösterilir. Bu araç yatırım/hukuk danışmanlığı değildir.':'بار مالی اضافی (HDPE 3901.20: ۲۰۰، LDPE/LLDPE 3901.10: ۱۲۰ دلار/تن)، حقوق گمرکی ۶٫۵٪ و مالیات ارزش افزوده ۲۰٪ فرض‌هایی تأییدنشده‌اند؛ مقررات ممکن است تغییر کند. پیش از تصمیم با ترخیص‌کار گمرکی خود تأیید کنید. چون مالیات ارزش افزوده قابل کسر است به هزینه اضافه نمی‌شود و فقط به‌عنوان نقد مسدودشده نشان داده می‌شود. این ابزار مشاوره سرمایه‌گذاری/حقوقی نیست.',
'Liste tarihi:':'تاریخ لیست:','serbest kur':'نرخ آزاد','borsa baz kuru':'نرخ پایه بورس','Fiyatlar kullanıcının verdiği listeden alındı, otomatik güncellenmez.':'قیمت‌ها از لیست ارائه‌شده توسط کاربر گرفته شده و خودکار به‌روز نمی‌شوند.',
'Tür / sınıf':'نوع / رده','Üretici':'تولیدکننده','TR geri dönüşüm satış USD/ton (elle)':'فروش بازیافتی ترکیه دلار/تن (دستی)','Seç':'انتخاب','borsa':'بورس','serbest':'بازار آزاد','capak':'ضایعات','öğütülmemiş hurda':'قراضه خردنشده',
'Listede veri yok:':'در لیست داده‌ای نیست:','İran listesi yüklenemedi.':'لیست ایران بارگذاری نشد.',
'Tür:':'نوع:','Akışkanlık:':'روانی:','Renk:':'رنگ:','Kullanım:':'کاربرد:','Natürel/mavi/karışık':'طبیعی/آبی/مخلوط','Natürel/beyaz/renkli':'طبیعی/سفید/رنگی','Natürel/şeffaf':'طبیعی/شفاف','Siyah/mavi':'مشکی/آبی','Şeffaf/natürel':'شفاف/طبیعی','Natürel/beyaz/gri/karışık':'طبیعی/سفید/خاکستری/مخلوط','Natürel/renkli':'طبیعی/رنگی','Şeffaf/mavi/yeşil':'شفاف/آبی/سبز',
'HDPE şişirme':'HDPE بادی','HDPE enjeksiyon':'HDPE تزریقی','HDPE film':'HDPE فیلم','HDPE boru':'HDPE لوله','LDPE film':'LDPE فیلم','LLDPE film':'LLDPE فیلم','PP enjeksiyon/homopolimer':'PP تزریقی/هموپلیمر','PP kopolimer':'PP کوپلیمر','Diğer':'سایر',
'(şişirme)':'(بادی)','Bidon, varil, şişe':'گالن، بشکه، بطری','Kasa, kapak, sandalye':'جعبه، درب، صندلی','Elteks, poşet, çöp torbası':'التکس، کیسه، کیسه زباله','Boru, tesisat':'لوله، تأسیسات','Jelatin, streç, poşet':'سلفون، استرچ، کیسه','Streç, ambalaj filmi':'استرچ، فیلم بسته‌بندی','Kasa, ev eşyası, oto parça':'جعبه، لوازم خانگی، قطعات خودرو','Darbe dayanımı gereken ürünler':'محصولات نیازمند مقاومت ضربه',
'Veri yok: Türkiye Real satış fiyatı otomatik alınamadı, elle girin.':'داده‌ای نیست: قیمت فروش واقعی ترکیه خودکار دریافت نشد، دستی وارد کنید.','Elle girdiniz (bu cihazda kayıtlı)':'دستی وارد کردید (روی این دستگاه ذخیره شد)',
'Tahmin:':'تخمین:','Sektör pratiği, kesin reçete değil.':'رویه صنعت است، دستورالعمل قطعی نیست.','Şişirme: kapalı hacimli ürünlerde UV; MFI sapmasını virgin harmanla düzeltin':'بادی: برای محصولات حجمی UV؛ انحراف MFI را با مخلوط نو اصلاح کنید','Enjeksiyon: yüksek MFI için virgin harman':'تزریقی: برای MFI بالا مخلوط نو','Elteks/film: PPA akış ve yüzey için':'التکس/فیلم: PPA برای جریان و سطح','Boru: karbon siyahı pigment, UV için siyah':'لوله: رنگدانه دوده، مشکی برای UV','Film: slip/antiblock ayrıca gerekebilir':'فیلم: اسلیپ/آنتی‌بلاک جداگانه ممکن است لازم باشد','PP: ısıl stabilizatör; dolgu ile maliyet düşer, mekanik özellik azalır':'PP: پایدارکننده حرارتی؛ پرکننده هزینه را کم و خواص مکانیکی را کاهش می‌دهد','PP kopolimer: darbe korunsun diye dolgu düşük':'PP کوپلیمر: پرکننده کم برای حفظ مقاومت ضربه','PET: reçete bu araçta tanımlı değil, elle girin':'PET: دستورالعمل در این ابزار تعریف نشده، دستی وارد کنید','Elle girin':'دستی وارد کنید',
'Siyah/koyu MB ~%2 (karışık rengi kapatmak için)':'مستربچ مشکی/تیره ~۲٪ (برای پوشاندن رنگ مخلوط)','TiO2 beyaz MB ~%3':'مستربچ سفید TiO2 ~۳٪','Gri MB ~%1,5':'مستربچ خاکستری ~۱٫۵٪','Mavi MB ~%1,5':'مستربچ آبی ~۱٫۵٪',
'Kırma+yıkama':'خردایش+شستشو','Granülleme':'گرانول‌سازی','Kompaundlama':'کامپاندسازی','varsayılan':'پیش‌فرض','tahmini aralık':'بازه تخمینی','Türkiye için yayımlanmış güncel fason fiyat bulunamadı':'قیمت منتشرشده‌ی به‌روز تولید قراردادی برای ترکیه پیدا نشد','sayılar kaynaksız tahmindir. Başlangıç noktası: eski hesaplayıcınızdaki İran fason ücreti (25.000 toman/kg ≈ $82–86/ton). Fasoncudan teklif alıp düzeltin.':'اعداد تخمین بدون منبع‌اند. نقطه شروع: کارمزد قراردادی ایران در ماشین‌حساب قدیمی شما (۲۵٬۰۰۰ تومان/کیلوگرم ≈ ۸۲–۸۶ دلار/تن). از واحد قراردادی پیشنهاد بگیرید و اصلاح کنید.',
'Kur çekiliyor…':'در حال دریافت نرخ…','USD/TRY çekilemedi, elle girin.':'دلار/لیر دریافت نشد، دستی وارد کنید.','USD/toman çekilemedi, elle girin.':'دلار/تومان دریافت نشد، دستی وارد کنید.','Kur API\'sine ulaşılamadı; elle girin.':'دسترسی به API نرخ ارز ممکن نشد؛ دستی وارد کنید.','sağlayıcı:':'ارائه‌دهنده:','çekildi:':'دریافت شد:','tarih:':'تاریخ:','Kaynak':'منبع',
'b2bPolymers fiyatları çekilemedi; elle girin.':'قیمت‌های b2bPolymers دریافت نشد؛ دستی وارد کنید.',
'Geçersiz JSON: rows ve rates alanları gerekli.':'JSON نامعتبر: فیلدهای rows و rates لازم است.','elle girin':'دستی وارد کنید','elle':'دستی'
};
var keys=Object.keys(FA).sort(function(a,b){return b.length-a.length});
function tx(s){if(!s||!/[A-Za-zÇĞİÖŞÜçğıöşü]/.test(s))return s;var o=s;for(var i=0;i<keys.length;i++){if(o.indexOf(keys[i])>-1)o=o.split(keys[i]).join(FA[keys[i]]);}return o;}
var lang=(function(){try{return localStorage.getItem('lang')||'tr'}catch(e){return 'tr'}})();
window.__lang=lang;
function setLang(l){try{localStorage.setItem('lang',l)}catch(e){}location.reload();}
window.setLang=setLang;
function walk(n){
 if(n.nodeType===3){var p=n.parentNode&&n.parentNode.nodeName;if(p==='SCRIPT'||p==='STYLE')return;var t=tx(n.nodeValue);if(t!==n.nodeValue)n.nodeValue=t;return;}
 if(n.nodeType!==1)return;
 if(n.nodeName==='SCRIPT'||n.nodeName==='STYLE')return;
 ['placeholder','title'].forEach(function(a){if(n.hasAttribute&&n.hasAttribute(a)){var v=n.getAttribute(a),t=tx(v);if(t!==v)n.setAttribute(a,t);}});
 for(var c=n.firstChild;c;c=c.nextSibling)walk(c);
}
function mount(){
 var h=document.querySelector('header');
 if(h){h.style.display='flex';h.style.justifyContent='space-between';h.style.alignItems='center';h.style.gap='8px';
  var d=document.createElement('div');d.style.cssText='display:flex;gap:4px;flex:0 0 auto';
  d.innerHTML='<button id="lg-tr" style="padding:6px 10px">TR</button><button id="lg-fa" style="padding:6px 10px">FA</button>';h.appendChild(d);
  var on=document.getElementById('lg-'+lang);on.style.background='var(--ac)';on.style.color='#061224';
  document.getElementById('lg-tr').onclick=function(){setLang('tr')};document.getElementById('lg-fa').onclick=function(){setLang('fa')};}
 if(lang==='fa'){
  document.documentElement.lang='fa';document.documentElement.dir='rtl';
  var st=document.createElement('style');st.textContent='html[dir=rtl] .warn{border-left:0;border-right:4px solid var(--am)}html[dir=rtl] .warn.ok{border-right-color:var(--gn)}html[dir=rtl] .warn.bad{border-right-color:var(--rd)}html[dir=rtl] td,html[dir=rtl] th{text-align:right}html[dir=rtl] td.n,html[dir=rtl] th.n{text-align:left}html[dir=rtl] input,html[dir=rtl] select{direction:ltr;text-align:right}html[dir=rtl] input[type=checkbox]{margin-left:6px}html[dir=rtl] header>div:last-child{direction:ltr}';
  document.head.appendChild(st);
  document.title='هامادده پرو – ماشین‌حساب واردات و تولید قراردادی';
  walk(document.body);
  var busy=false;new MutationObserver(function(ms){if(busy)return;busy=true;ms.forEach(function(m){if(m.type==='characterData')walk(m.target);m.addedNodes.forEach(walk);});busy=false;}).observe(document.body,{childList:true,characterData:true,subtree:true});
 }
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount);else mount();
})();
