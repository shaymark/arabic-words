// אוצר מילים בסיסי בערבית - עברית
const VOCABULARY = {
  greetings: {
    name: 'ברכות והצגה',
    words: [
      { he: 'שלום', ar: 'مرحبا', emoji: '👋' },
      { he: 'להתראות', ar: 'مع السلامة', emoji: '👋' },
      { he: 'בוקר טוב', ar: 'صباح الخير', emoji: '🌅' },
      { he: 'ערב טוב', ar: 'مساء الخير', emoji: '🌙' },
      { he: 'איך אתה?', ar: 'كيف حالك؟', emoji: '❓' },
      { he: 'מה השעה?', ar: 'كم الساعة؟', emoji: '🕐' },
      { he: 'תודה', ar: 'شكراً', emoji: '🙏' },
      { he: 'בבקשה', ar: 'عفواً', emoji: '🙏' },
      { he: 'סליחה', ar: 'آسف', emoji: '😔' },
      { he: 'כן', ar: 'نعم', emoji: '✅' },
      { he: 'לא', ar: 'لا', emoji: '❌' },
      { he: 'בסדר', ar: 'تمام', emoji: '👍' },
      { he: 'אנא', ar: 'من فضلك', emoji: '🙏' },
      { he: 'בהצלחה', ar: 'بالتوفيق', emoji: '🍀' },
      { he: 'בבקשה (פורמלי)', ar: 'تفضل', emoji: '🙏' },
      { he: 'ברכה', ar: 'تهنئة', emoji: '🎉' },
      { he: 'לילה טוב', ar: 'تصبح على خير', emoji: '🌙' }
    ]
  },
  numbers: {
    name: 'מספרים',
    words: [
      { he: 'אחד', ar: 'واحد', emoji: '1️⃣' },
      { he: 'שתיים', ar: 'اثنان', emoji: '2️⃣' },
      { he: 'שלוש', ar: 'ثلاثة', emoji: '3️⃣' },
      { he: 'ארבע', ar: 'أربعة', emoji: '4️⃣' },
      { he: 'חמש', ar: 'خمسة', emoji: '5️⃣' },
      { he: 'שש', ar: 'ستة', emoji: '6️⃣' },
      { he: 'שבע', ar: 'سبعة', emoji: '7️⃣' },
      { he: 'שמונה', ar: 'ثمانية', emoji: '8️⃣' },
      { he: 'תשע', ar: 'تسعة', emoji: '9️⃣' },
      { he: 'עשר', ar: 'عشرة', emoji: '🔟' },
      { he: 'עשרים', ar: 'عشرون', emoji: '2️⃣0️⃣' },
      { he: 'מאה', ar: 'مئة', emoji: '💯' },
      { he: 'אפס', ar: 'صفر', emoji: '0️⃣' }
    ]
  },
  colors: {
    name: 'צבעים',
    words: [
      { he: 'אדום', ar: 'أحمر', emoji: '🔴' },
      { he: 'כחול', ar: 'أزرق', emoji: '🔵' },
      { he: 'ירוק', ar: 'أخضر', emoji: '🟢' },
      { he: 'צהוב', ar: 'أصفر', emoji: '🟡' },
      { he: 'לבן', ar: 'أبيض', emoji: '⬜' },
      { he: 'שחור', ar: 'أسود', emoji: '⬛' },
      { he: 'כתום', ar: 'برتقالي', emoji: '🟠' },
      { he: 'ורוד', ar: 'وردي', emoji: '🌸' },
      { he: 'סגול', ar: 'بنفسجي', emoji: '🟣' },
      { he: 'אפור', ar: 'رمادي', emoji: '🔘' },
      { he: 'חום', ar: 'بني', emoji: '🟤' },
      { he: 'תכלת', ar: 'أزرق فاتح', emoji: '💙' }
    ]
  },
  family: {
    name: 'משפחה',
    words: [
      { he: 'אבא', ar: 'أب', emoji: '👨' },
      { he: 'אמא', ar: 'أم', emoji: '👩' },
      { he: 'אח', ar: 'أخ', emoji: '👦' },
      { he: 'אחות', ar: 'أخت', emoji: '👧' },
      { he: 'בן', ar: 'ابن', emoji: '👶' },
      { he: 'בת', ar: 'ابنة', emoji: '👧' },
      { he: 'סבא', ar: 'جد', emoji: '👴' },
      { he: 'סבתא', ar: 'جدة', emoji: '👵' },
      { he: 'בעל', ar: 'زوج', emoji: '💑' },
      { he: 'אישה', ar: 'زوجة', emoji: '👩' },
      { he: 'דוד', ar: 'عم', emoji: '👨' },
      { he: 'דודה', ar: 'عمة', emoji: '👩' },
      { he: 'בן דוד', ar: 'ابن عم', emoji: '👨‍👩‍👦' },
      { he: 'תינוק', ar: 'رضيع', emoji: '🍼' },
      { he: 'ילד', ar: 'طفل', emoji: '🧒' }
    ]
  },
  common: {
    name: 'מילים שימושיות',
    words: [
      { he: 'מים', ar: 'ماء', emoji: '💧' },
      { he: 'לחם', ar: 'خبز', emoji: '🍞' },
      { he: 'בית', ar: 'بيت', emoji: '🏠' },
      { he: 'ספר', ar: 'كتاب', emoji: '📖' },
      { he: 'עפרון', ar: 'قلم', emoji: '✏️' },
      { he: 'שולחן', ar: 'طاولة', emoji: '🪑' },
      { he: 'כיסא', ar: 'كرسي', emoji: '🪑' },
      { he: 'דלת', ar: 'باب', emoji: '🚪' },
      { he: 'חלון', ar: 'نافذة', emoji: '🪟' },
      { he: 'מפתח', ar: 'مفتاح', emoji: '🔑' }
    ]
  },
  home: {
    name: 'בית וחפצים',
    words: [
      { he: 'בית', ar: 'بيت', emoji: '🏠' },
      { he: 'חדר', ar: 'غرفة', emoji: '🚪' },
      { he: 'מטבח', ar: 'مطبخ', emoji: '🍳' },
      { he: 'שירותים', ar: 'حمام', emoji: '🚿' },
      { he: 'מיטה', ar: 'سرير', emoji: '🛏️' },
      { he: 'מקרר', ar: 'ثلاجة', emoji: '🧊' },
      { he: 'טלוויזיה', ar: 'تلفزيون', emoji: '📺' },
      { he: 'טלפון', ar: 'هاتف', emoji: '📱' },
      { he: 'מחשב', ar: 'كمبيوتر', emoji: '💻' },
      { he: 'נורה', ar: 'لمبة', emoji: '💡' },
      { he: 'שעון', ar: 'ساعة', emoji: '⏰' },
      { he: 'מראה', ar: 'مرآة', emoji: '🪞' },
      { he: 'מגבת', ar: 'منشفة', emoji: '🧻' },
      { he: 'סבון', ar: 'صابون', emoji: '🧼' }
    ]
  },
  food: {
    name: 'אוכל ומשקאות',
    words: [
      { he: 'מים', ar: 'ماء', emoji: '💧' },
      { he: 'לחם', ar: 'خبز', emoji: '🍞' },
      { he: 'חלב', ar: 'حليب', emoji: '🥛' },
      { he: 'בשר', ar: 'لحم', emoji: '🥩' },
      { he: 'עוף', ar: 'دجاج', emoji: '🍗' },
      { he: 'אורז', ar: 'أرز', emoji: '🍚' },
      { he: 'תפוח', ar: 'تفاح', emoji: '🍎' },
      { he: 'בננה', ar: 'موز', emoji: '🍌' },
      { he: 'עגבניה', ar: 'طماطم', emoji: '🍅' },
      { he: 'מלפפון', ar: 'خيار', emoji: '🥒' },
      { he: 'גבינה', ar: 'جبنة', emoji: '🧀' },
      { he: 'ביצה', ar: 'بيضة', emoji: '🥚' },
      { he: 'קפה', ar: 'قهوة', emoji: '☕' },
      { he: 'תה', ar: 'شاي', emoji: '🍵' },
      { he: 'סוכר', ar: 'سكر', emoji: '🧂' },
      { he: 'מלח', ar: 'ملح', emoji: '🧂' },
      { he: 'שמן', ar: 'زيت', emoji: '🫒' }
    ]
  },
  body: {
    name: 'גוף האדם',
    words: [
      { he: 'ראש', ar: 'رأس', emoji: '🧑' },
      { he: 'עיניים', ar: 'عيون', emoji: '👀' },
      { he: 'אף', ar: 'أنف', emoji: '👃' },
      { he: 'פה', ar: 'فم', emoji: '👄' },
      { he: 'אוזן', ar: 'أذن', emoji: '👂' },
      { he: 'יד', ar: 'يد', emoji: '✋' },
      { he: 'רגל', ar: 'قدم', emoji: '🦶' },
      { he: 'לב', ar: 'قلب', emoji: '❤️' },
      { he: 'שיער', ar: 'شعر', emoji: '💇' },
      { he: 'שיניים', ar: 'أسنان', emoji: '🦷' },
      { he: 'גב', ar: 'ظهر', emoji: '🙆' },
      { he: 'בטן', ar: 'بطن', emoji: '🙆' }
    ]
  },
  animals: {
    name: 'חיות',
    words: [
      { he: 'כלב', ar: 'كلب', emoji: '🐕' },
      { he: 'חתול', ar: 'قطة', emoji: '🐱' },
      { he: 'סוס', ar: 'حصان', emoji: '🐴' },
      { he: 'פרה', ar: 'بقرة', emoji: '🐄' },
      { he: 'ציפור', ar: 'طائر', emoji: '🐦' },
      { he: 'דג', ar: 'سمكة', emoji: '🐟' },
      { he: 'חמור', ar: 'حمار', emoji: '🫏' },
      { he: 'תרנגולת', ar: 'دجاجة', emoji: '🐔' },
      { he: 'ארנב', ar: 'أرنب', emoji: '🐰' },
      { he: 'נמלה', ar: 'نملة', emoji: '🐜' },
      { he: 'דבורה', ar: 'نحلة', emoji: '🐝' }
    ]
  },
  verbs: {
    name: 'פעלים בסיסיים',
    words: [
      { he: 'ללכת', ar: 'مشي', emoji: '🚶' },
      { he: 'לרוץ', ar: 'جرى', emoji: '🏃' },
      { he: 'לאכול', ar: 'أكل', emoji: '🍽️' },
      { he: 'לשתות', ar: 'شرب', emoji: '🥤' },
      { he: 'לישון', ar: 'نام', emoji: '😴' },
      { he: 'לקרוא', ar: 'قرأ', emoji: '📖' },
      { he: 'לכתוב', ar: 'كتب', emoji: '✍️' },
      { he: 'לדבר', ar: 'تكلم', emoji: '💬' },
      { he: 'לשמוע', ar: 'سمع', emoji: '👂' },
      { he: 'לראות', ar: 'شاف', emoji: '👀' },
      { he: 'לבוא', ar: 'جاء', emoji: '➡️' },
      { he: 'ללמוד', ar: 'تعلّم', emoji: '📚' }
    ]
  },
  time: {
    name: 'זמן ומזג אוויר',
    words: [
      { he: 'היום', ar: 'اليوم', emoji: '📅' },
      { he: 'מחר', ar: 'غداً', emoji: '⏭️' },
      { he: 'אתמול', ar: 'أمس', emoji: '⏪' },
      { he: 'שעה', ar: 'ساعة', emoji: '⏰' },
      { he: 'דקה', ar: 'دقيقة', emoji: '⏱️' },
      { he: 'שבוע', ar: 'أسبوع', emoji: '📆' },
      { he: 'חודש', ar: 'شهر', emoji: '📅' },
      { he: 'שנה', ar: 'سنة', emoji: '🗓️' },
      { he: 'שמש', ar: 'شمس', emoji: '☀️' },
      { he: 'גשם', ar: 'مطر', emoji: '🌧️' },
      { he: 'קר', ar: 'بارد', emoji: '🥶' },
      { he: 'חם', ar: 'حار', emoji: '🥵' }
    ]
  },
  places: {
    name: 'מקומות',
    words: [
      { he: 'בית ספר', ar: 'مدرسة', emoji: '🏫' },
      { he: 'בית חולים', ar: 'مستشفى', emoji: '🏥' },
      { he: 'חנות', ar: 'متجر', emoji: '🏪' },
      { he: 'שוק', ar: 'سوق', emoji: '🛒' },
      { he: 'מסעדה', ar: 'مطعم', emoji: '🍽️' },
      { he: 'בנק', ar: 'بنك', emoji: '🏦' },
      { he: 'נמל תעופה', ar: 'مطار', emoji: '✈️' },
      { he: 'תחנה', ar: 'محطة', emoji: '🚉' },
      { he: 'רחוב', ar: 'شارع', emoji: '🛣️' },
      { he: 'עיר', ar: 'مدينة', emoji: '🏙️' },
      { he: 'כפר', ar: 'قرية', emoji: '🏘️' },
      { he: 'ים', ar: 'بحر', emoji: '🌊' }
    ]
  },
  adjectives: {
    name: 'תארים',
    words: [
      { he: 'גדול', ar: 'كبير', emoji: '🔺' },
      { he: 'קטן', ar: 'صغير', emoji: '🔻' },
      { he: 'יפה', ar: 'جميل', emoji: '😊' },
      { he: 'מכוער', ar: 'قبيح', emoji: '😕' },
      { he: 'טוב', ar: 'جيد', emoji: '👍' },
      { he: 'רע', ar: 'سيء', emoji: '👎' },
      { he: 'חדש', ar: 'جديد', emoji: '✨' },
      { he: 'ישן', ar: 'قديم', emoji: '📜' },
      { he: 'נחמד', ar: 'حلو', emoji: '😋' },
      { he: 'מהיר', ar: 'سريع', emoji: '⚡' },
      { he: 'איטי', ar: 'بطيء', emoji: '🐢' },
      { he: 'קרוב', ar: 'قريب', emoji: '📍' },
      { he: 'רחוק', ar: 'بعيد', emoji: '🔭' }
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
