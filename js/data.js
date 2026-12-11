// AI Academy — O'zbek tilidagi to'liq o'quv dasturi, vositalar, amaliy loyihalar va yangiliklar bazasi

window.AI_DATA = {
  categories: [
    { id: 'all', label: 'Barchasi' },
    { id: 'boshlangich', label: "Boshlang'ichlar uchun" },
    { id: 'prompt', label: 'Prompt muhandisligi' },
    { id: 'dizayn', label: 'Vizual va Dizayn AI' },
    { id: 'dasturlash', label: 'Dasturlash va Agentlar' },
    { id: 'biznes', label: 'Biznes va Marketing' }
  ],

  levels: [
    { id: 'all', label: 'Barcha darajalar' },
    { id: "Boshlang'ich", label: "Boshlang'ich" },
    { id: "O'rta", label: "O'rta" },
    { id: "Ilg'or", label: "Ilg'or" }
  ],

  roadmap: [
    {
      step: '01',
      level: "Boshlang'ich daraja",
      title: 'AI bilan tanishish va asosiy ko‘nikmalar',
      description: 'Katta til modellari (LLM) qanday ishlashini tushuning, kundalik vazifalarda ChatGPT va Gemini’dan to‘g‘ri foydalanishni o‘rganing.',
      tools: ['ChatGPT', 'Gemini'],
      duration: '1–2 hafta',
      color: 'from-violet-500 to-indigo-500'
    },
    {
      step: '02',
      level: "O'rta daraja",
      title: 'Prompt muhandisligi va vizual generatsiya',
      description: 'Rol, kontekst, format va cheklovlar orqali 10 barobar aniqroq natija oling. Midjourney va Claude bilan professional kontent yarating.',
      tools: ['ChatGPT', 'Claude', 'Midjourney'],
      duration: '3–4 hafta',
      color: 'from-blue-500 to-cyan-400'
    },
    {
      step: "Ilg'or daraja",
      stepNum: '03',
      level: "Ilg'or daraja",
      title: 'Dasturlash, API va ish jarayonlarini avtomatlashtirish',
      description: 'AI yordamida kod yozish, murakkab hujjatlarni tahlil qilish, RAG tizimlari va biznes jarayonlarini avtomatlashtiruvchi agentlar qurish.',
      tools: ['Claude', 'API', 'Agentlar'],
      duration: '5–8 hafta',
      color: 'from-fuchsia-500 to-blue-500'
    },
    {
      step: '04',
      level: 'Ekspert va Sertifikatlash',
      title: 'Real loyihalar portfeli va rasmiy sertifikat',
      description: 'Amaliy loyihalarni yakunlang, bilimingizni sinovdan o‘tkazing va AI Academy tomonidan tasdiqlangan raqamli sertifikatga ega bo‘ling.',
      tools: ['Portfel', 'Sertifikat'],
      duration: 'Yakuniy bosqich',
      color: 'from-cyan-400 to-purple-500'
    }
  ],

  courses: [
    {
      id: 'ai-asoslari',
      title: "Sun'iy Intellekt Asoslari: Noldan Boshlash",
      subtitle: 'AI dunyosiga ilk qadam: modellar mantiqi, xavfsizlik va kundalik samaradorlik',
      category: 'boshlangich',
      categoryLabel: "Boshlang'ichlar uchun",
      level: "Boshlang'ich",
      tools: ['ChatGPT', 'Gemini'],
      duration: '4 soat 20 daqiqa',
      students: '4,820',
      rating: '4.9',
      xpReward: 450,
      instructor: 'Sardorbek Alimov — AI Tadqiqotchi',
      gradient: 'from-violet-600/30 via-indigo-600/20 to-blue-600/30',
      badgeColor: 'text-violet-300 border-violet-400/30 bg-violet-500/15',
      outcomes: [
        "ChatGPT, Claude va Gemini o'rtasidagi asosiy farqlarni tushunish",
        'Sun’iy intellektga aniq va tushunarli savol berish qoidalari',
        'Gallyutsinatsiya (xato ma’lumot) ni aniqlash va faktlarni tekshirish',
        'O‘qish, ish va kundalik rejalashtirishda vaqtni 3 barobar tejash'
      ],
      lessons: [
        {
          id: 'ai-asoslari-1',
          title: "Sun'iy intellekt va katta til modellari (LLM) qanday ishlaydi?",
          duration: '18 daqiqa',
          summary: 'AI sehrli quti emas — u ehtimollik va kontekst asosida keyingi eng mos so‘zni bashorat qiluvchi tizimdir.',
          theory: [
            "Zamonaviy AI yordamchilari (ChatGPT, Claude, Gemini) Katta Til Modellari (LLM — Large Language Models) asosida ishlaydi. Ular milliardlab matnlardan til qonuniyatlarini, mantiqiy bog'liqliklarni va tuzilmalarni o'rgangan.",
            "Muhim qoida: AI ma'lumotlar bazasidan tayyor javob qidirmaydi, balki siz bergan matn (prompt) asosida yangi javobni tokenma-token yaratadi. Shuning uchun savol qanchalik aniq bo'lsa, natija shunchalik sifatli chiqadi."
          ],
          steps: [
            "Vazifani oddiy savol sifatida emas, aniq topshiriq sifatida shakllantiring.",
            "Modelga kerakli kontekstni (kim uchun, qaysi soha, qanday maqsadda) bering.",
            "Natijani har doim mantiq va faktlar bo'yicha ko'zdan kechiring."
          ],
          promptComparison: {
            bad: 'Marketing haqida yozib ber.',
            good: "Men yangi ochilgan onlayn kitob do'koni egasiman. Talabalar auditoriyasi uchun Instagram'da e'lon qilinadigan 3 ta qisqa va jalb qiluvchi post g'oyasini o'zbek tilida yozib ber.",
            explanation: "Ikkinchi promptda soha, auditoriya, platforma, soni va til aniq ko'rsatilgani uchun AI darhol amalda qo'llash mumkin bo'lgan natija beradi."
          },
          quiz: {
            question: "Nima uchun LLM (masalan, ChatGPT) ga kontekst berish javob sifatini keskin oshiradi?",
            options: [
              'Chunki model kontekst asosida eng mos ehtimoliy javob yo‘nalishini tanlaydi',
              'Chunki kontekst internet tezligini oshiradi',
              'Chunki uzun matn modelni pullik rejimga o‘tkazadi'
            ],
            correctIndex: 0,
            explanation: "To'g'ri! Til modellari siz kiritgan kontekstga tayanib keyingi tokenlarni bashorat qiladi."
          },
          task: "O'zingizning sohangiz yoki o'qishingizga oid bir vazifani tanlang va ChatGPT yoki Gemini'ga kamida 3 ta detal (auditoriya, maqsad, format) qo'shib so'rov yozing."
        },
        {
          id: 'ai-asoslari-2',
          title: 'Birinchi samarali muloqot: 4 elementli formula',
          duration: '22 daqiqa',
          summary: 'Har qanday vazifada ishlaydigan universal prompt formulasini o‘zlashtiring.',
          theory: [
            "Boshlang'ich foydalanuvchilar ko'pincha bitta gap yozib, kerakli javob ololmagach, 'AI yaxshi ishlamayapti' deb o'ylashadi. Aslida muammo so'rov tuzilishida bo'ladi.",
            "Samarali muloqotning 4 oltin elementi: 1) Rol (Kim sifatida javob bersin), 2) Vazifa (Nima qilsin), 3) Kontekst (Vaziyat va auditoriya), 4) Format (Jadval, ro'yxat, bosqichma-bosqich reja)."
          ],
          steps: [
            "Modelga rol tayinlang: 'Sen tajribali karyera maslahatchisisan...'",
            "Aniq fe'l bilan vazifa bering: 'Tahlil qil, solishtir, tuzib ber'.",
            "Chiqish formatini belgilang: 'Jadval ko'rinishida, har bir bandga misol bilan'."
          ],
          promptComparison: {
            bad: 'Ingliz tilini tez o‘rganish yo‘llari qaysilar?',
            good: "Sen 10 yillik tajribaga ega ingliz tili metodistisan. Men B1 darajadaman va kuniga atigi 40 daqiqa vaqtim bor. Menga 4 haftalik amaliy o'quv rejasini jadval ko'rinishida tuzib ber.",
            explanation: "Rol + hozirgi daraja + vaqt cheklovi + jadval formati natijani shaxsiylashtiradi."
          },
          quiz: {
            question: '4 elementli samarali prompt formulasiga qaysi band kirmaydi?',
            options: [
              'Rol va Kontekst',
              'Vazifa va Format',
              'Kompyuter protsessori modeli'
            ],
            correctIndex: 2,
            explanation: "Prompt formulasini Rol, Vazifa, Kontekst va Format tashkil qiladi."
          },
          task: "4 elementli formula yordamida o'zingiz uchun haftalik o'quv yoki sport rejasini tuzdiring."
        },
        {
          id: 'ai-asoslari-3',
          title: 'Xatolar va gallyutsinatsiyalarni aniqlash qoidalari',
          duration: '20 daqiqa',
          summary: 'AI qachon to‘qib chiqarishi mumkinligini bilish va faktlarni tez tekshirish.',
          theory: [
            "Til modellari ba'zan ishonchli ohangda noto'g'ri sanalar, mavjud bo'lmagan qonun moddalari yoki uydirma havolalarni yozib yuborishi mumkin. Bu hodisa 'gallyutsinatsiya' (hallucination) deb ataladi.",
            "Xavfni kamaytirish uchun modeldan manbalarni ko'rsatishni so'rang, aniq hujjat matnini o'zingiz taqdim eting va 'Agar aniq bilmasang, bilmayman deb ayt' degan cheklovni qo'shing."
          ],
          steps: [
            "Tibbiy, yuridik va moliyaviy qarorlarda AI javobini yakuniy manba deb bilmang.",
            "Prompt oxiriga 'Faqat men bergan matnga asoslan, o‘zingdan fakt qo‘shma' deb yozing.",
            "Shubhali raqam va statistikani Perplexity yoki rasmiy manbalar orqali tasdiqlang."
          ],
          promptComparison: {
            bad: "O'zbekiston soliq kodeksidagi barcha o'zgarishlarni sanab ber.",
            good: "Quyida men yuborgan rasmiy qaror matnini o'qi va faqat shu matn asosida tadbirkorlar uchun 5 ta asosiy o'zgarishni oddiy tilda tushuntir. Matnda yo'q ma'lumotni qo'shma.",
            explanation: "Modelni siz bergan matn bilan chegaralash gallyutsinatsiya ehtimolini keskin pasaytiradi."
          },
          quiz: {
            question: "AI gallyutsinatsiyasining oldini olishning eng samarali usuli qaysi?",
            options: [
              "Modelga 'uzunroq yoz' deb buyruq berish",
              "Faqat taqdim etilgan matnga tayanishni so'rash va bilmaganini tan olishga yo'naltirish",
              'Barcha so‘zlarni bosh harfda yozish'
            ],
            correctIndex: 1,
            explanation: "Kontekstni cheklash va noaniq holatda taxmin qilmaslikni buyurish eng to'g'ri usuldir."
          },
          task: "Biror maqola matnini AI ga tashlang va undan faqat matn ichidagi faktlarga tayangan holda 3 ta xulosa chiqarishini so'rang."
        },
        {
          id: 'ai-asoslari-4',
          title: 'Ma’lumot xavfsizligi va maxfiylik madaniyati',
          duration: '15 daqiqa',
          summary: 'AI chatlariga nimalarni kiritish mumkin va nimalarni mutlaqo yubormaslik kerak.',
          theory: [
            "Ommaviy AI chatlariga parollar, bank karta raqamlari, pasport ma'lumotlari, mijozlarning shaxsiy bazasi yoki kompaniyaning maxfiy shartnomalarini kiritish xavfsizlik qoidalariga zid.",
            "Ma'lumotlarni anonimlashtirish (ism va raqamlarni shartli belgilar bilan almashtirish) orqali xavfsiz ishlash mumkin."
          ],
          steps: [
            "Shaxsiy ID, PIN, API kalit va maxfiy hujjatlarni hech qachon chatga joylamang.",
            "Matn tahlil qilishda mijoz ismlarini 'Mijoz A', summalarni esa nisbiy ko'rinishda bering.",
            "Zarur bo'lsa, ChatGPT va Claude sozlamalarida 'Chat history / Model training' bandini o'chiring."
          ],
          promptComparison: {
            bad: 'Mana mening pasport seriyam va bank hisobim: [maxfiy ma’lumot]... ariza yozib ber.',
            good: 'Menga bankka murojaat uchun rasmiy ariza shablonini tayyorlab ber. Shaxsiy ma’lumotlar o‘rniga [ISM_FAMILIYA], [HISOB_RAQAM] kabi bo‘sh joylar qoldir.',
            explanation: "Shablon shaklida so'rash shaxsiy ma'lumotlarni himoya qiladi va qayta ishlashni osonlashtiradi."
          },
          quiz: {
            question: "AI bilan shartnoma matnini tahlil qilishda eng xavfsiz yondashuv qaysi?",
            options: [
              'Shartnomadagi barcha shaxsiy va moliyaviy rekvizitlarni o‘chirib, shartli belgilar qo‘yish',
              'Barcha parollarni ham qo‘shib yuborish',
              'Faqat tungi vaqtda yuborish'
            ],
            correctIndex: 0,
            explanation: "Anonimlashtirish maxfiylikni saqlagan holda AI yordamidan foydalanish imkonini beradi."
          },
          task: "AI chat sozlamalaridan ma'lumotlarni o'qitish uchun ishlatish (Data Controls) funksiyasini tekshiring va boshqarishni o'rganing."
        },
        {
          id: 'ai-asoslari-5',
          title: 'Kundalik hayot va o‘qishda AI: Shaxsiy yordamchi yaratish',
          duration: '25 daqiqa',
          summary: 'Murakkab mavzularni tushunish, xatlarni tahrirlash va kunni rejalashtirish.',
          theory: [
            "AI faqat savol-javob emas, balki shaxsiy repetitor, muharrir va g'oyalar generatoridir. Murakkab tushunchalarni '12 yoshli o'quvchiga tushuntirgandek' soddalashtirish yoki murakkab kitoblarni qisqa konspekt qilish mumkin.",
            "Birinchi darsda olgan barcha ko'nikmalaringizni birlashtirib, o'zingiz uchun doimiy ishlatiladigan shaxsiy promptlar to'plamini tuzing."
          ],
          steps: [
            "O'zingizga qiyin tuyulgan 1 ta mavzuni tanlang va AI dan metafora bilan tushuntirishni so'rang.",
            "Yozgan xatingiz yoki inshoingizni yuborib, uslubiy tahrir va yaxshilash takliflarini oling.",
            "Kunlik vazifalaringiz ro'yxatini berib, Eyzenxauer matritsasi bo'yicha tartiblashni so'rang."
          ],
          promptComparison: {
            bad: 'Kvant fizikasi nima?',
            good: "Menga kvant superpozitsiyasi tushunchasini oddiy hayotiy misollar bilan, formulalarsiz, 3 daqiqada tushunarli qilib tushuntirib ber. Oxirida tushunganimni tekshirish uchun 2 ta savol ber.",
            explanation: "Interaktiv repetitor rejimi mavzuni chuqurroq va tezroq o'zlashtirishga yordam beradi."
          },
          quiz: {
            question: "Yangi mavzuni AI yordamida eng samarali o'rganish usuli qaysi?",
            options: [
              'Sodda tushuntirish so‘rash va oxirida o‘z bilimini savollar orqali tekshirtirish',
              'Faqat bitta qisqa ta’rif bilan cheklanish',
              'Mavzuni tarjima qilmasdan yodlash'
            ],
            correctIndex: 0,
            explanation: "Faol savol-javob va hayotiy misollar eslab qolishni sezilarli oshiradi."
          },
          task: "O'zingiz o'rganmoqchi bo'lgan yangi soha bo'yicha AI dan 5 bosqichli repetitorlik sessiyasini boshlang."
        }
      ]
    },
    {
      id: 'chatgpt-prompt',
      title: 'ChatGPT Pro: Mukammal Prompt Muhandisligi',
      subtitle: 'Chain-of-Thought, Few-Shot va tizimli promptlar orqali professional natijalar olish',
      category: 'prompt',
      categoryLabel: 'Prompt muhandisligi',
      level: "O'rta",
      tools: ['ChatGPT'],
      duration: '5 soat 10 daqiqa',
      students: '3,640',
      rating: '4.9',
      xpReward: 600,
      instructor: 'Dilnoza Karimova — Prompt Arxitektori',
      gradient: 'from-emerald-500/20 via-blue-600/20 to-violet-600/30',
      badgeColor: 'text-cyan-300 border-cyan-400/30 bg-cyan-500/15',
      outcomes: [
        'Few-Shot (misollar orqali o‘qitish) texnikasini qo‘llash',
        'Chain-of-Thought yordamida mantiqiy xatolarni kamaytirish',
        'Takrorlanadigan vazifalar uchun Custom Instructions va shablonlar tuzish',
        'Iterativ yaxshilash va o‘z-o‘zini tanqid qilish (Self-Critique) usullari'
      ],
      lessons: [
        {
          id: 'chatgpt-prompt-1',
          title: 'Few-Shot Prompting: Misollar bilan uslubni boshqarish',
          duration: '24 daqiqa',
          summary: 'Modelga qanday yozishni tushuntirishdan ko‘ra, 2–3 ta namuna ko‘rsatish ancha samarali.',
          theory: [
            "Zero-shot (misolsiz) so'rovlar ba'zan siz kutgan ohang yoki tuzilmani bera olmaydi. Few-shot prompting usulida siz modelga avval 2–3 ta 'Kirish -> Chiqish' namunasini ko'rsatasiz.",
            "Model siz bergan namunalardagi uslub, uzunlik, emoji darajasi va tuzilmani avtomatik ilg'ab oladi hamda keyingi vazifani xuddi shu standartda bajaradi."
          ],
          steps: [
            'Avval ideal natijangizga o‘xshash 2 ta qisqa namuna tayyorlang.',
            'Namunalarni "Namuna 1", "Namuna 2" deb aniq ajratib bering.',
            'Oxirida yangi kirish ma’lumotini berib, xuddi shu uslubda davom ettirishni so‘rang.'
          ],
          promptComparison: {
            bad: 'Mahsulotlarimizga chiroyli qisqa tavsif yozib ber.',
            good: "Quyidagi uslubda mahsulot tavsifi yoz:\nNamuna 1: Mahsulot: Simli quloqchin -> Tavsif: Shovqinni unuting, sof musiqani his eting. 24 soatlik quvvat.\nNamuna 2: Mahsulot: Aqlli soat -> Tavsif: Har bir qadamingiz nazoratda. Uslub va texnologiya uyg'unligi.\nEndi yoz: Mahsulot: Mexanik klaviatura -> Tavsif:",
            explanation: "Misollar modelga aynan qisqa, ritmik va ikki gapli reklama ohangini o'rgatadi."
          },
          quiz: {
            question: 'Few-shot prompting qachon eng foydali bo‘ladi?',
            options: [
              'Aniq uslub, ohang yoki maxsus chiqish shablonini saqlash kerak bo‘lganda',
              'Faqat rasm chizishda',
              'Internetdan fayl yuklashda'
            ],
            correctIndex: 0,
            explanation: "Misollar orqali model sizning noyob uslubingiz va format talabingizni aniq takrorlaydi."
          },
          task: "O'zingizning Telegram kanalingiz yoki ish xatlaringizdan 2 ta namuna olib, Few-shot prompt tuzing."
        },
        {
          id: 'chatgpt-prompt-2',
          title: 'Chain-of-Thought: Bosqichma-bosqich fikrlash texnikasi',
          duration: '26 daqiqa',
          summary: 'Murakkab tahlil va hisob-kitoblarda modelni qadam-baqadam fikrlashga majburlash.',
          theory: [
            "Model darhol yakuniy javobni yozishga shoshilganda, mantiqiy yoki matematik xatolarga yo'l qo'yishi mumkin. Chain-of-Thought (Fikrlar zanjiri) modelga avval tahlil qilib, keyin xulosa chiqarish imkonini beradi.",
            "Promptga 'Avval muammoni bosqichma-bosqich tahlil qil, barcha omillarni solishtir, so‘ngra yakuniy qarorni yoz' deb qo'shish aniqlikni sezilarli oshiradi."
          ],
          steps: [
            'Murakkab vazifani bir necha mantiqiy bosqichga bo‘ling.',
            'Modeldan avval fikrlash jarayonini ko‘rsatishni so‘rang.',
            'Yakuniy xulosani alohida bo‘limda chiqarishni talab qiling.'
          ],
          promptComparison: {
            bad: 'Qaysi biznes g‘oya foydaliroq: kichik qahvaxona yoki onlayn kurs?',
            good: "Menda 10 000 dollar sarmoya va Toshkentda joylashgan tajribam bor. Kichik qahvaxona va onlayn ta'lim loyihasini quyidagi bosqichlarda tahlil qil: 1) Boshlang'ich xarajatlar, 2) Risklar, 3) Qaytish muddati (ROI), 4) Masshtablash imkoniyati. Har bir bosqichni asoslab, oxirida yakuniy tavsiya ber.",
            explanation: "Bosqichma-bosqich tahlil yuzaaki maslahat o'rniga chuqur strategik taqqoslash beradi."
          },
          quiz: {
            question: "Chain-of-Thought texnikasining asosiy maqsadi nima?",
            options: [
              'Modelning mantiqiy xatolarini kamaytirish va asoslangan xulosa olish',
              'Matn rangini o‘zgartirish',
              'Javobni bitta so‘zga qisqartirish'
            ],
            correctIndex: 0,
            explanation: "Bosqichma-bosqich mulohaza yuritish murakkab vazifalarda aniqlikni oshiradi."
          },
          task: "Biror muhim qaroringiz (ish almashtirish, o'qish tanlash yoki loyiha) bo'yicha Chain-of-Thought prompt yozing."
        },
        {
          id: 'chatgpt-prompt-3',
          title: 'Iterative Prompting va Self-Critique (O‘zini tahrirlash)',
          duration: '20 daqiqa',
          summary: 'Birinchi javob bilan to‘xtamang — AI dan o‘z xatosini topib, javobni mukammallashtirishni so‘rang.',
          theory: [
            "Professional prompt muhandislari birinchi javobni qoralama (draft) sifatida ko'radi. Eng kuchli natijalar 2- va 3-iteratsiyada olinadi.",
            "Self-Critique usulida modelga: 'Endi yuqoridagi javobingni qattiqqo'l muharrir sifatida tanqid qil, 3 ta kamchiligini top va ularni tuzatib qayta yoz' deysiz."
          ],
          steps: [
            'Birinchi qoralama natijani oling.',
            'Kamchiliklarni aniqlovchi tanqidiy prompt bering.',
            'Tuzatilgan, yakuniy versiyani qabul qiling.'
          ],
          promptComparison: {
            bad: 'Yana boshqacha qilib yoz.',
            good: "Yuqoridagi matnni B2B mijozlar nuqtayi nazaridan tanqidiy tahlil qil: qaysi joyi ishonchsiz, qaysi gapi umumiy? Shu 3 kamchilikni tuzatib, aniq raqamlar va kuchli chaqiriq (CTA) bilan qayta yoz.",
            explanation: "Aniq tanqid mezoni modelga matnni qayerda va qanday yaxshilash kerakligini ko'rsatadi."
          },
          quiz: {
            question: 'Self-Critique usulida AI nima qiladi?',
            options: [
              'O‘zi yaratgan javobni berilgan mezonlar bo‘yicha tekshirib, yaxshilangan versiyasini yozadi',
              'Chatni yopib yuboradi',
              'Barcha matnni o‘chiradi'
            ],
            correctIndex: 0,
            explanation: "O'zini tanqid qilish tsikli sifatni ko'p marta oshiradi."
          },
          task: "Oldin yaratgan matningizni AI ga qaytarib bering va undan 3 ta zaif joyini topib qayta yozishini so'rang."
        },
        {
          id: 'chatgpt-prompt-4',
          title: 'Tizimli shablonlar va Custom GPT yaratish mantiqi',
          duration: '28 daqiqa',
          summary: 'Har kuni takrorlanadigan vazifalar uchun o‘zgarmas ko‘rsatmalar (System Prompt) yozish.',
          theory: [
            "Agar siz har hafta bir xil hisobot, dars rejasi yoki post tayyorlasangiz, har safar uzun prompt yozish shart emas. Buning o'rniga Custom Instructions yoki shaxsiy Custom GPT yaratishingiz mumkin.",
            "Yaxshi tizimli ko'rsatma 4 qismdan iborat bo'ladi: Shaxsiyat, Bilim sohasi, Qat'iy qoidalar (Do's & Don'ts) va Standart chiqish formati."
          ],
          steps: [
            'Tez-tez takrorlanadigan 1 ta ish jarayoningizni aniqlang.',
            'Ushbu vazifa uchun o‘zgarmas Rol va Qoidalar yozing.',
            'Foydalanuvchi kiritadigan qismni [MAVZU] ko‘rinishida o‘zgaruvchi qilib belgilang.'
          ],
          promptComparison: {
            bad: 'Har doim menga yaxshi yordam ber.',
            good: "TIZIM KO'RSATMASI: Sen mening Senior Kontent Muharririmsan. Qoidalar: 1) Faqat adabiy o'zbek tilida yoz, 2) Klişe so'zlardan foydalanma, 3) Har bir matn oxirida 2 ta savol qo'sh. Men senga faqat [MAVZU] yuboraman.",
            explanation: "Aniq tizimli ko'rsatma har bir yangi suhbatda barqaror sifat beradi."
          },
          quiz: {
            question: "Tizimli prompt (System Prompt) ning asosiy afzalligi nimada?",
            options: [
              'Model xulq-atvori va formatini doimiy, barqaror qilib belgilaydi',
              'Kompyuter xotirasini tozalaydi',
              'Faqat ingliz tilida ishlaydi'
            ],
            correctIndex: 0,
            explanation: "Tizimli prompt model uchun doimiy ish qoidalarini o'rnatadi."
          },
          task: "O'zingizning kasbingiz uchun 1 ta to'liq System Prompt shablonini yozing va sinab ko'ring."
        },
        {
          id: 'chatgpt-prompt-5',
          title: 'Murakkab jadval, JSON va tuzilgan ma’lumotlar bilan ishlash',
          duration: '22 daqiqa',
          summary: 'AI javobini Excel, Notion yoki dasturlarga mos tayyor formatda olish.',
          theory: [
            "Oddiy paragraf matn har doim ham qulay emas. ChatGPT dan Markdown jadval, CSV, ro'yxat yoki JSON formatida javob so'rash orqali natijani to'g'ridan-to'g'ri jadvallarga ko'chirish mumkin.",
            "Ustun nomlarini oldindan sanab o'tish natijani 100% tartibli qiladi."
          ],
          steps: [
            'Kerakli ustun nomlarini aniq yozing.',
            'Formatni ko‘rsating (masalan, Markdown jadval yoki JSON).',
            'Ortiqcha kirish va yakuniy gaplarsiz chiqarishni so‘rang.'
          ],
          promptComparison: {
            bad: 'Kurs modullari ro‘yxatini yozib ber.',
            good: "5 ta darsdan iborat AI kursi rejasini Markdown jadval ko'rinishida ber. Ustunlar: | Dars raqami | Mavzu | Asosiy ko'nikma | Amaliy vazifa |. Ortiqcha izoh yozma.",
            explanation: "Ustunlar va cheklovlar jadvalni darhol loyiha hujjatiga qo'shishga tayyor qiladi."
          },
          quiz: {
            question: "Natijani Excel yoki Google Sheets'ga oson ko'chirish uchun qaysi formatni so'rash qulay?",
            options: [
              'Jadval (Markdown / CSV)',
              'She’r shaklida',
              'Bitta uzun abzasda'
            ],
            correctIndex: 0,
            explanation: "Jadval yoki CSV formati ma'lumotlarni bir zumda elektron jadvallarga joylash imkonini beradi."
          },
          task: "O'zingizning haftalik xarajatlaringiz yoki o'quv rejangizni AI yordamida 4 ustunli jadval ko'rinishida shakllantiring."
        }
      ]
    },
    {
      id: 'claude-tahlil',
      title: 'Claude bilan Chuqur Tahlil, Matn va Kodlash',
      subtitle: 'Katta hajmli hujjatlar, XML teglar va Claude Artifacts yordamida tezkor prototiplar',
      category: 'prompt',
      categoryLabel: 'Prompt muhandisligi',
      level: "O'rta",
      tools: ['Claude'],
      duration: '4 soat 45 daqiqa',
      students: '2,410',
      rating: '4.9',
      xpReward: 580,
      instructor: 'Javohir Tursunov — AI Muhandis',
      gradient: 'from-amber-500/20 via-purple-600/25 to-indigo-600/30',
      badgeColor: 'text-purple-300 border-purple-400/30 bg-purple-500/15',
      outcomes: [
        'Claude katta kontekst oynasidan (200K+ token) unumli foydalanish',
        'XML teglar (<hujjat>, <qoidalar>, <misol>) bilan yuqori aniqlikka erishish',
        'Claude Artifacts yordamida bir zumda interaktiv dashboard va ilovalar yaratish',
        'Tabiiy, insoniy ohangdagi chuqur tahliliy va adabiy matnlar yozish'
      ],
      lessons: [
        {
          id: 'claude-1',
          title: 'Nega aynan Claude? Uslub, kontekst va aniqlik ustunliklari',
          duration: '20 daqiqa',
          summary: 'Claude’ning kuchli jihatlari va qaysi vazifalarda boshqa modellardan ustun turishi.',
          theory: [
            "Anthropic kompaniyasining Claude modellari ayniqsa tabiiy yozuv uslubi, katta hujjatlarni sinchiklab tahlil qilish va murakkab dasturiy arxitekturani tushunish bilan ajralib turadi.",
            "Katta PDF hisobotlar, bir nechta kod fayllari yoki uzun maqolalarni yuklab, ular orasidagi yashirin bog'liqliklarni topishda Claude juda yuqori aniqlik ko'rsatadi."
          ],
          steps: [
            'Uzun matn yoki hujjatni biriktiring.',
            'Hujjatdan aynan qaysi jihatni izlayotganingizni ko‘rsating.',
            'Iqtiboslar (sitata) bilan asoslab javob berishni so‘rang.'
          ],
          promptComparison: {
            bad: 'Bu hujjat haqida nima deysan?',
            good: "Yuklangan yillik moliyaviy hisobotni sinchiklab tahlil qil. Menga: 1) Xarajatlar oshgan 3 ta asosiy bo'limni, 2) Hujjatdagi asosiy risklarni raqamlarga tayangan holda chiqarib ber.",
            explanation: "Aniq savollar katta kontekst ichidan kerakli faktlarni xatosiz ajratib beradi."
          },
          quiz: {
            question: "Claude modeli ayniqsa qaysi vazifalarda yuqori samaradorlik ko'rsatadi?",
            options: [
              'Katta hujjatlarni chuqur tahlil qilish, tabiiy yozuv va kodlashda',
              'Faqat qisqa smayliklar yuborishda',
              'Kompyuter o‘yinlarini o‘rnatishda'
            ],
            correctIndex: 0,
            explanation: "Claude chuqur tahlil, tabiiy matn va dasturlash bo'yicha yetakchi vositalardan biridir."
          },
          task: "Biror uzun maqola yoki PDF hujjatni Claude'ga yuklab, undan 5 ta asosiy xulosa va 3 ta tanqidiy savol tuzdiring."
        },
        {
          id: 'claude-2',
          title: 'XML teglar siri: Promptni professional tuzish',
          duration: '25 daqiqa',
          summary: 'Anthropic tavsiya qiladigan XML teglar (<context>, <task>) yordamida xatolarni nolga tushirish.',
          theory: [
            "Uzun promptlarda ko'rsatma bilan kirish matni aralashib ketishi mumkin. Claude XML teglarni (<hujjat>, <ko'rsatma>, <format>) juda yaxshi tushunadi.",
            "Har bir qismni alohida teg ichiga olish modelga qayerda qoida va qayerda tahlil qilinadigan ma'lumot ekanini 100% aniq ajratib beradi."
          ],
          steps: [
            '<ko‘rsatma> tegi ichida vazifa va cheklovlarni yozing.',
            '<matn> tegi ichida qayta ishlanadigan ma’lumotni joylang.',
            '<format> tegi bilan chiqish ko‘rinishini belgilang.'
          ],
          promptComparison: {
            bad: 'Mana matn shu asosida xat yoz... [uzun aralash matn]',
            good: "<ko'rsatma>Sen mijozlar bilan ishlash menejerisan. Quyidagi shikoyatga muloyim va yechimga yo'naltirilgan javob yoz.</ko'rsatma>\n<shikoyat>Buyurtmam 2 kun kechikdi.</shikoyat>\n<format>3 ta qisqa abzas, o'zbek tilida.</format>",
            explanation: "XML tuzilmasi promptni modulli va o'ta tushunarli qiladi."
          },
          quiz: {
            question: 'Claude promptlarida XML teglardan foydalanish nimani ta’minlaydi?',
            options: [
              'Ko‘rsatma, kontekst va namunalarni bir-biridan aniq ajratishni',
              'Matnni avtomatik tarjima qilishni to‘xtatishni',
              'Rasm o‘lchamini kattalashtirishni'
            ],
            correctIndex: 0,
            explanation: "XML teglar murakkab promptlarda bo'limlarni aniq chegaralaydi."
          },
          task: "Kamida 3 ta XML tegdan (<rol>, <matn>, <talab>) iborat prompt yozib sinab ko'ring."
        },
        {
          id: 'claude-3',
          title: 'Claude Artifacts: Bir zumda interaktiv ilovalar yaratish',
          duration: '28 daqiqa',
          summary: 'Kod bilmasdan ham vizual diagrammalar, kalkulyatorlar va mini veb-ilovalar yasash.',
          theory: [
            "Claude Artifacts funksiyasi oddiy matn chatidan tashqariga chiqib, alohida oynada ishlaydigan HTML/React interfeyslar, SVG grafiklar va interaktiv jadvallarni darhol ko'rsatadi.",
            "Masalan, siz 'Menga ipoteka kreditini hisoblaydigan zamonaviy kalkulyator yasab ber' desangiz, Artifacts oynasida darhol bosib ishlatish mumkin bo'lgan dastur paydo bo'ladi."
          ],
          steps: [
            'Qanday interaktiv vosita kerakligini aniq tasvirlang.',
            'Dizayn uslubi (masalan, qorong‘i mavzu, minimalistik) ni ayting.',
            'Paydo bo‘lgan Artifact ustida jonli tahrirlar buyuring.'
          ],
          promptComparison: {
            bad: 'Kalkulyator kodi yoz.',
            good: "Menga o'zbek tilida ishlaydigan shaxsiy byudjet va jamg'arma kalkulyatori yaratib ber. Qorong'i zamonaviy dizaynda bo'lsin, oylik daromad va xarajat kiritilganda diagramma dinamik yangilansin.",
            explanation: "Funktsional va vizual talablar aniq bo'lsa, Artifacts darhol tayyor mahsulot beradi."
          },
          quiz: {
            question: 'Claude Artifacts nimasi bilan qulay?',
            options: [
              'Yaratilgan kod, diagramma yoki interfeysni chat yonida jonli ko‘rish va sinash imkonini beradi',
              'Faqat audio yozib oladi',
              'Kompyuter ekranini o‘chiradi'
            ],
            correctIndex: 0,
            explanation: "Artifacts natijani real vaqtda vizual render qilib beradi."
          },
          task: "Claude'da o'zingiz uchun interaktiv Pomodoro taymer yoki ingliz tili so'z yodlash kartochkasi (flashcard) yaratib ko'ring."
        },
        {
          id: 'claude-4',
          title: 'Yirik matnlar va kod bazasi bilan professional ishlash',
          duration: '24 daqiqa',
          summary: 'Bir necha fayl va murakkab tizimlarni Claude bilan xatosiz tahlil qilish.',
          theory: [
            "Loyihalarda bitta faylni emas, butun kontekstni ko'rish muhim. Claude bir nechta fayl yoki katta texnik hujjatni birga qabul qilib, ular o'rtasidagi mantiqiy ziddiyatlarni topa oladi.",
            "Yakuniy o'zgartirish kiritishdan oldin 'Avval reja tuz va men tasdiqlagach kod yoz' usuli eng xavfsiz yondashuv hisoblanadi."
          ],
          steps: [
            'Barcha tegishli kontekst va fayllarni birga yuklang.',
            'Avval arxitektura yoki tahlil rejasini so‘rang.',
            'Rejani tasdiqlagandan keyin bosqichma-bosqich amalga oshiring.'
          ],
          promptComparison: {
            bad: 'Kodimni to‘g‘rila.',
            good: "Quyidagi ikkita JS faylda foydalanuvchi ro'yxatdan o'tganda holat saqlanmayapti. Avval muammoning ildiz sababini 3 ta bandda tushuntir, so'ngra faqat kerakli funksiyani tuzatilgan ko'rinishda ber.",
            explanation: "Sababni so'rash va o'zgarish doirasini cheklash kutilmagan buzilishlarni oldini oladi."
          },
          quiz: {
            question: 'Murakkab loyihada AI dan kod o‘zgartirishni so‘rashda eng yaxshi amaliyot qaysi?',
            options: [
              'Avval reja va sababni so‘rash, keyin bosqichma-bosqich o‘zgartirish kiritish',
              'Hech narsani tushuntirmasdan butun loyihani qayta yozdirish',
              'Xato matnini yashirish'
            ],
            correctIndex: 0,
            explanation: "Rejalashtirish bosqichi xatolarni keskin kamaytiradi."
          },
          task: "O'zingizning biror matn yoki kichik kodingizdagi mantiqiy kamchilikni Claude yordamida toping va tuzating."
        }
      ]
    },
    {
      id: 'gemini-multimodal',
      title: 'Google Gemini Ekotizimi va Multimodal AI',
      subtitle: 'Matn, rasm, video va Google Workspace vositalari bilan yagona muhitda ishlash',
      category: 'boshlangich',
      categoryLabel: "Boshlang'ichlar uchun",
      level: "Boshlang'ich",
      tools: ['Gemini'],
      duration: '3 soat 50 daqiqa',
      students: '2,890',
      rating: '4.8',
      xpReward: 500,
      instructor: 'Madina Saidova — Google Ekotizimi Mutaxassisi',
      gradient: 'from-blue-600/30 via-cyan-500/20 to-indigo-600/30',
      badgeColor: 'text-blue-300 border-blue-400/30 bg-blue-500/15',
      outcomes: [
        'Rasm, skrinshot, jadval va hujjatlarni birga tahlil qilish (Multimodal)',
        'Google Docs, Sheets, Gmail va Drive bilan tezkor integratsiya',
        'Uzun videolar va YouTube ma’ruzalaridan konspekt olish',
        'Real vaqtda internet qidiruvi bilan dolzarb ma’lumotlarni tekshirish'
      ],
      lessons: [
        {
          id: 'gemini-1',
          title: 'Multimodal imkoniyatlar: Rasm va skrinshotlarni tushunish',
          duration: '20 daqiqa',
          summary: 'Gemini nafaqat matnni, balki rasm, grafik, qo‘lyozma va interfeys skrinshotlarini tahlil qiladi.',
          theory: [
            "Multimodal AI deganda bir vaqtning o'zida matn, tasvir, audio va videoni tushunadigan modellar tushuniladi. Google Gemini boshidan multimodal qilib yaratilgan.",
            "Siz qo'lda yozilgan daftaringiz rasmini yuklab matnga aylantirishingiz, murakkab grafikdagi tendensiyalarni so'rashingiz yoki veb-sayt skrinshotini yuborib UX kamchiliklarini tahlil qildirishingiz mumkin."
          ],
          steps: [
            'Aniq va yorug‘ rasm yoki skrinshot yuklang.',
            'Rasmda nimaga e’tibor berish kerakligini yozing.',
            'Natijani jadval yoki matn ko‘rinishida so‘rang.'
          ],
          promptComparison: {
            bad: 'Bu rasmda nima bor?',
            good: "Yuklangan oylik sotuvlar grafigini tahlil qil. Qaysi oyda eng katta o'sish bo'lgan, qaysi oyda pasayish kuzatilgan va bu ma'lumot asosida 3 ta biznes tavsiya ber.",
            explanation: "Rasm bilan birga aniq tahliliy savol berish qimmatli xulosalar chiqaradi."
          },
          quiz: {
            question: "'Multimodal AI' nimani anglatadi?",
            options: [
              'Matn, rasm, audio va video kabi turli formatlarni birgalikda tushuna olishni',
              'Faqat bir tilda gapirishni',
              'Faqat oq-qora matn chiqarishni'
            ],
            correctIndex: 0,
            explanation: "Multimodallik turli turdagi ma'lumotlarni yagona modelda qayta ishlash demakdir."
          },
          task: "Biror jadval yoki infografika rasmini Gemini'ga yuklab, undagi asosiy raqamlarni matnga o'girib ko'ring."
        },
        {
          id: 'gemini-2',
          title: 'Google Docs, Gmail va Sheets bilan tezkor ishlash',
          duration: '22 daqiqa',
          summary: 'Hujjat yozish, elektron xatlarga javob berish va jadvallarni sekundlarda tuzish.',
          theory: [
            "Gemini Google Workspace ilovalari bilan chambarchas bog'langan. Natijalarni bir tugma bilan Google Docs hujjatiga eksport qilish yoki Google Sheets jadvaliga o'tkazish mumkin.",
            "Bu ofis xodimlari, talabalar va menejerlarning haftalik ish vaqtini bir necha soatga qisqartiradi."
          ],
          steps: [
            'Gemini’da loyiha rejasi yoki jadval tuzdiring.',
            '"Export to Docs" yoki "Export to Sheets" tugmasidan foydalaning.',
            'Hujjatni jamoa bilan bo‘lishish uchun yakuniy tahrir qiling.'
          ],
          promptComparison: {
            bad: 'Tadbir rejasi kerak.',
            good: "IT konferensiya tashkil etish uchun 10 bandli tayyorgarlik jadvalini tuzib ber. Ustunlar: Vazifa, Mas'ul shaxs, Muddat, Taxminiy byudjet, Holat.",
            explanation: "Aniq ustunlar Google Sheets'ga darhol eksport qilishga mos bo'ladi."
          },
          quiz: {
            question: "Gemini'da yaratilgan jadvalni qaysi xizmatga bir tugma bilan o'tkazish mumkin?",
            options: [
              'Google Sheets',
              'Photoshop',
              'BIOS tizimiga'
            ],
            correctIndex: 0,
            explanation: "Gemini natijalarini to'g'ridan-to'g'ri Google Docs va Google Sheets'ga eksport qilish mumkin."
          },
          task: "Gemini yordamida loyiha byudjeti jadvalini tuzib, uni Google Sheets yoki Markdown shaklida saqlang."
        },
        {
          id: 'gemini-3',
          title: 'Video va katta ma’lumotlardan tezkor konspekt olish',
          duration: '24 daqiqa',
          summary: '2 soatlik ma’ruza yoki podkastdan 2 daqiqada asosiy g‘oyalarni ajratib olish.',
          theory: [
            "O'quv videolarini to'liq ko'rishga har doim ham vaqt yetarli bo'lmaydi. Gemini YouTube havolasi yoki video/audio fayl asosida vaqt belgilari (timestamps) bilan batafsil konspekt bera oladi.",
            "Shuningdek, ma'ruzada aytilgan terminlarni lug'at qilib ajratib berishi mumkin."
          ],
          steps: [
            'O‘quv video havolasini yoki matnini taqdim eting.',
            'Asosiy tezislar va vaqt belgilarini so‘rang.',
            'Mavzu yuzasidan 5 ta o‘z-o‘zini tekshirish savoli tuzdiring.'
          ],
          promptComparison: {
            bad: 'Bu videoni qisqartir.',
            good: "Ushbu ma'ruza asosida: 1) 5 ta eng muhim g'oyani, 2) Yangi terminlar izohini, 3) Amalda qo'llash uchun 3 ta qadamni o'zbek tilida tartibli yozib ber.",
            explanation: "Strukturalangan konspekt o'qilgan narsani amaliyotga o'tkazishni tezlashtiradi."
          },
          quiz: {
            question: "Uzun o'quv videosidan eng samarali foydalanish usuli qaysi?",
            options: [
              'Asosiy tezislar, terminlar va amaliy qadamlar ko‘rinishida konspekt olish',
              'Videoni ovozsiz tezlatib o‘tkazib yuborish',
              'Hech qanday qaydsiz ko‘rish'
            ],
            correctIndex: 0,
            explanation: "Tizimli konspekt videodagi asosiy qiymatni qisqa vaqtda o'zlashtirish imkonini beradi."
          },
          task: "O'zingizni qiziqtirgan biror ma'ruza yoki texnologik taqdimotdan Gemini yordamida qisqa qo'llanma chiqaring."
        },
        {
          id: 'gemini-4',
          title: 'Google qidiruvi bilan faktlarni tekshirish (Double-Check)',
          duration: '18 daqiqa',
          summary: 'Gemini’ning "Javobni tekshirish" funksiyasi orqali ishonchli tadqiqot olib borish.',
          theory: [
            "Gemini javobining pastki qismidagi Google belgisi (Double-check response) yordamida model bergan har bir gap internetdagi manbalar bilan solishtiriladi.",
            "Yashil rang bilan belgilangan qismlar manbalar bilan tasdiqlangan, sariq/to'q sariq qismlar esa qo'shimcha tekshiruv talab qiladi."
          ],
          steps: [
            'Statistika yoki dolzarb yangilik haqida savol bering.',
            'Javob ostidagi "Double-check" funksiyasini bosing.',
            'Tasdiqlangan manba havolalarini ochib ko‘ring.'
          ],
          promptComparison: {
            bad: 'Dunyo bo‘yicha AI bozori haqida nimadir yoz.',
            good: "2025–2026-yillarda ta'lim sohasida sun'iy intellektdan foydalanish bo'yicha asosiy global tendensiyalarni faktlar va tadqiqot yo'nalishlari bilan keltir.",
            explanation: "Aniq davr va soha ko'rsatilganda tekshirish funksiyasi ishonchli manbalarni topib beradi."
          },
          quiz: {
            question: 'Gemini’dagi Double-check funksiyasi nima uchun kerak?',
            options: [
              'Model javobidagi faktlarni Google Qidiruv manbalari bilan solishtirib tekshirish uchun',
              'Rasmni kesish uchun',
              'Shriftni kattalashtirish uchun'
            ],
            correctIndex: 0,
            explanation: "Bu funksiya ma'lumotning haqqoniyligini tezda tekshirishga xizmat qiladi."
          },
          task: "Gemini'da so'nggi texnologik statistika haqida savol bering va Double-check natijasini tekshiring."
        }
      ]
    },
    {
      id: 'midjourney-dizayn',
      title: 'Midjourney v6: Professional Vizual San’at va Dizayn',
      subtitle: 'Fotorealistik suratlar, brending, yorug‘lik, kamera parametrlari va UI kontseptsiyalar',
      category: 'dizayn',
      categoryLabel: 'Vizual va Dizayn AI',
      level: "O'rta",
      tools: ['Midjourney'],
      duration: '5 soat 30 daqiqa',
      students: '3,150',
      rating: '4.9',
      xpReward: 650,
      instructor: 'Temur Malik — Kreativ Direktor & AI Dizayner',
      gradient: 'from-fuchsia-600/30 via-purple-600/20 to-cyan-500/25',
      badgeColor: 'text-fuchsia-300 border-fuchsia-400/30 bg-fuchsia-500/15',
      outcomes: [
        'Midjourney prompt anatomiyasi: Obyekt + Muhit + Yorug‘lik + Kamera + Uslub',
        'Muhim parametrlar: --ar, --stylize, --chaos, --no, --cref va --sref',
        'Bir xil personaj (Character Consistency) va brend uslubini saqlash',
        'Mahsulot fotosessiyasi, reklama kreativlari va veb-dizayn mokaplari yaratish'
      ],
      lessons: [
        {
          id: 'mj-1',
          title: 'Midjourney prompt tuzilishi: So‘zlardan kinematografik rasmga',
          duration: '25 daqiqa',
          summary: 'Oddiy so‘zlar o‘rniga vizual rejissyor tilida prompt yozishni o‘rganing.',
          theory: [
            "Midjourney uzun gaplarni emas, aniq vizual tasvirlovchi kalit so'zlarni yoqtiradi. Professional prompt 5 ta qatlamdan iborat bo'ladi: 1) Asosiy obyekt, 2) Harakat va muhit, 3) Uslub/Texnika, 4) Yorug'lik va rang palitrasi, 5) Kamera va parametrlar.",
            "Masalan, 'chiroyli rasm' deyish o'rniga 'soft volumetric lighting, 85mm lens, shallow depth of field' kabi iboralar tasvirni studioga xos sifatga olib chiqadi."
          ],
          steps: [
            'Asosiy obyektni aniq tasvirlang (kim/nima, qanday holatda).',
            'Yorug‘lik turini qo‘shing (cinematic lighting, golden hour, neon rim light).',
            'Oxiriga nisbat (--ar) va uslub parametrlarini yozing.'
          ],
          promptComparison: {
            bad: 'Futuristic coffee cup high quality 4k realistic best',
            good: 'Minimalist matte black smart coffee cup on a sleek dark marble desk, glowing cyan temperature ring, moody studio rim lighting, macro product photography, 85mm f/1.8 --ar 16:9 --stylize 250',
            explanation: "Keraksiz '4k best' so'zlari o'rniga aniq material, yorug'lik va obyektiv tavsifi haqiqiy fotoeffekt beradi."
          },
          quiz: {
            question: "Midjourney'da '--ar 16:9' parametri nimani anglatadi?",
            options: [
              'Tasvirning tomonlar nisbatini (Aspect Ratio — keng ekran formati)',
              'Tasvirning ranglar sonini',
              'Yaratish narxini'
            ],
            correctIndex: 0,
            explanation: "--ar (Aspect Ratio) tasvir eni va bo'yining nisbatini belgilaydi."
          },
          task: "O'zingizning sevimli mahsulotingiz uchun 5 qatlamli Midjourney promptini yozing (AI Vositalar bo'limidagi Midjourney konstruktoridan foydalaning!)."
        },
        {
          id: 'mj-2',
          title: 'Parametrlar ustasi: --stylize, --chaos, --no va --weird',
          duration: '24 daqiqa',
          summary: 'Natijaning badiiyligi, kutilmaganligi va keraksiz detallarni boshqarish.',
          theory: [
            "--stylize (0–1000) Midjourney'ning o'z badiiy didini qanchalik kuchli qo'llashini belgilaydi. --chaos (0–100) esa 4 ta variant orasidagi xilma-xillikni boshqaradi.",
            "--no parametri rasmda bo'lmasligi kerak bo'lgan obyektlarni chiqarib tashlaydi (masalan: --no text, watermark, blur)."
          ],
          steps: [
            'Aniq mahsulot surati uchun --stylize 100–250 oralig‘ini ishlating.',
            'Yangi g‘oyalar qidirganda --chaos 25 bilan kutilmagan kompozitsiyalar oling.',
            'Keraksiz matn yoki fon shovqinini --no bilan tozalang.'
          ],
          promptComparison: {
            bad: 'Modern office without people and without clutter',
            good: 'Futuristic architectural tech office interior, panoramic night city view, glass and dark walnut wood, warm ambient lighting --ar 16:9 --stylize 300 --no people, text, clutter',
            explanation: "'without' so'zidan ko'ra '--no' parametri ancha aniq ishlaydi."
          },
          quiz: {
            question: "Rasmda matn yoki odamlar bo'lmasligini xohlasangiz qaysi parametrni qo'shasiz?",
            options: [
              '--no text, people',
              '--add empty',
              '--chaos 0'
            ],
            correctIndex: 0,
            explanation: "--no parametri ko'rsatilgan elementlarni tasvirdan chiqarib tashlaydi."
          },
          task: "Bir xil promptga --stylize 50 va --stylize 750 qo'yib farqini tasavvur va mashqda solishtiring."
        },
        {
          id: 'mj-3',
          title: 'Yagona uslub (--sref) va barqaror personaj (--cref)',
          duration: '26 daqiqa',
          summary: 'Brending, kitob illyustratsiyasi va seriallar uchun bir xil uslub hamda qahramon yaratish.',
          theory: [
            "Avvallari AI har safar har xil odam chizar edi. Midjourney v6 da --cref [URL] (Character Reference) bitta qahramon yuzini turli sahnalarda saqlash imkonini beradi.",
            "--sref [URL] (Style Reference) esa ma'lum bir rasmning rang va chizish uslubini yangi obyektlarga ko'chiradi — bu brend identifikatsiyasi uchun oltin vosita!"
          ],
          steps: [
            'Avval asosiy qahramon yoki uslub namunasi rasmini yarating va havolasini oling.',
            'Yangi sahna prompti oxiriga --cref [havola] yoki --sref [havola] qo‘shing.',
            '--cw (Character Weight) va --sw (Style Weight) orqali ta’sir kuchini sozlang.'
          ],
          promptComparison: {
            bad: 'Same boy from before sitting in a cafe',
            good: 'Young Uzbek software engineer working on a laptop in a cozy futuristic cafe, warm neon accents --cref https://example.com/hero.png --cw 80 --ar 4:5',
            explanation: "Havola va --cw parametri aynan o'sha qahramonni yangi muhitga ko'chiradi."
          },
          quiz: {
            question: '--sref parametri nima vazifani bajaradi?',
            options: [
              'Namuna rasmdagi vizual uslub va rang atmosferasini yangi rasmga ko‘chiradi',
              'Rasmni o‘chirib tashlaydi',
              'Fayl nomini o‘zgartiradi'
            ],
            correctIndex: 0,
            explanation: "--sref (Style Reference) yagona vizual brend uslubini yaratishda ishlatiladi."
          },
          task: "Brendingiz uchun 3 ta turli sahnani yagona uslubda chiqarish rejasini tuzing."
        },
        {
          id: 'mj-4',
          title: 'UI/UX veb-dizayn kontseptsiyasi va mahsulot mokaplari',
          duration: '22 daqiqa',
          summary: 'Dizaynerlar uchun ilhom, landing page maketlari va zamonaviy interfeys g‘oyalari.',
          theory: [
            "Midjourney tayyor Figma fayli bermasa-da, rang palitrasi, kompozitsiya, 3D ikonka va hero bo'limlar uchun ajoyib ilhom va kontseptsiya yaratadi.",
            "'UI/UX landing page design, glassmorphism, dark navy and purple gradient, Dribbble trending' kabi kalit so'zlar zamonaviy SaaS maketlarni generatsiya qiladi."
          ],
          steps: [
            'Platforma turini ayting (mobile app UI, SaaS dashboard, landing page).',
            'Dizayn tizimini ko‘rsating (glassmorphism, bento grid, dark mode).',
            'Keraksiz murakkab matnlarni kamaytirish uchun minimalist yo‘nalishni bering.'
          ],
          promptComparison: {
            bad: 'Website design cool',
            good: 'Futuristic AI education SaaS landing page UI design, dark obsidian and navy theme, purple-blue glassmorphism cards, clean geometric 3D hero visual, high contrast typography, Behance award style --ar 16:9',
            explanation: "Aniq UI terminologiyasi dizaynerlar uchun tayyor konseptual mokap yaratadi."
          },
          quiz: {
            question: "SaaS sayt dizayni uchun ilhom olishda qaysi kalit so'zlar ko'proq yordam beradi?",
            options: [
              'UI/UX design, glassmorphism, bento grid, dark mode, high contrast',
              'Oil painting, medieval forest',
              'Macro insect photography'
            ],
            correctIndex: 0,
            explanation: "Zamonaviy interfeys terminlari to'g'ridan-to'g'ri veb-dizayn kontseptsiyasini chiqaradi."
          },
          task: "O'zingizning loyihangiz uchun 16:9 formatda bosh sahifa UI kontseptsiyasi promptini yozing."
        },
        {
          id: 'mj-5',
          title: 'Tijoriy fotosessiya: Mahsulot reklama kreativlari',
          duration: '24 daqiqa',
          summary: 'Qimmat studiya xarajatlarisiz ijtimoiy tarmoqlar va marketpleyslar uchun vizual yaratish.',
          theory: [
            "E-tijoratda sifatli surat sotuvni 2–3 barobar oshiradi. Midjourney yordamida parfyumeriya, elektronika, kiyim yoki oziq-ovqat mahsulotlari uchun hashamatli reklama fonlarini yaratish mumkin.",
            "Keyinchalik haqiqiy mahsulot suratini fon bilan birlashtirish orqali (masalan, Photoshop Generative Fill yoki Canva yordamida) 100% realistik reklama olinadi."
          ],
          steps: [
            'Mahsulot turini va unga mos muhitni tanlang (suv tomchilari, marmar podium, neon nur).',
            'Instagram (4:5) yoki Stories (9:16) nisbatini qo‘ying.',
            'Matn yozish uchun tepa yoki yon qismda bo‘sh joy (negative space) qoldirishni so‘rang.'
          ],
          promptComparison: {
            bad: 'Perfume bottle nice background',
            good: 'Luxury glass perfume bottle on a dark volcanic stone surrounded by subtle purple mist and water droplets, dramatic spotlight, negative space on the left for typography, commercial product photography --ar 4:5',
            explanation: "Negative space reklama dizayneriga keyin chiroyli sarlavha va narx yozishga joy qoldiradi."
          },
          quiz: {
            question: "Reklama posteri uchun rasm yaratishda 'negative space' nima uchun qo'shiladi?",
            options: [
              'Keyinchalik sarlavha, logotip va narx yozish uchun toza bo‘sh joy qoldirish maqsadida',
              'Rasmni qora-oq qilish uchun',
              'Fayl hajmini oshirish uchun'
            ],
            correctIndex: 0,
            explanation: "Bo'sh joy (negative space) grafik dizaynda matn o'qilishini va kompozitsiya muvozanatini ta'minlaydi."
          },
          task: "Biror mahsulot uchun Stories (9:16) formatida 'negative space' bilan reklama promptini tuzing."
        }
      ]
    },
    {
      id: 'ai-agentlar',
      title: 'AI Agentlar va Ish Jarayonlarini Avtomatlashtirish',
      subtitle: 'API, JSON sxemalar, RAG bilimi bazalari va mustaqil AI agentlar arxitekturasi',
      category: 'dasturlash',
      categoryLabel: 'Dasturlash va Agentlar',
      level: "Ilg'or",
      tools: ['ChatGPT', 'Claude', 'API'],
      duration: '6 soat 15 daqiqa',
      students: '1,920',
      rating: '5.0',
      xpReward: 850,
      instructor: 'Boburmirzo Qodirov — AI Tizimlar Arxitektori',
      gradient: 'from-purple-600/35 via-blue-600/25 to-emerald-500/20',
      badgeColor: 'text-indigo-300 border-indigo-400/30 bg-indigo-500/15',
      outcomes: [
        'Oddiy chatbot va mustaqil AI Agent o‘rtasidagi arxitektura farqi',
        'Structured Output (JSON) bilan dasturlarni AI ga ulash',
        'RAG (Retrieval-Augmented Generation) orqali kompaniya ma’lumotlaridan foydalanish',
        'No-code (Make / n8n) va API zanjirlari bilan jarayonlarni avtomatlashtirish'
      ],
      lessons: [
        {
          id: 'agents-1',
          title: 'Chatbotdan AI Agentgacha: Fikrlash, Xotira va Vositalar',
          duration: '26 daqiqa',
          summary: 'AI Agent nima va u qanday qilib o‘zi reja tuzib, tashqi vositalarni ishga tushiradi?',
          theory: [
            "Oddiy chatbot sizning savolingizga bitta matn qaytaradi. AI Agent esa 4 ta komponentdan iborat tizimdir: 1) Miya (LLM), 2) Rejalashtirish (Planning), 3) Xotira (Memory), 4) Vositalar (Tools — qidiruv, ma'lumotlar bazasi, email yuborish, kod ishga tushirish).",
            "Agentga maqsad berilganda, u vazifani kichik qadamlarga bo'ladi, kerakli vositani chaqiradi, natijani tekshiradi va maqsadga yetguncha davom etadi."
          ],
          steps: [
            'Agent bajarishi kerak bo‘lgan aniq biznes maqsadini belgilang.',
            'Unga ruxsat beriladigan vositalar (Tools) ro‘yxatini aniqlang.',
            'Xatolik yuz berganda cheksiz aylanib qolmasligi uchun qadamlar limitini (max_steps) qo‘ying.'
          ],
          promptComparison: {
            bad: 'Sen aqlli agentsan, hammasini o‘zing hal qil.',
            good: "ROL: Buyurtmalarni qayta ishlash agenti. VOSITALAR: [check_inventory, create_invoice, send_telegram]. QOIDA: Har qadamda avval ombor qoldig'ini tekshir, mahsulot bo'lsa hisob-faktura yarat, aks holda mijozga muqobil taklif yubor.",
            explanation: "Agent tizimida vositalar va qaror qabul qilish mantiqi qat'iy belgilanishi shart."
          },
          quiz: {
            question: "AI Agentni oddiy chatbotdan ajratib turuvchi asosiy xususiyat nima?",
            options: [
              'Tashqi vositalardan (Tools) foydalanish, rejalashtirish va mustaqil harakatlar zanjirini bajarish qobiliyati',
              'Faqat qora fonda ishlashi',
              'Salomlashishni bilishi'
            ],
            correctIndex: 0,
            explanation: "Vositalar chaqiruvi va ko'p bosqichli rejalashtirish agentning asosini tashkil qiladi."
          },
          task: "O'zingiz ishlayotgan sohada 1 ta agent loyihasining blok-sxemasini (Maqsad -> Vositalar -> Natija) yozib chiqing."
        },
        {
          id: 'agents-2',
          title: 'Structured Output: Har doim aniq JSON javob olish',
          duration: '24 daqiqa',
          summary: 'API va avtomatlashtirishda buzilmaydigan, dastur o‘qiy oladigan JSON formatini yaratish.',
          theory: [
            "Avtomatlashtirilgan tizimda AI javobini boshqa dastur (masalan, CRM yoki Telegram bot) o'qishi kerak bo'ladi. Agar AI 'Mana sizning natijangiz:' deb qo'shimcha gap yozsa, dastur xato beradi.",
            "Buning uchun System Promptda aniq JSON sxemasi beriladi va OpenAI / Anthropic / Gemini API dagi 'Structured Outputs' / 'JSON mode' yoqiladi."
          ],
          steps: [
            'Har bir maydon nomi va ma’lumot turini (string, number, boolean, array) belgilang.',
            'Qo‘shimcha matn va markdown qopqoqlarisiz faqat sof JSON qaytarishni talab qiling.',
            'Xato holatlari uchun standart qiymat (fallback) ko‘rsating.'
          ],
          promptComparison: {
            bad: 'Mijoz xabaridan ism va telefon raqamini ajratib ber.',
            good: 'Quyidagi mijoz xabaridan ma’lumotni ajrat va FAQAT shu JSON sxemasida qaytar: {"ism": string|null, "telefon": string|null, "kayfiyat": "ijobiy"|"neytral"|"salbiy", "ustuvorlik": 1|2|3}. Boshqa hech qanday matn yozma.',
            explanation: "Qat'iy JSON sxemasi backend tizimlar bilan xatosiz integratsiya qilish imkonini beradi."
          },
          quiz: {
            question: 'Avtomatlashtirishda nega sof JSON chiqishi talab qilinadi?',
            options: [
              'Chunki dasturiy kod va API lar ma’lumotni xatosiz ajratib (parse qilib) olishi uchun',
              'Chunki JSON insonlarga chiroyliroq ko‘rinadi',
              'Chunki JSON fayllari rasm ochadi'
            ],
            correctIndex: 0,
            explanation: "Tuzilgan JSON ma'lumot almashishda standart va ishonchli formatdir."
          },
          task: "Mijoz sharhidan kategoriya, his-tuyg'u va asosiy muammoni ajratuvchi JSON prompt sxemasini tuzing."
        },
        {
          id: 'agents-3',
          title: 'RAG (Retrieval-Augmented Generation) tushunchasi va amaliyoti',
          duration: '30 daqiqa',
          summary: 'AI ga kompaniyangizning shaxsiy hujjatlari va bilimlar bazasini o‘rgatish.',
          theory: [
            "LLM modellari sizning kompaniyangizning ichki narxnomasi yoki shaxsiy qoidalarini bilmaydi. Modelni noldan qayta o'qitish (Fine-tuning) esa qimmat va sekin.",
            "RAG yondashuvida hujjatlar kichik bo'laklarga (chunks) bo'linadi, vektor (Embeddings) ko'rinishida bazaga saqlanadi. Foydalanuvchi savol berganda tizim eng mos 3–5 ta bo'lakni topib, AI ga kontekst sifatida beradi."
          ],
          steps: [
            'Hujjatlarni mantiqiy bo‘laklarga (500–800 token) ajrating.',
            'Vektor qidiruv (Semantic Search) orqali eng yaqin parchalarni toping.',
            'Topilgan parchalarni prompt ichiga joylab, faqat shular asosida javob berishni buyuring.'
          ],
          promptComparison: {
            bad: 'Kompaniyamiz ta’til qoidalarini aytib ber.',
            good: '<bilimlar_bazasi>{topilgan_hujjat_bo‘laklari}</bilimlar_bazasi>\nFaqat yuqoridagi bilimlar bazasiga asoslanib xodimning ta’til haqidagi savoliga javob ber. Agar javob bazada bo‘lmasa, HR bo‘limiga murojaat qilishni tavsiya et.',
            explanation: "RAG gallyutsinatsiyani yo'qotadi va doimo eng yangi ichki hujjatlar bilan ishlaydi."
          },
          quiz: {
            question: 'RAG arxitekturasining Fine-tuning’ga nisbatan asosiy ustunligi nimada?',
            options: [
              'Ma’lumotlar bazasini darhol yangilash mumkin va javoblar manbaga tayangan bo‘ladi',
              'Internetga umuman ehtiyoj qolmaydi',
              'Faqat rasm chizadi'
            ],
            correctIndex: 0,
            explanation: "RAG hujjat o'zgarganda darhol yangi javob bera oladi va manbalarni ko'rsatishi mumkin."
          },
          task: "O'zingizning o'quv markazingiz yoki biznesingiz uchun RAG tizimida qanday 5 turdagi hujjatlar bazasi kerakligini ro'yxat qiling."
        },
        {
          id: 'agents-4',
          title: 'No-Code avtomatlashtirish: Telegram, Email va CRM ulanishi',
          duration: '28 daqiqa',
          summary: 'Make yoki n8n platformalarida AI zanjirlarini kod yozmasdan ishga tushirish.',
          theory: [
            "Zamonaviy avtomatlashtirish vositalari (n8n, Make.com, Zapier) yordamida bir necha daqiqada ishlaydigan AI ish oqimlarini (Workflow) qurish mumkin.",
            "Masalan: Mijoz saytda forma to'ldiradi -> Webhook ishga tushadi -> ChatGPT/Claude mijoz ehtiyojini tahlil qilib shaxsiy taklif yozadi -> Google Sheets'ga yoziladi -> Telegramga bildirishnoma keladi."
          ],
          steps: [
            'Trigger (boshlovchi hodisa) ni tanlang: Yangi xat, Yangi ariza yoki Jadval.',
            'AI modulini ulab, aniq JSON yoki matn promptini kiriting.',
            'Natijani yakuniy kanalga (CRM, Email, Telegram) yo‘naltiring.'
          ],
          promptComparison: {
            bad: 'Telegram botga AI ulab ber.',
            good: 'Trigger: Yangi mijoz arizasi (Ism, Soha, Muammo) -> Qadam 1: AI tizim prompti orqali 3 ta yechim g‘oyasi va ustuvorlik balli JSON yaratish -> Qadam 2: Ball > 7 bo‘lsa menejerga shoshilinch Telegram xabari yuborish.',
            explanation: "Mantiqiy shartlar (Router/Filter) bilan bog'langan AI oqimi haqiqiy qiymat yaratadi."
          },
          quiz: {
            question: "Avtomatlashtirish oqimida 'Trigger' nima?",
            options: [
              'Jarayonni avtomatik boshlab beruvchi dastlabki hodisa (masalan, yangi xabar kelishi)',
              'Dasturni o‘chiruvchi tugma',
              'Rang tanlovchi menyu'
            ],
            correctIndex: 0,
            explanation: "Trigger har qanday avtomatik ish jarayonining boshlang'ich nuqtasidir."
          },
          task: "Kundalik ishingizda qo'lda bajariladigan 1 ta zerikarli jarayon uchun 'Trigger -> AI Tahlil -> Natija' zanjirini loyihalang."
        },
        {
          id: 'agents-5',
          title: 'Xavfsizlik, narxni optimallashtirish va Model Routing',
          duration: '24 daqiqa',
          summary: 'Tezkor kichik modellar va kuchli flagman modellarni oqilona taqsimlash.',
          theory: [
            "Har bir oddiy vazifa uchun eng qimmat va katta modelni ishlatish mantiqsiz. Professional arxitekturada 'Model Routing' qo'llaniladi.",
            "Oddiy klassifikatsiya va tezkor javoblar uchun tezkor/arzon modellar (masalan, Gemini Flash, GPT mini, Claude Haiku), murakkab strategiya va kodlash uchun esa flagman modellar ishlatiladi. Prompt keshlash (Prompt Caching) xarajatlarni 50–80% gacha kamaytiradi."
          ],
          steps: [
            'Vazifalarni murakkabligiga qarab 2 toifaga ajrating.',
            'Takrorlanadigan tizim ko‘rsatmalarini keshlashga moslang.',
            'Token sarfi va kechikish (latency) ni doimiy kuzatib boring.'
          ],
          promptComparison: {
            bad: 'Hammasini bitta eng katta modelda ishlatamiz.',
            good: "1-bosqich (Tezkor model): Foydalanuvchi murojaatini 4 toifadan biriga ajratish. 2-bosqich (Flagman model): Faqat murakkab texnik shikoyatlar bo'yicha chuqur yechim tayyorlash.",
            explanation: "Ikki bosqichli routing tizimni ham tez, ham iqtisodiy jihatdan samarali qiladi."
          },
          quiz: {
            question: 'Model Routing strategiyasi nima foyda beradi?',
            options: [
              'Oddiy vazifalarni tezkor modellarga berib, tezlikni oshiradi va API xarajatini keskin kamaytiradi',
              'Barcha modellarni o‘chirib qo‘yadi',
              'Matn uzunligini cheksiz qiladi'
            ],
            correctIndex: 0,
            explanation: "To'g'ri vazifaga mos model tanlash AI tizimlarni barqaror va arzon qiladi."
          },
          task: "O'zingizning AI ilovangiz g'oyasi uchun qaysi qismda tezkor model va qaysi qismda flagman model ishlatishni rejalang."
        }
      ]
    },
    {
      id: 'dasturchilar-ai',
      title: 'Dasturchilar uchun AI: Tezkor Kod va Arxitektura',
      subtitle: 'Kodni refaktoring qilish, xatolarni topish, test yozish va arxitektura auditi',
      category: 'dasturlash',
      categoryLabel: 'Dasturlash va Agentlar',
      level: "Ilg'or",
      tools: ['Claude', 'ChatGPT', 'Gemini'],
      duration: '5 soat 40 daqiqa',
      students: '2,280',
      rating: '4.9',
      xpReward: 780,
      instructor: 'Azamat Rustamov — Senior Full-Stack Muhandis',
      gradient: 'from-cyan-600/25 via-blue-700/25 to-purple-700/30',
      badgeColor: 'text-sky-300 border-sky-400/30 bg-sky-500/15',
      outcomes: [
        'AI bilan texnik topshiriq (Spec-Driven Development) asosida kod yozish',
        'Murakkab buglarni kontekst va stack-trace orqali tez topish',
        'Unit va integratsion testlarni avtomatik generatsiya qilish',
        'Xavfsizlik zaifliklari (XSS, SQLi, auth) bo‘yicha kod auditi o‘tkazish'
      ],
      lessons: [
        {
          id: 'dev-1',
          title: 'Spec-Driven Development: Kod yozishdan oldin spetsifikatsiya',
          duration: '26 daqiqa',
          summary: 'AI ga birdan kod yozdirish o‘rniga avval arxitektura va chegara holatlarini kelishib olish.',
          theory: [
            "Ko'p dasturchilar 'Menga login tizimi yozib ber' deb xato qiladi. Natijada zaif, moslashmaydigan kod chiqadi. Tajribali muhandislar avval AI bilan qisqa texnik spetsifikatsiya (Spec) yozadi.",
            "Stek, kutubxona versiyasi, ma'lumotlar modeli va chekka holatlar (edge cases) kelishib olingach, yaratilgan kod ishlab chiqarish darajasida toza bo'ladi."
          ],
          steps: [
            'Texnologik stek va versiyalarni aniq ko‘rsating.',
            'Ma’lumotlar tuzilmasi va xato holatlarini (error handling) sanang.',
            'Kod yozishdan oldin 5 bandlik arxitektura rejasini tasdiqlang.'
          ],
          promptComparison: {
            bad: 'JavaScriptda savatcha (cart) kodi yozib ber.',
            good: 'Vanilla ES6+ va localStorage yordamida e-tijorat savatchasi moduli uchun State manager yoz. Talablar: dublikat mahsulot sonini oshirish, chegirma kodi hisoblash, manfiy sonlarni bloklash, JSDoc izohlar. Avval interfeys metodlarini ko‘rsat.',
            explanation: "Chekka holatlar va texnologiya cheklovi toza, ishonchli modul yaratadi."
          },
          quiz: {
            question: "Kod yozdirishdan oldin spetsifikatsiya (Spec) berish nima uchun muhim?",
            options: [
              'Arxitektura xatolari va qayta-qayta yozish (rewriting) vaqtini keskin kamaytiradi',
              'Kodni sekinlashtiradi',
              'Faqat dizaynerlarga kerak'
            ],
            correctIndex: 0,
            explanation: "Aniq talablar birinchi urinishdayoq yuqori sifatli kod olish imkonini beradi."
          },
          task: "Biror kichik funksiya uchun avval 5 ta talab va chekka holatlardan iborat spec prompt yozing."
        },
        {
          id: 'dev-2',
          title: 'AI bilan Debugging: Xatoning ildizini soniyalarda topish',
          duration: '24 daqiqa',
          summary: 'Xato matnini shunchaki tashlash emas, kontekst va kutilgan natija bilan tahlil qilish.',
          theory: [
            "Debuggingda AI ga faqat 'ishlamayapti' deyish yetarli emas. Modelga 3 ta narsa kerak: 1) Kutilgan natija, 2) Hozirgi xato (Console/Stack trace), 3) Tegishli kod bo'lagi.",
            "Shuningdek, 'To'g'ridan-to'g'ri kodni almashtirishdan oldin 3 ta ehtimoliy sababni ayt' deyish muammoni chuqurroq tushunishingizga yordam beradi."
          ],
          steps: [
            'To‘liq xato matni va qator raqamini nusxalang.',
            'Nima bo‘lishi kerak edi va amalda nima bo‘layotganini yozing.',
            'Eng minimal va xavfsiz tuzatishni (minimal diff) so‘rang.'
          ],
          promptComparison: {
            bad: 'TypeError chiqyapti, nimaga?',
            good: "Quyidagi async fetch funksiyasida 'Cannot read properties of undefined (reading map)' xatosi chiqyapti. API ba'zan bo'sh massiv o'rniga null qaytaradi. Xatoni tushuntir va himoyalangan (defensive) yechim yoz.",
            explanation: "Ma'lumot turi va xato konteksti darhol to'g'ri tuzatishga olib keladi."
          },
          quiz: {
            question: 'AI bilan xato (bug) izlashda eng muhim 3 element qaysilar?',
            options: [
              'Kutilgan natija, haqiqiy xato/stack trace va tegishli kod bo‘lagi',
              'Monitor o‘lchami, klaviatura rangi, brauzer nomi',
              'Faqat fayl nomi'
            ],
            correctIndex: 0,
            explanation: "To'liq kontekst modelga muammoning haqiqiy sababini aniq ko'rsatadi."
          },
          task: "Oxirgi marta duch kelgan biror kodingiz xatosini 3 elementli shablon orqali AI ga tushuntirib ko'ring."
        },
        {
          id: 'dev-3',
          title: 'Avtomatik Testlar va Refaktoring',
          duration: '22 daqiqa',
          summary: 'Eski, tushunarsiz kodni toza arxitekturaga o‘tkazish va test qamrovini oshirish.',
          theory: [
            "Ko'pchilik dasturchilar test yozishga vaqt topolmaydi. AI esa funksiyani o'qib, oddiy holatlar bilan birga barcha chekka holatlar (bo'sh qiymat, juda katta son, noto'g'ri format) uchun testlar yoza oladi.",
            "Refaktoringda esa 'Funksionallikni 100% saqlagan holda kodni kichik funksiyalarga bo'l va takrorlanishni yo'qot' ko'rsatmasi juda samarali."
          ],
          steps: [
            'Tekshirilishi kerak bo‘lgan funksiyani bering.',
            'Qaysi test freymvorki (Jest, Vitest, PyTest) kerakligini ayting.',
            'Chekka holatlar (Edge cases) ro‘yxatini alohida so‘rang.'
          ],
          promptComparison: {
            bad: 'Test yoz.',
            good: "Quyidagi chegirma hisoblash funksiyasi uchun Vitest'da unit testlar yoz: to'g'ri kupon, muddati o'tgan kupon, 0 so'm savatcha va 100% dan katta chegirma holatlari tekshirilsin.",
            explanation: "Aniq test stsenariylari haqiqiy xatolarni tutadigan testlar yaratadi."
          },
          quiz: {
            question: 'Kodni refaktoring qilishda AI dan nimani saqlab qolishni qat’iy so‘rash kerak?',
            options: [
              'Mavjud biznes mantiq va tashqi API xatti-harakatini buzmasdan saqlab qolishni',
              'Barcha o‘zgaruvchi nomlarini a, b, c qilishni',
              'Izohlarni o‘chirishni'
            ],
            correctIndex: 0,
            explanation: "Refaktoring ichki tuzilmani yaxshilaydi, tashqi natijani o'zgartirmaydi."
          },
          task: "O'zingiz yozgan biror funksiyani AI ga berib, kamida 4 ta edge-case testi generatsiya qiling."
        },
        {
          id: 'dev-4',
          title: 'Kiberxavfsizlik auditi va unumdorlik tahlili',
          duration: '25 daqiqa',
          summary: 'Kodingizdagi zaifliklarni ishlab chiqarishga chiqishidan oldin AI yordamida aniqlash.',
          theory: [
            "AI kodni dasturchi sifatida ham, xavfsizlik auditori sifatida ham o'qiy oladi. Masalan, XSS (innerHTML orqali skript kiritish), SQL inyeksiya, ochiq qolgan API kalitlar va N+1 so'rov muammolarini tez aniqlaydi.",
            "Buning uchun modelga 'Senior Security Auditor' rolini berib, OWASP Top 10 mezonlari bo'yicha tekshirishni buyuring."
          ],
          steps: [
            'Kodni OWASP xavfsizlik mezonlari bo‘yicha tekshirishni so‘rang.',
            'Har bir topilgan xavf uchun daraja (Yuqori, O‘rta, Past) va yechim talab qiling.',
            'Unumdorlik (Performance) bo‘yicha sekin sikllar va ortiqcha renderlarni tekshirtiring.'
          ],
          promptComparison: {
            bad: 'Kodim yaxshimi?',
            good: 'Sen Application Security mutaxassisisan. Quyidagi forma va backend endpoint kodini XSS, CSRF, ma’lumot validatsiyasi va tezlik muammolari bo‘yicha audit qil. Har bir topilmani jadvalda va tuzatish kodi bilan ko‘rsat.',
            explanation: "Aniq xavfsizlik mezonlari kod sifatini professional darajaga ko'taradi."
          },
          quiz: {
            question: "Frontend ilovada foydalanuvchi kiritgan matnni bevosita 'innerHTML' ga yozish qaysi xavfga olib kelishi mumkin?",
            options: [
              'XSS (Cross-Site Scripting) zaifligiga',
              'Ekran yorqinligi pasayishiga',
              'Shrift o‘zgarishiga'
            ],
            correctIndex: 0,
            explanation: "Tozalanmagan foydalanuvchi matnini innerHTML orqali chiqarish XSS hujumlariga yo'l ochadi."
          },
          task: "Kichik forma yoki API kodini AI auditor roliga tekshirtirib, zaifliklarni yoping."
        }
      ]
    },
    {
      id: 'biznes-marketing-ai',
      title: 'Biznes, Marketing va Kontent Strategiyasida AI',
      subtitle: 'Auditoriya tahlili, sotuv voronkalari, SMM kontent rejasi va mijozlarni jalb qilish',
      category: 'biznes',
      categoryLabel: 'Biznes va Marketing',
      level: "O'rta",
      tools: ['ChatGPT', 'Gemini', 'Midjourney'],
      duration: '4 soat 15 daqiqa',
      students: '3,410',
      rating: '4.8',
      xpReward: 560,
      instructor: 'Nodira Vohidova — Digital Marketing Strategi',
      gradient: 'from-blue-600/30 via-violet-600/25 to-pink-500/20',
      badgeColor: 'text-pink-300 border-pink-400/30 bg-pink-500/15',
      outcomes: [
        'Ideal mijoz portretini (ICP) va og‘riq nuqtalarini chuqur tahlil qilish',
        '1 oylik SMM va kontent-reja tizimini 30 daqiqada yaratish',
        'AIDA va PAS formulalari asosida konversiyali sotuv matnlari yozish',
        'Raqobatchilar tahlili va unikal savdo taklifi (USP) shakllantirish'
      ],
      lessons: [
        {
          id: 'biz-1',
          title: 'Maqsadli auditoriya (ICP) va raqobatchilarni AI bilan tahlil qilish',
          duration: '24 daqiqa',
          summary: 'Mijozlarning haqiqiy ehtiyoji va sotib olish sabablarini aniqlash.',
          theory: [
            "Ko'plab marketing matnlari samarasiz bo'lishining sababi — hammaga birdan gapirishdir. AI yordamida mahsulotingizning 3 ta asosiy mijoz segmentini, ularning qo'rquvlari, orzulari va e'tirozlarini chuqur tahlil qilish mumkin.",
            "Modelga 'Mijoz sifatida o'yla va nega bu mahsulotni sotib olmasliging mumkinligini ayt' deyish eng yaxshi yashirin e'tirozlarni ochib beradi."
          ],
          steps: [
            'Mahsulot narxi, qiymati va hududini (masalan, O‘zbekiston bozori) tasvirlang.',
            '3 ta mijoz segmenti uchun og‘riq nuqtalari jadvalini tuzdiring.',
            'Har bir e’tirozga qarshi kuchli dalil (argument) tayyorlang.'
          ],
          promptComparison: {
            bad: 'Bizning kursimizni kimlar sotib oladi?',
            good: "Biz Toshkentda kattalar uchun amaliy ingliz tili va IT maktabimiz (oylik to'lov 1.2 mln so'm). Bizning 3 ta asosiy maqsadli auditoriyamiz uchun jadval tuz: Segment, Asosiy maqsad, Eng katta qo'rquv/e'tiroz, Ishontiruvchi taklif.",
            explanation: "Mahalliy narx va bozor konteksti haqiqiy sotuv strategiyasiga asos bo'ladi."
          },
          quiz: {
            question: "AI bilan mijoz e'tirozlarini aniqlashning eng qiziq usuli qaysi?",
            options: [
              'AI ga shubhali mijoz rolini berib, mahsulotni nima uchun rad etishini so‘rash',
              'Faqat maqtov yozdirish',
              'Narxni yashirish'
            ],
            correctIndex: 0,
            explanation: "Mijoz roliga kirish (Role-play) real hayotdagi e'tirozlarni oldindan ko'rishga yordam beradi."
          },
          task: "O'zingizning mahsulot yoki xizmatingiz uchun 3 ta mijoz segmenti jadvalini yaratib ko'ring."
        },
        {
          id: 'biz-2',
          title: 'Sotuv matnlari (Copywriting): AIDA va PAS formulalari',
          duration: '26 daqiqa',
          summary: 'O‘quvchini jalb qiladigan va harakatga undaydigan kuchli reklamalar yozish.',
          theory: [
            "Samarali reklama tasodif emas, psixologik tuzilma natijasidir. PAS (Problem — Agitate — Solution: Muammo -> Kuchaytirish -> Yechim) va AIDA (Attention — Interest — Desire — Action) formulalari AI bilan ajoyib ishlaydi.",
            "AI ga aynan qaysi formula asosida va qanday uzunlikda yozishni aytsangiz, quruq e'lon o'rniga jonli sotuv matni olasiz."
          ],
          steps: [
            'Formula turini tanlang (PAS yoki AIDA).',
            'Birinchi qator (Hook) uchun 5 ta variant so‘rang.',
            'Aniq harakatga chaqiriq (CTA) bilan yakunlang.'
          ],
          promptComparison: {
            bad: 'Telegramda sotuv posti yozib ber.',
            good: "PAS formulasi bo'yicha Telegram kanal uchun sotuv posti yoz. Mavzu: Kichik bizneslar uchun buxgalteriya avtomatizatsiyasi. 1-qator kuchli savol bilan boshlansin (Hook), oxirida 'Bepul konsultatsiyaga yozilish' CTA bo'lsin. Maksimum 120 so'z.",
            explanation: "Formula + Hook talabi + so'z cheklovi reklama konversiyasini oshiradi."
          },
          quiz: {
            question: "Copywriting'dagi 'PAS' qisqartmasi nimani anglatadi?",
            options: [
              'Muammo — Muammoni his qildirish — Yechim (Problem, Agitate, Solution)',
              'Parol — Akkaunt — Sahifa',
              'Narx — Chegirma — Sotuv'
            ],
            correctIndex: 0,
            explanation: "PAS — mijoz muammosidan kelib chiqib yechim taklif qiluvchi eng samarali formulalardan biridir."
          },
          task: "Bitta mahsulot uchun AIDA va PAS usullarida 2 ta turlicha post yozdirib solishtiring."
        },
        {
          id: 'biz-3',
          title: '1 oylik kontent-reja va Reels ssenariylari',
          duration: '22 daqiqa',
          summary: 'Ijtimoiy tarmoqlarda tizimli ko‘rinish va muntazam kontent chiqarish.',
          theory: [
            "Kontentni har kuni 'bugun nima qo'ysam ekan' deb o'ylash o'rniga, AI yordamida 4 ta ustunga (Ta'limiy, Ishonch/Keys, Ko'ngilochar/Trend, Sotuv) bo'lingan 30 kunlik reja tuzish mumkin.",
            "Bundan tashqari, 30 soniyalik Reels videolari uchun 'Kadr + Kadr ortidagi matn + Ekrandagi sarlavha' shaklida tayyor ssenariy olish mumkin."
          ],
          steps: [
            'Kontent ustunlari nisbatini belgilang (masalan: 40% foyda, 30% keys, 20% sotuv, 10% shaxsiy).',
            'Jadval ko‘rinishida 12 ta post mavzusini oling.',
            'Eng yaxshi 3 ta mavzu bo‘yicha to‘liq Reels ssenariysini yozdiring.'
          ],
          promptComparison: {
            bad: 'Instagramga 30 ta post g‘oyasi ber.',
            good: "O'quv markazi Instagram sahifasi uchun 2 haftalik (6 ta post) kontent-reja jadvalini tuz: 2 ta foydali layfhak, 2 ta talaba natijasi (keys), 2 ta kursga taklif. Ustunlar: Kun | Format (Reels/Karusel) | Sarlavha (Hook) | Qisqa mazmun.",
            explanation: "Format va maqsadlar muvozanati sahifani ham foydali, ham sotuvchi qiladi."
          },
          quiz: {
            question: 'Samarali biznes sahifasida kontent nega har xil ustunlarga bo‘linadi?',
            options: [
              'Faqat reklama qo‘yaversa obunachilar zerikadi; foyda, ishonch va sotuv muvozanatda bo‘lishi kerak',
              'Jadval chiroyli ko‘rinishi uchun',
              'Algoritmlar matnni o‘chirmasligi uchun'
            ],
            correctIndex: 0,
            explanation: "Foyda + ishonch + sotuv uyg'unligi uzoq muddatli auditoriya sadoqatini quradi."
          },
          task: "Biror loyiha uchun 30 soniyalik Reels ssenariysini 'Kadr | Ovoz | Ekrandagi matn' jadvalida yarating."
        },
        {
          id: 'biz-4',
          title: 'Mijozlar bilan muloqot skriptlari va AI qo‘llab-quvvatlash',
          duration: '20 daqiqa',
          summary: 'Sotuv menejerlari uchun tez javob shablonlari va salbiy izohlar bilan ishlash.',
          theory: [
            "Mijozga kechikib yoki sovuq javob berish sotuvning yo'qotilishiga olib keladi. AI yordamida eng ko'p beriladigan 20 ta savolga (FAQ) iliq, professional javob skriptlarini tayyorlab qo'yish mumkin.",
            "Salbiy izohlarga hissiyotsiz, obro'ni saqlagan holda yechim taklif qiluvchi javoblar yozishda AI juda yaxshi maslahatchi bo'ladi."
          ],
          steps: [
            'Mijozlar eng ko‘p beradigan 10 ta savol va e’tirozni yig‘ing.',
            'Brendingiz ohangini (do‘stona, rasmiy yoki ekspert) belgilang.',
            'Har bir vaziyat uchun tezkor javob shablonlari bazasini yarating.'
          ],
          promptComparison: {
            bad: 'Narxingiz qimmat degan odamga nima dey?',
            good: "Mijoz 'Kursingiz boshqalardan qimmat ekan' deb yozdi. Sen samimiy sotuv maslahatchisisan. Mijozning fikrini hurmat qilgan holda, narx ortidagi 3 ta aniq qiymatni (amaliyot, mentorlik, sertifikat) ko'rsatib, bepul sinov darsiga taklif qiluvchi 3 gapli javob yoz.",
            explanation: "Himoyalanish o'rniga qiymatni ko'rsatish e'tirozni sotuvga aylantiradi."
          },
          quiz: {
            question: "'Narxi qimmat' degan e'tirozga javob berishda eng to'g'ri taktika qaysi?",
            options: [
              'Mijozni tushunib, mahsulot beradigan aniq qiymat va natijani ko‘rsatish',
              'Darhol bahslashish',
              'Javob bermaslik'
            ],
            correctIndex: 0,
            explanation: "Qiymat asosidagi muloqot ishonchni oshiradi va narx e'tirozini yumshatadi."
          },
          task: "O'z sohangizdagi eng qiyin 2 ta mijoz e'tirozi uchun AI yordamida muloyim javob skripti tuzing."
        }
      ]
    }
  ],

  tools: [
    {
      id: 'chatgpt',
      name: 'ChatGPT',
      maker: 'OpenAI',
      tagline: 'Universal aql va eng kuchli kundalik yordamchi',
      badge: 'Eng ommabop',
      accent: 'from-emerald-400 to-cyan-500',
      bestFor: ['G‘oyalar generatsiyasi', 'Prompt shablonlar', 'Custom GPTs', 'Tuzilgan jadvallar va biznes matnlar'],
      tutorialSteps: [
        'Tizimli rol va vazifani aniq yozing (Masalan: "Sen Senior Marketing strategisan").',
        'Murakkab muammolarda "Avval bosqichma-bosqich tahlil qil" (Chain-of-Thought) iborasini qo‘shing.',
        'Custom Instructions bo‘limida o‘zingizning kasbingiz va til afzalligingizni bir marta saqlab qo‘ying.',
        'Natija yoqmasa, chatni qaytadan boshlamasdan aynan qaysi qismini o‘zgartirishni ayting.'
      ],
      proTip: "ChatGPT Canvas rejimida uzun maqola yoki kodning faqat bir qismini belgilab tahrirlash butun matnni qayta yozdirishdan 3 marta tezroq.",
      samplePrompt: "Sen Tajribali Karyera Maslahatchisisan. Menga IT loyiha menejeri lavozimiga topshirish uchun rezyumeni kuchaytirishning 5 ta aniq qoidasini jadval shaklida ber.",
      simulatedReply: "Albatta! IT Loyiha Menejeri (PM) rezyumesini kuchaytirish uchun 5 ta asosiy qoida:\n\n1. Natijani raqamda ko'rsating — 'Jamoani boshqardim' o'rniga '8 kishilik jamoa bilan loyihani 3 hafta oldin topshirdim'.\n2. Metodologiyani yozing — Agile, Scrum, Kanban tajribasi.\n3. Vositalar to'plami — Jira, Linear, Notion, Figma.\n4. Biznes ta'siri — Xarajatlarni kamaytirish yoki konversiyani oshirish.\n5. ATS mosligi — Vakansiyadagi kalit so'zlarni tabiiy qo'llash."
    },
    {
      id: 'claude',
      name: 'Claude',
      maker: 'Anthropic',
      tagline: 'Chuqur tahlil, tabiiy yozuv va professional kodlash ustasi',
      badge: 'Tahlil & Kod',
      accent: 'from-violet-400 to-fuchsia-500',
      bestFor: ['Katta PDF va hisobot tahlili', 'Claude Artifacts ilovalar', 'Sof va toza dastur kodi', 'Insoniy uslubdagi maqolalar'],
      tutorialSteps: [
        'Prompt qismlarini <hujjat>, <ko‘rsatma>, <talab> kabi XML teglar bilan ajrating.',
        'Bir necha fayl yoki katta PDF hujjatni birga yuklab, ular orasidagi farqni so‘rang.',
        'Interaktiv jadval, diagramma yoki mini veb-ilova kerak bo‘lganda Artifacts oynasidan foydalaning.',
        'Yozuv uslubi tabiiy chiqishi uchun 1–2 ta o‘zingiz yozgan matndan namuna bering.'
      ],
      proTip: "Claude Projects ichiga loyihangizning asosiy hujjatlari va uslub qoidalarini joylab qo'ysangiz, har bir yangi chatda kontekstni qaytadan tushuntirish shart bo'lmaydi.",
      samplePrompt: "<rol>Senior Software Architect</rol>\n<vazifa>Quyidagi foydalanuvchi autentifikatsiya oqimidagi 3 ta xavfsizlik riskini tahlil qil va tuzatish rejasini ber.</vazifa>",
      simulatedReply: "Arxitektura tahlili (3 ta asosiy risk):\n\n1. Token saqlash: JWT tokenni ochiq localStorage'da saqlash XSS xavfini oshiradi — HttpOnly Cookie tavsiya etiladi.\n2. Rate Limiting yo'qligi: Login endpointiga brute-force hujumlaridan himoya qo'shish lozim.\n3. Validatsiya: Server tomonida kiritilgan ma'lumotlarni qat'iy sxema (Zod/Joi) bilan tekshirish kerak."
    },
    {
      id: 'gemini',
      name: 'Gemini',
      maker: 'Google',
      tagline: 'Multimodal qobiliyat va Google ekotizimi bilan yagona quvvat',
      badge: 'Multimodal',
      accent: 'from-blue-400 to-cyan-400',
      bestFor: ['Rasm, video va audio tahlili', 'Google Docs / Sheets eksporti', 'Katta kontekstli tadqiqotlar', 'Google Qidiruv bilan fakt tekshirish'],
      tutorialSteps: [
        'Grafik, skrinshot yoki qo‘lyozma rasmini yuklab, undagi ma’lumotlarni jadvalga aylantiring.',
        'Yaratilgan matn yoki jadvalni pastki tugma orqali to‘g‘ridan-to‘g‘ri Docs/Sheets’ga o‘tkazing.',
        'Uzun ma’ruza yoki video havolasidan asosiy xulosalar va vaqt belgilarini chiqaring.',
        'Muhim faktlarni "Double-check response" tugmasi bilan tasdiqlang.'
      ],
      proTip: "Google AI Studio orqali Gemini'ning keng kontekst oynasida butun kitoblar yoki soatlik audio yozuvlarni yuqori aniqlikda tahlil qilish mumkin.",
      samplePrompt: "Ushbu o'quv dasturi grafigini tahlil qil va 4 haftalik o'qish rejasini Google Sheets'ga eksport qilishga tayyor jadval shaklida ber.",
      simulatedReply: "| Hafta | Mavzu | Amaliy vazifa | Taxminiy vaqt |\n|---|---|---|---|\n| 1-hafta | AI asoslari va Prompt formulasi | 5 ta shaxsiy prompt tuzish | 4 soat |\n| 2-hafta | ChatGPT va Claude usullari | Few-shot va XML mashqi | 5 soat |\n| 3-hafta | Midjourney vizual dizayn | Brending mokapi yaratish | 5 soat |\n| 4-hafta | Avtomatlashtirish va Loyiha | Yakuniy mini-agent | 6 soat |"
    },
    {
      id: 'midjourney',
      name: 'Midjourney',
      maker: 'Midjourney Inc.',
      tagline: 'Fotorealistik suratlar, badiiy illyustratsiya va UI kontseptsiya qiroli',
      badge: 'Vizual San’at',
      accent: 'from-purple-500 to-pink-500',
      bestFor: ['Reklama va mahsulot rasmlari', 'UI/UX dizayn ilhomi', 'Kitob va o‘yin illyustratsiyasi', 'Brend uchun yagona uslub (--sref)'],
      tutorialSteps: [
        'Asosiy obyekt, muhit, yorug‘lik va kamera obyektivini ingliz tilida aniq tasvirlang.',
        'Oxirida nisbat parametrini qo‘shing: --ar 16:9 (sayt), --ar 4:5 (Instagram), --ar 9:16 (Stories).',
        'Keraksiz matn va xiralikni --no text, watermark, blurry orqali olib tashlang.',
        'Bir xil personaj yoki uslub uchun --cref va --sref parametrlaridan foydalaning.'
      ],
      proTip: "Midjourney v6 matn yozishni ham o'rgangan: agar rasm ichida aniq so'z chiqishi kerak bo'lsa, uni qo'shtirnoq ichiga oling, masalan: neon sign reading \"AI ACADEMY\".",
      samplePrompt: "Futuristic AI laboratory workspace, glowing purple and cyan holographic neural interface, ultra-detailed glassmorphism screens, cinematic lighting, 35mm lens --ar 16:9 --stylize 250",
      simulatedReply: "[Midjourney v6 Generatsiya Tavsifi]\n• Nisbat: 16:9 keng ekran\n• Yorug'lik: Binafsha va ko'k neon aks-sadolar\n• Fokus: Golografik neyron interfeysi va shaffof oynali ekranlar\n• Tavsiya: Yaratilgan 4 variantdan eng yaxshisini U1–U4 tugmalari bilan kattalashtiring."
    },
    {
      id: 'perplexity',
      name: 'Perplexity AI',
      maker: 'Perplexity',
      tagline: 'Har bir gapini jonli manba va havolalar bilan asoslovchi AI qidiruv',
      badge: 'Tadqiqot',
      accent: 'from-teal-400 to-blue-500',
      bestFor: ['Ilmiy maqola va statistika qidirish', 'Bozor va raqobatchilar tahlili', 'Eng so‘nggi texnologiya yangiliklari', 'Faktlarni tez tasdiqlash'],
      tutorialSteps: [
        'Oddiy kalit so‘zlar emas, to‘liq tadqiqot savolini bering.',
        'Focus bo‘limidan Academic (ilmiy), Web yoki Social manbani tanlang.',
        'Javobdagi raqamli havolalarni [1][2] bosib asl manbani tekshiring.',
        'Chuqurroq hisobot uchun Pro Search rejimini yoqing.'
      ],
      proTip: "Perplexity'da topilgan manbali faktlarni olib, keyin Claude yoki ChatGPT ga 'mana shu ishonchli faktlar asosida taqdimot yoz' desangiz, 0% uydirma bilan ideal natija olasiz.",
      samplePrompt: "2026-yilda generativ AI ning ta'lim samaradorligiga ta'siri bo'yicha asosiy tadqiqot xulosalari va raqamlarini manbalari bilan keltir.",
      simulatedReply: "Tadqiqot xulosalari (Tasdiqlangan manbalar bilan [1][2][3]):\n• Shaxsiylashtirilgan AI repetitorlar o'zlashtirish tezligini o'rtacha 28–35% ga oshirgan [1].\n• O'qituvchilarning darsga tayyorgarlik vaqti haftasiga 4.5 soatga qisqargan [2].\n• Eng yuqori natija AI ni mustaqil fikrlash va amaliy mashqlar bilan birlashtirgan guruhlarda kuzatilgan [3]."
    },
    {
      id: 'runway-audio',
      name: 'Runway & Audio AI',
      maker: 'Runway / ElevenLabs',
      tagline: 'Matn va rasmdan dinamik video, dublyaj hamda ovoz yaratish',
      badge: 'Video & Audio',
      accent: 'from-indigo-400 to-purple-500',
      bestFor: ['Qisqa reklama videolari', 'Matndan jonli ovoz (TTS)', 'Rasmni harakatga keltirish', 'Taqdimot va kurs videolari'],
      tutorialSteps: [
        'Avval Midjourney’da sifatli boshlang‘ich kadr (First Frame) yarating.',
        'Runway Gen-3 ga kadrni yuklab, faqat kamera va obyekt harakatini tasvirlang (masalan: slow camera push in).',
        'ElevenLabs yordamida matnni tabiiy pauzalar bilan ovozlashtiring.',
        'Video va audioni oddiy montaj dasturida birlashtiring.'
      ],
      proTip: "Video generatsiya promptida rasmni qaytadan tasvirlamang — kadr allaqachon yuklangan bo'lsa, faqat kamera harakati va fizik o'zgarishni yozing.",
      samplePrompt: "Slow cinematic camera orbit around glowing 3D neural core, subtle floating light particles, smooth motion, 4 seconds.",
      simulatedReply: "[Runway Kamera Ko'rsatmasi Tayyor]\n• Harakat: Sekin silliq aylanma kamera harakati (Orbit)\n• Tezlik: Past (kinematografik)\n• Maslahat: Birinchi kadr sifatida yuqori kontrastli rasm yuklang, shunda artefaktlar minimal bo'ladi."
    }
  ],

  projects: [
    {
      id: 'proj-prompt-assistant',
      title: "Shaxsiy AI O'quv Repetitori Tizimi",
      level: "Boshlang'ich",
      duration: '30 daqiqa',
      tools: ['ChatGPT', 'Gemini'],
      xp: 180,
      description: "Har qanday murakkab mavzuni sizning darajangizga moslab tushuntiradigan, misollar keltiradigan va bilimni savollar orqali tekshiradigan shaxsiy prompt arxitekturasini yarating.",
      steps: [
        'Repetitor rolini va o‘quvchining boshlang‘ich darajasini aniqlang.',
        'Tushuntirish uslubini belgilang (hayotiy misollar + oddiy til).',
        'Har bir tushuntirishdan keyin 2 ta tekshiruv savoli berish qoidasini qo‘shing.',
        'Promptni pastdagi Amaliyot Laboratoriyasida sinab, 80+ ball oling.'
      ],
      starterPrompt: "Sen mening shaxsiy IT va AI repetitorimsan. Men boshlang'ich darajadaman. Menga [MAVZU] ni oddiy hayotiy misollar bilan 3 bosqichda tushuntir. Murakkab atamalar ishlatsang, qavs ichida izohla. Yakunda tushunganimni tekshirish uchun 2 ta test savoli ber.",
      requiredElements: ['rol', 'kontekst', 'vazifa', 'format']
    },
    {
      id: 'proj-startup-brand',
      title: 'Startap uchun To‘liq Brending va Vizual Paket',
      level: "O'rta",
      duration: '45 daqiqa',
      tools: ['ChatGPT', 'Midjourney'],
      xp: 240,
      description: "Yangi ekologik qahvaxona yoki EdTech startapi uchun nom, shior, maqsadli auditoriya portreti va Midjourney v6 da 3 ta reklama vizuali promptini ishlab chiqing.",
      steps: [
        'Startap konsepsiyasi va maqsadli auditoriyasini tavsiflang.',
        'ChatGPT/Claude yordamida 5 ta nom va unikal savdo taklifi (USP) yarating.',
        'Midjourney uchun yorug‘lik va --ar parametrli 1 ta brend hero rasmi promptini yozing.',
        'Natijani yakuniy taqdimot matni formatiga keltiring.'
      ],
      starterPrompt: "Sen Tajribali Brend Strategisan. Toshkentda talabalar uchun mo'ljallangan zamonaviy kovorking va qahvaxona startapi uchun: 1) 5 ta zamonaviy nom, 2) Shior, 3) 3 ta maqsadli auditoriya segmenti jadvalini o'zbek tilida tuzib ber. Ortiqcha kirish so'zisiz aniq jadvalda taqdim et.",
      requiredElements: ['rol', 'kontekst', 'vazifa', 'format', 'cheklov']
    },
    {
      id: 'proj-hr-analyzer',
      title: 'Rezyume va Vakansiya Mosligini Tahlil Qiluvchi Prompt',
      level: "O'rta",
      duration: '35 daqiqa',
      tools: ['Claude', 'ChatGPT'],
      xp: 220,
      description: "HR menejerlar va ish izlovchilar uchun rezyumeni vakansiya talablari bilan solishtirib, kuchli tomonlar, yetishmayotgan ko'nikmalar va suhbat savollarini chiqaradigan XML prompt yarating.",
      steps: [
        '<vakansiya> va <rezyume> XML teglarini shakllantiring.',
        'Moslik foizini (0–100%) va 3 ta kuchli jihatni hisoblashni buyuring.',
        'Yetishmayotgan ko‘nikmalarni va suhbat uchun 5 ta savolni jadvalda so‘rang.',
        'Faqat hujjatdagi faktlarga tayanish cheklovini qo‘shing.'
      ],
      starterPrompt: "<ko'rsatma>Sen Senior Tech Recruiter rolidasan. Quyidagi vakansiya va nomzod rezyumesini solishtir. Faqat matndagi faktlarga asoslan, taxmin qilma. Natijani: 1) Moslik foizi, 2) Kuchli tomonlar, 3) Yetishmayotgan ko'nikmalar, 4) Suhbat uchun 5 ta texnik savol ko'rinishida ro'yxat qilib ber.</ko'rsatma>",
      requiredElements: ['rol', 'kontekst', 'vazifa', 'format', 'cheklov']
    },
    {
      id: 'proj-telegram-agent',
      title: 'Mijozlarni Saralovchi AI Telegram Bot Sxemasi',
      level: "Ilg'or",
      duration: '60 daqiqa',
      tools: ['Claude', 'API'],
      xp: 320,
      description: "Kiruvchi mijoz murojaatlarini tahlil qilib, muammo toifasi, shoshilinchlik darajasi va avtomatik javob matnini qat'iy JSON formatida qaytaruvchi tizim promptini yozing.",
      steps: [
        'Bot tizim rolini va qo‘llab-quvvatlash ohangini belgilang.',
        'Chiqish JSON kalitlarini qat’iy belgilang (toifa, daraja, javob, menejer_kerakmi).',
        'Shaxsiy ma’lumotlarni so‘ramaslik va uydirma narx aytmaslik cheklovini qo‘shing.',
        '3 ta turli mijoz xabari ustida mantiqni sinovdan o‘tkazing.'
      ],
      starterPrompt: "Sen avtomatlashtirilgan mijozlarni qo'llab-quvvatlash tizimi (AI Agent) san. Kiruvchi xabarni tahlil qil va FAQAT JSON formatida javob qaytar: {\"toifa\": \"texnik|tolov|umumiy\", \"shoshilinchlik\": 1-5, \"menejer_kerakmi\": boolean, \"javob_uz\": string}. Boshqa izoh yozma, taxminiy narxlar aytma.",
      requiredElements: ['rol', 'vazifa', 'format', 'cheklov']
    },
    {
      id: 'proj-smm-funnel',
      title: '14 Kunlik Konversiyali Kontent-Reja va Sotuv Posti',
      level: "Boshlang'ich",
      duration: '30 daqiqa',
      tools: ['ChatGPT', 'Gemini'],
      xp: 190,
      description: "PAS formulasi asosida Telegram va Instagram uchun tayyor sotuv postlari hamda 2 haftalik muvozanatli kontent jadvalini yarating.",
      steps: [
        'Biznes sohasi va auditoriya muammosini yozing.',
        'PAS formulasini ko‘rsating (Muammo -> Kuchaytirish -> Yechim).',
        'So‘z limiti (120 so‘z) va oxirida kuchli CTA belgilang.'
      ],
      starterPrompt: "Sen Digital Marketing mutaxassisisan. O'zbekistondagi onlayn dizayn kursi uchun PAS formulasi asosida Instagram posti yoz. Auditoriya: qo'shimcha daromad izlayotgan talabalar. Format: Kuchli sarlavha, 3 qisqa abzas va 'Bepul darsga yoziling' CTA. Maksimum 120 so'z bo'lsin.",
      requiredElements: ['rol', 'kontekst', 'vazifa', 'format', 'cheklov']
    },
    {
      id: 'proj-code-auditor',
      title: 'Veb-Ilova Xavfsizlik va Arxitektura Auditi',
      level: "Ilg'or",
      duration: '50 daqiqa',
      tools: ['Claude', 'ChatGPT'],
      xp: 300,
      description: "Frontend va backend kod bo'lagidagi XSS, validatsiya xatolari hamda unumdorlik muammolarini topib, tuzatish rejasini beruvchi auditor promptini yarating.",
      steps: [
        'Senior Security Auditor rolini tayinlang.',
        'Tekshiriladigan mezonlarni sanang (XSS, validatsiya, xotira sizishi).',
        'Natijani jadval shaklida (Xavf darajasi | Muammo | Tuzatish kodi) so‘rang.'
      ],
      starterPrompt: "Sen Application Security va Performance bo'yicha Senior Auditorsan. Men yuboradigan JavaScript kodini XSS zaifliklari, foydalanuvchi kiritishini tekshirish va ortiqcha DOM yangilanishlari bo'yicha audit qil. Natijani 3 ustunli jadvalda ber: | Xavf darajasi | Muammo joyi | Xavfsiz kod yechimi |. Faqat tasdiqlangan xatolarni yoz.",
      requiredElements: ['rol', 'vazifa', 'format', 'cheklov']
    }
  ],

  news: [
    {
      id: 'news-1',
      title: 'Multimodal AI modellari yangi bosqichda: Video, ovoz va real vaqtli tahlil',
      category: 'Modellar',
      date: '2026-yil 9-dekabr',
      readTime: '4 daqiqa',
      tagColor: 'text-violet-300 bg-violet-500/15 border-violet-400/30',
      summary: 'Yangi avlod modellari endi nafaqat matn va surat, balki jonli ekran tasviri hamda uzoq video oqimlarini millisekundlarda tahlil qilmoqda.',
      takeaways: [
        'Kichik va tezkor modellar oddiy kundalik vazifalarda flagman modellarga tenglashmoqda.',
        'Ovozli muloqot kechikishi inson nutqi tezligiga yaqinlashdi.',
        'Dasturchilar va o‘qituvchilar uchun jonli ekran yordamchisi standart funksiyaga aylanmoqda.'
      ],
      content: [
        "So'nggi oylarda sun'iy intellekt industriyasi matnga asoslangan chat oynasidan to'liq multimodal yordamchi formatiga jadal o'tmoqda. Endi foydalanuvchilar ekranni ulashib, jadvaldagi xatoni ko'rsatishi yoki kamera orqali texnik muammoni ko'rsatib real vaqtda ko'rsatma olishi mumkin.",
        "Ayniqsa ta'lim sohasida bu katta burilish yasamoqda: talabalar murakkab masala yechimini daftarda yozib ko'rsatganda, AI qayerda mantiqiy xato ketganini aynan o'sha qatorni belgilab tushuntirib beradi.",
        "Mutaxassislarning fikricha, yaqin yillarda eng qimmatli ko'nikma modelning o'zini bilish emas, balki unga to'g'ri vazifa qo'yish va natijani tanqidiy baholay olish (AI savodxonligi) bo'lib qoladi."
      ]
    },
    {
      id: 'news-2',
      title: "O'zbekistonda AI ta'limi va mahalliy kadrlar tayyorlash tashabbuslari kengaymoqda",
      category: "O'zbekiston AI",
      date: '2026-yil 6-dekabr',
      readTime: '5 daqiqa',
      tagColor: 'text-cyan-300 bg-cyan-500/15 border-cyan-400/30',
      summary: "Mahalliy universitetlar, texnoparklar va onlayn platformalarda o'zbek tilidagi AI amaliy dasturlari hamda yoshlar loyihalari soni ortib bormoqda.",
      takeaways: [
        'O‘zbek tilidagi sifatli o‘quv resurslariga talab o‘tgan yilga nisbatan 2.4 barobar oshgan.',
        'Kichik bizneslar mijozlar bilan ishlash va marketingda AI vositalarini faol joriy qilmoqda.',
        'Prompt muhandisligi va avtomatlashtirish bo‘yicha mutaxassislarga bozorda alohida talab shakllandi.'
      ],
      content: [
        "O'zbekistonda raqamli iqtisodiyot rivojlanishi bilan birga, sun'iy intellekt vositalarini nafaqat dasturchilar, balki marketologlar, o'qituvchilar, tadbirkorlar va talabalar ham faol o'zlashtirmoqda.",
        "Ilgari sifatli AI darslari asosan ingliz tilida bo'lgani sababli ko'pchilik o'quvchilar qiynalardi. Endi esa ona tilimizdagi tizimli qo'llanmalar, amaliy mashqlar va mahalliy biznes keyslarga asoslangan kurslar tobora ommalashmoqda.",
        "AI Academy kabi zamonaviy platformalar aynan shu bo'shliqni to'ldirib, noldan professional darajagacha bosqichma-bosqich o'qitishni maqsad qilgan."
      ]
    },
    {
      id: 'news-3',
      title: 'AI Agentlar davri: Chatbotdan mustaqil raqamli xodimlar sari',
      category: 'Vositalar',
      date: '2026-yil 3-dekabr',
      readTime: '4 daqiqa',
      tagColor: 'text-indigo-300 bg-indigo-500/15 border-indigo-400/30',
      summary: 'Zamonaviy korxonalar endi har bir savolni qo‘lda kiritish o‘rniga ma’lumot yig‘adigan va hisobot tayyorlaydigan agentlar tizimini qurmoqda.',
      takeaways: [
        'Agentlar API va webhooklar orqali CRM, jadvallar va pochta bilan bevosita ishlaydi.',
        'Inson nazorati (Human-in-the-loop) hal qiluvchi bosqichlarda majburiy qolmoqda.',
        'JSON tuzilmalar va RAG bilimi bazalari agent barqarorligining asosiy kafolatidir.'
      ],
      content: [
        "2024–2025-yillar oddiy prompt yozish davri bo'lgan bo'lsa, 2026-yil AI Agentlar va ish jarayonlarini avtomatlashtirish yili sifatida ajralib turibdi.",
        "Endi tizimlar foydalanuvchi o'rniga pochta xatlarini saralashi, mijoz murojaatini tushunib tegishli bo'limga yo'naltirishi va tayyor tahliliy hisobotni tasdiqlash uchun menejer stoliga qo'yishi mumkin.",
        "Biroq xavfsizlik va aniqlikni saqlash uchun muhim moliyaviy yoki yuridik qarorlar albatta inson tasdig'idan (Human-in-the-loop) o'tishi kerak."
      ]
    },
    {
      id: 'news-4',
      title: 'Claude Artifacts va tezkor prototiplash: Kod bilmasdan ilova yasash',
      category: 'Qo‘llanmalar',
      date: '2026-yil 29-noyabr',
      readTime: '3 daqiqa',
      tagColor: 'text-purple-300 bg-purple-500/15 border-purple-400/30',
      summary: 'Menejerlar, o‘qituvchilar va dizaynerlar o‘z g‘oyalarini bir necha daqiqada ishlaydigan interaktiv prototipga aylantirmoqda.',
      takeaways: [
        'Interaktiv kalkulyatorlar, o‘quv testlari va infografikalar sekundlarda yaratiladi.',
        'G‘oyani jamoaga ko‘rsatish uchun haftalab dizayn kutish shart emas.',
        'Aniq UX talablarini yozish ko‘nikmasi barcha soha vakillari uchun muhim bo‘lib qoldi.'
      ],
      content: [
        "Ilgari biror o'quv testi yoki moliyaviy kalkulyator prototipini tayyorlash uchun dizayner va dasturchi haftalab ishlashi kerak edi. Bugungi AI muhitlarida bu jarayon bir nechta aniqlashtiruvchi promptlargacha qisqardi.",
        "Asosiy sir — natija qanday ko'rinishi va foydalanuvchi qaysi tugmani bosganda nima sodir bo'lishini oddiy, mantiqiy tilda tushuntirib berishdadir."
      ]
    },
    {
      id: 'news-5',
      title: 'Midjourney va vizual dizaynda brend izchilligini saqlash usullari',
      category: 'Vositalar',
      date: '2026-yil 24-noyabr',
      readTime: '4 daqiqa',
      tagColor: 'text-pink-300 bg-pink-500/15 border-pink-400/30',
      summary: 'Dizaynerlar endi --sref va --cref parametrlari yordamida butun boshli reklama kampaniyalarini yagona rang va qahramon uslubida yaratmoqda.',
      takeaways: [
        'Tasodifiy chiroyli rasmlar o‘rniga brendbook talablariga mos seriyalar yaratish mumkin.',
        'Negative space qoldirish reklama matnlari bilan ishlashni osonlashtiradi.',
        'AI dizayner o‘rnini egallamaydi, balki uning ijodiy tezligini bir necha barobar oshiradi.'
      ],
      content: [
        "Reklama va ijtimoiy tarmoq dizaynida eng katta muammo — barcha postlarning bir xil vizual uslubda bo'lishini ta'minlash edi. Midjourney v6 da taqdim etilgan uslub va qahramon havolalari bu muammoni hal qildi.",
        "Endi brend o'zining tayanch rang palitrasi va kompozitsiya namunasini saqlab qo'yib, yuzlab turli mavzularda mutlaqo uyg'un kreativlar chiqara oladi."
      ]
    },
    {
      id: 'news-6',
      title: 'AI savodxonligi va faktcheking: Noto‘g‘ri ma’lumotlardan himoyalanish',
      category: 'Qo‘llanmalar',
      date: '2026-yil 18-noyabr',
      readTime: '3 daqiqa',
      tagColor: 'text-emerald-300 bg-emerald-500/15 border-emerald-400/30',
      summary: 'Generativ modellar qancha kuchaymasin, tanqidiy fikrlash va manbalarni tekshirish eng asosiy insoniy ustunlik bo‘lib qolmoqda.',
      takeaways: [
        'Muhim statistika va huquqiy ma’lumotlarni albatta birlamchi manbadan tekshiring.',
        'Promptga "Faqat taqdim etilgan matnga tayan" cheklovini qo‘shishni odat qiling.',
        'Soxta tasvir va audio belgilarini ajrata bilish zamonaviy raqamli madaniyat qismidir.'
      ],
      content: [
        "Sun'iy intellekt bizga mislsiz tezlik beradi, ammo mas'uliyat har doim foydalanuvchining o'zida qoladi. Har bir yaratilgan matn, kod yoki hisobot yuborilishidan oldin mantiqiy filtrdan o'tkazilishi lozim.",
        "AI Academy darslarida ham biz birinchi kundan boshlab nafaqat prompt yozishni, balki natijani tahlil qilish va tekshirish madaniyatini o'rgatamiz."
      ]
    }
  ],

  testimonials: [
    {
      name: 'Shahzod Mirzayev',
      role: 'Digital Marketolog, Toshkent',
      quote: "Ilgari bir oylik kontent-reja va reklama matnlariga 3 kun vaqt ketardi. AI Academy'dagi ChatGPT va Midjourney darslaridan keyin barcha jarayonni 3 soatda sifatli bajaryapman.",
      course: 'Biznes va Marketingda AI'
    },
    {
      name: 'Nigora Xolmatova',
      role: 'Ingliz tili o‘qituvchisi, Samarqand',
      quote: "O'zbek tilida bunchalik tushunarli, qadam-baqadam darslarni birinchi marta ko'rishim. Ayniqsa Gemini va Claude yordamida interaktiv testlar tuzish ishimni ancha yengillashtirdi.",
      course: "Sun'iy Intellekt Asoslari"
    },
    {
      name: 'Jasurbek Otabekov',
      role: 'Frontend Dasturchi, Farg‘ona',
      quote: "Spec-Driven Development va JSON structured output bo'limlari juda amaliy ekan. Hozir o'z loyihamga AI mijoz yordamchisini ulashni boshladim va sertifikatni oldim!",
      course: 'AI Agentlar va Avtomatlashtirish'
    }
  ],

  faqs: [
    {
      q: "Kurslarni o'rganish uchun dasturlashni bilish shartmi?",
      a: "Yo'q! Boshlang'ich va o'rta darajadagi barcha kurslar (Sun'iy Intellekt Asoslari, ChatGPT, Gemini, Midjourney, Biznes va Marketing) noldan, oddiy va tushunarli o'zbek tilida tushuntirilgan. Dasturlash bo'limi esa alohida yo'nalish sifatida berilgan."
    },
    {
      q: "Darslar va amaliy mashqlar qay tartibda olib boriladi?",
      a: "Har bir kurs qadam-baqadam darslardan iborat: nazariya, yomon va yaxshi prompt taqqoslash, amaliy ko'rsatma, bilimni tekshirish testi va mustaqil vazifa. Progressingiz avtomatik Shaxsiy Kabinetda saqlanadi."
    },
    {
      q: 'Kursni tugatgandan so‘ng sertifikat beriladimi?',
      a: "Ha! Istalgan kursning barcha darslarini yakunlaganingizda tizim avtomatik ravishda sizning ism-familiyangiz, kurs nomi, sana va noyob tekshiruv raqami (ID) tushirilgan rasmiy AI Academy raqamli sertifikatini yaratib beradi. Uni PDF qilib chop etish yoki PNG rasm sifatida yuklab olishingiz mumkin."
    },
    {
      q: "Shaxsiy kabinet va natijalarim saqlanib qoladimi?",
      a: "Ha, ro'yxatdan o'tganingizdan so'ng tugatgan darslaringiz, XP ballaringiz, bajarilgan amaliy loyihalar, saqlangan yangiliklar va sertifikatlaringiz brauzeringizda doimiy saqlanib qoladi."
    }
  ]
};
