/* Sayt tillari: uz (asosiy), ru, en, tr.
 * Lug'at: o'zbekcha matn -> [ru, en, tr]. Sahifadagi matn tugunlari va placeholder/aria-label/alt shu lug'at bo'yicha almashtiriladi.
 * Yangi matn qo'shilsa — shu yerga kalit qo'shing (kalit = o'zbekcha matn, bo'shliqlar bitta qilib).
 * Telegram postlari (.news-card ichidagi matn) asl tilida qoladi. */
(function () {
  const LANGS = ['uz', 'ru', 'en', 'tr'];
  const LABEL = { uz: 'UZ', ru: 'RU', en: 'EN', tr: 'TR' };
  const IDX = { ru: 0, en: 1, tr: 2 };

  const T = {
    // ---- 40 ta himoya keysi qo'llanmasi (26.12.2026) ----
    "Biznes ombudsman amaliyotida tadbirkor huquqlarini himoya qilish: 40 ta keys": ["Защита прав предпринимателей в практике Бизнес-омбудсмана: 40 кейсов", "Protecting entrepreneurs' rights in Business Ombudsman practice: 40 cases", "İş Ombudsmanı uygulamasında girişimci haklarının korunması: 40 vaka"],
    "Biznes ombudsman Telegram kanalining 2024–2026 yillardagi 4 053 ta posti asosida 40 ta umumlashgan keys: soliq, bank, kommunal, tekshiruvlar, yer va mulk, shartnoma qarzlari, davlat xizmatlari. Tadbirkorlar va shu'ba xodimlari uchun.": ["40 обобщённых кейсов по 4 053 постам Telegram-канала Бизнес-омбудсмана за 2024–2026 годы: налоги, банки, коммунальные услуги, проверки, земля и имущество, договорные долги, государственные услуги. Для предпринимателей и сотрудников отдела.", "40 consolidated cases based on 4,053 posts of the Business Ombudsman's Telegram channel for 2024–2026: tax, banking, utilities, inspections, land and property, contract debts, public services. For entrepreneurs and the office's staff.", "İş Ombudsmanı Telegram kanalının 2024–2026 yıllarına ait 4.053 gönderisine dayanan 40 genelleştirilmiş vaka: vergi, bankacılık, kamu hizmetleri, denetimler, arazi ve mülk, sözleşme borçları, devlet hizmetleri. Girişimciler ve şube çalışanları için."],
    // ---- 28 ta keys qo'llanmasi (26.12.2026) ----
    "Biznes ombudsman vakolatiga taalluqli da'volar bo'yicha 28 ta keys": ["28 кейсов по искам, относящимся к компетенции Бизнес-омбудсмана", "28 cases on claims within the Business Ombudsman's remit", "İş Ombudsmanının yetki alanındaki davalara ilişkin 28 vaka"],
    "Iqtisodiy sud amaliyotidan 28 ta ish tahlili: jarimalar, yer va ijara, qurilish, soliq, davlat xaridlari, elektr energiyasi va bank. Har birida holat, sud xulosasi, huquqiy asos va amaliy tavsiya.": ["Разбор 28 дел из практики экономических судов: штрафы, земля и аренда, строительство, налоги, госзакупки, электроэнергия и банки. По каждому — обстоятельства, вывод суда, правовое основание и практическая рекомендация.", "Analysis of 28 cases from economic court practice: fines, land and leases, construction, tax, public procurement, electricity and banking. Each covers the facts, the court's conclusion, the legal basis and a practical recommendation.", "Ekonomi mahkemeleri uygulamasından 28 davanın analizi: para cezaları, arazi ve kira, inşaat, vergi, kamu alımları, elektrik ve bankacılık. Her birinde olay, mahkemenin sonucu, hukuki dayanak ve pratik öneri yer alır."],
    // ---- sud qo'llanmasi (24.12.2026) ----
    "Sudda tadbirkor huquqini himoya qilish: amaliy qo'llanma": ["Защита прав предпринимателя в суде: практическое пособие", "Protecting entrepreneurs' rights in court: a practical guide", "Mahkemede girişimci haklarının korunması: pratik kılavuz"],
    "Biznes-ombudsman xodimlari uchun: tadbirkor bilan birinchi uchrashuvdan sud majlisi yakunigacha. Da'vo turini tanlash, davlat xaridlari bo'yicha nizolar, suddagi nutq va 7 ta tayyor ilova.": ["Для сотрудников Бизнес-омбудсмана: от первой встречи с предпринимателем до завершения судебного заседания. Выбор вида иска, споры по государственным закупкам, выступление в суде и 7 готовых приложений.", "For Business Ombudsman staff: from the first meeting with an entrepreneur to the end of the court hearing. Choosing the type of claim, public procurement disputes, speaking in court and 7 ready-to-use annexes.", "İş Ombudsmanı çalışanları için: girişimciyle ilk görüşmeden duruşmanın sonuna kadar. Dava türünün seçimi, kamu alımı uyuşmazlıkları, mahkemede konuşma ve 7 hazır ek."],
    "Savol-javob": ["Вопросы и ответы", "Q&A", "Soru-cevap"],
    "Tekshiruvlar, jarimalar va tadbirkor huquqlari haqida qisqa javoblar. Bu umumiy ma'lumot: aniq vaziyat bo'yicha murojaat qiling.": ["Короткие ответы о проверках, штрафах и правах предпринимателя. Это общая информация: по конкретной ситуации обратитесь к нам.", "Short answers on inspections, fines and entrepreneurs' rights. This is general information: please contact us about your specific case.", "Denetimler, cezalar ve girişimci hakları hakkında kısa cevaplar. Bu genel bilgidir: somut durumunuz için bize başvurun."],
    // ---- telefon tugmalari, Shorts, aloqa formasi ----
    "Qo'ng'iroq": ["Позвонить", "Call", "Ara"],
    "Qisqa videolar": ["Короткие видео", "Short videos", "Kısa videolar"],
    "Yangi qonunlar va tadbirkor huquqlari — ikki daqiqada, sodda tilda.": ["Новые законы и права предпринимателя — за две минуты, простым языком.", "New laws and entrepreneurs' rights in two minutes, in plain language.", "Yeni yasalar ve girişimci hakları — iki dakikada, sade bir dille."],
    "Barcha qisqa videolar →": ["Все короткие видео →", "All short videos →", "Tüm kısa videolar →"],
    "Bu bo'limda hozircha video yo'q": ["В этом разделе пока нет видео", "No videos in this section yet", "Bu bölümde henüz video yok"],
    "Savolingiz": ["Ваш вопрос", "Your question", "Sorunuz"],
    "Vaziyatni qisqacha yozing": ["Кратко опишите ситуацию", "Briefly describe the situation", "Durumu kısaca yazın"],
    "Telegram orqali yuborish": ["Отправить через Telegram", "Send via Telegram", "Telegram ile gönder"],
    "Pochta orqali": ["По почте", "By email", "E-posta ile"],
    "Tugma bosilganda yozganlaringiz tayyor xabar bo'lib ochiladi. Uni o'zingiz yuborasiz.": ["После нажатия откроется готовое сообщение с вашим текстом. Отправляете его вы сами.", "The button opens a ready message with your text. You send it yourself.", "Düğmeye basınca metniniz hazır mesaj olarak açılır. Mesajı siz gönderirsiniz."],
    "Telegram ochildi: matn tayyor, endi «Yuborish» tugmasini bosing.": ["Telegram открыт: текст готов, нажмите «Отправить».", "Telegram is open: your text is ready, now press Send.", "Telegram açıldı: metin hazır, şimdi «Gönder» düğmesine basın."],
    "Pochta dasturi ochildi: matn tayyor, endi xatni jo'nating.": ["Почта открыта: текст готов, отправьте письмо.", "Your mail app is open: the text is ready, now send the email.", "E-posta uygulaması açıldı: metin hazır, şimdi gönderin."],
    "Alisher Abduraxmanov ish kabinetida": ["Алишер Абдурахманов в рабочем кабинете", "Alisher Abdurakhmanov in his office", "Alişer Abdurahmanov çalışma odasında"],
    // ---- menyu, sarlavha, umumiy ----
    "ALISHER ABDURAXMANOV": ["АЛИШЕР АБДУРАХМАНОВ", "ALISHER ABDURAKHMANOV", "ALİŞER ABDURAHMANOV"],
    "Alisher Abduraxmanov": ["Алишер Абдурахманов", "Alisher Abdurakhmanov", "Alişer Abdurahmanov"],
    "Huquqshunos · Ekspert": ["Юрист · Эксперт", "Lawyer · Expert", "Hukukçu · Uzman"],
    "Huquqshunos Ekspert": ["Юрист-эксперт", "Lawyer & Expert", "Hukukçu Uzman"],
    "Huquqshunos": ["Юрист", "Lawyer", "Hukukçu"],
    "Ekspert": ["Эксперт", "Expert", "Uzman"],
    "Bosh sahifa": ["Главная", "Home", "Ana sayfa"],
    "Men haqimda": ["Обо мне", "About me", "Hakkımda"],
    "Faoliyat": ["Деятельность", "Career", "Kariyer"],
    "Yangiliklar": ["Новости", "News", "Haberler"],
    "Qo'llanmalar": ["Пособия", "Guides", "Kılavuzlar"],
    "QO'LLANMALAR": ["ПОСОБИЯ", "GUIDES", "KILAVUZLAR"],
    "Qo'llanmalar — Alisher Abduraxmanov · Huquqshunos Ekspert": ["Пособия — Алишер Абдурахманов · Юрист-эксперт", "Guides — Alisher Abdurakhmanov · Lawyer & Expert", "Kılavuzlar — Alişer Abdurahmanov · Hukukçu Uzman"],
    "Tadbirkorlar uchun tayyorlangan bukletlar va amaliy qo'llanmalar: yangi qonunchilik hujjatlari sodda tilda. Bepul ko'rish va PDF shaklida yuklab olish mumkin.": [
      "Буклеты и практические пособия для предпринимателей: новое законодательство простым языком. Можно бесплатно просмотреть и скачать в формате PDF.",
      "Booklets and practical guides for entrepreneurs: new legislation in plain language. Free to view and download as PDF.",
      "Girişimciler için hazırlanan broşürler ve pratik kılavuzlar: yeni mevzuat sade bir dille. Ücretsiz görüntüleyebilir ve PDF olarak indirebilirsiniz."],
    "Amaliy qo'llanma": ["Практическое пособие", "Practical guide", "Pratik kılavuz"],
    "Hajmi: 33 bet": ["Объём: 33 стр.", "Length: 33 pages", "Uzunluk: 33 sayfa"],
    "Hajmi: 24 bet": ["Объём: 24 стр.", "Length: 24 pages", "Uzunluk: 24 sayfa"],
    "Hajmi: 19 bet": ["Объём: 19 стр.", "Length: 19 pages", "Uzunluk: 19 sayfa"],
    "Buklet": ["Буклет", "Booklet", "Broşür"],
    "Ko'rish": ["Смотреть", "View", "Görüntüle"],
    "PDF yuklab olish": ["Скачать PDF", "Download PDF", "PDF indir"],
    "Huquqiy asos:": ["Правовая основа:", "Legal basis:", "Hukuki dayanak:"],
    "Tayyorlovchi: A. Abduraxmanov": ["Составитель: А. Абдурахманов", "Prepared by: A. Abdurakhmanov", "Hazırlayan: A. Abdurahmanov"],
    "Adadi: 200 nusxa": ["Тираж: 200 экз.", "Print run: 200 copies", "Baskı adedi: 200"],
    "Hozircha qo'llanmalar yo'q": ["Пока нет пособий", "No guides yet", "Henüz kılavuz yok"],
    "Tadbirkorlik faoliyati uchun muhim yangiliklar — PF-175-son Farmon": [
      "Важные новшества для предпринимательской деятельности — Указ УП-175",
      "Key changes for entrepreneurs — Presidential Decree PF-175",
      "Girişimcilik faaliyeti için önemli yenilikler — PF-175 sayılı Kararname"],
    "Prezidentning tadbirkorlar bilan VI ochiq muloqotida belgilangan vazifalar: 3 yillik moratoriy, «birinchi xato uchun — ogohlantirish» qoidasi, «Ikkinchi imkon» amnistiyasi, tadbirkor haqliligi prezumpsiyasi, jarimalarning 2 baravar qisqarishi va boshqa yangiliklar.": [
      "Задачи, определённые на VI открытом диалоге Президента с предпринимателями: 3-летний мораторий, правило «за первую ошибку — предупреждение», амнистия «Второй шанс», презумпция добросовестности предпринимателя, снижение штрафов в 2 раза и другие новшества.",
      "Tasks set at the President's 6th open dialogue with entrepreneurs: a 3-year moratorium on inspections, the “warning for a first offence” rule, the “Second Chance” amnesty, the presumption of the entrepreneur's good faith, fines cut by half and more.",
      "Cumhurbaşkanının girişimcilerle VI. açık diyaloğunda belirlenen görevler: 3 yıllık moratoryum, «ilk hataya uyarı» kuralı, «İkinci Şans» affı, girişimcinin haklılık karinesi, cezaların yarıya indirilmesi ve diğer yenilikler."],
    "O'zbekiston Respublikasi Prezidentining «Tadbirkorlar bilan VI ochiq muloqotida belgilangan vazifalarni amalga oshirish chora-tadbirlari to'g'risida»gi PF-175-son Farmoni": [
      "Указ Президента Республики Узбекистан УП-175 «О мерах по реализации задач, определённых на VI открытом диалоге с предпринимателями»",
      "Decree of the President of the Republic of Uzbekistan No. PF-175 “On measures to implement the tasks set at the 6th open dialogue with entrepreneurs”",
      "Özbekistan Cumhurbaşkanının «Girişimcilerle VI. açık diyalogda belirlenen görevlerin uygulanmasına ilişkin tedbirler hakkında» PF-175 sayılı Kararnamesi"],
    "«Biznes himoya»: QR-kodsiz tekshiruvchi ostonangizdan o'ta olmaydi": [
      "«Бизнес химоя»: проверяющий без QR-кода не переступит ваш порог",
      "“Business Protection”: no inspector crosses your threshold without a QR code",
      "«İş Koruması»: QR kodu olmayan müfettiş kapınızdan giremez"],
    "2026-yil 1-avgustdan tadbirkorga har bir tashrif GovControl tizimida QR-kod orqali ro'yxatdan o'tkaziladi. Bukletda tadbirkorning huquqlari, qoidani buzgan xizmatchi uchun javobgarlik va GovControl ilovasi imkoniyatlari tushuntirilgan.": [
      "С 1 августа 2026 года каждый визит к предпринимателю регистрируется в системе GovControl по QR-коду. В буклете разъясняются права предпринимателя, ответственность нарушившего правила служащего и возможности приложения GovControl.",
      "From 1 August 2026, every visit to a business is registered in the GovControl system via a QR code. The booklet explains the entrepreneur's rights, the liability of officials who break the rules and what the GovControl app can do.",
      "1 Ağustos 2026'dan itibaren girişimciye yapılan her ziyaret GovControl sisteminde QR kod ile kaydedilir. Broşürde girişimcinin hakları, kuralları ihlal eden memurun sorumluluğu ve GovControl uygulamasının olanakları açıklanmaktadır."],
    "O'zbekiston Respublikasi Prezidentining 2026-yil 17-apreldagi «Tadbirkorlik faoliyatiga noqonuniy aralashuvlarni cheklash va nazorat tadbirlarining shaffofligini oshirish chora-tadbirlari to'g'risida»gi PF-63-son Farmoni": [
      "Указ Президента Республики Узбекистан от 17 апреля 2026 года УП-63 «О мерах по ограничению незаконного вмешательства в предпринимательскую деятельность и повышению прозрачности контрольных мероприятий»",
      "Decree of the President of the Republic of Uzbekistan No. PF-63 of 17 April 2026 “On measures to limit unlawful interference in business activity and increase the transparency of inspections”",
      "Özbekistan Cumhurbaşkanının 17 Nisan 2026 tarihli «Girişimcilik faaliyetine hukuka aykırı müdahalelerin sınırlandırılması ve denetimlerin şeffaflığının artırılmasına ilişkin tedbirler hakkında» PF-63 sayılı Kararnamesi"],
    "Maqolalar": ["Статьи", "Articles", "Makaleler"],
    "Video": ["Видео", "Video", "Video"],
    "Sertifikatlar": ["Сертификаты", "Certificates", "Sertifikalar"],
    "Kontaktlar": ["Контакты", "Contacts", "İletişim"],
    "Bog'lanish": ["Связаться", "Contact", "İletişim"],
    "Dush–Juma 9:00 – 18:00": ["Пн–Пт 9:00 – 18:00", "Mon–Fri 9:00 – 18:00", "Pzt–Cum 9:00 – 18:00"],
    "Menyu": ["Меню", "Menu", "Menü"],
    "Asosiy navigatsiya": ["Основная навигация", "Main navigation", "Ana gezinme"],
    "Tilni tanlash": ["Выбор языка", "Choose language", "Dil seçimi"],
    "Yopish": ["Закрыть", "Close", "Kapat"],
    "Breadcrumb": ["Навигация", "Breadcrumb", "Gezinme"],
    "Barchasi": ["Все", "All", "Tümü"],
    "Batafsil →": ["Подробнее →", "Learn more →", "Ayrıntılar →"],

    // ---- hero ----
    "KUCH —": ["СИЛА —", "STRENGTH LIES —", "GÜÇ —"],
    "ADOLATDADIR": ["В СПРАВЕДЛИВОСТИ", "IN JUSTICE", "ADALETTEDİR"],
    "Adliya, sud va biznes ombudsman tizimidagi ko'p yillik tajriba": ["Многолетний опыт в системе юстиции, судах и институте бизнес-омбудсмена", "Many years of experience in justice, the courts and the business ombudsman institution", "Adalet, yargı ve iş ombudsmanlığı sisteminde uzun yıllara dayanan deneyim"],
    "Adliya tizimi": ["Органы юстиции", "Justice system", "Adalet sistemi"],
    "Sud tizimi": ["Судебная система", "Judiciary", "Yargı sistemi"],
    "Biznes ombudsman": ["Бизнес-омбудсман", "Business ombudsman", "İş ombudsmanı"],
    "Bank sohasi": ["Банковская сфера", "Banking", "Bankacılık"],
    "Portfolioni ko'rish →": ["Смотреть портфолио →", "View portfolio →", "Portfolyoyu gör →"],
    "Video murojaatni ko'rish": ["Смотреть видеообращение", "Watch the video address", "Video mesajını izle"],
    "Video murojaat": ["Видеообращение", "Video address", "Video mesajı"],
    "Qadimgi bronza Adolat ma'budasi haykali va huquqiy kutubxona": ["Бронзовая статуя Фемиды и юридическая библиотека", "Bronze statue of Lady Justice and a law library", "Bronz Adalet heykeli ve hukuk kütüphanesi"],

    // ---- faoliyat ----
    "FAOLIYAT YO'LI": ["ПРОФЕССИОНАЛЬНЫЙ ПУТЬ", "CAREER PATH", "KARİYER YOLU"],
    "Faoliyat yo'li": ["Профессиональный путь", "Career path", "Kariyer yolu"],
    "Davlat boshqaruvi, odil sudlov va tadbirkorlik subyektlari huquqlarini himoya qilish tizimidagi izchil kasbiy bosqichlar.": ["Последовательные этапы профессионального пути в государственном управлении, правосудии и защите прав субъектов предпринимательства.", "Consistent career stages in public administration, the administration of justice and the protection of entrepreneurs' rights.", "Kamu yönetimi, yargı ve girişimci haklarının korunması alanlarında istikrarlı kariyer aşamaları."],
    "Har bir davr bo'yicha lavozim, asosiy natijalar hamda shu davrga tegishli maqolalar, videolar va sertifikatlar.": ["Должности и основные результаты каждого периода, а также относящиеся к нему статьи, видео и сертификаты.", "Positions and key results for each period, with the related articles, videos and certificates.", "Her döneme ait görevler ve temel sonuçlar ile ilgili makaleler, videolar ve sertifikalar."],
    "Andijon viloyat adliya boshqarmasi": ["Управление юстиции Андижанской области", "Andijan Regional Department of Justice", "Andican Bölge Adalet Müdürlüğü"],
    "Yetakchi maslahatchidan boshqarma boshlig'ining o'rinbosarigacha bo'lgan yo'l: normativ-huquqiy hujjatlar ekspertizasi va huquqiy targ'ibot.": ["Путь от ведущего консультанта до заместителя начальника управления: экспертиза нормативно-правовых актов и правовая пропаганда.", "From lead consultant to deputy head of department: legal review of regulations and legal awareness work.", "Baş danışmanlıktan müdür yardımcılığına: mevzuat incelemesi ve hukuki bilinçlendirme."],
    "Banklarda huquqiy maslahatchi": ["Юрисконсульт в банках", "Legal counsel at banks", "Bankalarda hukuk müşaviri"],
    "«Agrobank» va «Asaka» banklarida kredit, garov va shartnomaviy munosabatlarni huquqiy ta'minlash; xo'jalik sudida amaliyot.": ["Правовое сопровождение кредитных, залоговых и договорных отношений в банках «Агробанк» и «Асака»; практика в хозяйственном суде.", "Legal support of lending, collateral and contractual relations at Agrobank and Asaka Bank; practice at the commercial court.", "Agrobank ve Asaka bankalarında kredi, teminat ve sözleşme ilişkilerinin hukuki desteği; ticaret mahkemesinde uygulama."],
    "Farg'ona viloyat sudi raisining o'rinbosari": ["Заместитель председателя Ферганского областного суда", "Deputy Chairman of the Fergana Regional Court", "Fergana Bölge Mahkemesi Başkan Yardımcısı"],
    "11 yil iqtisodiy sudlarda: sudyalikdan sud raisi va viloyat sudi iqtisodiy ishlar bo'yicha sudlov hay'ati raisigacha.": ["11 лет в экономических судах: от судьи до председателя суда и председателя судебной коллегии по экономическим делам областного суда.", "11 years in the economic courts: from judge to court chairman and presiding judge of the regional court's economic panel.", "Ekonomik mahkemelerde 11 yıl: hâkimlikten mahkeme başkanlığına ve bölge mahkemesi ekonomik daire başkanlığına."],
    "2026 – HOZIR": ["2026 – НАСТ. ВРЕМЯ", "2026 – PRESENT", "2026 – GÜNÜMÜZ"],
    "Andijon viloyatidagi shu'ba mudiri": ["Заведующий отделом по Андижанской области", "Head of the Andijan Regional Office", "Andican Bölge Şubesi Müdürü"],
    "O'zbekiston Respublikasi Prezidenti huzuridagi Tadbirkorlik subyektlarining huquqlari va qonuniy manfaatlarini himoya qilish bo'yicha vakil devoni.": ["Аппарат Уполномоченного при Президенте Республики Узбекистан по защите прав и законных интересов субъектов предпринимательства.", "Office of the Commissioner under the President of the Republic of Uzbekistan for the Protection of the Rights and Legitimate Interests of Business Entities.", "Özbekistan Cumhurbaşkanlığı nezdinde Girişimcilerin Hak ve Meşru Menfaatlerini Koruma Temsilciliği."],
    "Yetakchi maslahatchi, katta maslahatchi": ["Ведущий консультант, старший консультант", "Lead consultant, senior consultant", "Baş danışman, kıdemli danışman"],
    "Bo'lim boshlig'i": ["Начальник отдела", "Head of division", "Şube müdürü"],
    "Boshqarma boshlig'ining o'rinbosari": ["Заместитель начальника управления", "Deputy head of department", "Müdür yardımcısı"],
    "2010 yil — «Shuhrat» medali bilan taqdirlangan": ["2010 — награждён медалью «Шухрат»", "2010 — awarded the Shuhrat Medal", "2010 — Şöhret Madalyası ile ödüllendirildi"],
    "2012–2013 — Andijon viloyat endokrinologiya dispanserining huquqiy maslahatchisi": ["2012–2013 — юрисконсульт Андижанского областного эндокринологического диспансера", "2012–2013 — legal counsel, Andijan Regional Endocrinology Dispensary", "2012–2013 — Andican Bölge Endokrinoloji Dispanseri hukuk müşaviri"],
    "2013 — Andijon viloyat xo'jalik sudining sud majlisi kotibi": ["2013 — секретарь судебного заседания Андижанского областного хозяйственного суда", "2013 — court clerk, Andijan Regional Commercial Court", "2013 — Andican Bölge Ticaret Mahkemesi duruşma katibi"],
    "2013–2014 — «Agrobank» OATB Oltinko'l filialining huquqiy maslahatchisi": ["2013–2014 — юрисконсульт Алтынкульского филиала ОАКБ «Агробанк»", "2013–2014 — legal counsel, Agrobank Oltinko'l branch", "2013–2014 — Agrobank Oltinköl şubesi hukuk müşaviri"],
    "2014–2015 — «Asaka» DATB Andijon viloyati «Farxod» filialining bosh huquqiy maslahatchisi": ["2014–2015 — главный юрисконсульт филиала «Фарход» ГАКБ «Асака» в Андижанской области", "2014–2015 — chief legal counsel, Asaka Bank Farkhod branch (Andijan region)", "2014–2015 — Asaka Bank Andican Farhod şubesi baş hukuk müşaviri"],
    "2015 — «Asaka» ATB Andijon viloyat filialining yetakchi huquqiy maslahatchisi": ["2015 — ведущий юрисконсульт Андижанского областного филиала АКБ «Асака»", "2015 — lead legal counsel, Asaka Bank Andijan regional branch", "2015 — Asaka Bank Andican bölge şubesi kıdemli hukuk müşaviri"],
    "2015–2020 — Namangan viloyat iqtisodiy sudi sudyasi": ["2015–2020 — судья Наманганского областного экономического суда", "2015–2020 — judge, Namangan Regional Economic Court", "2015–2020 — Namangan Bölge Ekonomik Mahkemesi hâkimi"],
    "2020–2021 — Asaka tumanlararo iqtisodiy sudi raisi": ["2020–2021 — председатель Асакинского межрайонного экономического суда", "2020–2021 — chairman, Asaka Inter-district Economic Court", "2020–2021 — Asaka İlçelerarası Ekonomik Mahkemesi başkanı"],
    "2021–2023 — Andijon viloyat sudining iqtisodiy ishlar bo'yicha sudyasi": ["2021–2023 — судья Андижанского областного суда по экономическим делам", "2021–2023 — judge for economic cases, Andijan Regional Court", "2021–2023 — Andican Bölge Mahkemesi ekonomik davalar hâkimi"],
    "2023–2026 — Farg'ona viloyat sudi raisining o'rinbosari — iqtisodiy ishlar bo'yicha sudlov hay'ati raisi": ["2023–2026 — заместитель председателя Ферганского областного суда — председатель судебной коллегии по экономическим делам", "2023–2026 — Deputy Chairman of the Fergana Regional Court, presiding judge of the economic panel", "2023–2026 — Fergana Bölge Mahkemesi Başkan Yardımcısı, ekonomik daire başkanı"],
    "2026 yil 28 iyuldan — Andijon viloyatidagi shu'ba mudiri": ["С 28 июля 2026 года — заведующий отделом по Андижанской области", "Since 28 July 2026 — Head of the Andijan Regional Office", "28 Temmuz 2026'dan beri — Andican Bölge Şubesi Müdürü"],
    "Tadbirkorlar murojaatlarini ko'rib chiqish va huquqlarini himoya qilish": ["Рассмотрение обращений предпринимателей и защита их прав", "Reviewing entrepreneurs' complaints and protecting their rights", "Girişimcilerin başvurularını inceleme ve haklarını koruma"],

    // ---- men haqimda ----
    "MEN HAQIMDA": ["ОБО МНЕ", "ABOUT ME", "HAKKIMDA"],
    "Abduraxmanov Alisher Abdurashidovich": ["Абдурахманов Алишер Абдурашидович", "Alisher Abdurashidovich Abdurakhmanov", "Alişer Abdurahmanov"],
    "2026 yil 28 iyuldan — O'zbekiston Respublikasi Prezidenti huzuridagi Tadbirkorlik subyektlarining huquqlari va qonuniy manfaatlarini himoya qilish bo'yicha vakil devonining Andijon viloyatidagi shu'basi mudiri. Adliya organlari, bank sohasi va iqtisodiy sudlarda 24 yillik huquqiy tajribaga ega: Namangan viloyat iqtisodiy sudi sudyasi, Asaka tumanlararo iqtisodiy sudi raisi, Andijon viloyat sudi sudyasi hamda Farg'ona viloyat sudi raisining o'rinbosari lavozimlarida ishlagan.": [
      "С 28 июля 2026 года — заведующий отделом по Андижанской области Аппарата Уполномоченного при Президенте Республики Узбекистан по защите прав и законных интересов субъектов предпринимательства. 24 года юридического опыта в органах юстиции, банковской сфере и экономических судах: судья Наманганского областного экономического суда, председатель Асакинского межрайонного экономического суда, судья Андижанского областного суда и заместитель председателя Ферганского областного суда.",
      "Since 28 July 2026 — Head of the Andijan Regional Office of the Commissioner under the President of the Republic of Uzbekistan for the Protection of the Rights and Legitimate Interests of Business Entities. 24 years of legal experience in the justice bodies, banking and the economic courts: judge of the Namangan Regional Economic Court, chairman of the Asaka Inter-district Economic Court, judge of the Andijan Regional Court and Deputy Chairman of the Fergana Regional Court.",
      "28 Temmuz 2026'dan beri Özbekistan Cumhurbaşkanlığı nezdinde Girişimcilerin Hak ve Meşru Menfaatlerini Koruma Temsilciliği Andican Bölge Şubesi Müdürü. Adalet kurumlarında, bankacılıkta ve ekonomik mahkemelerde 24 yıllık hukuk deneyimi: Namangan Bölge Ekonomik Mahkemesi hâkimi, Asaka İlçelerarası Ekonomik Mahkemesi başkanı, Andican Bölge Mahkemesi hâkimi ve Fergana Bölge Mahkemesi Başkan Yardımcısı."],
    "24 yillik huquqiy faoliyat: adliya, sud va biznes ombudsman": ["24 года юридической практики: юстиция, суд и бизнес-омбудсман", "24 years in law: justice, the courts and the business ombudsman", "24 yıllık hukuk deneyimi: adalet, yargı ve iş ombudsmanlığı"],
    "11 yil iqtisodiy sudlarda sudya va rahbar": ["11 лет судьёй и руководителем в экономических судах", "11 years as judge and court leader in the economic courts", "Ekonomik mahkemelerde 11 yıl hâkim ve yönetici"],
    "Iqtisodchi va huquqshunos — ikki oliy ma'lumot, magistr": ["Экономист и юрист — два высших образования, магистр", "Economist and lawyer — two university degrees, master's", "Ekonomist ve hukukçu — iki lisans, yüksek lisans"],
    "2010 yil «Shuhrat» medali bilan taqdirlangan": ["В 2010 году награждён медалью «Шухрат»", "Awarded the Shuhrat Medal in 2010", "2010 yılında Şöhret Madalyası ile ödüllendirildi"],
    "To'liq tarjimai hol →": ["Полная биография →", "Full biography →", "Tam özgeçmiş →"],
    "Rasmiy hujjatlar": ["Официальные документы", "Official documents", "Resmi belgeler"],
    "Ma'lumoti": ["Образование", "Education", "Eğitim"],
    "Iqtisodchi · Huquqshunos": ["Экономист · Юрист", "Economist · Lawyer", "Ekonomist · Hukukçu"],
    "Chet tillari": ["Иностранные языки", "Languages", "Yabancı diller"],
    "Davlat mukofoti": ["Государственная награда", "State award", "Devlet ödülü"],
    "«Shuhrat» · 2010": ["«Шухрат» · 2010", "Shuhrat · 2010", "Şöhret · 2010"],
    "Mehnat faoliyati": ["Трудовая деятельность", "Work history", "İş geçmişi"],
    "Abduraxmanov Alisher Abdurashidovich — rasmiy portret": ["Абдурахманов Алишер Абдурашидович — официальный портрет", "Alisher Abdurakhmanov — official portrait", "Alişer Abdurahmanov — resmi portre"],
    "yil huquqiy tajriba": ["лет юридического опыта", "years of legal experience", "yıl hukuk deneyimi"],
    "yil sudyalik faoliyati": ["лет в должности судьи", "years as a judge", "yıl hâkimlik"],
    "chet tili (RU, TR, EN)": ["иностранных языка (RU, TR, EN)", "foreign languages (RU, TR, EN)", "yabancı dil (RU, TR, EN)"],
    "«Shuhrat» medali": ["медаль «Шухрат»", "Shuhrat Medal", "Şöhret Madalyası"],

    // ---- yangiliklar ----
    "Biznes ombudsman · Andijon viloyati": ["Бизнес-омбудсман · Андижанская область", "Business ombudsman · Andijan region", "İş ombudsmanı · Andican bölgesi"],
    "So'nggi yangiliklar": ["Последние новости", "Latest news", "Son haberler"],
    "Shu'baning faoliyati va tadbirkorlar uchun muhim yangiliklar — rasmiy Telegram kanaldan.": ["Деятельность отдела и важные новости для предпринимателей — из официального Telegram-канала.", "The office's work and key news for entrepreneurs — from the official Telegram channel.", "Şubenin faaliyetleri ve girişimciler için önemli haberler — resmi Telegram kanalından."],
    "Telegramda o'qish →": ["Читать в Telegram →", "Read on Telegram →", "Telegram'da oku →"],
    "YANGILIKLAR": ["НОВОСТИ", "NEWS", "HABERLER"],
    "Biznes ombudsman Andijon viloyati shu'basining faoliyati: tadbirlar, sayyor qabullar, qonunchilikdagi yangiliklar sharhi. Manba — shu'baning rasmiy Telegram kanali.": ["Деятельность отдела бизнес-омбудсмана по Андижанской области: мероприятия, выездные приёмы, обзоры изменений законодательства. Источник — официальный Telegram-канал отдела. Публикации приводятся на языке оригинала.", "Activities of the Business Ombudsman's Andijan Regional Office: events, field receptions and reviews of new legislation. Source: the office's official Telegram channel. Posts are shown in their original language.", "İş Ombudsmanı Andican Bölge Şubesinin faaliyetleri: etkinlikler, saha kabulleri, mevzuat değişikliklerine ilişkin değerlendirmeler. Kaynak: şubenin resmi Telegram kanalı. Paylaşımlar orijinal dilinde gösterilir."],
    "Telegram kanalga obuna bo'lish": ["Подписаться на Telegram-канал", "Follow on Telegram", "Telegram kanalına abone ol"],
    "Yana ko'rsatish": ["Показать ещё", "Show more", "Daha fazla göster"],
    "Yangiliklar bo'yicha qidirish...": ["Поиск по новостям...", "Search news...", "Haberlerde ara..."],
    "Video lavha": ["Видеосюжет", "Video", "Video"],
    "Fotolavha": ["Фоторепортаж", "Photo report", "Fotoğraf"],

    // ---- maqolalar ----
    "MAQOLALAR": ["СТАТЬИ", "ARTICLES", "MAKALELER"],
    "MAQOLALAR VA TAHLILLAR": ["СТАТЬИ И АНАЛИТИКА", "ARTICLES & ANALYSIS", "MAKALELER VE ANALİZLER"],
    "Maqolalar arxivi": ["Архив статей", "Articles archive", "Makale arşivi"],
    "Qonunchilikdagi dolzarb o'zgarishlar va sud amaliyotiga bag'ishlangan tahliliy nashrlar.": ["Аналитические публикации об актуальных изменениях законодательства и судебной практике.", "Analytical publications on current legislative changes and court practice.", "Mevzuattaki güncel değişiklikler ve yargı uygulamasına ilişkin analitik yayınlar."],
    "Adliya, sud amaliyoti va biznes ombudsman faoliyati davomida chop etilgan ilmiy-amaliy maqolalar to'plami.": ["Научно-практические статьи, опубликованные в период работы в органах юстиции, судах и у бизнес-омбудсмана.", "Academic and practical articles published while working in justice, the courts and the business ombudsman's office.", "Adalet, yargı ve iş ombudsmanlığı görevleri sırasında yayımlanan bilimsel-uygulamalı makaleler."],
    "Maqolalar filtri": ["Фильтр статей", "Article filter", "Makale filtresi"],
    "Maqola bo'yicha qidirish...": ["Поиск по статьям...", "Search articles...", "Makalelerde ara..."],
    "Faoliyat davri bo'yicha filtr": ["Фильтр по периоду", "Filter by period", "Döneme göre filtrele"],
    "Sahifalash": ["Страницы", "Pagination", "Sayfalar"],
    "Yangi O'zbekistonda sud-huquq tizimidagi islohotlar": ["Реформы судебно-правовой системы в Новом Узбекистане", "Judicial and legal reforms in New Uzbekistan", "Yeni Özbekistan'da yargı ve hukuk sistemindeki reformlar"],
    "ADPI Ilmiy xabarnomasi, 2026, №2, 135–141-betlar": ["Научный вестник АГПИ, 2026, №2, с. 135–141", "ADPI Scientific Bulletin, 2026, No. 2, pp. 135–141", "ADPI Bilim Bülteni, 2026, No. 2, s. 135–141"],
    "Sud hokimiyati mustaqilligi, odil sudlovga erishish mexanizmlari, sud jarayonlarini raqamlashtirish va advokatura rolini oshirishga qaratilgan islohotlarning ilmiy tahlili. Hammuallif: B.M. Rasulov.": ["Научный анализ реформ, направленных на независимость судебной власти, доступ к правосудию, цифровизацию судопроизводства и усиление роли адвокатуры. Соавтор: Б.М. Расулов.", "A scholarly analysis of reforms aimed at judicial independence, access to justice, digitalisation of court proceedings and a stronger role for the bar. Co-author: B.M. Rasulov.", "Yargı bağımsızlığı, adalete erişim, yargılamanın dijitalleşmesi ve avukatlığın rolünün güçlendirilmesine yönelik reformların bilimsel analizi. Ortak yazar: B.M. Rasulov."],
    "PDF o'qish →": ["Читать PDF →", "Read PDF →", "PDF oku →"],
    "Adolat qaror topadigan maskan": ["Место, где утверждается справедливость", "Where justice prevails", "Adaletin hüküm sürdüğü yer"],
    "«Huquqshunos» jurnali, 2024, №2 (5), 20–21-betlar": ["Журнал «Huquqshunos», 2024, №2 (5), с. 20–21", "Huquqshunos journal, 2024, No. 2 (5), pp. 20–21", "Huquqshunos dergisi, 2024, No. 2 (5), s. 20–21"],
    "Sudya shaxsi, adolat tushunchasining milliy va ma'naviy ildizlari, ustoz-shogird an'anasi va odil sudlovga ishonchni oshirish haqida mulohazalar.": ["Размышления о личности судьи, национальных и духовных корнях понятия справедливости, традиции наставничества и укреплении доверия к правосудию.", "Reflections on the judge as a person, the national and spiritual roots of justice, the tradition of mentorship and building trust in the courts.", "Hâkimin kişiliği, adalet kavramının milli ve manevi kökleri, usta-çırak geleneği ve yargıya güvenin artırılması üzerine düşünceler."],
    "Barcha qo'llanmalar": ["Все пособия", "All guides", "Tüm kılavuzlar"],
    "Tadbirkorlar va mutaxassislar uchun amaliy qo'llanmalar hamda bukletlar. Bepul o'qish va yuklab olish mumkin.": ["Практические пособия и буклеты для предпринимателей и специалистов. Можно бесплатно читать и скачать.", "Practical guides and booklets for entrepreneurs and specialists. Free to read and download.", "Girişimciler ve uzmanlar için pratik kılavuzlar ve broşürler. Ücretsiz okuyabilir ve indirebilirsiniz."],
    "Barcha maqolalar": ["Все статьи", "All articles", "Tüm makaleler"],

    // ---- video ----
    "VIDEO": ["ВИДЕО", "VIDEO", "VİDEO"],
    "VIDEO TAHLILLAR VA CHIQISHLAR": ["ВИДЕО: АНАЛИТИКА И ВЫСТУПЛЕНИЯ", "VIDEO: ANALYSIS & APPEARANCES", "VİDEO: ANALİZLER VE KONUŞMALAR"],
    "Video tahlillar": ["Видеоаналитика", "Video analysis", "Video analizler"],
    "Huquqiy tahlillar, teleko'rsatuvlar va biznes forumlardagi chiqishlar.": ["Правовой анализ, телепередачи и выступления на бизнес-форумах.", "Legal analysis, TV programmes and talks at business forums.", "Hukuki analizler, televizyon programları ve iş forumlarındaki konuşmalar."],
    "Qonunchilik sharhlari, teleko'rsatuvlar, tadbirkorlar bilan ochiq muloqotlar va seminarlardan lavhalar.": ["Обзоры законодательства, телепередачи, открытые диалоги с предпринимателями и семинары.", "Reviews of legislation, TV programmes, open dialogues with entrepreneurs and seminars.", "Mevzuat değerlendirmeleri, televizyon programları, girişimcilerle açık diyaloglar ve seminerler."],
    "Turkum:": ["Рубрика:", "Category:", "Kategori:"],
    "Ochiq muloqot": ["Открытый диалог", "Open dialogue", "Açık diyalog"],
    "Seminar va brifing": ["Семинары и брифинги", "Seminars & briefings", "Seminer ve brifing"],
    "Shorts": ["Shorts", "Shorts", "Shorts"],
    "Arxiv": ["Архив", "Archive", "Arşiv"],
    "Davr bo'yicha filtr": ["Фильтр по периоду", "Filter by period", "Döneme göre filtrele"],
    "Asosiy videoni ijro etish": ["Воспроизвести видео", "Play video", "Videoyu oynat"],
    "Videoni ijro etish": ["Воспроизвести видео", "Play video", "Videoyu oynat"],
    "Tadbirkorlar bilan ochiq muloqot": ["Открытый диалог с предпринимателями", "Open dialogue with entrepreneurs", "Girişimcilerle açık diyalog"],
    "Tumanlarda tadbirkorlar bilan bevosita uchrashuvlar: muammolar joyida tinglanadi, murojaatlar qabul qilinadi.": ["Прямые встречи с предпринимателями в районах: проблемы выслушиваются на месте, обращения принимаются.", "Direct meetings with entrepreneurs across the districts: problems are heard on the spot and complaints are accepted.", "İlçelerde girişimcilerle doğrudan görüşmeler: sorunlar yerinde dinlenir, başvurular kabul edilir."],
    "Barcha uchrashuvlar →": ["Все встречи →", "All meetings →", "Tüm görüşmeler →"],
    "Seminar va brifinglar": ["Семинары и брифинги", "Seminars & briefings", "Seminerler ve brifingler"],
    "O'quv seminarlari, hisobot brifinglari va ommaviy axborot vositalari uchun chiqishlar.": ["Обучающие семинары, отчётные брифинги и выступления для СМИ.", "Training seminars, reporting briefings and media appearances.", "Eğitim seminerleri, faaliyet brifingleri ve basın açıklamaları."],
    "Barcha seminar va brifinglar →": ["Все семинары и брифинги →", "All seminars & briefings →", "Tüm seminer ve brifingler →"],
    "Video murojaat: tadbirkorlar huquqlarini himoya qilish": ["Видеообращение: защита прав предпринимателей", "Video address: protecting entrepreneurs' rights", "Video mesajı: girişimci haklarının korunması"],
    "Faoliyat yo'li, Biznes ombudsman shu'basi qanday yordam bera olishi va murojaat qilish tartibi haqida qisqacha.": ["Кратко о профессиональном пути, о том, чем может помочь отдел бизнес-омбудсмана, и о порядке обращения.", "A short introduction: career path, how the Business Ombudsman office can help and how to submit a complaint.", "Kısaca kariyer yolu, İş Ombudsmanı şubesinin nasıl yardımcı olabileceği ve başvuru usulü."],
    "Yangi qonun: soliq penyasi cheklandi va tadbirkorlar uchun imtiyozlar": ["Новый закон: налоговая пеня ограничена, предпринимателям — льготы", "New law: tax penalties capped and benefits for entrepreneurs", "Yeni kanun: vergi gecikme faizi sınırlandı, girişimcilere teşvikler"],
    "1205-sonli Qonun: soliq penyasi endi asosiy qarzdan oshmaydi, talabnomaga o'z vaqtida javob berilsa, bank hisobvarag'idagi blok avtomatik yechiladi.": ["Закон № 1205: налоговая пеня больше не превысит основной долг, а при своевременном ответе на требование блокировка банковского счёта снимается автоматически.", "Law No. 1205: tax penalties can no longer exceed the principal debt, and a timely reply to the demand notice automatically lifts the bank account block.", "1205 sayılı Kanun: vergi gecikme faizi artık asıl borcu aşamaz; talep yazısına zamanında yanıt verilirse banka hesabındaki bloke otomatik kalkar."],
    "440 mln so'mgacha qarz endi sudsiz undiriladi! 1206-sonli yangi Qonun": ["Долг до 440 млн сумов теперь взыскивается без суда! Новый Закон № 1206", "Debts up to UZS 440 million can now be recovered without court! New Law No. 1206", "440 milyon soma kadar borç artık mahkemesiz tahsil ediliyor! 1206 sayılı yeni Kanun"],
    "2026-yil 14-dekabrdan kuchga kirgan O'RQ-1206-son Qonun: 440 mln so'mgacha nizosiz qarzlar notariusning QR-kodli ijro xati orqali, sudga bormasdan undiriladi.": ["Закон ЗРУ-1206, вступивший в силу 14 декабря 2026 года: бесспорные долги до 440 млн сумов взыскиваются без суда — по исполнительной надписи нотариуса с QR-кодом.", "Law No. 1206, in force since 14 December 2026: undisputed debts up to UZS 440 million are recovered without going to court, through a notary's writ of execution with a QR code.", "14 Aralık 2026'da yürürlüğe giren 1206 sayılı Kanun: 440 milyon soma kadar ihtilafsız borçlar, noterin QR kodlu icra şerhiyle mahkemeye gitmeden tahsil edilir."],
    "Soat 23:00 dan keyin shovqin – 2,2 mln so'mgacha jarima!": ["Шум после 23:00 — штраф до 2,2 млн сумов!", "Noise after 11 p.m. — a fine of up to UZS 2.2 million!", "Saat 23:00'ten sonra gürültü — 2,2 milyon soma kadar ceza!"],
    "O'RQ-1171-son Qonun 11-dekabrdan kuchda: sokinlik vaqti, fuqarolar va mansabdorlar uchun jarimalar, kafe va to'yxonalar faoliyatini 10 ish kunigacha to'xtatish.": ["Закон ЗРУ-1171 действует с 11 декабря: время тишины, штрафы для граждан и должностных лиц, приостановка работы кафе и залов торжеств на срок до 10 рабочих дней.", "Law No. 1171, in force since 11 December: quiet hours, fines for citizens and officials, and suspension of cafes and banquet halls for up to 10 working days.", "1171 sayılı Kanun 11 Aralık'tan beri yürürlükte: sessizlik saatleri, vatandaş ve yetkililere cezalar, kafe ve düğün salonlarının 10 iş gününe kadar durdurulması."],
    "Asakada tadbirkorlar bilan ochiq muloqot | Viloyat sudi va Biznes ombudsman": ["Открытый диалог с предпринимателями в Асаке | Областной суд и бизнес-омбудсман", "Open dialogue with entrepreneurs in Asaka | Regional Court and Business Ombudsman", "Asaka'da girişimcilerle açık diyalog | Bölge Mahkemesi ve İş Ombudsmanı"],
    "Asaka tumanidagi «Asaka Tekstil» MChJda Andijon viloyat sudi tashabbusi bilan o'tkazilgan ochiq muloqot: tadbirkorlarning savollariga javob berildi, muammo va takliflari nazoratga olindi.": ["Открытый диалог в ООО «Asaka Tekstil» Асакинского района по инициативе Андижанского областного суда: на вопросы предпринимателей даны ответы, проблемы и предложения взяты на контроль.", "Open dialogue at Asaka Tekstil LLC in Asaka district, initiated by the Andijan Regional Court: entrepreneurs' questions were answered, and their problems and proposals were taken under review.", "Andican Bölge Mahkemesi'nin girişimiyle Asaka ilçesindeki Asaka Tekstil şirketinde açık diyalog: girişimcilerin soruları yanıtlandı, sorun ve önerileri takibe alındı."],
    "Raqobatchingiz videoga olsa – jarimangizning 10% i unga!": ["Конкурент снял вас на видео — 10% вашего штрафа ему!", "If a competitor films you — 10% of your fine goes to them!", "Rakibiniz videoya çekerse — cezanızın %10'u ona!"],
    "466-son qaror: 8-dekabrdan litsenziya yoki ruxsatnomasiz faoliyat haqida xabar bergan shaxsga undirilgan jarimaning 10 foizi mukofot sifatida to'lanadi.": ["Постановление № 466: с 8 декабря сообщившему о деятельности без лицензии или разрешения выплачивается 10% взысканного штрафа в качестве вознаграждения.", "Resolution No. 466: from 8 December, anyone who reports activity without a licence or permit is paid 10% of the collected fine as a reward.", "466 sayılı karar: 8 Aralık'tan itibaren lisanssız veya izinsiz faaliyeti bildiren kişiye tahsil edilen cezanın %10'u ödül olarak ödenir."],
    "Biznes ombudsman Farmon loyihasi: tekshiruvlar va jarimalar": ["Проект Указа бизнес-омбудсмана: проверки и штрафы", "Business Ombudsman's draft Decree: inspections and fines", "İş Ombudsmanı'nın Kararname taslağı: denetimler ve cezalar"],
    "Biznes ombudsman ishlab chiqqan Farmon loyihasi muhokamada (ID-12119, 2027-yil 1-yanvargacha): tekshiruvlar soni va jarimalar bo'yicha baholashni taqiqlash, elektrni ogohlantirishsiz o'chirmaslik, soliq imtiyozlarini avtomatik qo'llash.": ["Проект Указа, разработанный бизнес-омбудсманом, на обсуждении (ID-12119, до 1 января 2027 года): запрет оценивать работу по числу проверок и сумме штрафов, запрет отключать электричество без предупреждения, автоматическое применение налоговых льгот.", "A draft Decree prepared by the Business Ombudsman is open for discussion (ID-12119, until 1 January 2027): no performance targets based on inspections and fines, no power cuts without notice, and automatic application of tax benefits.", "İş Ombudsmanı'nın hazırladığı Kararname taslağı görüşe açık (ID-12119, 1 Ocak 2027'ye kadar): denetim sayısı ve ceza tutarına göre değerlendirme yasağı, habersiz elektrik kesintisi yasağı, vergi teşviklerinin otomatik uygulanması."],
    "Sanitariya-epidemiologiya boshqarmasida davlat nazorati bo'yicha o'quv seminari va sayyor qabul": ["Учебный семинар по государственному контролю и выездной приём в санэпидуправлении", "Training seminar on state control and on-site reception at the sanitary-epidemiological department", "Sağlık ve epidemiyoloji müdürlüğünde devlet denetimi semineri ve yerinde kabul"],
    "Sanitariya-epidemiologik osoyishtalik va jamoat salomatligi qo'mitasining Andijon viloyat boshqarmasida Biznes ombudsman vakillari ishtirokida o'tgan seminar haqida reportaj va intervyu.": ["Репортаж и интервью о семинаре с участием представителей бизнес-омбудсмана в Андижанском областном управлении Комитета санитарно-эпидемиологического благополучия и общественного здоровья.", "Report and interview on a seminar with Business Ombudsman representatives at the Andijan regional department of the Committee for Sanitary-Epidemiological Welfare and Public Health.", "Sıhhi-Epidemiyolojik Refah ve Halk Sağlığı Komitesi Andican Bölge Müdürlüğü'nde İş Ombudsmanı temsilcilerinin katıldığı seminere ilişkin haber ve röportaj."],
    "«FAYZ-M» MChJda tadbirkorlar bilan ochiq muloqot": ["Открытый диалог с предпринимателями в ООО «FAYZ-M»", "Open dialogue with entrepreneurs at FAYZ-M LLC", "FAYZ-M şirketinde girişimcilerle açık diyalog"],
    "50 dan ortiq tadbirkor qatnashgan ochiq muloqotdan lavhalar: muammo, taklif va murojaatlar joyida tinglandi.": ["Фрагменты открытого диалога с участием более 50 предпринимателей: проблемы, предложения и обращения выслушаны на месте.", "Highlights from an open dialogue with more than 50 entrepreneurs: problems, proposals and appeals were heard on the spot.", "50'den fazla girişimcinin katıldığı açık diyalogdan kesitler: sorunlar, öneriler ve başvurular yerinde dinlendi."],
    "Yoshlar va inson huquqlari: ombudsman bilan ochiq muloqot | Andijon": ["Молодёжь и права человека: открытый диалог с омбудсманом | Андижан", "Youth and human rights: open dialogue with the ombudsman | Andijan", "Gençler ve insan hakları: ombudsmanla açık diyalog | Andican"],
    "Andijonda yoshlar bilan inson huquqlari mavzusidagi ochiq muloqotdan lavhalar.": ["Фрагменты открытого диалога с молодёжью о правах человека в Андижане.", "Highlights from an open dialogue with young people on human rights in Andijan.", "Andican'da gençlerle insan hakları konulu açık diyalogdan kesitler."],
    "Tadbirkorlar bilan ochiq muloqot — Andijon MTRK reportaji": ["Открытый диалог с предпринимателями — репортаж Андижанской МТРК", "Open dialogue with entrepreneurs — Andijan TV report", "Girişimcilerle açık diyalog — Andican TV haberi"],
    "30-noyabr kuni tadbirkorlar bilan o'tkazilgan ochiq muloqot haqida «Andijon» teleradiokanali reportaji.": ["Репортаж телерадиоканала «Андижан» об открытом диалоге с предпринимателями 30 ноября.", "Andijan TV and radio report on the open dialogue with entrepreneurs held on 30 November.", "Andican TV ve radyosunun 30 Kasım'da girişimcilerle yapılan açık diyaloğa ilişkin haberi."],
    "Tadbirkorlar foydasiga 577 mln so'm: Biznes ombudsman Andijon shu'basining 9 oylik hisoboti": ["577 млн сумов в пользу предпринимателей: отчёт отдела бизнес-омбудсмана по Андижанской области за 9 месяцев", "UZS 577 million for entrepreneurs: 9-month report of the Business Ombudsman's Andijan office", "Girişimciler lehine 577 milyon som: İş Ombudsmanı Andican şubesinin 9 aylık raporu"],
    "Brifing: shu'baning 9 oylik faoliyati natijalari, jumladan tadbirkorlar foydasiga 577 mln so'm.": ["Брифинг: итоги работы отдела за 9 месяцев, в том числе 577 млн сумов в пользу предпринимателей.", "Briefing: the office's results for 9 months, including UZS 577 million for entrepreneurs.", "Brifing: şubenin 9 aylık faaliyet sonuçları, girişimciler lehine 577 milyon som dahil."],
    "Buloqboshi tumanida tadbirkorlar bilan ochiq muloqot": ["Открытый диалог с предпринимателями в Булакбашинском районе", "Open dialogue with entrepreneurs in Buloqboshi district", "Buloqboşı ilçesinde girişimcilerle açık diyalog"],
    "Buloqboshi tumani tadbirkorlarining muammolari va takliflari joyida tinglandi.": ["Проблемы и предложения предпринимателей Булакбашинского района выслушаны на месте.", "Problems and proposals of Buloqboshi district entrepreneurs were heard on the spot.", "Buloqboşı ilçesi girişimcilerinin sorun ve önerileri yerinde dinlendi."],
    "Tadbirkorlar bilan ochiq muloqot — Andijon viloyat sudi va «Buyuk ipak yo'li» EIZga minnatdorchilik": ["Открытый диалог с предпринимателями — благодарность Андижанскому областному суду и СЭЗ «Великий шёлковый путь»", "Open dialogue with entrepreneurs — thanks to the Andijan Regional Court and the Great Silk Road FEZ", "Girişimcilerle açık diyalog — Andican Bölge Mahkemesi ve Büyük İpek Yolu SEB'e teşekkür"],
    "Tadbirkorlar bilan ochiq muloqotdan lavhalar: hamkorlik uchun Andijon viloyat sudi va «Buyuk ipak yo'li» erkin iqtisodiy zonasiga minnatdorchilik.": ["Фрагменты открытого диалога с предпринимателями: благодарность Андижанскому областному суду и свободной экономической зоне «Великий шёлковый путь» за сотрудничество.", "Highlights from an open dialogue with entrepreneurs: thanks to the Andijan Regional Court and the Great Silk Road free economic zone for their cooperation.", "Girişimcilerle açık diyalogdan kesitler: iş birliği için Andican Bölge Mahkemesi ve Büyük İpek Yolu serbest ekonomik bölgesine teşekkür."],
    "Tadbirkorlar bilan sayyor uchrashuvlar": ["Выездные встречи с предпринимателями", "Field meetings with entrepreneurs", "Girişimcilerle saha görüşmeleri"],
    "Biznes ombudsman Andijon shu'basi tomonidan tumanlarda tashkil etilgan sayyor uchrashuvlardan lavhalar.": ["Фрагменты выездных встреч, организованных отделом бизнес-омбудсмана по Андижанской области в районах.", "Highlights from field meetings held in the districts by the Business Ombudsman's Andijan office.", "İş Ombudsmanı Andican şubesinin ilçelerde düzenlediği saha görüşmelerinden kesitler."],
    "Andijon FVBda o'quv seminari — tibbiy madaniyat va zararli odatlarga qarshi kurash": ["Учебный семинар в Андижанском управлении по ЧС — медицинская культура и борьба с вредными привычками", "Training seminar at the Andijan Emergencies Department — health culture and fighting harmful habits", "Andican Acil Durumlar Müdürlüğü'nde eğitim semineri — sağlık kültürü ve zararlı alışkanlıklarla mücadele"],
    "Andijon viloyati Favqulodda vaziyatlar boshqarmasida o'tkazilgan o'quv seminari («Andijon axboroti»).": ["Учебный семинар в Управлении по чрезвычайным ситуациям Андижанской области («Андижон ахбороти»).", "Training seminar held at the Andijan Regional Emergencies Department (Andijon Axboroti).", "Andican Bölge Acil Durumlar Müdürlüğü'nde düzenlenen eğitim semineri (Andijon Axboroti)."],
    "Foyda solig'i atigi 1%! PF-243 — yirik investorlar uchun 6 ta imtiyoz": ["Налог на прибыль — всего 1%! УП-243 — 6 льгот для крупных инвесторов", "Profit tax just 1%! Decree PF-243 — 6 benefits for large investors", "Kurumlar vergisi sadece %1! PF-243 — büyük yatırımcılara 6 teşvik"],
    "PF-243-son Farmon: Yangi Toshkent va Samarqanddagi «Shirin» massivida yirik shaharsozlik loyihalari uchun «tartibga solish qumdoni» maxsus rejimi.": ["Указ УП-243: специальный режим «регуляторной песочницы» для крупных градостроительных проектов в Новом Ташкенте и массиве «Ширин» в Самарканде.", "Decree PF-243: a special 'regulatory sandbox' regime for large urban development projects in New Tashkent and the Shirin area of Samarkand.", "PF-243 sayılı Kararname: Yeni Taşkent ve Semerkant'taki Şirin bölgesinde büyük kentsel projeler için özel 'düzenleyici kum havuzu' rejimi."],
    "Soliq qarzingiz endi ko'rinadi! PQ-355 qaror | Pensiya tizimi raqamlashdi": ["Ваш налоговый долг теперь виден! Постановление ПП-355 | Пенсионная система оцифрована", "Your tax debt is now visible! Resolution PQ-355 | Pension system goes digital", "Vergi borcunuz artık görünür! PQ-355 kararı | Emeklilik sistemi dijitalleşti"],
    "PQ-355-son qaror bo'yicha tadbirkorlar va ish beruvchilar uchun eng muhim 5 yangilik.": ["5 главных новшеств постановления ПП-355 для предпринимателей и работодателей.", "The 5 key changes in Resolution PQ-355 for entrepreneurs and employers.", "PQ-355 sayılı karara göre girişimciler ve işverenler için en önemli 5 yenilik."],
    "Tadbirkorlar, diqqat! Tekshiruvchi kelsa — avval QR-kod": ["Предприниматели, внимание! Пришёл проверяющий — сначала QR-код", "Entrepreneurs, take note! When an inspector arrives — QR code first", "Girişimciler dikkat! Denetçi gelirse — önce QR kod"],
    "Davlat organlari vakillarining tadbirkorga har bir tashrifi «Yagona davlat nazorati» — GovControl tizimida ro'yxatdan o'tkazilishi shart.": ["Каждый визит представителей госорганов к предпринимателю должен регистрироваться в системе «Единый государственный контроль» — GovControl.", "Every visit by state officials to a business must be registered in the Unified State Control system — GovControl.", "Kamu görevlilerinin girişimciye yaptığı her ziyaret 'Tek Devlet Denetimi' — GovControl sistemine kaydedilmelidir."],
    "Penya va jarimalar hisobdan chiqariladi! PF-175 Farmon | Tadbirkorlar uchun": ["Пени и штрафы будут списаны! Указ УП-175 | Для предпринимателей", "Penalties and fines written off! Decree PF-175 | For entrepreneurs", "Gecikme faizleri ve cezalar siliniyor! PF-175 Kararnamesi | Girişimciler için"],
    "PF-175-son Farmon: «Ikkinchi imkoniyat» amnistiyasi — soliq qarzini 31 dekabrgacha to'lasangiz, penyalar kechiladi.": ["Указ УП-175: амнистия «Второй шанс» — при уплате налогового долга до 31 декабря пени прощаются.", "Decree PF-175: the 'Second Chance' amnesty — pay your tax debt by 31 December and the penalties are waived.", "PF-175 sayılı Kararname: 'İkinci Şans' affı — vergi borcunu 31 Aralık'a kadar öderseniz gecikme faizleri silinir."],
    "Tekshiruvchimi yoki qonunbuzarmi? QR-kod, ilova va yangi qoidalar | PF-63": ["Проверяющий или нарушитель? QR-код, приложение и новые правила | УП-63", "Inspector or lawbreaker? QR code, app and new rules | Decree PF-63", "Denetçi mi, kanun ihlalcisi mi? QR kod, uygulama ve yeni kurallar | PF-63"],
    "PF-63-son Farmon bilan tadbirkorlikdagi tekshiruvlarda nima o'zgargani — oddiy tilda.": ["Что изменилось в проверках бизнеса после Указа УП-63 — простым языком.", "What Decree PF-63 changed in business inspections — in plain language.", "PF-63 sayılı Kararname ile işletme denetimlerinde neler değişti — sade bir dille."],
    "Andijon viloyati adliya boshqarmasida Navro'z tantanasi — 2008 yil, arxiv": ["Празднование Навруза в Управлении юстиции Андижанской области — 2008, архив", "Navruz celebration at the Andijan Regional Department of Justice — 2008, archive", "Andican Bölge Adalet Müdürlüğü'nde Nevruz kutlaması — 2008, arşiv"],
    "Adliya boshqarmasi faoliyatidan lavhalar: Navro'z bayrami tantanasi, 2008 yil.": ["Фрагменты из жизни управления юстиции: празднование Навруза, 2008 год.", "Scenes from the Department of Justice: the Navruz celebration, 2008.", "Adalet Müdürlüğü'nden kesitler: Nevruz kutlaması, 2008."],
    "Adliyaning yoshlar bilan muloqoti — 2008 yil, arxiv": ["Диалог органов юстиции с молодёжью — 2008, архив", "The justice department's dialogue with young people — 2008, archive", "Adalet kurumlarının gençlerle diyaloğu — 2008, arşiv"],
    "2008 yilda yoshlar o'rtasida o'tkazilgan huquqiy targ'ibot tadbiridan lavhalar.": ["Фрагменты мероприятия по правовой пропаганде среди молодёжи, 2008 год.", "Highlights from a 2008 legal awareness event for young people.", "2008 yılında gençlere yönelik hukuki bilinçlendirme etkinliğinden kesitler."],
    "Inson huquqlari bo'yicha konvensiya yuzasidan davra suhbati — 2008 yil, arxiv": ["Круглый стол по Конвенции о правах человека — 2008, архив", "Round table on the human rights convention — 2008, archive", "İnsan hakları sözleşmesi üzerine yuvarlak masa — 2008, arşiv"],
    "Inson huquqlari bo'yicha xalqaro konvensiya mavzusida o'tkazilgan davra suhbati, 2008 yil.": ["Круглый стол о международной конвенции о правах человека, 2008 год.", "Round table on the international human rights convention, 2008.", "Uluslararası insan hakları sözleşmesi konulu yuvarlak masa, 2008."],
    "Inson huquqlari umumjahon deklaratsiyasi — 2007 yil, arxiv": ["Всеобщая декларация прав человека — 2007, архив", "Universal Declaration of Human Rights — 2007, archive", "İnsan Hakları Evrensel Beyannamesi — 2007, arşiv"],
    "Adliya tizimidagi faoliyat davridan arxiv lavhalar: Inson huquqlari umumjahon deklaratsiyasiga bag'ishlangan targ'ibot, 2007 yil dekabr.": ["Архивные кадры периода работы в органах юстиции: пропаганда Всеобщей декларации прав человека, декабрь 2007 года.", "Archive footage from the justice years: awareness work on the Universal Declaration of Human Rights, December 2007.", "Adalet sistemindeki görev döneminden arşiv görüntüleri: İnsan Hakları Evrensel Beyannamesi tanıtımı, Aralık 2007."],
    "Fuqarolar murojaatlari to'g'risidagi qonunning mazmun-mohiyati — 2007 yil, arxiv": ["Суть закона об обращениях граждан — 2007, архив", "The essence of the law on citizens' appeals — 2007, archive", "Vatandaş başvuruları kanununun özü — 2007, arşiv"],
    "«Inson va qonun» teleko'rsatuvi: fuqarolar murojaatlari to'g'risidagi qonun mazmun-mohiyati, 2007 yil iyul.": ["Телепередача «Человек и закон»: суть закона об обращениях граждан, июль 2007 года.", "TV programme 'Man and Law': the essence of the law on citizens' appeals, July 2007.", "'İnsan ve Hukuk' programı: vatandaş başvuruları kanununun özü, Temmuz 2007."],
    "Fuqarolar murojaatlari to'g'risidagi qonun sharhi — davra suhbati, 2007 yil, arxiv": ["Комментарий к закону об обращениях граждан — круглый стол, 2007, архив", "Commentary on the law on citizens' appeals — round table, 2007, archive", "Vatandaş başvuruları kanunu şerhi — yuvarlak masa, 2007, arşiv"],
    "2007 yil iyul oyida o'tkazilgan davra suhbati: fuqarolar murojaatlari to'g'risidagi qonun sharhi.": ["Круглый стол в июле 2007 года: комментарий к закону об обращениях граждан.", "Round table held in July 2007: commentary on the law on citizens' appeals.", "Temmuz 2007'de düzenlenen yuvarlak masa: vatandaş başvuruları kanunu şerhi."],
    "YouTube": ["YouTube", "YouTube", "YouTube"],
    "Video fayl": ["Видеофайл", "Video file", "Video dosyası"],

    // ---- sertifikatlar ----
    "SERTIFIKATLAR VA MUKOFOTLAR": ["СЕРТИФИКАТЫ И НАГРАДЫ", "CERTIFICATES & AWARDS", "SERTİFİKALAR VE ÖDÜLLER"],
    "Davlat mukofotlari, til sertifikatlari va malaka oshirish guvohnomalari.": ["Государственные награды, языковые сертификаты и свидетельства о повышении квалификации.", "State awards, language certificates and professional development certificates.", "Devlet ödülleri, dil sertifikaları ve mesleki gelişim belgeleri."],
    "Davlat mukofotlari, til sertifikatlari va malaka oshirish guvohnomalari. Kattalashtirish uchun kartani bosing.": ["Государственные награды, языковые сертификаты и свидетельства о повышении квалификации. Нажмите на карточку, чтобы увеличить.", "State awards, language certificates and professional development certificates. Click a card to enlarge.", "Devlet ödülleri, dil sertifikaları ve mesleki gelişim belgeleri. Büyütmek için karta tıklayın."],
    "Davlat mukofotlari": ["Государственные награды", "State awards", "Devlet ödülleri"],
    "Sud jarayonlarida videokonferensaloqa (VKS) — «Andijon» MTRK studiyasida": ["Видеоконференцсвязь (ВКС) в судебных процессах — в студии МТРК «Андижан»", "Videoconferencing (VKS) in court proceedings — at the Andijan TV studio", "Mahkeme süreçlerinde video konferans (VKS) — Andican TV stüdyosunda"],
    "Sudlarda videokonferensaloqa tizimidan foydalanish, uning fuqarolar va tadbirkorlar uchun qulayliklari haqida «Andijon» teleradiokompaniyasi ko'rsatuvi.": ["Передача телерадиокомпании «Андижан» об использовании видеоконференцсвязи в судах и её удобствах для граждан и предпринимателей.", "An Andijan TV programme on the use of videoconferencing in courts and its benefits for citizens and businesses.", "Mahkemelerde video konferans sisteminin kullanımı ve vatandaşlar ile girişimciler için sağladığı kolaylıklar üzerine Andican TV programı."],
    "Tergov paytida zavod yopilmaydimi? Prezident tashabbusi": ["Завод не закроют во время следствия? Инициатива Президента", "No factory closures during an investigation? The President's initiative", "Soruşturma sırasında fabrika kapatılmayacak mı? Cumhurbaşkanının girişimi"],
    "Prezident 25-dekabrdagi Murojaatnomada tergov vaqtida korxonalarni muhrlashga chek qo'yilishini aytdi. Bu hozircha tashabbus, qonun hali qabul qilinmagan. Videoda: qonun chiqquncha korxonangiz muhrlansa, nima qilish kerak.": ["В Послании от 25 декабря Президент заявил, что опечатыванию предприятий на время следствия будет положен конец. Пока это инициатива, закон ещё не принят. В видео: что делать, если предприятие опечатают до принятия закона.", "In the 25 December Address, the President said the sealing of businesses during investigations will be ended. For now this is an initiative; the law has not been adopted. In the video: what to do if your business is sealed before then.", "Cumhurbaşkanı 25 Aralık'taki Hitabında, soruşturma sırasında işletmelerin mühürlenmesine son verileceğini söyledi. Bu şimdilik bir girişim, yasa henüz kabul edilmedi. Videoda: yasa çıkana kadar işletmeniz mühürlenirse ne yapmalı."],
    "1-yanvardan tadbirkorlar uchun 5 ta o'zgarish | Penya amnistiyasi 31-dekabrgacha": ["5 изменений для предпринимателей с 1 января | Амнистия по пене до 31 декабря", "5 changes for entrepreneurs from 1 January | Penalty amnesty until 31 December", "1 Ocak'tan itibaren girişimciler için 5 değişiklik | Gecikme cezası affı 31 Aralık'a kadar"],
    "2027-yil 1-yanvardan: buxgalteriya xarajati, alkogol savdosi yig'imi, bino ijarasi, davlat xaridlari va birinchi xato uchun 10 kun muhlat. «Ikkinchi imkoniyat» amnistiyasi 31-dekabrda tugaydi.": ["С 1 января 2027 года: расходы на бухгалтерию, сбор за торговлю алкоголем, аренда зданий, госзакупки и 10 дней на исправление первой ошибки. Амнистия «Второй шанс» заканчивается 31 декабря.", "From 1 January 2027: accounting costs, the alcohol trade levy, building rental, public procurement and 10 days to fix a first offence. The “Second Chance” amnesty ends on 31 December.", "1 Ocak 2027'den itibaren: muhasebe giderleri, alkol satışı harcı, bina kirası, kamu alımları ve ilk hata için 10 gün süre. «İkinci Şans» affı 31 Aralık'ta sona eriyor."],
    "Malaka oshirish": ["Повышение квалификации", "Professional development", "Mesleki gelişim"],
    "Mehnat sohasida xavfsiz va hurmatga asoslangan ish muhitini ta'minlash": ["Обеспечение безопасной и уважительной рабочей среды в сфере труда", "Ensuring a safe and respectful working environment in the labour sphere", "Çalışma alanında güvenli ve saygılı bir çalışma ortamının sağlanması"],
    "O'zbekiston Respublikasi Prezidenti huzuridagi Boshqaruv samaradorligi agentligi · onlayn-trening": ["Агентство эффективности управления при Президенте Республики Узбекистан · онлайн-тренинг", "Agency for Management Efficiency under the President of Uzbekistan · online training", "Özbekistan Cumhurbaşkanlığı Yönetim Verimliliği Ajansı · çevrimiçi eğitim"],
    "Prezident Shavkat Mirziyoyevning Mustaqillikning 35 yilligiga bag'ishlangan nutqining mazmun-mohiyati": ["Суть и содержание речи Президента Шавката Мирзиёева, посвящённой 35-летию Независимости", "The essence of President Shavkat Mirziyoyev's speech on the 35th anniversary of Independence", "Cumhurbaşkanı Şevket Mirziyoyev'in Bağımsızlığın 35. yıl dönümüne ithaf ettiği konuşmanın özü"],
    "O'zbekiston Respublikasi Prezidenti huzuridagi Boshqaruv samaradorligi agentligi · 6 soatlik masofaviy o'quv kursi": ["Агентство эффективности управления при Президенте Республики Узбекистан · 6-часовой дистанционный курс", "Agency for Management Efficiency under the President of Uzbekistan · 6-hour distance course", "Özbekistan Cumhurbaşkanlığı Yönetim Verimliliği Ajansı · 6 saatlik uzaktan eğitim kursu"],
    "Til sertifikatlari": ["Языковые сертификаты", "Language certificates", "Dil sertifikaları"],
    "Mukofotlar": ["Награды", "Awards", "Ödüller"],
    "Sertifikat turi bo'yicha filtr": ["Фильтр по типу", "Filter by type", "Türe göre filtrele"],
    "Oldingi sertifikat": ["Предыдущий", "Previous", "Önceki"],
    "Keyingi sertifikat": ["Следующий", "Next", "Sonraki"],
    "Rasmiy guvohnoma": ["Официальное удостоверение", "Official certificate", "Resmi belge"],
    "Tasdiqlangan": ["Подтверждено", "Verified", "Onaylı"],
    "Turk tili — B2 daraja": ["Турецкий язык — уровень B2", "Turkish — B2 level", "Türkçe — B2 seviyesi"],
    "Bilim va malakalarni baholash agentligi · umumiy ball 79.38 · amal qilish muddati 09.01.2026": ["Агентство по оценке знаний и квалификаций · общий балл 79.38 · действителен до 09.01.2026", "Agency for Assessment of Knowledge and Competences · overall score 79.38 · valid until 09.01.2026", "Bilgi ve Yeterlilik Değerlendirme Ajansı · genel puan 79,38 · geçerlilik 09.01.2026"],
    "Rus tili — TRKI-II / B2 daraja": ["Русский язык — ТРКИ-II / B2", "Russian — TORFL-II / B2 level", "Rusça — TRKI-II / B2 seviyesi"],
    "M.V. Lomonosov nomidagi Moskva davlat universiteti (MGU) · Rossiya Federatsiyasi davlat testi · muddatsiz": ["МГУ имени М.В. Ломоносова · Государственное тестирование РФ · бессрочно", "Lomonosov Moscow State University · Russian Federation state test · no expiry", "Lomonosov Moskova Devlet Üniversitesi · Rusya Federasyonu devlet sınavı · süresiz"],
    "«Shuhrat» medali": ["Медаль «Шухрат»", "Shuhrat Medal", "Şöhret Madalyası"],
    "O'zbekiston Respublikasi Prezidentining 2010 yil 26 avgustdagi Farmoni": ["Указ Президента Республики Узбекистан от 26 августа 2010 года", "Decree of the President of the Republic of Uzbekistan of 26 August 2010", "Özbekistan Cumhurbaşkanının 26 Ağustos 2010 tarihli Kararnamesi"],
    "«O'zbekiston Respublikasi mustaqilligiga 15 yil» esdalik nishoni": ["Памятный знак «15 лет независимости Республики Узбекистан»", "Commemorative badge '15 Years of Independence of the Republic of Uzbekistan'", "'Özbekistan Bağımsızlığının 15. Yılı' hatıra nişanı"],
    "O'zbekiston Respublikasi Prezidentining 2006 yil 19 iyundagi Farmoni asosida": ["На основании Указа Президента Республики Узбекистан от 19 июня 2006 года", "Under the Decree of the President of the Republic of Uzbekistan of 19 June 2006", "Özbekistan Cumhurbaşkanının 19 Haziran 2006 tarihli Kararnamesi uyarınca"],

    // ---- kontakt va footer ----
    "SAVOLINGIZ BORMI?": ["ЕСТЬ ВОПРОС?", "HAVE A QUESTION?", "SORUNUZ MU VAR?"],
    "Shaxsiy qabulga yozilish yoki huquqiy ekspertiza bo'yicha murojaat qoldiring.": ["Запишитесь на личный приём или оставьте обращение.", "Book a personal appointment or leave a message.", "Kişisel görüşme için kayıt olun veya başvuru bırakın."],
    "Ismingiz": ["Ваше имя", "Your name", "Adınız"],
    "Telefon": ["Телефон", "Phone", "Telefon"],
    "Mavzu": ["Тема", "Subject", "Konu"],
    "Ismingizni kiriting": ["Введите имя", "Enter your name", "Adınızı yazın"],
    "Murojaat mavzusi": ["Тема обращения", "Subject of your message", "Başvuru konusu"],
    "Yuborish →": ["Отправить →", "Send →", "Gönder →"],
    "Shaxsiy ma'lumotlarni qayta ishlashga roziman": ["Согласен на обработку персональных данных", "I agree to the processing of personal data", "Kişisel verilerimin işlenmesine onay veriyorum"],
    "Murojaatingiz qabul qilindi. Tez orada bog'lanamiz.": ["Ваше обращение принято. Мы скоро свяжемся с вами.", "Your message has been received. We will be in touch soon.", "Başvurunuz alındı. En kısa sürede dönüş yapacağız."],
    "\"Qonun — hamma uchun teng\"": ["«Закон един для всех»", "\"The law is equal for all\"", "\"Kanun herkes için eşittir\""],
    "Navigatsiya": ["Навигация", "Navigation", "Gezinme"],
    "Bo'limlar": ["Разделы", "Sections", "Bölümler"],
    "Maqolalar va Video": ["Статьи и видео", "Articles & video", "Makaleler ve video"],
    "Telegram orqali yozish": ["Написать в Telegram", "Message on Telegram", "Telegram'dan yaz"],
    "Telegram kanal": ["Telegram-канал", "Telegram channel", "Telegram kanalı"],
    "Andijon sh.": ["г. Андижан", "Andijan", "Andican"],
    "© 2026. Barcha huquqlar himoyalangan.": ["© 2026. Все права защищены.", "© 2026. All rights reserved.", "© 2026. Tüm hakları saklıdır."],
    "Andijon · O'zbekiston": ["Андижан · Узбекистан", "Andijan · Uzbekistan", "Andican · Özbekistan"],
  };

  // Oy nomlari (sana: "30 Noyabr, 2026", "Aprel, 2026")
  const OY = ['Yanvar', 'Fevral', 'Mart', 'Aprel', 'May', 'Iyun', 'Iyul', 'Avgust', 'Sentabr', 'Oktabr', 'Noyabr', 'Dekabr'];
  const MONTHS = {
    ru: ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'],
    ruN: ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь', 'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'],
    en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
    tr: ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'],
  };
  const W = { // so'zlar: [ru, en, tr]
    maqolalar: ['Статьи', 'Articles', 'Makaleler'], video: ['Видео', 'Video', 'Video'], sertifikatlar: ['Сертификаты', 'Certificates', 'Sertifikalar'],
    allNews: ['Все новости', 'All news', 'Tüm haberler'], total: ['Всего статей', 'Total articles', 'Toplam makale'], source: ['Источник', 'Source', 'Kaynak'],
  };

  const norm = s => s.replace(/\s+/g, ' ').trim();
  let lang = 'uz';

  function tr(text) {
    const key = norm(text);
    if (!key) return null;
    const hit = T[key];
    if (hit) return hit[IDX[lang]];
    const i = IDX[lang];
    let m;
    if ((m = key.match(/^(\d{1,2}) ([A-Z][a-z']+), (\d{4})$/)) && OY.includes(m[2])) {
      const k = OY.indexOf(m[2]);
      return lang === 'en' ? `${MONTHS.en[k]} ${+m[1]}, ${m[3]}` : `${+m[1]} ${(lang === 'ru' ? MONTHS.ru : MONTHS.tr)[k]} ${m[3]}`;
    }
    if ((m = key.match(/^([A-Z][a-z']+), (\d{4})$/)) && OY.includes(m[1])) {
      const k = OY.indexOf(m[1]);
      return `${(lang === 'ru' ? MONTHS.ruN : MONTHS[lang])[k]} ${m[2]}`;
    }
    if ((m = key.match(/^(Maqolalar|Video|Sertifikatlar) \((\d+)\)$/))) return `${W[m[1].toLowerCase()][i]} (${m[2]})`;
    if ((m = key.match(/^Barcha yangiliklar \((\d+)\) →$/))) return `${W.allNews[i]} (${m[1]}) →`;
    if ((m = key.match(/^Jami (\d+) ta maqola$/))) return `${W.total[i]}: ${m[1]}`;
    if ((m = key.match(/^Manba: (.+)$/))) return `${W.source[i]}: ${(T[m[1]] || [m[1], m[1], m[1]])[i]}`;
    if ((m = key.match(/^(.+) · (\d{4})$/)) && T[m[1]]) return `${T[m[1]][i]} · ${m[2]}`;
    return null;
  }

  const ATTRS = ['placeholder', 'aria-label', 'alt', 'title'];
  function translateTree(root) {
    if (lang === 'uz' || !root) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = [];
    let n;
    while ((n = walker.nextNode())) nodes.push(n);
    nodes.forEach(node => {
      const el = node.parentElement;
      if (!el || el.closest('script,style,.material-symbols-outlined,.news-card p,.no-i18n')) return;
      if (el.closest('.news-card h3') && !/^(Video lavha|Fotolavha)$/.test(norm(node.nodeValue))) return;
      const t = tr(node.nodeValue);
      if (t != null) {
        const lead = node.nodeValue.match(/^\s*/)[0], tail = node.nodeValue.match(/\s*$/)[0];
        node.nodeValue = lead + t + tail;
      }
    });
    const els = root.querySelectorAll ? root.querySelectorAll('[placeholder],[aria-label],img[alt],[title]') : [];
    els.forEach(e => ATTRS.forEach(a => {
      const v = e.getAttribute(a);
      if (v) { const t = tr(v); if (t != null) e.setAttribute(a, t); }
    }));
  }

  function pickLang() {
    const q = new URLSearchParams(location.search).get('lang');
    if (q && LANGS.includes(q)) { localStorage.setItem('lang', q); return q; }
    const s = localStorage.getItem('lang');
    return LANGS.includes(s) ? s : 'uz';
  }

  function switcher() {
    const header = document.querySelector('header');
    if (!header || document.getElementById('lang-switch')) return;
    // Stitch'dagi ishlamaydigan UZ|RU|EN guruhini yashiramiz
    const old = header.querySelector('[aria-label="Tilni tanlash"], [aria-label="' + (T['Tilni tanlash'] || [])[IDX[lang]] + '"]');
    if (old) old.classList.add('!hidden');
    const wrap = document.createElement('div');
    wrap.id = 'lang-switch';
    wrap.className = 'relative shrink-0 no-i18n';
    wrap.innerHTML = `<button type="button" aria-haspopup="true" aria-label="Til / Язык / Language" class="inline-flex items-center gap-1 h-11 px-2.5 sm:px-3 rounded border border-border-subtle hover:border-border-gold text-on-surface font-label text-label-md">
        <span class="material-symbols-outlined text-primary hidden sm:inline-block" style="font-size:18px">language</span>${LABEL[lang]}<span class="material-symbols-outlined hidden sm:inline-block" style="font-size:18px">expand_more</span></button>
      <div class="hidden absolute right-0 top-full mt-1 min-w-[150px] bg-surface-card border border-border-subtle rounded shadow-2xl z-[70] py-1">
        ${[['uz', "O'zbekcha"], ['ru', 'Русский'], ['en', 'English'], ['tr', 'Türkçe']].map(([k, t]) =>
          `<button type="button" data-lang="${k}" class="w-full text-left px-4 py-2.5 font-label text-label-md ${k === lang ? 'text-primary' : 'text-on-surface hover:text-primary'} hover:bg-surface-alt">${LABEL[k]} · ${t}</button>`).join('')}
      </div>`;
    const btn = wrap.firstElementChild, menu = wrap.lastElementChild;
    btn.addEventListener('click', e => { e.stopPropagation(); menu.classList.toggle('hidden'); });
    document.addEventListener('click', () => menu.classList.add('hidden'));
    menu.addEventListener('click', e => {
      const b = e.target.closest('[data-lang]'); if (!b) return;
      localStorage.setItem('lang', b.dataset.lang);
      const u = new URL(location.href); u.searchParams.delete('lang'); location.href = u.toString();
    });
    const right = header.querySelector('nav') ? header.querySelector('nav').parentElement.lastElementChild : header.firstElementChild;
    const burger = document.getElementById('mobile-menu-btn');
    burger ? right.insertBefore(wrap, burger) : right.appendChild(wrap);
  }

  function start() {
    lang = pickLang();
    document.documentElement.lang = lang;
    switcher();
    if (lang === 'uz') return;
    translateTree(document.body);
    document.title = document.title.split(' — ').map(seg => tr(seg) || seg.split(' · ').map(x => tr(x) || x).join(' · ')).join(' — ');
    // keyin qo'shiladigan/o'zgaradigan kontent (filtr, "yana ko'rsatish", pleyer) ham tarjima qilinsin
    new MutationObserver(muts => muts.forEach(m => m.addedNodes.forEach(nd => {
      if (nd.nodeType === 1) translateTree(nd);
      else if (nd.nodeType === 3 && nd.parentElement) translateTree(nd.parentElement);
    }))).observe(document.body, { childList: true, subtree: true });
  }

  window.I18N = { tr, start, T };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
