/* ==================== TARJIMALAR LUG‘ATI (UZ, RU, EN) ==================== */
const translations = {
    uz: {
        nav_home: "Bosh sahifa",
        nav_destinations: "Yo‘nalishlar",
        nav_landmarks: "Mashhur joylar",
        nav_gallery: "Galereya",
        nav_about: "Biz haqimizda",
        nav_contact: "Aloqa",
        nav_book: "Sayohatni bron qilish",
        
        hero_badge: "Buyuk Ipak Yo‘li Durdonasi",
        hero_title: "O‘zbekistonni biz bilan kashf eting!",
        hero_desc: "Qadimiy Samarqand, afsonaviy Buxoro, tarixiy Xiva va betakror go‘zal maskanlarga unutilmas sayohatlarni hoziroq rejalashtiring.",
        hero_btn1: "Sayohatni boshlash",
        hero_btn2: "Yo‘nalishlarni ko‘rish",
        
        dest_tag: "Eksklyuziv Marshrutlar",
        dest_title: "Sayohat Yo‘nalishlari",
        dest_subtitle: "O‘zbekistonning eng mashhur 8 ta tarixiy shaharlariga o‘zingizga mos sayohatni tanlang.",
        
        price_samarkand: "$180 dan",
        price_bukhara: "$170 dan",
        price_khiva: "$210 dan",
        price_tashkent: "$130 dan",
        price_shakhrisabz: "$150 dan",
        price_fergana: "$140 dan",
        price_kokand: "$135 dan",
        price_termez: "$190 dan",

        city_samarkand_title: "Samarqand",
        city_samarkand_desc: "Registon maydoni, Go‘ri Amir maqbarasi va moviy gumbazlar shahri. Sharq sivilizatsiyasining buyuk markazi.",
        city_bukhara_title: "Buxoro",
        city_bukhara_desc: "Qadimiy ko‘chalar, Labi Hovuz majmuasi va asrlar davomida saqlanib qolgan Sharqona muhit.",
        city_khiva_title: "Xiva",
        city_khiva_desc: "Ochiq osmon ostidagi muzey. Kalta Minor va Ichan Qal’aning sirli me’morchiligi.",
        city_tashkent_title: "Toshkent",
        city_tashkent_desc: "Zamonaviy osmono‘par binolar, yashil xiyobonlar va qadimiy obidalar uyg‘unlashgan O‘zbekiston poytaxti.",
        city_shakhrisabz_title: "Shahrisabz",
        city_shakhrisabz_desc: "Amir Temur tavallud topgan muqaddas zamin va ulug‘vor Oqsaroy saroyi peshtoqlari.",
        city_fergana_title: "Farg‘ona",
        city_fergana_desc: "Usta hunarmandlar, Marg‘ilon ipakchiligi va mashhur Rishton ko‘k kulolchilik san’ati beshigi.",
        city_kokand_title: "Qo‘qon",
        city_kokand_desc: "Muhtasham Xudoyorxon O‘rdasi, tarixiy madrasalar va boy adabiy-madaniy meros shahri.",
        city_termez_title: "Termiz",
        city_termez_desc: "Fayoztepa va Qoratepa qadimiy yodgorliklari hamda Sulton Saodat majmuasiga boy janubiy darvoza.",

        btn_details: "Batafsil",
        btn_book: "Bron",

        land_tag: "Tarixiy Meros",
        land_title: "Mashhur Sayyohlik Joylari",
        land_subtitle: "O‘zbekistonning eng sara va diqqatga sazovor 8 ta me’moriy durdonasi.",

        l1_title: "Registon maydoni",
        l1_desc: "Samarqandning yuragi — Ulug‘bek, Sherdor va Tillakori madrasalaridan iborat jahonga mashhur ansambl.",
        l2_title: "Shohi Zinda",
        l2_desc: "Samarqanddagi moviy va firuza rangdagi sirlangan koshinlar bilan bezatilgan maqbaralar majmuasi.",
        l3_title: "Ark qal’asi",
        l3_desc: "Buxoro amirlarining qadimiy qarorgohi va asrlar davomida shahar markazi bo‘lgan ulug‘vor qo‘rg‘on.",
        l4_title: "Minorai Kalon",
        l4_desc: "1127-yilda Arslonxon tomonidan bunyod etilgan, balandligi 46,5 metrli Buxoro ramzi.",
        l5_title: "Ichan qal’a",
        l5_desc: "Xivaning baland paxsa devorlar bilan o‘ralgan, YUNESKO ro‘yxatidagi ichki qadimiy shahri.",
        l6_title: "Amir Temur xiyoboni",
        l6_desc: "Toshkent markazidagi go‘zal xiyobon va Sohibqiron Amir Temurning muhtasham haykali.",
        l7_title: "Chor Minor",
        l7_desc: "Buxorodagi to‘rtta moviy gumbazli minora ko‘rinishiga ega o‘ziga xos me’moriy obida.",
        l8_title: "Hazrati Imom majmuasi",
        l8_desc: "Toshkentning qadimiy diniy-ma’rifiy markazi va muqaddas Usmon Mus’hafi saqlanadigan maskan.",

        gal_tag: "Fotolavhalar",
        gal_title: "O‘zbekiston Sayohat Galereyasi",
        gal_subtitle: "Mamlakatimizning go‘zal manzaralari va tarixiy obidalari fotolavhalarda.",

        g1_lbl: "Bibixonim masjidi, Samarqand",
        g2_lbl: "Ismoil Somoniy maqbarasi, Buxoro",
        g3_lbl: "Islom Xo‘ja minorasi, Xiva",
        g4_lbl: "Chorvoq suv ombori, Toshkent vil.",
        g5_lbl: "Chorsu bozori, Toshkent",
        g6_lbl: "Ulug‘bek madrasasi, Samarqand",

        about_tag: "Kompaniya haqida",
        about_title: "Biz bilan sayohatingiz unutilmas bo‘ladi",
        about_desc: "UZBEKISTAN TRAVEL — mahalliy va xorijiy sayyohlar uchun eng yuqori darajadagi turistik xizmatlarni taqdim etuvchi professional turoperator. Biz sizga shinam mehmonxonalar, tezkor transport, tajribali gidlar va boy madaniy dasturlarni taklif qilamiz.",
        
        feat1_title: "Xavfsiz va Ishonchli",
        feat1_desc: "Barcha sayohat paketlari rasmiy litsenziya va sug‘urta bilan kafolatlangan.",
        feat2_title: "24/7 Qo‘llab-quvvatlash",
        feat2_desc: "Sayohat davomida mutaxassislarimiz doimo aloqada bo‘ladi.",

        book_tag: "Onlayn Buyurtma",
        book_title: "Orzuingizdagi sayohatni hoziroq bron qiling",
        book_desc: "Formani to‘ldiring va operatorimiz 15 daqiqa ichida siz bilan bog‘lanib barcha tafsilotlarni kelishib oladi.",

        form_name: "Ism va familiya *",
        form_phone: "Telefon raqami *",
        form_city: "Qaysi shaharga sayohat qilmoqchisiz? *",
        form_select_default: "-- Shaharni tanlang --",
        form_date: "Sayohat sanasi *",
        form_guests: "Necha kishi boradi? *",
        form_submit: "Buyurtma berish",

        ph_name: "Ismingizni kiriting",
        ph_contact: "Email yoki telefon raqami",
        ph_msg: "Xabaringiz...",

        contact_tag: "Bog‘lanish",
        contact_title: "Biz Bilan Aloqaga Chiqing",
        contact_subtitle: "Savollaringiz bormi? Bizga yozing yoki qo‘ng‘iroq qiling.",

        c_phone_title: "Telefon raqam",
        c_email_title: "Elektron pochta",
        c_addr_title: "Manzil",
        c_addr_val: "Toshkent sh., Amir Temur shoh ko‘chasi, 107-uy",
        c_submit: "Xabar yuborish",

        footer_desc: "O‘zbekiston bo‘ylab eng sara va unutilmas sayohatlar tashkilotchisi.",
        footer_links_title: "Tezkor havolalar",
        footer_cities_title: "Yo‘nalishlar",
        footer_social_title: "Ijtimoiy tarmoqlar",
        footer_rights: "© 2026 UZBEKISTAN TRAVEL. Barcha huquqlar himoyalangan.",

        modal_monuments: "Asosiy obidalar:",
        modal_book_btn: "Ushbu shaharga buyurtma berish",
        success_title: "Buyurtmangiz qabul qilindi!",
        success_desc: "Rahmat! Operatorimiz tez orada siz bilan bog‘lanadi.",
        modal_ok: "Tushunarli"
    },
    ru: {
        nav_home: "Главная",
        nav_destinations: "Направления",
        nav_landmarks: "Достопримечательности",
        nav_gallery: "Галерея",
        nav_about: "О нас",
        nav_contact: "Контакты",
        nav_book: "Забронировать тур",
        
        hero_badge: "Жемчужина Великого Шелкового пути",
        hero_title: "Откройте Узбекистан вместе с нами!",
        hero_desc: "Запланируйте незабываемые путешествия в древний Самарканд, загадочную Бухару, легендарную Хиву и живописные горы.",
        hero_btn1: "Начать путешествие",
        hero_btn2: "Смотреть направления",
        
        dest_tag: "Эксклюзивные маршруты",
        dest_title: "Направления туров",
        dest_subtitle: "Выберите идеальное путешествие по 8 самым известным историческим городам Узбекистана.",
        
        price_samarkand: "от $180",
        price_bukhara: "от $170",
        price_khiva: "от $210",
        price_tashkent: "от $130",
        price_shakhrisabz: "от $150",
        price_fergana: "от $140",
        price_kokand: "от $135",
        price_termez: "от $190",

        city_samarkand_title: "Самарканд",
        city_samarkand_desc: "Город площади Регистан, мавзолея Гур-Эмир и голубых куполов. Великий центр восточной цивилизации.",
        city_bukhara_title: "Бухара",
        city_bukhara_desc: "Древние улицы, ансамбль Ляби-Хауз и сохранившаяся сквозь века восточная атмосфера.",
        city_khiva_title: "Хива",
        city_khiva_desc: "Музей под открытым небом. Минарет Кальта-Минор и загадочная архитектура Ичан-Калы.",
        city_tashkent_title: "Ташкент",
        city_tashkent_desc: "Столица Узбекистана, где современные небоскребы гармонично сочетаются с древними памятниками.",
        city_shakhrisabz_title: "Шахрисабз",
        city_shakhrisabz_desc: "Родина великого Амира Темура и величественные порталы дворца Ак-Сарай.",
        city_fergana_title: "Фергана",
        city_fergana_desc: "Колыбель мастеров-ремесленников, маргиланского шелкоткачества и синей керамики Риштана.",
        city_kokand_title: "Коканд",
        city_kokand_desc: "Город великолепного дворца Худояр-хана, старинных медресе и богатейшего культурного наследия.",
        city_termez_title: "Термез",
        city_termez_desc: "Южные ворота страны, богатые древними буддийскими памятниками Фаязтепа и исламскими святынями.",

        btn_details: "Подробнее",
        btn_book: "Бронь",

        land_tag: "Историческое наследие",
        land_title: "Знаменитые места",
        land_subtitle: "8 лучших и самых впечатляющих архитектурных жемчужин Узбекистана.",

        l1_title: "Площадь Регистан",
        l1_desc: "Сердце Самарканда — всемирно известный ансамбль из трех медресе: Улугбека, Шердор и Тилля-Кари.",
        l2_title: "Шахи Зинда",
        l2_desc: "Усыпальницы Самарканда, украшенные изумительными бирюзовыми и голубыми изразцами.",
        l3_title: "Крепость Арк",
        l3_desc: "Древняя цитадель бухарских эмиров и сердце исторического центра города.",
        l4_title: "Минарет Калян",
        l4_desc: "Построенный в 1127 году арсланом Арслан-ханом, величественный символ Бухары высотой 46,5 м.",
        l5_title: "Ичан-Кала",
        l5_desc: "Внутренний город Хивы под защитой ЮНЕСКО, окруженный мощными глинобитными стенами.",
        l6_title: "Сквер Амира Темура",
        l6_desc: "Зеленый центр Ташкента с величественным памятником великому полководцу.",
        l7_title: "Чор-Минор",
        l7_desc: "Уникальный памятник архитектуры Бухары с четырьмя бирюзовыми куполами.",
        l8_title: "Комплекс Хазrati Имам",
        l8_desc: "Духовный центр Ташкента, где хранится подлинный Коран халифа Османа.",

        gal_tag: "Фотогалерея",
        gal_title: "Галерея путешествий по Узбекистану",
        gal_subtitle: "Прекрасные пейзажи и памятники истории нашей страны в объективе.",

        g1_lbl: "Мечеть Биби-Ханум, Самарканд",
        g2_lbl: "Мавзолей Саманидов, Бухара",
        g3_lbl: "Минарет Ислам-Ходжа, Хива",
        g4_lbl: "Чарвакское водохранилище, Ташкентская обл.",
        g5_lbl: "Базар Чорсу, Ташкент",
        g6_lbl: "Медресе Улугбека, Самарканд",

        about_tag: "О компании",
        about_title: "Ваше путешествие будет незабываемым",
        about_desc: "UZBEKISTAN TRAVEL — ведущий туроператор, предоставляющий туристические услуги высочайшего уровня для местных и иностранных гостей. Мы предлагаем комфортные отели, быстрый трансфер, опытных гидов и насыщенные культурные программы.",
        
        feat1_title: "Безопасно и надежно",
        feat1_desc: "Все туры официально лицензированы и застрахованы.",
        feat2_title: "Поддержка 24/7",
        feat2_desc: "Наши специалисты на связи в течение всей поездки.",

        book_tag: "Онлайн заказ",
        book_title: "Забронируйте поездку мечты прямо сейчас",
        book_desc: "Заполните форму, и наш менеджер свяжется с вами в течение 15 минут для подтверждения всех деталей.",

        form_name: "Имя и фамилия *",
        form_phone: "Номер телефона *",
        form_city: "Куда хотите поехать? *",
        form_select_default: "-- Выберите город --",
        form_date: "Дата поездки *",
        form_guests: "Количество гостей *",
        form_submit: "Забронировать тур",

        ph_name: "Введите ваше имя",
        ph_contact: "Email или номер телефона",
        ph_msg: "Ваше сообщение...",

        contact_tag: "Контакты",
        contact_title: "Свяжитесь с нами",
        contact_subtitle: "Есть вопросы? Напишите или позвоните нам.",

        c_phone_title: "Телефон",
        c_email_title: "Электронная почта",
        c_addr_title: "Адрес",
        c_addr_val: "г. Ташкент, проспект Амира Темура, 107",
        c_submit: "Отправить сообщение",

        footer_desc: "Ваш надежный организатор незабываемых путешествий по сердцу Великого Шелкового пути.",
        footer_links_title: "Быстрые ссылки",
        footer_cities_title: "Направления",
        footer_social_title: "Социальные сети",
        footer_rights: "© 2026 UZBEKISTAN TRAVEL. Все права защищены.",

        modal_monuments: "Основные памятники:",
        modal_book_btn: "Забронировать этот тур",
        success_title: "Бронирование принято!",
        success_desc: "Спасибо! Наш оператор свяжется с вами в ближайшее время.",
        modal_ok: "Понятно"
    },
    en: {
        nav_home: "Home",
        nav_destinations: "Destinations",
        nav_landmarks: "Landmarks",
        nav_gallery: "Gallery",
        nav_about: "About Us",
        nav_contact: "Contact",
        nav_book: "Book a Trip",
        
        hero_badge: "Jewel of the Great Silk Road",
        hero_title: "Discover Uzbekistan With Us!",
        hero_desc: "Plan unforgettable journeys to ancient Samarkand, mystical Bukhara, legendary Khiva, and picturesque mountains.",
        hero_btn1: "Start Journey",
        hero_btn2: "Explore Destinations",
        
        dest_tag: "Exclusive Routes",
        dest_title: "Tour Destinations",
        dest_subtitle: "Choose your perfect trip among the 8 most famous historical cities of Uzbekistan.",
        
        price_samarkand: "from $180",
        price_bukhara: "from $170",
        price_khiva: "from $210",
        price_tashkent: "from $130",
        price_shakhrisabz: "from $150",
        price_fergana: "from $140",
        price_kokand: "from $135",
        price_termez: "from $190",

        city_samarkand_title: "Samarkand",
        city_samarkand_desc: "The city of Registan Square, Gur-e-Amir Mausoleum, and azure domes. A great center of Eastern civilization.",
        city_bukhara_title: "Bukhara",
        city_bukhara_desc: "Ancient streets, Lyabi-Hauz ensemble, and an authentic oriental atmosphere preserved through centuries.",
        city_khiva_title: "Khiva",
        city_khiva_desc: "An open-air museum. Kalta Minor minaret and the mysterious architecture of Itchan Kala.",
        city_tashkent_title: "Tashkent",
        city_tashkent_desc: "The vibrant capital of Uzbekistan where modern skyscrapers harmoniously meet ancient monuments.",
        city_shakhrisabz_title: "Shakhrisabz",
        city_shakhrisabz_desc: "The birthplace of great Amir Temur and the majestic portals of the Ak-Saray Palace.",
        city_fergana_title: "Fergana",
        city_fergana_desc: "The cradle of master craftsmen, Margilan silk weaving, and Rishtan blue ceramics.",
        city_kokand_title: "Kokand",
        city_kokand_desc: "A city of the magnificent Khudayar Khan Palace, old madrasas, and rich cultural heritage.",
        city_termez_title: "Termez",
        city_termez_desc: "The southern gateway of the country rich in ancient Buddhist monuments of Fayaztepa and Islamic shrines.",

        btn_details: "Details",
        btn_book: "Book",

        land_tag: "Historical Heritage",
        land_title: "Famous Landmarks",
        land_subtitle: "8 top architectural masterpieces of Uzbekistan.",

        l1_title: "Registan Square",
        l1_desc: "The heart of Samarkand — a world-famous ensemble of three madrasas: Ulugh Beg, Sher-Dor, and Tilya-Kori.",
        l2_title: "Shah-i-Zinda",
        l2_desc: "A magnificent necropolis in Samarkand adorned with stunning turquoise and blue glazed tiles.",
        l3_title: "Ark of Bukhara",
        l3_desc: "An ancient citadel of Bukhara emirs and the historic heart of the city.",
        l4_title: "Kalyan Minaret",
        l4_desc: "Built in 1127 by Arslan Khan, this 46.5-meter majestic symbol of Bukhara.",
        l5_title: "Itchan Kala",
        l5_desc: "The walled inner town of Khiva under UNESCO protection, featuring well-preserved medieval architecture.",
        l6_title: "Amir Timur Square",
        l6_desc: "The green center of Tashkent featuring a majestic monument to the great conqueror.",
        l7_title: "Chor Minor",
        l7_desc: "A unique historical monument in Bukhara featuring four turquoise domes.",
        l8_title: "Khast Imam Complex",
        l8_desc: "The spiritual center of Tashkent holding the original Quran of Caliph Uthman.",

        gal_tag: "Photo Gallery",
        gal_title: "Uzbekistan Travel Gallery",
        gal_subtitle: "Stunning landscapes and historical monuments of our country in frames.",

        g1_lbl: "Bibi-Khanym Mosque, Samarkand",
        g2_lbl: "Samanid Mausoleum, Bukhara",
        g3_lbl: "Islam Khoja Minaret, Khiva",
        g4_lbl: "Charvak Reservoir, Tashkent Region",
        g5_lbl: "Chorsu Bazaar, Tashkent",
        g6_lbl: "Ulugh Beg Madrasah, Samarkand",

        about_tag: "About Company",
        about_title: "Your Journey Will Be Unforgettable",
        about_desc: "UZBEKISTAN TRAVEL is a leading tour operator providing top-tier travel services for domestic and international guests. We offer comfortable hotels, fast transfers, expert guides, and rich cultural programs.",
        
        feat1_title: "Safe & Reliable",
        feat1_desc: "All travel packages are officially licensed and insured.",
        feat2_title: "24/7 Support",
        feat2_desc: "Our specialists are always in touch throughout your trip.",

        book_tag: "Online Booking",
        book_title: "Book Your Dream Trip Right Now",
        book_desc: "Fill out the form and our manager will contact you within 15 minutes to confirm all details.",

        form_name: "Full Name *",
        form_phone: "Phone Number *",
        form_city: "Where do you want to go? *",
        form_select_default: "-- Choose a city --",
        form_date: "Travel Date *",
        form_guests: "Number of Guests *",
        form_submit: "Submit Booking",

        ph_name: "Enter your name",
        ph_contact: "Email or phone number",
        ph_msg: "Your message...",

        contact_tag: "Contact Us",
        contact_title: "Get in Touch",
        contact_subtitle: "Have questions? Write or call us.",

        c_phone_title: "Phone",
        c_email_title: "Email",
        c_addr_title: "Address",
        c_addr_val: "107 Amir Temur Avenue, Tashkent",
        c_submit: "Send Message",

        footer_desc: "Your trusted organizer of unforgettable journeys into the heart of the Great Silk Road.",
        footer_links_title: "Quick Links",
        footer_cities_title: "Destinations",
        footer_social_title: "Social Media",
        footer_rights: "© 2026 UZBEKISTAN TRAVEL. All rights reserved.",

        modal_monuments: "Main Monuments:",
        modal_book_btn: "Book This Tour",
        success_title: "Reservation Confirmed!",
        success_desc: "Thank you! Our operator will contact you shortly.",
        modal_ok: "Got It"
    }
};

