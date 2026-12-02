/* ==================== 30 TA TILNING BAZASI ==================== */
const languagesData = [
    {
        id: "uz", name: "O‘zbek tili", nativeName: "O‘zbekcha", flag: "🇺🇿", type: "latin", country: "O‘zbekiston",
        alphabetType: "Lotin & Kirill", lettersCount: "29 ta harf",
        alphabet: [
            { char: "Aa", name: "A", sound: "/a/", example: "Apple — Olma", translation: "Olma", img: "🍎" },
            { char: "Bb", name: "B", sound: "/b/", example: "Banana — Banan", translation: "Banan", img: "🍌" },
            { char: "Dd", name: "D", sound: "/d/", example: "Dog — It", translation: "It", img: "🐕" },
            { char: "Ee", name: "E", sound: "/e/", example: "Elephant — Fil", translation: "Fil", img: "🐘" },
            { char: "Ff", name: "F", sound: "/f/", example: "Fish — Baliq", translation: "Baliq", img: "🐟" },
            { char: "Gg", name: "G", sound: "/g/", example: "Grapes — Uzum", translation: "Uzum", img: "🍇" },
            { char: "Hh", name: "H", sound: "/h/", example: "House — Uy", translation: "Uy", img: "🏠" },
            { char: "Ii", name: "I", sound: "/i/", example: "Ice — Muz", translation: "Muz", img: "🧊" },
            { char: "Jj", name: "J", sound: "/dʒ/", example: "Jacket — Kurtka", translation: "Kurtka", img: "🧥" },
            { char: "Kk", name: "K", sound: "/k/", example: "King — Qirol", translation: "Qirol", img: "👑" },
            { char: "Ll", name: "L", sound: "/l/", example: "Lemon — Limon", translation: "Limon", img: "🍋" },
            { char: "Mm", name: "M", sound: "/m/", example: "Moon — Oy", translation: "Oy", img: "🌙" },
            { char: "Nn", name: "N", sound: "/n/", example: "Nut — Yong‘oq", translation: "Yong‘oq", img: "🥜" },
            { char: "Oo", name: "O", sound: "/o/", example: "Orange — Apelsin", translation: "Apelsin", img: "🍊" },
            { char: "Pp", name: "P", sound: "/p/", example: "Pen — Qalam", translation: "Qalam", img: "🖊️" },
            { char: "Qq", name: "Q", sound: "/q/", example: "Qovun — Melon", translation: "Qovun", img: "🍈" },
            { char: "Rr", name: "R", sound: "/r/", example: "Rose — Atirgul", translation: "Atirgul", img: "🌹" },
            { char: "Ss", name: "S", sound: "/s/", example: "Sun — Quyosh", translation: "Quyosh", img: "☀️" },
            { char: "Tt", name: "T", sound: "/t/", example: "Tree — Daraxt", translation: "Daraxt", img: "🌳" },
            { char: "Uu", name: "U", sound: "/u/", example: "Umbrella — Soyabon", translation: "Soyabon", img: "☂️" },
            { char: "Vv", name: "V", sound: "/v/", example: "Vase — Vaza", translation: "Vaza", img: "🏺" },
            { char: "Xx", name: "X", sound: "/x/", example: "Xat — Maktub", translation: "Maktub", img: "✉️" },
            { char: "Yy", name: "Y", sound: "/j/", example: "Yellow — Sariq", translation: "Sariq", img: "🟡" },
            { char: "Zz", name: "Z", sound: "/z/", example: "Zebra — Zebra", translation: "Zebra", img: "🦓" },
            { char: "O‘", name: "O‘", sound: "/o‘/", example: "O‘rik — Apricot", translation: "O‘rik", img: "🍑" },
            { char: "G‘", name: "G‘", sound: "/g‘/", example: "G‘isht — Brick", translation: "G‘isht", img: "🧱" },
            { char: "Sh", name: "Sh", sound: "/ʃ/", example: "Shashlik — Kebab", translation: "Shashlik", img: "🍢" },
            { char: "Ch", name: "Ch", sound: "/tʃ/", example: "Choy — Tea", translation: "Choy", img: "🍵" },
            { char: "Ng", name: "Ng", sound: "/ŋ/", example: "Sing — Kuylamoq", translation: "Kuylamoq", img: "🎤" }
        ],
        vocabulary: [
            { word: "Salom", translation: "Привет / Hello", example: "Assalomu alaykum!" },
            { word: "Rahmat", translation: "Спасибо / Thank you", example: "Katta rahmat!" },
            { word: "Ona", translation: "Мама / Mother", example: "Mening onam o‘qituvchi." },
            { word: "Non", translation: "Хлеб / Bread", example: "Issiq non sotib oldik." }
        ],
        phrases: [{ phrase: "Assalomu alaykum!", translation: "Здравствуйте! / Hello!" }],
        grammar: { title: "O‘zbek tili grammatikasiga kirish", content: "O‘zbek tili oltoy tillari oilasiga mansub bo‘lib, agglyutinativ tildir. So‘z tartibi asosan Ega + To‘ldiruvchi + Kesim (SOV)." }
    },
    {
        id: "en", name: "Ingliz tili", nativeName: "English", flag: "🇬🇧", type: "latin", country: "Buyuk Britaniya",
        alphabetType: "Lotin alifbosi", lettersCount: "26 ta harf",
        alphabet: [
            { char: "Aa", name: "A", sound: "/eɪ/", example: "Apple — Olma", translation: "Olma", img: "🍎" },
            { char: "Bb", name: "B", sound: "/biː/", example: "Ball — To‘p", translation: "To‘p", img: "⚽" },
            { char: "Cc", name: "C", sound: "/siː/", example: "Cat — Mushuk", translation: "Mushuk", img: "🐱" },
            { char: "Dd", name: "D", sound: "/diː/", example: "Dog — It", translation: "It", img: "🐕" }
        ],
        vocabulary: [{ word: "Hello", translation: "Salom", example: "Hello world!" }],
        phrases: [{ phrase: "Good morning!", translation: "Xayrli tong!" }],
        grammar: { title: "English Grammar Basics", content: "English uses SVO word order." }
    },
    {
        id: "ru", name: "Rus tili", nativeName: "Русский", flag: "🇷🇺", type: "cyrillic", country: "Rossiya",
        alphabetType: "Kirill alifbosi", lettersCount: "33 ta harf",
        alphabet: [
            { char: "Аа", name: "А", sound: "/a/", example: "Арбуз — Tarvuz", translation: "Tarvuz", img: "🍉" },
            { char: "Бб", name: "Б", sound: "/b/", example: "Банан — Banan", translation: "Banan", img: "🍌" }
        ],
        vocabulary: [{ word: "Здравствуйте", translation: "Salom", example: "Здравствуйте!" }],
        phrases: [{ phrase: "Как дела?", translation: "Ahvolingiz qanday?" }],
        grammar: { title: "Русская грамматика", content: "Три рода и шесть падежей." }
    },
    {
        id: "es", name: "Ispan tili", nativeName: "Español", flag: "🇪🇸", type: "latin", country: "Ispaniya", alphabetType: "Lotin", lettersCount: "27 ta", alphabet: [{ char: "Aa", name: "A", sound: "/a/", example: "Árbol", translation: "Daraxt", img: "🌳" }], vocabulary: [{ word: "Hola", translation: "Salom" }], phrases: [{ phrase: "Buenos días", translation: "Xayrli tong" }], grammar: { title: "Gramática", content: "Género y número." } },
    {
        id: "fr", name: "Fransuz tili", nativeName: "Français", flag: "🇫🇷", type: "latin", country: "Fransiya", alphabetType: "Lotin", lettersCount: "26 ta", alphabet: [{ char: "Aa", name: "A", sound: "/a/", example: "Avion", translation: "Samolyot", img: "✈️" }], vocabulary: [{ word: "Bonjour", translation: "Salom" }], phrases: [{ phrase: "Merci", translation: "Rahmat" }], grammar: { title: "Grammaire", content: "Genres des noms." } },
    { id: "de", name: "Nemis tili", nativeName: "Deutsch", flag: "🇩🇪", type: "latin", country: "Germaniya", alphabetType: "Lotin", lettersCount: "30 ta", alphabet: [{ char: "Aa", name: "A", sound: "/a/", example: "Apfel", translation: "Olma", img: "🍎" }], vocabulary: [{ word: "Hallo", translation: "Salom" }], phrases: [{ phrase: "Danke", translation: "Rahmat" }], grammar: { title: "Grammatik", content: "Großschreibung." } },
    { id: "pt", name: "Portugal tili", nativeName: "Português", flag: "🇵🇹", type: "latin", country: "Portugaliya", alphabetType: "Lotin", lettersCount: "26 ta", alphabet: [{ char: "Aa", name: "A", sound: "/a/", example: "Avião", translation: "Samolyot", img: "✈️" }], vocabulary: [{ word: "Olá", translation: "Salom" }], phrases: [{ phrase: "Obrigado", translation: "Rahmat" }], grammar: { title: "Gramática", content: "Verbos." } },
    { id: "it", name: "Italyan tili", nativeName: "Italiano", flag: "🇮🇹", type: "latin", country: "Italiya", alphabetType: "Lotin", lettersCount: "21 ta", alphabet: [{ char: "Aa", name: "A", sound: "/a/", example: "Albero", translation: "Daraxt", img: "🌳" }], vocabulary: [{ word: "Ciao", translation: "Salom" }], phrases: [{ phrase: "Grazie", translation: "Rahmat" }], grammar: { title: "Grammatica", content: "Articoli." } },
    { id: "tr", name: "Turk tili", nativeName: "Türkçe", flag: "🇹🇷", type: "latin", country: "Turkiya", alphabetType: "Lotin", lettersCount: "29 ta", alphabet: [{ char: "Aa", name: "A", sound: "/a/", example: "Araba", translation: "Mashina", img: "🚗" }], vocabulary: [{ word: "Merhaba", translation: "Salom" }], phrases: [{ phrase: "Teşekkürler", translation: "Rahmat" }], grammar: { title: "Dilbilgisi", content: "Sondan eklemeli." } },
    { id: "az", name: "Ozarbayjon tili", nativeName: "Azərbaycan dili", flag: "🇦🇿", type: "latin", country: "Ozarbayjon", alphabetType: "Lotin", lettersCount: "32 ta", alphabet: [{ char: "Aa", name: "A", sound: "/a/", example: "Alma", translation: "Olma", img: "🍎" }], vocabulary: [{ word: "Salam", translation: "Salom" }], phrases: [{ phrase: "Sağ olun", translation: "Rahmat" }], grammar: { title: "Qrammatika", content: "Agglutinativ." } },
    { id: "pl", name: "Polyak tili", nativeName: "Polski", flag: "🇵🇱", type: "latin", country: "Polsha", alphabetType: "Lotin", lettersCount: "32 ta", alphabet: [{ char: "Aa", name: "A", sound: "/a/", example: "Arbuz", translation: "Tarvuz", img: "🍉" }], vocabulary: [{ word: "Cześć", translation: "Salom" }], phrases: [{ phrase: "Dziękuję", translation: "Rahmat" }], grammar: { title: "Gramatyka", content: "Przypadki." } },
    { id: "uk", name: "Ukrain tili", nativeName: "Українська", flag: "🇺🇦", type: "cyrillic", country: "Ukraina", alphabetType: "Kirill", lettersCount: "33 ta", alphabet: [{ char: "Аа", name: "A", sound: "/a/", example: "Ananas", translation: "Ananas", img: "🍍" }], vocabulary: [{ word: "Привіт", translation: "Salom" }], phrases: [{ phrase: "Дякую", translation: "Rahmat" }], grammar: { title: "Граматика", content: "Відмінки." } },
    { id: "bg", name: "Bulg‘or tili", nativeName: "Български", flag: "🇧🇬", type: "cyrillic", country: "Bolgariya", alphabetType: "Kirill", lettersCount: "30 ta", alphabet: [{ char: "Аа", name: "A", sound: "/a/", example: "Автобус", translation: "Avtobus", img: "🚌" }], vocabulary: [{ word: "Здравейте", translation: "Salom" }], phrases: [{ phrase: "Благодаря", translation: "Rahmat" }], grammar: { title: "Граматика", content: "Членуване." } },
    { id: "el", name: "Yunon tili", nativeName: "Ελληνικά", flag: "🇬🇷", type: "latin", country: "Gretsiya", alphabetType: "Greek", lettersCount: "24 ta", alphabet: [{ char: "Αα", name: "Alpha", sound: "/a/", example: "Avgo", translation: "Tuxum", img: "🥚" }], vocabulary: [{ word: "Γεια σας", translation: "Salom" }], phrases: [{ phrase: "Ευχαριστώ", translation: "Rahmat" }], grammar: { title: "Γραμματική", content: "Πτώσεις." } },
    { id: "ar", name: "Arab tili", nativeName: "العربية", flag: "🇸🇦", type: "abjad", country: "Saudiya Arabistoni", alphabetType: "Arab abjadi", lettersCount: "28 ta", alphabet: [{ char: "أ", name: "Alif", sound: "/a/", example: "أسد", translation: "Arslon", img: "🦁" }], vocabulary: [{ word: "مرحباً", translation: "Salom" }], phrases: [{ phrase: "السلام عليكم", translation: "Assalomu alaykum" }], grammar: { title: "القواعد", content: "من اليمين إلى اليسار." } },
    { id: "fa", name: "Fors tili", nativeName: "فارسی", flag: "🇮🇷", type: "abjad", country: "Eron", alphabetType: "Perso-Arabic", lettersCount: "32 ta", alphabet: [{ char: "ا", name: "Alef", sound: "/a/", example: "سیب", translation: "Olma", img: "🍎" }], vocabulary: [{ word: "سلام", translation: "Salom" }], phrases: [{ phrase: "ممنون", translation: "Rahmat" }], grammar: { title: "دستور زبان", content: "راست به چپ." } },
    { id: "ur", name: "Urdu tili", nativeName: "اردو", flag: "🇵🇰", type: "abjad", country: "Pokiston", alphabetType: "Perso-Arabic", lettersCount: "38 ta", alphabet: [{ char: "ا", name: "Alif", sound: "/a/", example: "انار", translation: "Anor", img: "🍎" }], vocabulary: [{ word: "سلام", translation: "Salom" }], phrases: [{ phrase: "شکریہ", translation: "Rahmat" }], grammar: { title: "قواعد", content: "اردو قواعد." } },
    { id: "hi", name: "Hind tili", nativeName: "हिन्दी", flag: "🇮🇳", type: "asian", country: "Hindiston", alphabetType: "Devanagari", lettersCount: "46 ta", alphabet: [{ char: "अ", name: "A", sound: "/a/", example: "अनार", translation: "Anor", img: "🍎" }], vocabulary: [{ word: "नमस्ते", translation: "Namaste" }], phrases: [{ phrase: "धन्यवाद", translation: "Rahmat" }], grammar: { title: "व्याकरण", content: "देवनागरी लिपि." } },
    { id: "bn", name: "Bengal tili", nativeName: "বাংলা", flag: "🇧🇩", type: "asian", country: "Bangladesh", alphabetType: "Bengal", lettersCount: "50 ta", alphabet: [{ char: "অ", name: "O", sound: "/o/", example: "আম", translation: "Mango", img: "🥭" }], vocabulary: [{ word: "নমস্কার", translation: "Namaskar" }], phrases: [{ phrase: "ধন্যবাদ", translation: "Rahmat" }], grammar: { title: "ব্যাকরণ", content: "বাংলা লিপি." } },
    { id: "th", name: "Tay tili", nativeName: "ไทย", flag: "🇹🇭", type: "asian", country: "Tailand", alphabetType: "Thai", lettersCount: "44 ta undosh", alphabet: [{ char: "ก", name: "Ko Kai", sound: "/k/", example: "ไก่", translation: "Tovuq", img: "🐔" }], vocabulary: [{ word: "สวัสดี", translation: "Sawasdee" }], phrases: [{ phrase: "ขอบคุณ", translation: "Rahmat" }], grammar: { title: "ไวยากรณ์", content: "วรรณยุกต์." } },
    { id: "zh", name: "Xitoy tili", nativeName: "中文", flag: "🇨🇳", type: "asian", country: "Xitoy", alphabetType: "Logografik (Hanzi)", lettersCount: "Minglab", alphabet: [{ char: "你", name: "Nǐ", sound: "/ni/", example: "你好", translation: "Salom", img: "👋" }], vocabulary: [{ word: "你好", translation: "Salom" }], phrases: [{ phrase: "谢谢", translation: "Rahmat" }], grammar: { title: "中文语法", content: "汉字与拼音." } },
    { id: "ja", name: "Yapon tili", nativeName: "日本語", flag: "🇯🇵", type: "asian", country: "Yaponiya", alphabetType: "Hiragana/Katakana", lettersCount: "46 ta asosiy", alphabet: [{ char: "あ", name: "A", sound: "/a/", example: "雨", translation: "Yomg‘ir", img: "🌧️" }], vocabulary: [{ word: "こんにちは", translation: "Salom" }], phrases: [{ phrase: "ありがとう", translation: "Rahmat" }], grammar: { title: "日本語の文法", content: "SOV word order." } },
    { id: "ko", name: "Koreys tili", nativeName: "한국어", flag: "🇰🇷", type: "asian", country: "Janubiy Koreya", alphabetType: "Hangul", lettersCount: "24 ta", alphabet: [{ char: "ㄱ", name: "Giyeok", sound: "/g/", example: "고양이", translation: "Mushuk", img: "🐱" }], vocabulary: [{ word: "안녕하세요", translation: "Salom" }], phrases: [{ phrase: "감사합니다", translation: "Rahmat" }], grammar: { title: "한국어 문법", content: "한글 문자." } },
    { id: "he", name: "Ibroniy tili", nativeName: "עִבְרִית", flag: "🇮🇱", type: "abjad", country: "Isroil", alphabetType: "Hebrew Abjad", lettersCount: "22 ta", alphabet: [{ char: "א", name: "Alef", sound: "/ʔ/", example: "אריה", translation: "Sher", img: "🦁" }], vocabulary: [{ word: "שלום", translation: "Shalom" }], phrases: [{ phrase: "תודה", translation: "Rahmat" }], grammar: { title: "דקדוק", content: "מימין לשמאל." } },
    { id: "ka", name: "Gruzin tili", nativeName: "ქართული", flag: "🇬🇪", type: "asian", country: "Gruziya", alphabetType: "Mkhedruli", lettersCount: "33 ta", alphabet: [{ char: "ა", name: "An", sound: "/a/", example: "ადამიანი", translation: "Inson", img: "👤" }], vocabulary: [{ word: "გამარჯობა", translation: "Salom" }], phrases: [{ phrase: "მადლობა", translation: "Rahmat" }], grammar: { title: "ქართული გრამატიკა", content: "მხედრული." } },
    { id: "am", name: "Arman tili", nativeName: "Հայերեն", flag: "🇦🇲", type: "asian", country: "Armaniston", alphabetType: "Armenian Script", lettersCount: "39 ta", alphabet: [{ char: "Ա", name: "Ayb", sound: "/a/", example: "Արև", translation: "Quyosh", img: "☀️" }], vocabulary: [{ word: "Բև", translation: "Salom" }], phrases: [{ phrase: "Շնորհակալություն", translation: "Rahmat" }], grammar: { title: "Հայոց լեզու", content: "Մեսրոպ Մաշտոց." } },
    { id: "vi", name: "Vetnam tili", nativeName: "Tiếng Việt", flag: "🇻🇳", type: "latin", country: "Vetnam", alphabetType: "Lotin", lettersCount: "29 ta", alphabet: [{ char: "Aa", name: "A", sound: "/a/", example: "Áo", translation: "Ko‘ylak", img: "👕" }], vocabulary: [{ word: "Xin chào", translation: "Salom" }], phrases: [{ phrase: "Cảm ơn", translation: "Rahmat" }], grammar: { title: "Ngữ pháp", content: "Thanh điệu." } },
    { id: "id", name: "Indonez tili", nativeName: "Bahasa Indonesia", flag: "🇮🇩", type: "latin", country: "Indoneziya", alphabetType: "Lotin", lettersCount: "26 ta", alphabet: [{ char: "Aa", name: "A", sound: "/a/", example: "Apel", translation: "Olma", img: "🍎" }], vocabulary: [{ word: "Halo", translation: "Salom" }], phrases: [{ phrase: "Terima kasih", translation: "Rahmat" }], grammar: { title: "Tata Bahasa", content: "Bahasa Indonesia." } },
    { id: "ms", name: "Malay tili", nativeName: "Bahasa Melayu", flag: "🇲🇾", type: "latin", country: "Malayziya", alphabetType: "Lotin", lettersCount: "26 ta", alphabet: [{ char: "Aa", name: "A", sound: "/a/", example: "Api", translation: "Olov", img: "🔥" }], vocabulary: [{ word: "Helo", translation: "Salom" }], phrases: [{ phrase: "Terima kasih", translation: "Rahmat" }], grammar: { title: "Tatabahasa", content: "Bahasa Melayu." } },
    { id: "sw", name: "Suahili tili", nativeName: "Kiswahili", flag: "🇹🇿", type: "latin", country: "Tanzaniya", alphabetType: "Lotin", lettersCount: "26 ta", alphabet: [{ char: "Aa", name: "A", sound: "/a/", example: "Asali", translation: "Asal", img: "🍯" }], vocabulary: [{ word: "Jambo", translation: "Salom" }], phrases: [{ phrase: "Asante", translation: "Rahmat" }], grammar: { title: "Sarufi", content: "Ngeli za nomino." } }
];

