const questions = [
  {
    question: "Taqsimot logistikasida organiladigan asosiy predmet nima?",
    options: [
      "jismoniy taqsimot jarayonini ratsionallashtirish",
      "biror-bir narsani kimlargadir bo‘lib berish",
      "egalik huquqlarini taqsimlash",
      "ombordagi yuklami joy-joyiga taqsimlash",
    ],
    correct: "jismoniy taqsimot jarayonini ratsionallashtirish",
  },
  {
    question: "USB qurilmasi nima uchun ishlatilada?",
    options: [
      "Ma’lumot saqlash va ko‘chirish",
      "Ovoz yozish",
      "Video ko‘rish",
      "Matn yozish",
    ],
    correct: "Ma’lumot saqlash va ko‘chirish",
  },
  {
    question: "Mexanik transport vositasi deb nimaga aytiladi?",
    options: [
      "Dvigatеl bilan harakatga keltiriladigan transport vositasi",
      "Odamlar va yuklarni tashishga muljallangan transport vositasi",
      "Odamning musqo‘l kuchi bilan xarakatlantiriladigan transport vositasi",
      "Ikki va undan ortik tirkamali transport vositasi",
    ],
    correct: "Dvigatеl bilan harakatga keltiriladigan transport vositasi",
  },
  {
    question: "Yuk kotarish mashinalarida tormoz mexanizmining vazifasi nima?",
    options: [
      "Yukni belgilangan holatda ushlab turish",
      "Yukni tez ko‘tarish",
      "Yukni tushirishni tezlashtirish",
      "Elektr motorni sovitish",
    ],
    correct: "Yukni belgilangan holatda ushlab turish",
  },
  {
    question: "Algoritm nima?",
    options: [
      "Masalani yechish uchun aniq ketma-ketlik",
      "Kompyuter qurilmasi",
      "Internet turi",
      "Dastur turi",
    ],
    correct: "Masalani yechish uchun aniq ketma-ketlik",
  },
  {
    question: "Bulutli texnalogiyaga misol qaysi?",
    options: ["Google Drive", "Paint", "Calculator", "Notepad"],
    correct: "Google Drive",
  },
  {
    question: "Korxonaning ishlab chiqarish natijasi nima?",
    options: [
      "ishlab chiqarilgan mahsulot hajmi",
      "sotilgan mahsulotdan tushgan tushum",
      "sotilgan mahsulotdan olingan foyda",
      "korxonaning foydasi ko‘paysa",
    ],
    correct: "ishlab chiqarilgan mahsulot hajmi",
  },
  {
    question: "Logistika markazlarining asosiy vazifasi nimadan iborat?",
    options: [
      "Yuklarni saqlash, qayta taqsimlash va turli transport turlariga uzatish",
      "Faqat bojxona nazorati",
      "Avtomobil sotish",
      "Yo‘lovchi tashish",
    ],
    correct:
      "Yuklarni saqlash, qayta taqsimlash va turli transport turlariga uzatish",
  },
  {
    question: "Mehnatni muhofaza qilish boyicha javobgarlik kimga yuklanadi?",
    options: [
      "Ish beruvchi va ishchiga",
      "Faqat ishchiga",
      "Faqat davlatga",
      "Faqat kasaba uyushmasiga",
    ],
    correct: "Ish beruvchi va ishchiga",
  },
  {
    question: "Logistikada FIFO tizimi nimani anglatadi?",
    options: [
      "Birinchi kirgan – birinchi chiqadi",
      "Oxirgi kirgan – birinchi chiqadi",
      "Arzon mahsulot birinchi chiqadi",
      "Sifatsiz mahsulot birinchi chiqariladi",
    ],
    correct: "Birinchi kirgan – birinchi chiqadi",
  },
  {
    question: "Avtomobil transportida yuk hujjati qanday nomlanadi?",
    options: [
      "Tovar-transport yuk xati (TTN)",
      "Konosament",
      "Chek",
      "Avia yuk xati",
    ],
    correct: "Tovar-transport yuk xati (TTN)",
  },
  {
    question:
      "Yuk avtomobil transporti ishini qaysi korsatkichlar xarakterlaydi?",
    options: [
      "yuk tashish hajmi va yuk aylanishi",
      "yuk tashish hajmi",
      "yuk oqimi",
      "yuk yo‘nalishi",
    ],
    correct: "yuk tashish hajmi va yuk aylanishi",
  },
  {
    question:
      "Xalqaro avtomobil yuk tashuvlari qaysi konvensiya asosida amalga oshiriladi?",
    options: ["CMR Convention", "MARPOL", "Varshava konvensiyasi", "SOLAS"],
    correct: "CMR Convention",
  },
  {
    question:
      "Avtomobil transporida tashish jarayoning bosqichlari qaysi javobda togri korsatilgan?",
    options: [
      "Yuklash – tashish – tushirish",
      "Tushirish – saqlash – sotish",
      "Ishlab chiqarish – reklama – sotish",
      "Omborlash – sug‘urta – eksport",
    ],
    correct: "Yuklash – tashish – tushirish",
  },
  {
    question:
      "Harakatlanuvchi tarkib shinasi bilan yol qatlami orasida yopishqoqlik koefsienti qancha boladi?",
    options: [
      "0,5 dan kam bo‘lmaydi",
      "1 dan kam bo‘lmaydi",
      "1,2 bo‘ladi",
      "1,8 bo‘ladi",
    ],
    correct: "0,5 dan kam bo‘lmaydi",
  },
  {
    question: "Nima uchun Tort taktli divigatel deb ataladi?",
    options: [
      "Chunki porshen ishi 4 taktda bajariladi",
      "Chunki u erda 4 ta silindr bor",
      "Chunki u erda 4 ta porshen bor va 4 ta silindr bor",
      "Chunki u erda 2 ta porshen bor va 2 ta silindr bor",
    ],
    correct: "Chunki porshen ishi 4 taktda bajariladi",
  },
  {
    question: "Ozbekiston milliy aviakompaniyasi qaysi?",
    options: [
      "Uzbekistan Airways",
      "Qanot Sharq",
      "Air Samarkand",
      "Fly Khiva",
    ],
    correct: "Uzbekistan Airways",
  },
  {
    question: "Qaysi holatda ikki togri chiziq ozaro parallel hisoblanadi?",
    options: [
      "Ularning proyeksiyalari parallel bo‘lganda",
      "Ularning proyeksiyalari kesishganda",
      "Ularning proyeksiyalari ustma-ust tushganda",
      "Ularning proyeksiyalari bir nuqtada uchrashganda",
    ],
    correct: "Ularning proyeksiyalari parallel bo‘lganda",
  },
  {
    question: "Operatsion tizimga misol qaysi?",
    options: ["Windows 10", "Google Chrome", "Microsoft Word", "Paint"],
    correct: "Windows 10",
  },
  {
    question: "Elektir toki urishidan himoyalanishning asosiy usuli?",
    options: [
      "Yerga ulash (zazemleniye)",
      "Nam qo‘l bilan ishlash",
      "Himoya vositalarisiz ishlash",
      "Metall buyumlarni ushlash",
    ],
    correct: "Yerga ulash (zazemleniye)",
  },
  {
    question: "Logistika menejerining funksiyalari?",
    options: [
      "transport tanlash",
      "bozor tadqiqotlari",
      "reklama",
      "yangi tovarlarni yaratishda maslahatlar",
    ],
    correct: "transport tanlash",
  },
  {
    question: "Elektiron jadval dasturi qaysi?",
    options: ["Excel", "Microsoft PowerPoint", "Word", "Access"],
    correct: "Excel",
  },
  {
    question: "Kompyuter asosiy qurilmasi qaysi?",
    options: ["Protsessor", "Monitor", "Klaviatura", "Skaner"],
    correct: "Protsessor",
  },
  {
    question: "Matn muhaririga misol qaysi?",
    options: ["Microsoft Word", "Excel", "PowerPoint", "Access"],
    correct: "Microsoft Word",
  },
  {
    question: "Yuklab tushirish mashinalarining asosiy vazifasi nima?",
    options: [
      "Yuklarni ortish va tushirish",
      "Yuklarni bir joydan ikkinchi joyga ko‘chirish",
      "Yuklarni saqlash",
      "Yuklarni qadoqlash",
    ],
    correct: "Yuklarni ortish va tushirish",
  },
  {
    question: "Korxonaning moliyaviy resurslari manbalarini ayting?",
    options: [
      "shaxsiy mablag‘, tijorat va bank krediti",
      "ustav fondiga muassisning qo‘ygan puli",
      "qarzga olingan kapital",
      "shaxsiy pul",
    ],
    correct: "shaxsiy mablag‘, tijorat va bank krediti",
  },
  {
    question: "Yol transport hodisasi deb qanday hodisaga aytiladi?",
    options: [
      "Transport vositalarni shikastlanishi, uni harakatda bo‘lishi va odamlarni halok bo‘lishi yoki tan jarohati olishi kabi salbiy oqibatlarning bo‘lishi.",
      "Transport vositalarni bo‘lishi va uni shikastlanishi",
      "Faqat odamlarni halok bo‘lishi yoki tan jarohati olishi",
      "Har qanday transport vositasi bilan bog‘liq bo‘lgan holatlar va zararlarni bo‘lishi.",
    ],
    correct:
      "Transport vositalarni shikastlanishi, uni harakatda bo‘lishi va odamlarni halok bo‘lishi yoki tan jarohati olishi kabi salbiy oqibatlarning bo‘lishi.",
  },
  {
    question: "WMS (Ware Managment System) nima?",
    options: [
      "Ombor jarayonlarini boshqarish tizimi",
      "Marketing dasturi",
      "Transport tizimi",
      "Ishchilarni boshqarish dasturi",
    ],
    correct: "Ombor jarayonlarini boshqarish tizimi",
  },
  {
    question:
      "Qanday holda mahsulotning umumiy hajmi natural korinishida boladi?",
    options: [
      "mahsulot bir xil bo‘lsa",
      "hamma vaqt",
      "mahsulot har xil bo‘lsa",
      "mahsulotning miqdori ko‘payadi",
    ],
    correct: "mahsulot bir xil bo‘lsa",
  },
  {
    question: "Mehnatni muhofaza qilish boyicha asosiy hujjat?",
    options: [
      "Mehnat kodeksi",
      "Buyurtma varaqasi",
      "Ishlash jadvali",
      "Korxona rejasi",
    ],
    correct: "Mehnat kodeksi",
  },
  {
    question:
      "Bir xil turda yuklar tashilayotgan bolsa tashish haqi nimaga bogliq boladi?",
    options: [
      "tashish masofasiga",
      "harakatlanuvchi qism turiga",
      "yuk sinfiga",
      "harakatlanuvchi qism yuk ko‘taruchangligiga",
    ],
    correct: "tashish masofasiga",
  },
  {
    question: "Ishchilarning ish avqti qaysi hujjatda olib boriladi?",
    options: [
      "ish vaqtini hisoblash tabelida",
      "mehnatga haq to‘lash vedomosti",
      "bo‘lim boshliqlarining hisobotida",
      "ishchining hisobotida",
    ],
    correct: "ish vaqtini hisoblash tabelida",
  },
  {
    question: "Transport yuki nimadan tashkil topadi?",
    options: ["tovar va taradan", "tovardan", "taradan", "konteynerdan"],
    correct: "tovar va taradan",
  },
  {
    question: "Baxtsiz hodisa sodir bolsa nima qilinadi?",
    options: [
      "Tekshiruv o‘tkaziladi",
      "Ish to‘xtatilmaydi",
      "E’tibor kuchaytiriladi",
      "Yashiriladi va chora ko`riladi",
    ],
    correct: "Tekshiruv o‘tkaziladi",
  },
  {
    question: "Qanday holatda firma bankrotga uchragan hisoblanadi?",
    options: [
      "joriy operatsiyalar natijasi bilan, kreditorlarning mulkiy va pul talablarining qondirilmasligi",
      "moliyaviy holatning keskin pasayib ketishi",
      "aniq bir natijaga erishilgandan keyin",
      "korxonaning ishlab chiqarish jarayoni buzilsa",
    ],
    correct:
      "joriy operatsiyalar natijasi bilan, kreditorlarning mulkiy va pul talablarining qondirilmasligi",
  },
  {
    question: "Texnika xavfsizligi yoriqnomasi qachon otkaziladi?",
    options: [
      "Ish boshlashdan oldin va belgilangan muddatlarda",
      "Faqat ishga qabul qilinganda",
      "Har 10 yilda bir marta",
      "Faqat baxtsiz hodisa bo‘lganda",
    ],
    correct: "Ish boshlashdan oldin va belgilangan muddatlarda",
  },
  {
    question: "Parol nima uchun kerak?",
    options: [
      "Ma’lumotni himoya qilish",
      "O‘yin o‘ynash",
      "Rasm chizish",
      "Kompyuterni tezlashtirish",
    ],
    correct: "Ma’lumotni himoya qilish",
  },
  {
    question: "Taqdimot yaratish dasturi qaysi?",
    options: ["Microsoft PowerPoin", "Excel", "Word", "Access"],
    correct: "Microsoft PowerPoin",
  },
  {
    question: "Yongin chiqqanda birinchi nima qilish kerak?",
    options: [
      "Yong‘in xavfsizligi xizmatiga xabar berish",
      "Ishni davom ettirish",
      "Rahbariyatga xabar berish",
      "Derazalarnini yopish",
    ],
    correct: "Yong‘in xavfsizligi xizmatiga xabar berish",
  },
  {
    question:
      "Togri chiziqning gorizontal proyeksiyasi nuqta bolsa bu togri chiziq qanday vaziyatda boladi?",
    options: [
      "Vertikal vaziyatda",
      "Gorizontal vaziyatda",
      "Frontal vaziyatda",
      "Profil vaziyatda",
    ],
    correct: "Vertikal vaziyatda",
  },
  {
    question: "Ctrl+C tugmalari nima vazifalarni bajaradi?",
    options: ["Nusxa olish", "Saqlash", "Chop etish", "O‘chirish"],
    correct: "Nusxa olish",
  },
  {
    question: "Moliyaviy hisobot nimani baholaydi?",
    options: [
      "korxonaning to‘lov qobiliyati",
      "ishonchli faoliyat aloqasi",
      "turli resurslar bilan ta’minlash",
      "ishlab chiqarish xarajatlari",
    ],
    correct: "korxonaning to‘lov qobiliyati",
  },
  {
    question: "Qachondan boshlab firma tashkil etilgan hisoblanadi?",
    options: [
      "Davlat ro‘yxatidan o‘tgandan boshlab",
      "Ustav qabul qilingandan boshlab",
      "Muassis bilan shartnoma tuzgandan boshlab",
      "Firma faoliyatini boshlagandan keyin",
    ],
    correct: "Davlat ro‘yxatidan o‘tgandan boshlab",
  },
  {
    question:
      "Ahamiyati boyicha yuk ortish tushirish ishlari qaysi turlarga bolinadi?",
    options: [
      "Asоsiy va yordamchi turga.",
      "Mehanizatsiyalashgan",
      "Qisman va to`liq mexanizatsiyalashgan turga",
      "Asоsiy va mexanizatsiyalashgan turga.",
    ],
    correct: "Asоsiy va yordamchi turga.",
  },
  {
    question:
      "Avtomobilning injektorli taminlash tizimining asosiy afzalligi nima?",
    options: [
      "Yonilg‘i sarfining kamligi, ekologik tozaligi va yuqori quvvat",
      "Arzon narxi",
      "Ta'mirlashning osonligi",
      "Tizimning soddaligi",
    ],
    correct: "Yonilg‘i sarfining kamligi, ekologik tozaligi va yuqori quvvat",
  },
  {
    question: "Avtomobil ilashish muftasining asosiy vazifasi nima?",
    options: [
      "Dvigatel va uzatmalar qutisi orasidagi bog‘lanishni yumshoq ulash va uzish",
      "Yonilg‘i sarfini kamaytirish",
      "Tormoz tizimini boshqarish",
      "g‘ildiraklar o‘rtasidagi kuchni taqsimlash",
    ],
    correct:
      "Dvigatel va uzatmalar qutisi orasidagi bog‘lanishni yumshoq ulash va uzish",
  },
  {
    question: "Yuk kotarish mashinalarida reduktor qanday vazifani bajaradi?",
    options: [
      "Tezlikni kamaytirib momentni oshiradi",
      "Tok kuchini oshiradi",
      "Momentni kamaytiradi",
      "Tezlikni oshiradi",
    ],
    correct: "Tezlikni kamaytirib momentni oshiradi",
  },
  {
    question: "Mehnatni muhofaza qilish nima?",
    options: [
      "Ish jarayonida sog‘liq va xavfsizlikni ta’minlash tizimi",
      "Ishchilarning ish haqi tizimi",
      "Ish vaqtini belgilash tartibi",
      "Korxona ichki tartib qoidalari",
    ],
    correct: "Ish jarayonida sog‘liq va xavfsizlikni ta’minlash tizimi",
  },
  {
    question: "Transport jarayoni nimalardan tashkil topadi?",
    options: [
      "yuklash-tashish va tushirish ishlari",
      "tashishni tashkil qilish",
      "yuklab-tushirish ishlari",
      "tashishni rejalashtirish",
    ],
    correct: "yuklash-tashish va tushirish ishlari",
  },
  {
    question:
      "Yol harakati jarayonida transport vositasining hoydovchisi yolovchisi yoki piyoda tariqasida bevosita ishtirok etayotgan shaxs nima deyiladi?",
    options: [
      "yo‘l harakati qatnashchisi",
      "harakati xavfsizligi",
      "yo‘l-transport hodisasi",
      "harakat tarkibi",
    ],
    correct: "yo‘l harakati qatnashchisi",
  },
  {
    question: "Ombor logistikasida KPI nima?",
    options: [
      "Asosiy samaradorlik ko‘rsatkichlari",
      "Mahsulot narxi",
      "Korxona foydasi",
      "Faqat ish haqi",
    ],
    correct: "Asosiy samaradorlik ko‘rsatkichlari",
  },
  {
    question: "Malumotlarni uzoq muddat saqlash qurilmasi qaysi?",
    options: [
      "Qattiq disk (HDD)",
      "Protsessor",
      "Kesh xotira",
      "Operativ xotira (RAM)",
    ],
    correct: "Qattiq disk (HDD)",
  },
  {
    question: "Texnika xavfsizligi qoidalarini buzish nimaga olib keladi?",
    options: [
      "Jarohatlanish va baxtsiz hodisalarga",
      "Ish unumdorligining kamayishiga",
      "Ish haqining kamayishiga",
      "Dam olishning kamayishga",
    ],
    correct: "Jarohatlanish va baxtsiz hodisalarga",
  },
  {
    question:
      "Korxonaning vakolatxonalari va fililallari yuridik shaxs hisoblanadimi?",
    options: [
      "yo‘q",
      "ha",
      "agar savdo korxonasi bo‘lsa",
      "agar korxona o‘sha shaharda joylashgan bo‘lsa",
    ],
    correct: "yo‘q",
  },
  {
    question: "Logistika operatsiyasi nimadan iborat?",
    options: [
      "moddiy oqimlarni o‘zgartiradi",
      "moddiy oqimlarni integratsiyalashtiradi",
      "moddiy oqimlar harakatini tezlashtiradi",
      "moddiy oqimlar harakat vaqtini kamaytiradi",
    ],
    correct: "moddiy oqimlarni o‘zgartiradi",
  },
  {
    question: "ABS (Antiblok tormoz tizimi) qanday vazifani bajaradi?",
    options: [
      "Tormozlash vaqtida g‘ildiraklarning blokirovka bo‘lishini oldini oladi",
      "Tormoz suyuqligini bosimini oshiradi",
      "Tormoz kolodkalarini almashtirish vaqtini ko‘rsatadi",
      "Tormoz disklarini sovitadi",
    ],
    correct:
      "Tormozlash vaqtida g‘ildiraklarning blokirovka bo‘lishini oldini oladi",
  },
  {
    question:
      "Yol harakati qatnashchilari yol transport hodisalari va ularning oqibatlaridan himoyalanganlik darajasi nima deyiladi?",
    options: [
      "Yo‘l harakati xavfsizligi.",
      "Yo‘l harakati qatnashchisi",
      "Yo‘l-transport hodisasi",
      "Harakat mikdori.",
    ],
    correct: "Yo‘l harakati xavfsizligi.",
  },
  {
    question: "Tarmoq avtomobil qaysi tashkilotlarga qarashli boladi?",
    options: [
      "ma'lum bir tarmoqlariga",
      "shirkat va uyishmalarga",
      "suv xo‘jaligi va qurilish vazirligiga",
      "umumfoydalaniladigan tashkilotlarga",
    ],
    correct: "ma'lum bir tarmoqlariga",
  },
  {
    question: "Yuk mashinasidan omborga yuk tashish joyi nima deyiladi?",
    options: ["Rampa", "Platforma", "Blok", "Terminal"],
    correct: "Rampa",
  },
  {
    question: "Ozbekistonning eng yirik temir yol tashkiloti qaysi?",
    options: [
      "O‘zbekiston Temir Yo‘llari",
      "Uzbekistan Airways",
      "Toshshahartransxizmat",
      "UzAuto Motors",
    ],
    correct: "O‘zbekiston Temir Yo‘llari",
  },
  {
    question:
      "Harakat qatnovi katta bolganda yollar kesishgan joylarda nimalar ornatiladi?",
    options: [
      "svetoforlar",
      "maxsus to‘siqlar",
      "toxtab turish belgilari",
      "yo‘l bering belgisi",
    ],
    correct: "svetoforlar",
  },
  {
    question: "Korxona mulkiga nimalar kiradi?",
    options: [
      "asosiy vositalar",
      "asosiy kapital",
      "aylanma kapital",
      "ishlab chiqarish kapitali",
    ],
    correct: "asosiy vositalar",
  },
  {
    question: "Kimlar majburiy tibbiy korikdan otadi?",
    options: [
      "Zararli va xavfli sharoitda ishlovchilar",
      "Faqat yangi ishchilar",
      "Faqat rahbarlar",
      "Faqat ishchilar",
    ],
    correct: "Zararli va xavfli sharoitda ishlovchilar",
  },
  {
    question:
      "Tashilyotgan yuk tovar xarakterida bolsa, tovar transport hujjati necha nusxada yoziladi?",
    options: ["4 nusxada", "2 nusxada", "3 nusxada", "5 nusxada"],
    correct: "4 nusxada",
  },
  {
    question: "Mayatnik yonalishlar necha xil turga ajratiladi?",
    options: ["2 xil turga", "3 xil turga", "4 xil turga", "5 xil turga"],
    correct: "2 xil turga",
  },
  {
    question: "Servis logistikasi obyekti nima?",
    options: [
      "moddiy oqim iste’molchilari",
      "moddiy oqimlar",
      "moddiy va u bilan bog‘liq axborot oqimlari",
      "axborot oqimlari",
    ],
    correct: "moddiy oqim iste’molchilari",
  },
  {
    question: "Ish joyidagi zararli omillar qaysilar?",
    options: [
      "Shovqin, chang, yuqori harorat",
      "Iflos havo va shamol",
      "Me’yoridan ko`p yorug‘lik",
      "Notiinch muhit",
    ],
    correct: "Shovqin, chang, yuqori harorat",
  },
  {
    question: "Multimodal transport deganda nimani tushunasiz?",
    options: [
      "Ikki yoki undan ortiq transport turidan foydalanib tashish",
      "Faqat havo va temir yo‘l transporti",
      "Faqat bir transport turi orqali tashish",
      "Shahar ichidagi tashish",
    ],
    correct: "Ikki yoki undan ortiq transport turidan foydalanib tashish",
  },
  {
    question: "Pallet nima?",
    options: [
      "Yuklarni joylashtirish va tashish uchun taglik",
      "Yuk mashinasi turi",
      "Yuklarni saqlash uchun metall shkaf",
      "Ombor aravachasi",
    ],
    correct: "Yuklarni joylashtirish va tashish uchun taglik",
  },
  {
    question:
      "Transpot vositalarining toxtash va toxtab turish qayerda taqiqlanadi?",
    options: [
      "Ko‘priklarda, estakadalarda va osma yo‘llarda, uchtadan kam bo‘lagi bo‘lganda",
      "Transport vositalari va piyodalarning harakati sеrqatnov joylarda",
      "Loaqal bir yo‘nalishda yo‘lning 100 mеtrdan ko‘prok qismi ko‘rinadigan joylarda",
      "Qatnov qismlari kеsishmalarida va kеsilayotgan qatnov qismi ustida 50 mеtrdan kamroq masofa qolganda",
    ],
    correct:
      "Ko‘priklarda, estakadalarda va osma yo‘llarda, uchtadan kam bo‘lagi bo‘lganda",
  },
];
