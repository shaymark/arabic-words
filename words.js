// אוצר מילים בסיסי בערבית - עברית
const VOCABULARY = {
  greetings: {
    name: 'ברכות והצגה',
    words: [
      { he: 'שלום', ar: 'مرحبا', arTranslit: 'marhaba' },
      { he: 'להתראות', ar: 'مع السلامة', arTranslit: 'ma\'a assalama' },
      { he: 'בוקר טוב', ar: 'صباح الخير', arTranslit: 'sabah al-khayr' },
      { he: 'ערב טוב', ar: 'مساء الخير', arTranslit: 'masa\' al-khayr' },
      { he: 'איך אתה?', ar: 'كيف حالك؟', arTranslit: 'kayf halak?' },
      { he: 'מה השעה?', ar: 'كم الساعة؟', arTranslit: 'kam as-sa\'a?' },
      { he: 'תודה', ar: 'شكراً', arTranslit: 'shukran' },
      { he: 'בבקשה', ar: 'عفواً', arTranslit: 'afwan' },
      { he: 'סליחה', ar: 'آسف', arTranslit: 'asif' },
      { he: 'כן', ar: 'نعم', arTranslit: 'na\'am' },
      { he: 'לא', ar: 'لا', arTranslit: 'la' },
      { he: 'בסדר', ar: 'تمام', arTranslit: 'tamam' },
      { he: 'אנא', ar: 'من فضلك', arTranslit: 'min fadlak' },
      { he: 'בהצלחה', ar: 'بالتوفيق', arTranslit: 'bil-tawfiq' },
      { he: 'בבקשה (פורמלי)', ar: 'تفضل', arTranslit: 'tafaddal' },
      { he: 'ברכה', ar: 'تهنئة', arTranslit: 'tahni\'a' },
      { he: 'לילה טוב', ar: 'تصبح على خير', arTranslit: 'tusbih ala khayr' }
    ]
  },
  numbers: {
    name: 'מספרים',
    words: [
      { he: 'אחד', ar: 'واحد', arTranslit: 'wahid' },
      { he: 'שתיים', ar: 'اثنان', arTranslit: 'ithnan' },
      { he: 'שלוש', ar: 'ثلاثة', arTranslit: 'thalatha' },
      { he: 'ארבע', ar: 'أربعة', arTranslit: 'arba\'a' },
      { he: 'חמש', ar: 'خمسة', arTranslit: 'khamsa' },
      { he: 'שש', ar: 'ستة', arTranslit: 'sitta' },
      { he: 'שבע', ar: 'سبعة', arTranslit: 'sab\'a' },
      { he: 'שמונה', ar: 'ثمانية', arTranslit: 'thamaniya' },
      { he: 'תשע', ar: 'تسعة', arTranslit: 'tis\'a' },
      { he: 'עשר', ar: 'عشرة', arTranslit: 'ashara' },
      { he: 'עשרים', ar: 'عشرون', arTranslit: 'ishrun' },
      { he: 'מאה', ar: 'مئة', arTranslit: 'mi\'a' },
      { he: 'אפס', ar: 'صفر', arTranslit: 'sifr' }
    ]
  },
  colors: {
    name: 'צבעים',
    words: [
      { he: 'אדום', ar: 'أحمر', arTranslit: 'ahmar' },
      { he: 'כחול', ar: 'أزرق', arTranslit: 'azraq' },
      { he: 'ירוק', ar: 'أخضر', arTranslit: 'akhdar' },
      { he: 'צהוב', ar: 'أصفر', arTranslit: 'asfar' },
      { he: 'לבן', ar: 'أبيض', arTranslit: 'abyad' },
      { he: 'שחור', ar: 'أسود', arTranslit: 'aswad' },
      { he: 'כתום', ar: 'برتقالي', arTranslit: 'burtuqali' },
      { he: 'ורוד', ar: 'وردي', arTranslit: 'wardi' },
      { he: 'סגול', ar: 'بنفسجي', arTranslit: 'banafsaji' },
      { he: 'אפור', ar: 'رمادي', arTranslit: 'ramadi' },
      { he: 'חום', ar: 'بني', arTranslit: 'bunni' },
      { he: 'תכלת', ar: 'أزرق فاتح', arTranslit: 'azraq fatih' }
    ]
  },
  family: {
    name: 'משפחה',
    words: [
      { he: 'אבא', ar: 'أب', arTranslit: 'ab' },
      { he: 'אמא', ar: 'أم', arTranslit: 'umm' },
      { he: 'אח', ar: 'أخ', arTranslit: 'akh' },
      { he: 'אחות', ar: 'أخت', arTranslit: 'ukht' },
      { he: 'בן', ar: 'ابن', arTranslit: 'ibn' },
      { he: 'בת', ar: 'ابنة', arTranslit: 'ibna' },
      { he: 'סבא', ar: 'جد', arTranslit: 'jadd' },
      { he: 'סבתא', ar: 'جدة', arTranslit: 'jadda' },
      { he: 'בעל', ar: 'زوج', arTranslit: 'zawj' },
      { he: 'אישה', ar: 'زوجة', arTranslit: 'zawja' },
      { he: 'דוד', ar: 'عم', arTranslit: 'amm' },
      { he: 'דודה', ar: 'عمة', arTranslit: 'amma' },
      { he: 'בן דוד', ar: 'ابن عم', arTranslit: 'ibn amm' },
      { he: 'תינוק', ar: 'رضيع', arTranslit: 'radhi\' ' },
      { he: 'ילד', ar: 'طفل', arTranslit: 'tifl' }
    ]
  },
  common: {
    name: 'מילים שימושיות',
    words: [
      { he: 'מים', ar: 'ماء', arTranslit: 'ma\'' },
      { he: 'לחם', ar: 'خبز', arTranslit: 'khubz' },
      { he: 'בית', ar: 'بيت', arTranslit: 'bayt' },
      { he: 'ספר', ar: 'كتاب', arTranslit: 'kitab' },
      { he: 'עפרון', ar: 'قلم', arTranslit: 'qalam' },
      { he: 'שולחן', ar: 'طاولة', arTranslit: 'tawla' },
      { he: 'כיסא', ar: 'كرسي', arTranslit: 'kursi' },
      { he: 'דלת', ar: 'باب', arTranslit: 'bab' },
      { he: 'חלון', ar: 'نافذة', arTranslit: 'nafidha' },
      { he: 'מפתח', ar: 'مفتاح', arTranslit: 'miftah' }
    ]
  },
  home: {
    name: 'בית וחפצים',
    words: [
      { he: 'בית', ar: 'بيت', arTranslit: 'bayt' },
      { he: 'חדר', ar: 'غرفة', arTranslit: 'ghurfa' },
      { he: 'מטבח', ar: 'مطبخ', arTranslit: 'matbakh' },
      { he: 'שירותים', ar: 'حمام', arTranslit: 'hammam' },
      { he: 'מיטה', ar: 'سرير', arTranslit: 'sirir' },
      { he: 'מקרר', ar: 'ثلاجة', arTranslit: 'thalaja' },
      { he: 'טלוויזיה', ar: 'تلفزيون', arTranslit: 'tilfizyun' },
      { he: 'טלפון', ar: 'هاتف', arTranslit: 'hatif' },
      { he: 'מחשב', ar: 'كمبيوتر', arTranslit: 'kumbiyutar' },
      { he: 'נורה', ar: 'لمبة', arTranslit: 'lamba' },
      { he: 'שעון', ar: 'ساعة', arTranslit: 'sa\'a' },
      { he: 'מראה', ar: 'مرآة', arTranslit: 'mir\'a' },
      { he: 'מגבת', ar: 'منشفة', arTranslit: 'minshafa' },
      { he: 'סבון', ar: 'صابون', arTranslit: 'sabun' }
    ]
  },
  food: {
    name: 'אוכל ומשקאות',
    words: [
      { he: 'מים', ar: 'ماء', arTranslit: 'ma\'' },
      { he: 'לחם', ar: 'خبز', arTranslit: 'khubz' },
      { he: 'חלב', ar: 'حليب', arTranslit: 'halib' },
      { he: 'בשר', ar: 'لحم', arTranslit: 'lahm' },
      { he: 'עוף', ar: 'دجاج', arTranslit: 'dajaj' },
      { he: 'אורז', ar: 'أرز', arTranslit: 'aruz' },
      { he: 'תפוח', ar: 'تفاح', arTranslit: 'tuffah' },
      { he: 'בננה', ar: 'موز', arTranslit: 'mawz' },
      { he: 'עגבניה', ar: 'طماطم', arTranslit: 'tamatem' },
      { he: 'מלפפון', ar: 'خيار', arTranslit: 'khiar' },
      { he: 'גבינה', ar: 'جبنة', arTranslit: 'jubna' },
      { he: 'ביצה', ar: 'بيضة', arTranslit: 'bayda' },
      { he: 'קפה', ar: 'قهوة', arTranslit: 'qahwa' },
      { he: 'תה', ar: 'شاي', arTranslit: 'shay' },
      { he: 'סוכר', ar: 'سكر', arTranslit: 'sukkar' },
      { he: 'מלח', ar: 'ملح', arTranslit: 'milh' },
      { he: 'שמן', ar: 'زيت', arTranslit: 'zayt' }
    ]
  },
  body: {
    name: 'גוף האדם',
    words: [
      { he: 'ראש', ar: 'رأس', arTranslit: 'ra\'s' },
      { he: 'עיניים', ar: 'عيون', arTranslit: 'uyun' },
      { he: 'אף', ar: 'أنف', arTranslit: 'anf' },
      { he: 'פה', ar: 'فم', arTranslit: 'fam' },
      { he: 'אוזן', ar: 'أذن', arTranslit: 'udhun' },
      { he: 'יד', ar: 'يد', arTranslit: 'yad' },
      { he: 'רגל', ar: 'قدم', arTranslit: 'qadam' },
      { he: 'לב', ar: 'قلب', arTranslit: 'qalb' },
      { he: 'שיער', ar: 'شعر', arTranslit: 'sha\'r' },
      { he: 'שיניים', ar: 'أسنان', arTranslit: 'asnan' },
      { he: 'גב', ar: 'ظهر', arTranslit: 'zahr' },
      { he: 'בטן', ar: 'بطن', arTranslit: 'batn' }
    ]
  },
  animals: {
    name: 'חיות',
    words: [
      { he: 'כלב', ar: 'كلب', arTranslit: 'kalb' },
      { he: 'חתול', ar: 'قطة', arTranslit: 'qitta' },
      { he: 'סוס', ar: 'حصان', arTranslit: 'hisan' },
      { he: 'פרה', ar: 'بقرة', arTranslit: 'baqara' },
      { he: 'ציפור', ar: 'طائر', arTranslit: 'ta\'ir' },
      { he: 'דג', ar: 'سمكة', arTranslit: 'samaka' },
      { he: 'חמור', ar: 'حمار', arTranslit: 'himar' },
      { he: 'תרנגולת', ar: 'دجاجة', arTranslit: 'dajaja' },
      { he: 'ארנב', ar: 'أرنب', arTranslit: 'arnab' },
      { he: 'נמלה', ar: 'نملة', arTranslit: 'namla' },
      { he: 'דבורה', ar: 'نحلة', arTranslit: 'nahla' }
    ]
  },
  verbs: {
    name: 'פעלים בסיסיים',
    words: [
      { he: 'ללכת', ar: 'مشي', arTranslit: 'mashi' },
      { he: 'לרוץ', ar: 'جرى', arTranslit: 'jara' },
      { he: 'לאכול', ar: 'أكل', arTranslit: 'akala' },
      { he: 'לשתות', ar: 'شرب', arTranslit: 'shariba' },
      { he: 'לישון', ar: 'نام', arTranslit: 'nama' },
      { he: 'לקרוא', ar: 'قرأ', arTranslit: 'qara\'a' },
      { he: 'לכתוב', ar: 'كتب', arTranslit: 'kataba' },
      { he: 'לדבר', ar: 'تكلم', arTranslit: 'takallama' },
      { he: 'לשמוע', ar: 'سمع', arTranslit: 'sami\'a' },
      { he: 'לראות', ar: 'شاف', arTranslit: 'shaf' },
      { he: 'לבוא', ar: 'جاء', arTranslit: 'ja\'a' },
      { he: 'ללמוד', ar: 'تعلّم', arTranslit: 'ta\'allama' }
    ]
  },
  time: {
    name: 'זמן ומזג אוויר',
    words: [
      { he: 'היום', ar: 'اليوم', arTranslit: 'al-yawm' },
      { he: 'מחר', ar: 'غداً', arTranslit: 'ghadan' },
      { he: 'אתמול', ar: 'أمس', arTranslit: 'ams' },
      { he: 'שעה', ar: 'ساعة', arTranslit: 'sa\'a' },
      { he: 'דקה', ar: 'دقيقة', arTranslit: 'daqiiqa' },
      { he: 'שבוע', ar: 'أسبوع', arTranslit: 'usbu\' ' },
      { he: 'חודש', ar: 'شهر', arTranslit: 'shahr' },
      { he: 'שנה', ar: 'سنة', arTranslit: 'sana' },
      { he: 'שמש', ar: 'شمس', arTranslit: 'shams' },
      { he: 'גשם', ar: 'مطر', arTranslit: 'matar' },
      { he: 'קר', ar: 'بارد', arTranslit: 'barid' },
      { he: 'חם', ar: 'حار', arTranslit: 'har' }
    ]
  },
  places: {
    name: 'מקומות',
    words: [
      { he: 'בית ספר', ar: 'مدرسة', arTranslit: 'madrasa' },
      { he: 'בית חולים', ar: 'مستشفى', arTranslit: 'mustashfa' },
      { he: 'חנות', ar: 'متجر', arTranslit: 'matajar' },
      { he: 'שוק', ar: 'سوق', arTranslit: 'suq' },
      { he: 'מסעדה', ar: 'مطعم', arTranslit: 'mat\'am' },
      { he: 'בנק', ar: 'بنك', arTranslit: 'bank' },
      { he: 'נמל תעופה', ar: 'مطار', arTranslit: 'matar' },
      { he: 'תחנה', ar: 'محطة', arTranslit: 'mahatta' },
      { he: 'רחוב', ar: 'شارع', arTranslit: 'shari\' ' },
      { he: 'עיר', ar: 'مدينة', arTranslit: 'madina' },
      { he: 'כפר', ar: 'قرية', arTranslit: 'qarya' },
      { he: 'ים', ar: 'بحر', arTranslit: 'bahr' }
    ]
  },
  adjectives: {
    name: 'תארים',
    words: [
      { he: 'גדול', ar: 'كبير', arTranslit: 'kabir' },
      { he: 'קטן', ar: 'صغير', arTranslit: 'saghir' },
      { he: 'יפה', ar: 'جميل', arTranslit: 'jamil' },
      { he: 'מכוער', ar: 'قبيح', arTranslit: 'qabih' },
      { he: 'טוב', ar: 'جيد', arTranslit: 'jayyid' },
      { he: 'רע', ar: 'سيء', arTranslit: 'sayyi\' ' },
      { he: 'חדש', ar: 'جديد', arTranslit: 'jadid' },
      { he: 'ישן', ar: 'قديم', arTranslit: 'qadim' },
      { he: 'נחמד', ar: 'حلو', arTranslit: 'hilu' },
      { he: 'מהיר', ar: 'سريع', arTranslit: 'sari\' ' },
      { he: 'איטי', ar: 'بطيء', arTranslit: 'bati\' ' },
      { he: 'קרוב', ar: 'قريب', arTranslit: 'qarib' },
      { he: 'רחוק', ar: 'بعيد', arTranslit: 'ba\'id' }
    ]
  },
  all: {
    name: 'הכל מעורב',
    words: [] // ימולא דינמית
  }
};

// מילוי קטגוריית "הכל" בכל המילים
(function() {
  const allWords = [];
  for (const [key, cat] of Object.entries(VOCABULARY)) {
    if (key !== 'all' && cat.words) {
      allWords.push(...cat.words);
    }
  }
  VOCABULARY.all.words = allWords;
})();