/* ==================== UI TRANSLATIONS ==================== */
const siteTranslations = {
    uz: {
        nav_home: "Bosh sahifa", nav_languages: "Tillar", nav_countries: "Mamlakatlar", nav_alphabet: "Alifbo", nav_vocabulary: "So‘zlar", nav_writing: "Yozish", nav_quiz: "Test", nav_about: "Haqida",
        search_ph: "Til yoki harf qidirish...",
        hero_title: "Learn Every Letter. Discover Every Language.",
        hero_desc: "Dunyodagi eng mashhur 30 ta tilning alifbosi, talaffuzi, yozilishi va so‘zlarini professional darajada o‘rganing.",
        hero_btn_start: "Tillarni o‘rganish", hero_btn_quiz: "Testlarni sinash",
        stat_langs: "O‘rganish tillari", stat_letters: "Harflar va belgilar", stat_words: "Lug‘at va misollar",
        feat_title: "Mashhur Tillar", feat_subtitle: "Eng ko‘p o‘rganiladigan tillardan birini tanlang.",
        langs_page_title: "30 ta Jahon Tili", langs_page_subtitle: "O‘zingiz qiziqqan tilni tanlang.",
        filter_all: "Barchasi", filter_latin: "Lotin", filter_cyrillic: "Kirill", filter_asian: "Osiyo", filter_abjad: "Arab / Ibroniy",
        back_to_langs: "Tillarga qaytish",
        tab_alphabet: "Alifbo & Harflar", tab_vocabulary: "Lug‘at & So‘zlar", tab_phrases: "Salomlashish", tab_grammar: "Grammatika",
        alphabet_grid_title: "Alifbo Harflari va Belgilari", alphabet_hint: "Har bir harf ustiga bosib talaffuzini eshiting.",
        vocab_title: "Asosiy So‘zlar Lug‘ati", phrases_title: "Kundalik Iboralar", grammar_title: "Grammatika",
        countries_title: "Dunyo Mamlakatlari", countries_subtitle: "Rasmiy tillar va ma'lumotlar.",
        alphabets_title: "Jahon Alifbolari", alphabets_subtitle: "Yozuv tizimlarini solishtiring.",
        vocab_hub_title: "Xalqaro So‘zlar Markazi", vocab_hub_subtitle: "Barcha tillardagi so‘zlar bazasi.",
        writing_title: "Harf Yozishni O‘rganish (Canvas)", writing_subtitle: "Sichqoncha yoki barmoq bilan yozing.",
        sel_lang_write: "Til:", sel_letter_write: "Harf:", target_box_hint: "Namuna bo‘yicha yozing",
        toggle_guide: "Namuna", btn_clear: "Tozalash", btn_finish: "Tekshirish",
        quizzes_title: "Interaktiv Testlar", quizzes_subtitle: "Bilimingizni sinang.",
        quiz_1_title: "Harfni Topish", quiz_1_desc: "Talaffuz qilingan harfni toping.",
        quiz_2_title: "So‘zni Tarjima Qilish", quiz_2_desc: "So‘z ma'nosini toping.",
        btn_start_quiz: "Boshlash", exit_quiz: "Chiqish",
        fav_title: "Sevimlilar", fav_subtitle: "Saqlangan tillar.",
        about_title: "Platforma Haqida", about_subtitle: "WORLD ALPHABET haqida.",
        about_heading: "Dunyo tillarini harflardan boshlang!", about_text: "Ushbu platforma 30 ta eng mashhur tilda bilim olishingiz uchun yaratilgan.",
        footer_desc: "Dunyo tillarini harflardan boshlang! Barcha huquqlar himoyalangan © 2026.",
        footer_links: "Tezkor havolalar", footer_social: "Ijtimoiy tarmoqlar"
    },
    en: {
        nav_home: "Home", nav_languages: "Languages", nav_countries: "Countries", nav_alphabet: "Alphabet", nav_vocabulary: "Vocabulary", nav_writing: "Writing", nav_quiz: "Quiz", nav_about: "About",
        search_ph: "Search language or letter...",
        hero_title: "Learn Every Letter. Discover Every Language.",
        hero_desc: "Master the alphabet, pronunciation, and writing of 30 popular languages.",
        hero_btn_start: "Explore Languages", hero_btn_quiz: "Take Quiz",
        stat_langs: "Languages", stat_letters: "Letters & Symbols", stat_words: "Words & Examples",
        feat_title: "Featured Languages", feat_subtitle: "Choose a popular language and start learning.",
        langs_page_title: "30 World Languages", langs_page_subtitle: "Choose a language of interest.",
        filter_all: "All", filter_latin: "Latin", filter_cyrillic: "Cyrillic", filter_asian: "Asian", filter_abjad: "Arabic / Hebrew",
        back_to_langs: "Back to Languages",
        tab_alphabet: "Alphabet & Letters", tab_vocabulary: "Vocabulary", tab_phrases: "Phrases", tab_grammar: "Grammar",
        alphabet_grid_title: "Alphabet Letters", alphabet_hint: "Click any letter to hear pronunciation.",
        vocab_title: "Core Vocabulary", phrases_title: "Daily Phrases", grammar_title: "Grammar",
        countries_title: "World Countries", countries_subtitle: "Official languages.",
        alphabets_title: "World Alphabets", alphabets_subtitle: "Compare writing systems.",
        vocab_hub_title: "Vocabulary Hub", vocab_hub_subtitle: "Essential words database.",
        writing_title: "Letter Writing Practice", writing_subtitle: "Practice writing with canvas.",
        sel_lang_write: "Language:", sel_letter_write: "Letter:", target_box_hint: "Trace sample",
        toggle_guide: "Sample", btn_clear: "Clear", btn_finish: "Check",
        quizzes_title: "Interactive Quizzes", quizzes_subtitle: "Test your knowledge.",
        quiz_1_title: "Find the Letter", quiz_1_desc: "Identify letter pronunciation.",
        quiz_2_title: "Translate Word", quiz_2_desc: "Translate words.",
        btn_start_quiz: "Start", exit_quiz: "Exit",
        fav_title: "Favorites", fav_subtitle: "Saved languages.",
        about_title: "About Platform", about_subtitle: "About WORLD ALPHABET.",
        about_heading: "Start learning world languages from letters!", about_text: "This platform is built to help you learn 30 top languages.",
        footer_desc: "Start learning world languages from letters! All rights reserved © 2026.",
        footer_links: "Quick Links", footer_social: "Social Media"
    },
    ru: {
        nav_home: "Главная", nav_languages: "Языки", nav_countries: "Страны", nav_alphabet: "Алфавит", nav_vocabulary: "Слова", nav_writing: "Письмо", nav_quiz: "Тест", nav_about: "О нас",
        search_ph: "Поиск языка или буквы...",
        hero_title: "Learn Every Letter. Discover Every Language.",
        hero_desc: "Изучайте алфавит, произношение и письменность 30 популярных языков мира.",
        hero_btn_start: "Изучать языки", hero_btn_quiz: "Пройти тест",
        stat_langs: "Языков", stat_letters: "Букв и символов", stat_words: "Слов и примеров",
        feat_title: "Популярные языки", feat_subtitle: "Выберите язык и начните обучение.",
        langs_page_title: "30 мировых языков", langs_page_subtitle: "Выберите интересующий вас язык.",
        filter_all: "Все", filter_latin: "Латиница", filter_cyrillic: "Кириллица", filter_asian: "Азиатские", filter_abjad: "Арабский / Иврит",
        back_to_langs: "Назад к языкам",
        tab_alphabet: "Алфавит и буквы", tab_vocabulary: "Словарь", tab_phrases: "Фразы", tab_grammar: "Грамматика",
        alphabet_grid_title: "Буквы алфавита", alphabet_hint: "Нажмите на букву для прослушивания.",
        vocab_title: "Основной словарь", phrases_title: "Фразы", grammar_title: "Грамматика",
        countries_title: "Страны мира", countries_subtitle: "Официальные языки.",
        alphabets_title: "Мировые алфавиты", alphabets_subtitle: "Сравните системы письменностей.",
        vocab_hub_title: "Центр слов", vocab_hub_subtitle: "База слов.",
        writing_title: "Обучение письму", writing_subtitle: "Практикуйтесь в письме на холсте.",
        sel_lang_write: "Язык:", sel_letter_write: "Буква:", target_box_hint: "Пишите по образцу",
        toggle_guide: "Образец", btn_clear: "Очистить", btn_finish: "Проверить",
        quizzes_title: "Интерактивные тесты", quizzes_subtitle: "Проверьте знания.",
        quiz_1_title: "Найди букву", quiz_1_desc: "Определите букву на слух.",
        quiz_2_title: "Переведи слово", quiz_2_desc: "Переведите слова.",
        btn_start_quiz: "Начать", exit_quiz: "Выход",
        fav_title: "Избранное", fav_subtitle: "Сохраненные языки.",
        about_title: "О платформе", about_subtitle: "О WORLD ALPHABET.",
        about_heading: "Начните учить языки с букв!", about_text: "Платформа создана для изучения 30 языков.",
        footer_desc: "Начните учить языки с букв! Все права защищены © 2026.",
        footer_links: "Быстрые ссылки", footer_social: "Социальные сети"
    }
};