/* ==================== CITY DETAILS DATABASE ==================== */
const cityDetailsMap = {
    samarqand: {
        name: 'Samarqand',
        selectVal: 'Samarqand',
        price: '$180 dan (3 kun)',
        image: 'images/samarqand.jpg',
        desc: '2750 yildan ortiq tarixga ega Samarqand — Amir Temur saltanatining poytaxti va Buyuk Ipak Yo‘lining eng yirik madaniy markazi.',
        places: 'Registon maydoni, Go‘ri Amir maqbarasi, Shohi Zinda, Bibixonim masjidi, Ulug‘bek rasadxonasi.'
    },
    buxoro: {
        name: 'Buxoro',
        selectVal: 'Buxoro',
        price: '$170 dan (3 kun)',
        image: 'images/buxoro.jpg',
        desc: 'Buxoroyi Sharif — YUNESKO merosi ro‘yxatiga kiritilgan, 140 dan ortiq qadimiy me’moriy obidalarni o‘zida jamlagan ochiq osmon ostidagi muzey.',
        places: 'Poi Kalon majmuasi, Ark qal’asi, Labi Hovuz, Chor Minor, Ismoil Somoniy maqbarasi.'
    },
    xiva: {
        name: 'Xiva',
        selectVal: 'Xiva',
        price: '$210 dan (2 kun)',
        image: 'images/xiva.jpg',
        desc: 'Qadimiy Xorazm vohasining durdonasi. Baland paxsa devorlar bilan o‘ralgan Ichan Qal’a sizni o‘rta asrlar sharq ertagiga olib kiradi.',
        places: 'Ichan Qal’a, Kalta Minor minorasi, Tosh Hovli saroyi, Juma masjidi, Islom Xo‘ja minorasi.'
    },
    toshkent: {
        name: 'Toshkent',
        selectVal: 'Toshkent',
        price: '$130 dan (2 kun)',
        image: 'images/toshkent.jpg',
        desc: '2200 yillik tarix va zamonaviy megapolis ruhini birlashtirgan Markaziy Osiyoning eng yirik va yashil poytaxt shahri.',
        places: 'Hazrati Imom majmuasi, Amir Temur xiyoboni, Chorsu bozori, Toshkent teleminorasi, Tashkent City.'
    },
    shahrisabz: {
        name: 'Shahrisabz',
        selectVal: 'Shahrisabz',
        price: '$150 dan (1 kun)',
        image: 'images/shahrisabz.jpg',
        desc: 'Buyuk sarkarda Amir Temur tavallud topgan "Yashil shahar". Ulug‘vor Oqsaroy saroyi peshtoqlari bilan mashhur.',
        places: 'Oqsaroy saroyi, Dorut Tilovat majmuasi, Dorus Saodat majmuasi, Ko‘k Gumbaz masjidi.'
    },
    fargona: {
        name: 'Farg‘ona',
        selectVal: 'Fargona',
        price: '$140 dan (2 kun)',
        image: 'images/fargona.jpg',
        desc: 'O‘zbekistonning oltin vodiysi — Rishtonning mashhur moviy kulolchiligi va Marg‘ilonning tabiiy atlas-adras hunarmandchiligi vatani.',
        places: 'Rishton kulolchilik ustaxonalari, Marg‘ilon Yodgorlik fabrikasi, Ahmad al-Farg‘oniy bog‘i.'
    },
    qoqon: {
        name: 'Qo‘qon',
        selectVal: 'Qoqon',
        price: '$135 dan (1 kun)',
        image: 'images/qoqon.jpg',
        desc: 'XVIII–XIX asrlarda Qo‘qon xonligining poytaxti bo‘lgan qadimiy ilm-fan, she’riyat va me’morchilik shahri.',
        places: 'Xudoyorxon O‘rdasi, Jome masjidi, Norbo‘tabiy madrasasi, Modarixon daxmasi.'
    },
    termiz: {
        name: 'Termiz',
        selectVal: 'Termiz',
        price: '$190 dan (2 kun)',
        image: 'images/termiz.jpg',
        desc: 'Amudaryo bo‘yidagi qadimiy shahar — Kushon imperiyasi davriga oid noyob yodgorliklar va islomiy ziyoratgohlar maskani.',
        places: 'Fayoztepa va Qoratepa majmualari, Sulton Saodat majmuasi, Hakim at-Termiziy ziyoratgohi, Qirqqiz qal’asi.'
    }
};