/* ==================== STATE ==================== */
let currentSiteLang = "uz";
let currentTheme = "light";
let favorites = { languages: JSON.parse(localStorage.getItem("wa_fav_langs")) || [] };
let activeLanguageId = "uz";

/* ==================== INITIALIZATION ==================== */
document.addEventListener("DOMContentLoaded", () => {
    const savedTheme = localStorage.getItem("wa_theme") || "light";
    setTheme(savedTheme);

    const savedSiteLang = localStorage.getItem("wa_site_lang") || "uz";
    document.getElementById("siteLangSelect").value = savedSiteLang;
    changeSiteLanguage(savedSiteLang);

    setupNavigation();
    setupThemeToggle();
    setupSiteLangChange();
    setupSearch();

    renderFeaturedLanguages();
    renderAllLanguages();
    renderCountries();
    renderAlphabetsComparison();
    renderHubVocabulary();
    setupWritingPad();

    document.getElementById("hamburger").addEventListener("click", () => {
        document.getElementById("navMenu").classList.toggle("active");
    });
});

/* ==================== NAVIGATION ==================== */
function setupNavigation() {
    document.querySelectorAll("[data-page]").forEach(link => {
        link.addEventListener("click", (e) => {
            e.preventDefault();
            switchPage(link.getAttribute("data-page"));
            document.getElementById("navMenu").classList.remove("active");
        });
    });

    document.querySelectorAll(".detail-tab-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            const target = btn.getAttribute("data-target");
            const parent = btn.closest(".container, .main-content");
            parent.querySelectorAll(".detail-tab-btn").forEach(b => b.classList.remove("active"));
            parent.querySelectorAll(".tab-pane").forEach(p => p.classList.remove("active"));
            btn.classList.add("active");
            document.getElementById(target).classList.add("active");
        });
    });
}