/* ==================== FALLBACK IMAGE HANDLER ==================== */
function handleFallbackImg(imgEl, titleText) {
    imgEl.onerror = null;
    const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500">
        <rect width="800" height="500" fill="#0f4c81"/>
        <circle cx="400" cy="210" r="48" fill="none" stroke="#c5a059" stroke-width="3"/>
        <text x="400" y="305" font-family="Georgia, serif" font-size="28" font-weight="bold" fill="#ffffff" text-anchor="middle">${titleText}</text>
        <text x="400" y="340" font-family="sans-serif" font-size="14" letter-spacing="3" fill="#c5a059" text-anchor="middle">UZBEKISTAN TRAVEL</text>
    </svg>`;
    imgEl.src = 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
}

/* ==================== MAIN SCRIPT LOGIC ==================== */
document.addEventListener('DOMContentLoaded', () => {
    // 1. Theme State Initialization (Dark/Light Mode)
    const themeToggleBtn = document.getElementById('themeToggleBtn');
    const themeIcon = document.getElementById('themeIcon');
    const savedTheme = localStorage.getItem('uz_travel_theme') || 'light';

    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);

    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('uz_travel_theme', newTheme);
        updateThemeIcon(newTheme);
    });

    function updateThemeIcon(theme) {
        if (theme === 'dark') {
            themeIcon.className = 'fa-solid fa-sun';
        } else {
            themeIcon.className = 'fa-solid fa-moon';
        }
    }

    // 2. Language Switcher Initialization
    const langBtn = document.getElementById('langBtn');
    const langMenu = document.getElementById('langMenu');
    const currentLangLabel = document.getElementById('currentLangLabel');
    const savedLang = localStorage.getItem('uz_travel_lang') || 'uz';

    setLanguage(savedLang);

    langBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        langMenu.classList.toggle('show');
    });

    document.addEventListener('click', () => {
        langMenu.classList.remove('show');
    });

    document.querySelectorAll('.lang-option').forEach(option => {
        option.addEventListener('click', () => {
            const selectedLang = option.getAttribute('data-lang');
            setLanguage(selectedLang);
            langMenu.classList.remove('show');
        });
    });

    function setLanguage(lang) {
        localStorage.setItem('uz_travel_lang', lang);
        currentLangLabel.textContent = lang.toUpperCase();

        const dict = translations[lang];
        if (!dict) return;

        // Update all elements with data-i18n
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (dict[key]) {
                el.textContent = dict[key];
            }
        });

        // Update all placeholders with data-i18n-ph
        document.querySelectorAll('[data-i18n-ph]').forEach(el => {
            const key = el.getAttribute('data-i18n-ph');
            if (dict[key]) {
                el.setAttribute('placeholder', dict[key]);
            }
        });
    }

    // 3. Mobile Menu Toggle
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        });
    });

    // 4. City Details Modal & Booking Integration
    const bookingCitySelect = document.getElementById('cityName');
    const bookingSection = document.getElementById('booking');
    const cityDetailModal = document.getElementById('cityDetailModal');
    const closeCityDetailBtn = document.getElementById('closeCityDetailBtn');
    const detailBookNowBtn = document.getElementById('detailBookNowBtn');

    document.querySelectorAll('.btn-detail').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = btn.getAttribute('data-city-id');
            const info = cityDetailsMap[id];
            if (!info) return;

            const imgEl = document.getElementById('detailCityImg');
            imgEl.src = info.image;
            imgEl.alt = info.name;
            imgEl.onerror = () => handleFallbackImg(imgEl, info.name);

            document.getElementById('detailCityTitle').textContent = info.name;
            document.getElementById('detailCityPrice').textContent = info.price;
            document.getElementById('detailCityDesc').textContent = info.desc;
            document.getElementById('detailCityPlaces').textContent = info.places;

            detailBookNowBtn.onclick = () => {
                cityDetailModal.style.display = 'none';
                bookingCitySelect.value = info.selectVal;
                bookingSection.scrollIntoView({ behavior: 'smooth' });
            };

            cityDetailModal.style.display = 'flex';
        });
    });

    if (closeCityDetailBtn) {
        closeCityDetailBtn.addEventListener('click', () => {
            cityDetailModal.style.display = 'none';
        });
    }

    document.querySelectorAll('.btn-book-city').forEach(btn => {
        btn.addEventListener('click', () => {
            const cityVal = btn.getAttribute('data-city');
            if (bookingCitySelect) {
                bookingCitySelect.value = cityVal;
            }
            bookingSection.scrollIntoView({ behavior: 'smooth' });
        });
    });

    // 5. Booking Form Validation & Success Modal
    const bookingForm = document.getElementById('bookingForm');
    const successModal = document.getElementById('successModal');
    const closeModalBtn = document.getElementById('closeModalBtn');

    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const fullName = document.getElementById('fullName').value.trim();
            const phone = document.getElementById('phone').value.trim();
            const city = bookingCitySelect.value;
            const travelDate = document.getElementById('travelDate').value;
            const guests = document.getElementById('guestsCount').value;

            if (fullName.length < 3) {
                alert('Iltimos, ism va familiyangizni to‘liq kiriting!');
                return;
            }
            if (phone.length < 9) {
                alert('Iltimos, to‘g‘ri telefon raqamini kiriting!');
                return;
            }
            if (!city || !travelDate || guests < 1) {
                alert('Iltimos, barcha maydonlarni to‘ldiring!');
                return;
            }

            successModal.style.display = 'flex';
            bookingForm.reset();
        });
    }

    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', () => {
            successModal.style.display = 'none';
        });
    }

    // 6. Contact Form Validation
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const sender = document.getElementById('contactSenderName').value.trim();
            const contactInfo = document.getElementById('contactSenderInfo').value.trim();
            const msg = document.getElementById('contactSenderMsg').value.trim();

            if (!sender || !contactInfo || !msg) {
                alert('Iltimos, barcha maydonlarni to‘ldiring!');
                return;
            }

            successModal.style.display = 'flex';
            contactForm.reset();
        });
    }

    // 7. Gallery Lightbox
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxCaption = document.getElementById('lightboxCaption');
    const closeLightbox = document.querySelector('.close-lightbox');

    document.querySelectorAll('.gallery-item').forEach(item => {
        item.addEventListener('click', () => {
            const fullImgSrc = item.getAttribute('data-full');
            const captionText = item.getAttribute('data-caption') || '';
            lightboxImg.src = fullImgSrc;
            lightboxImg.onerror = () => handleFallbackImg(lightboxImg, captionText);
            lightboxCaption.textContent = captionText;
            lightbox.style.display = 'flex';
        });
    });

    if (closeLightbox) {
        closeLightbox.addEventListener('click', () => {
            lightbox.style.display = 'none';
        });
    }

    // Close Modals on Outside Click
    window.addEventListener('click', (e) => {
        if (e.target === successModal) successModal.style.display = 'none';
        if (e.target === cityDetailModal) cityDetailModal.style.display = 'none';
        if (e.target === lightbox) lightbox.style.display = 'none';
    });

    // 8. Min Date Constraint for Travel Date Input
    const travelDateInput = document.getElementById('travelDate');
    if (travelDateInput) {
        const today = new Date().toISOString().split('T')[0];
        travelDateInput.setAttribute('min', today);
    }
});