function switchPage(pageId) {
    document.querySelectorAll(".page-section").forEach(sec => sec.classList.remove("active"));
    const target = document.getElementById(`page-${pageId}`);
    if (target) {
        target.classList.add("active");
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    if (pageId === "favorites") renderFavorites();
}

/* ==================== THEME & LANG ==================== */
function setTheme(theme) {
    currentTheme = theme;
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("wa_theme", theme);
    document.getElementById("themeIcon").className = theme === "dark" ? "fa-solid fa-sun" : "fa-solid fa-moon";
}

function setupThemeToggle() {
    document.getElementById("themeToggleBtn").addEventListener("click", () => {
        setTheme(currentTheme === "light" ? "dark" : "light");
    });
}

function changeSiteLanguage(lang) {
    currentSiteLang = lang;
    localStorage.setItem("wa_site_lang", lang);
    const dict = siteTranslations[lang];
    if (!dict) return;

    document.querySelectorAll("[data-i18n]").forEach(el => {
        const key = el.getAttribute("data-i18n");
        if (dict[key]) el.textContent = dict[key];
    });

    document.querySelectorAll("[data-i18n-ph]").forEach(el => {
        const key = el.getAttribute("data-i18n-ph");
        if (dict[key]) el.setAttribute("placeholder", dict[key]);
    });
}

function setupSiteLangChange() {
    document.getElementById("siteLangSelect").addEventListener("change", (e) => {
        changeSiteLanguage(e.target.value);
    });
}

/* ==================== RENDER LANGUAGES ==================== */
function renderFeaturedLanguages() {
    const grid = document.getElementById("featuredLanguagesGrid");
    grid.innerHTML = "";
    languagesData.slice(0, 8).forEach(lang => grid.appendChild(createLanguageCard(lang)));
}

function renderAllLanguages(filter = "all") {
    const grid = document.getElementById("allLanguagesGrid");
    grid.innerHTML = "";
    let filtered = filter === "all" ? languagesData : languagesData.filter(l => l.type === filter);
    filtered.forEach(lang => grid.appendChild(createLanguageCard(lang)));
}

document.addEventListener("click", (e) => {
    if (e.target.classList.contains("filter-chip")) {
        document.querySelectorAll(".filter-chip").forEach(c => c.classList.remove("active"));
        e.target.classList.add("active");
        renderAllLanguages(e.target.getAttribute("data-filter"));
    }
});

function createLanguageCard(lang) {
    const card = document.createElement("div");
    card.className = "language-card";
    const isFav = favorites.languages.includes(lang.id);

    card.innerHTML = `
        <div class="lang-card-top">
            <span class="lang-flag">${lang.flag}</span>
            <button class="fav-btn ${isFav ? 'active' : ''}" onclick="toggleFavLang('${lang.id}', event)">
                <i class="fa-solid fa-star"></i>
            </button>
        </div>
        <div class="lang-info">
            <h3>${lang.name}</h3>
            <div class="native-name">${lang.nativeName}</div>
            <div class="lang-meta">
                <span><i class="fa-solid fa-location-dot"></i> ${lang.country}</span>
                <span><i class="fa-solid fa-font"></i> ${lang.alphabetType} (${lang.lettersCount})</span>
            </div>
        </div>
        <button class="btn btn-outline btn-sm w-100" onclick="openLanguageDetail('${lang.id}')">O‘rganish</button>
    `;
    return card;
}

function toggleFavLang(langId, event) {
    event.stopPropagation();
    const idx = favorites.languages.indexOf(langId);
    if (idx > -1) favorites.languages.splice(idx, 1);
    else favorites.languages.push(langId);
    localStorage.setItem("wa_fav_langs", JSON.stringify(favorites.languages));
    renderFeaturedLanguages();
    renderAllLanguages();
    if (document.getElementById("page-favorites").classList.contains("active")) renderFavorites();
}

/* ==================== DETAIL VIEW ==================== */
function openLanguageDetail(langId) {
    activeLanguageId = langId;
    const lang = languagesData.find(l => l.id === langId);
    if (!lang) return;

    document.getElementById("langDetailHeader").innerHTML = `
        <div class="detail-flag-lg">${lang.flag}</div>
        <div class="detail-title-area">
            <h1>${lang.name} (${lang.nativeName})</h1>
            <p>${lang.country} • ${lang.alphabetType} • ${lang.lettersCount}</p>
        </div>
    `;

    const alphGrid = document.getElementById("langAlphabetGrid");
    alphGrid.innerHTML = "";
    lang.alphabet.forEach(item => {
        const lCard = document.createElement("div");
        lCard.className = "letter-card";
        lCard.innerHTML = `<div class="letter-main">${item.char}</div><div class="letter-sub">${item.sound}</div>`;
        lCard.addEventListener("click", () => showLetterModal(item, lang));
        alphGrid.appendChild(lCard);
    });

    const vocabGrid = document.getElementById("langVocabularyGrid");
    vocabGrid.innerHTML = "";
    lang.vocabulary.forEach(v => {
        const card = document.createElement("div");
        card.className = "vocab-card";
        card.innerHTML = `<div class="vocab-word">${v.word}</div><div class="vocab-meaning">${v.translation}</div><small>${v.example}</small>`;
        vocabGrid.appendChild(card);
    });

    const phrasesList = document.getElementById("langPhrasesList");
    phrasesList.innerHTML = "";
    lang.phrases.forEach(p => {
        const item = document.createElement("div");
        item.className = "phrase-item";
        item.innerHTML = `<div><strong>${p.phrase}</strong><br><small>${p.translation}</small></div><button class="btn btn-outline btn-sm" onclick="speakText('${p.phrase}', '${lang.id}')"><i class="fa-solid fa-volume-high"></i></button>`;
        phrasesList.appendChild(item);
    });

    document.getElementById("langGrammarContent").innerHTML = `<h4>${lang.grammar.title}</h4><p>${lang.grammar.content}</p>`;
    switchPage("language-detail");
}

/* ==================== SPEECH API & MODAL ==================== */
function showLetterModal(item, lang) {
    const modal = document.getElementById("letterModal");
    document.getElementById("letterModalBody").innerHTML = `
        <div class="modal-letter-huge">${item.char}</div>
        <h3>Nom: ${item.name || item.char}</h3>
        <p>Talaffuzi: <strong>${item.sound}</strong></p>
        <div class="my-3"><span style="font-size: 2rem;">${item.img}</span><p><strong>Misol:</strong> ${item.example}</p></div>
        <button class="btn btn-primary mt-3" onclick="speakText('${item.char}', '${lang.id}')"><i class="fa-solid fa-volume-high"></i> Eshitish</button>
    `;
    modal.classList.add("active");
    document.getElementById("closeLetterModal").onclick = () => modal.classList.remove("active");
    modal.onclick = (e) => { if (e.target === modal) modal.classList.remove("active"); };
}

function speakText(text, langCode) {
    if (!('speechSynthesis' in window)) {
        alert("Ovozli sintez qo‘llab-quvvatlanmaydi.");
        return;
    }
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = langCode === "uz" ? "uz-UZ" : langCode === "en" ? "en-US" : langCode === "ru" ? "ru-RU" : langCode;
    window.speechSynthesis.speak(utterance);
}

/* ==================== COUNTRIES & COMPARISON ==================== */
function renderCountries() {
    const grid = document.getElementById("countriesGrid");
    grid.innerHTML = "";
    languagesData.forEach(lang => {
        const card = document.createElement("div");
        card.className = "country-card";
        card.innerHTML = `
            <div class="country-header"><span class="country-flag">${lang.flag}</span><div><h3>${lang.country}</h3><small>${lang.name}</small></div></div>
            <p><strong>Til:</strong> ${lang.name} (${lang.alphabetType})</p>
            <button class="btn btn-outline btn-sm w-100 mt-3" onclick="openLanguageDetail('${lang.id}')">O‘rganish</button>
        `;
        grid.appendChild(card);
    });
}

function renderAlphabetsComparison() {
    document.getElementById("alphabetsComparisonContainer").innerHTML = `
        <div class="comparison-card"><h3>Lotin Alifbosi</h3><p>Ingliz, o‘zbek, turk, fransuz va boshqalar.</p></div>
        <div class="comparison-card"><h3>Kirill Alifbosi</h3><p>Rus, ukrain, bulg‘or tillari.</p></div>
        <div class="comparison-card"><h3>Arab Abjadi</h3><p>Arab, fors, urdu tillari (o‘ngdan chapga).</p></div>
        <div class="comparison-card"><h3>Osiyo Logograflari</h3><p>Xitoy va yapon ierogliflari.</p></div>
    `;
}

/* ==================== VOCABULARY HUB ==================== */
function renderHubVocabulary() {
    const langSelect = document.getElementById("hubLangSelect");
    langSelect.innerHTML = "";
    languagesData.forEach(l => {
        const opt = document.createElement("option");
        opt.value = l.id;
        opt.textContent = `${l.flag} ${l.name}`;
        langSelect.appendChild(opt);
    });
    langSelect.addEventListener("change", updateHubGrid);
    document.getElementById("hubSearchInput").addEventListener("input", updateHubGrid);
    updateHubGrid();
}

function updateHubGrid() {
    const langId = document.getElementById("hubLangSelect").value || "uz";
    const query = document.getElementById("hubSearchInput").value.toLowerCase();
    const lang = languagesData.find(l => l.id === langId);
    const grid = document.getElementById("hubVocabularyGrid");
    grid.innerHTML = "";
    if (!lang) return;
    lang.vocabulary.filter(v => v.word.toLowerCase().includes(query) || v.translation.toLowerCase().includes(query)).forEach(v => {
        const card = document.createElement("div");
        card.className = "vocab-card";
        card.innerHTML = `<div class="vocab-word">${v.word}</div><div class="vocab-meaning">${v.translation}</div>`;
        grid.appendChild(card);
    });
}

/* ==================== WRITING PAD ==================== */
function setupWritingPad() {
    const langSel = document.getElementById("writeLangSelect");
    const letterSel = document.getElementById("writeLetterSelect");
    langSel.innerHTML = "";
    languagesData.forEach(l => {
        const opt = document.createElement("option");
        opt.value = l.id;
        opt.textContent = `${l.flag} ${l.name}`;
        langSel.appendChild(opt);
    });

    langSel.addEventListener("change", populateWritingLetters);
    letterSel.addEventListener("change", updateTargetLetterDisplay);
    populateWritingLetters();

    const canvas = document.getElementById("writingCanvas");
    const ctx = canvas.getContext("2d");
    let isDrawing = false;

    canvas.addEventListener("mousedown", (e) => { isDrawing = true; ctx.beginPath(); const rect = canvas.getBoundingClientRect(); ctx.moveTo(e.clientX - rect.left, e.clientY - rect.top); });
    canvas.addEventListener("mousemove", (e) => { if (!isDrawing) return; const rect = canvas.getBoundingClientRect(); ctx.lineTo(e.clientX - rect.left, e.clientY - rect.top); ctx.strokeStyle = currentTheme === "dark" ? "#f8fafc" : "#1e293b"; ctx.lineWidth = 8; ctx.lineCap = "round"; ctx.stroke(); });
    canvas.addEventListener("mouseup", () => isDrawing = false);

    document.getElementById("clearCanvasBtn").addEventListener("click", () => ctx.clearRect(0, 0, canvas.width, canvas.height));
    document.getElementById("checkWritingBtn").addEventListener("click", () => alert("Ajoyib! Mashq bajarildi."));
}

function populateWritingLetters() {
    const lang = languagesData.find(l => l.id === document.getElementById("writeLangSelect").value);
    const letterSel = document.getElementById("writeLetterSelect");
    letterSel.innerHTML = "";
    if (!lang) return;
    lang.alphabet.forEach(item => {
        const opt = document.createElement("option");
        opt.value = item.char;
        opt.textContent = `${item.char} (${item.sound})`;
        letterSel.appendChild(opt);
    });
    updateTargetLetterDisplay();
}

function updateTargetLetterDisplay() {
    const char = document.getElementById("writeLetterSelect").value || "A";
    document.getElementById("targetLetterBox").textContent = char;
    document.getElementById("canvasGuideOverlay").textContent = char;
}

/* ==================== QUIZZES ==================== */
let quizScore = 0;
let quizIndex = 0;
let quizQuestions = [];

function startQuiz(type) {
    quizScore = 0;
    quizIndex = 0;
    document.getElementById("quizHub").style.display = "none";
    document.getElementById("activeQuizContainer").style.display = "block";

    quizQuestions = [];
    const lang = languagesData[Math.floor(Math.random() * languagesData.length)];
    for (let i = 0; i < 5; i++) {
        const letter = lang.alphabet[Math.floor(Math.random() * lang.alphabet.length)];
        let options = [letter.char];
        while (options.length < 4) {
            const rand = languagesData[Math.floor(Math.random() * languagesData.length)].alphabet[0];
            if (!options.includes(rand.char)) options.push(rand.char);
        }
        options.sort(() => Math.random() - 0.5);
        quizQuestions.push({ question: `${lang.name} alifbosidan quyidagi talaffuzga ega harfni toping: <strong>${letter.sound}</strong>`, correct: letter.char, options });
    }
    renderQuizQuestion();
}

function renderQuizQuestion() {
    if (quizIndex >= quizQuestions.length) {
        document.getElementById("quizBodyCard").innerHTML = `<div class="text-center py-4"><h2>Test Yakunlandi! 🎉</h2><p class="mt-3">Natija: <strong>${quizScore} / ${quizQuestions.length}</strong></p><button class="btn btn-primary mt-4" onclick="exitQuiz()">Qaytish</button></div>`;
        return;
    }
    const q = quizQuestions[quizIndex];
    document.getElementById("quizScoreDisplay").textContent = `Ball: ${quizScore}`;
    document.getElementById("quizProgressDisplay").textContent = `Savol: ${quizIndex + 1}/${quizQuestions.length}`;

    document.getElementById("quizBodyCard").innerHTML = `
        <div class="quiz-question-box">
            <h3>${q.question}</h3>
            <div class="quiz-options-grid mt-4">
                ${q.options.map(opt => `<button class="quiz-option-btn" onclick="checkQuizAnswer('${opt}', '${q.correct}')">${opt}</button>`).join('')}
            </div>
        </div>
    `;
}

function checkQuizAnswer(selected, correct) {
    document.querySelectorAll(".quiz-option-btn").forEach(btn => {
        if (btn.textContent === correct) btn.classList.add("correct");
        if (btn.textContent === selected && selected !== correct) btn.classList.add("wrong");
        btn.disabled = true;
    });
    if (selected === correct) quizScore++;
    setTimeout(() => { quizIndex++; renderQuizQuestion(); }, 1200);
}

function exitQuiz() {
    document.getElementById("activeQuizContainer").style.display = "none";
    document.getElementById("quizHub").style.display = "grid";
}

/* ==================== FAVORITES & SEARCH ==================== */
function renderFavorites() {
    const grid = document.getElementById("favoriteLanguagesGrid");
    grid.innerHTML = "";
    const favLangs = languagesData.filter(l => favorites.languages.includes(l.id));
    if (favLangs.length === 0) grid.innerHTML = `<p class="text-muted">Hozircha sevimli tillar yo‘q.</p>`;
    else favLangs.forEach(l => grid.appendChild(createLanguageCard(l)));
}

function setupSearch() {
    document.getElementById("globalSearchInput").addEventListener("input", (e) => {
        const query = e.target.value.toLowerCase().trim();
        if (!query) return;
        const found = languagesData.find(l => l.name.toLowerCase().includes(query) || l.nativeName.toLowerCase().includes(query));
        if (found) { openLanguageDetail(found.id); e.target.value = ""; }
    });
}