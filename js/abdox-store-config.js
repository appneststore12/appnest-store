/* ============================================================
   إعدادات متجر AppNest Store
   كل حاجة في المتجر بتتظبط من الملف ده: الأرقام، الأسعار، العرض،
   الحزمة، خدمات البناء وأسعارها، ولينكات السوشيال.

   طريقة التعديل من الموبايل:
   1) افتح js/abdox-store-config.js على جيت هاب
   2) اضغط علامة القلم (Edit)
   3) غيّر الرقم اللي بعد النقطتين وبس
   4) اضغط Commit changes

   مهم: سيب علامات التنصيص " " والأقواس { } زي ما هي.
   ولو حصل غلط، تقدر ترجع للنسخة القديمة من History.
   ============================================================ */

window.ABDOX_STORE = {

  /* ===== المجاني لفترة محدودة =====
     on: true  = كل التطبيقات والألعاب مجانية: بيختفي السعر وزر الطلب ويظهر زر «تحميل مجاني» وزر المشاركة
     on: false = يرجع المتجر بالأسعار وزر واتساب زي الأول
     until: اكتب تاريخ نهاية العرض لو عايز يظهر (مثال: "10 ديسمبر")، أو سيبها فاضية
     الملفات: كل منتج ليه مسار الملف تحت downloads/ ، والصفحة بتاعته p/اسم-المنتج.html */
  free: {
    on: true,
    badge: "مجاني",
    title: "كل الألعاب والتطبيقات مجانية لفترة محدودة",
    note: "حمّل أي حاجة من غير دفع ولا واتساب، وابعت اللينك لصحابك بزر المشاركة.",
    until: ""
  },

  /* صور الأيقونات: حط الصورة في assets/icons/ باسم المنتج بالظبط، مثال assets/icons/chess.png
     (أو .webp). لو مفيش أيقونة بيتعرض الغلاف عادي. */
  iconExt: "webp",

  files: {
      "sikka": {
          "android": "downloads/sikka-misr-v4.apk",
          "windows": "downloads/Sikka-Misr-Windows-v4.zip"
      },
      "dos": {
          "android": "downloads/Dos-Ya-Moallem-v1.0.apk"
      },
      "chess": {
          "android": "downloads/AppNest-Chess-v1.0.apk",
          "windows": "downloads/AppNest-Games-Offline-Windows-v1.0.zip"
      },
      "domino": {
          "android": "downloads/AppNest-Domino-v1.0.apk",
          "windows": "downloads/AppNest-Games-Offline-Windows-v1.0.zip"
      },
      "xo": {
          "android": "downloads/AppNest-XO-v1.0.apk",
          "windows": "downloads/AppNest-Games-Offline-Windows-v1.0.zip"
      },
      "danger-city": {
          "android": "downloads/DANGER-CITY-v1.1.0.apk",
          "windows": "downloads/DANGER-CITY-Windows-v1.1.0.zip"
      },
      "sbaq-alsohab": {},
      "warsha": {},
      "callx": {
          "android": "downloads/CALLX-v1.6.2.apk"
      },
      "callx-launcher": {
          "android": "downloads/CALLX-Launcher-v0.4.0.apk"
      },
      "callx-lock": {
          "android": "downloads/CALLX-Lock-v0.1.apk"
      },
      "linkx": {
          "android": "downloads/LinkX-v1.0.apk",
          "windows": "downloads/LinkX-Windows.zip"
      },
      "lifeos": {
          "android": "downloads/LIFE-OS.html"
      },
      "khazna": {
          "android": "downloads/Khazna-Vault-v1.0.apk"
      },
      "controlx": {
          "android": "downloads/ControlX-v2.0.apk"
      },
      "velox": {
          "android": "downloads/VELOX-Speed-Pro-v1.0.3.apk"
      },
      "zenolife": {
          "android": "downloads/ZENO-LIFE-phase1.apk"
      },
      "teacherfinance": {
          "android": "downloads/AppNest-Teacher-Finance-v1.0.apk"
      },
      "fixora": {
          "windows": "downloads/FIXORA-v0.2.0-windows-x64.zip"
      }
  },


  /* رقم الواتساب اللي بيستقبل الطلبات — بصيغة دولية، بدون + وبدون 00 */
  whatsappOrder: "201505299711",

  /* رقم إنستاباي / فودافون كاش اللي المشتري بيحوّل عليه */
  payNumber: "",

  /* العملة اللي بتظهر جنب السعر */
  currency: "ج.م",

  /* العرض:
     on: true  = العرض شغال، السعر اللي بيتدفع هو sale والسعر القديم list مشطوب
     on: false = العرض مقفول، السعر اللي بيتدفع هو list ومفيش خصم */
  offer: {
    on: true,
    badge: "خصم 50%",
    title: "عرض 50% على كل الألعاب والتطبيقات",
    note: "الأسعار اللي تحت هي أسعار العرض. العرض ساري حاليًا، والسعر اللي على الكارت هو اللي بتدفعه."
  },

  /* الحزمة الكاملة — on: false تخفيها من الصفحة خالص */
  bundle: {
    on: true,
    name: "الحزمة الكاملة",
    list: 500,
    sale: 250
  },

  /* خدمات البناء (مواقع، متاجر، تطبيقات، ألعاب)
     مفيش أسعار هنا خالص — السعر بيتفق عليه على واتساب مع كل عميل.
     on: false تقفل شارة الخصم وتخلي الشارة تختفي */
  servicesOffer: {
    on: true,
    badge: "خصم 50%",
    title: "خصم 50% على خدمات بناء المواقع والمتاجر والتطبيقات والألعاب",
    note: "العرض ساري حاليًا. السعر بيتفق عليه على واتساب قبل ما نبدأ، حسب اللي محتاجه المشروع."
  },

  /* الخدمات: icon واحد من (site / store / app / game)
     عايز تضيف خدمة؟ انسخ بلوك { ... } كامل وحطه قبل القوس ] */
  services: [
    { icon: "site",  name: "موقع تعريفي", desc: "صفحة أو موقع بسيط يعرّف بشغلك أو مشروعك، بيفتح على الموبايل والكمبيوتر.",
      feats: ["تصميم على ذوقك", "بيفتح على الموبايل", "لينك جاهز للنشر"] },
    { icon: "site",  name: "موقع متعدد الصفحات", desc: "موقع بعدة صفحات: رئيسية، خدمات، من نحن، تواصل.",
      feats: ["حتى 5 صفحات", "نموذج تواصل", "تحسين أساسي للبحث"] },
    { icon: "store", name: "متجر إلكتروني", desc: "متجر بيعرض منتجاتك ويستقبل الطلبات على واتساب، من غير دفع أونلاين.",
      feats: ["عرض المنتجات بالصور", "طلب على واتساب", "تعديل المنتجات بنفسك"] },
    { icon: "app",   name: "تطبيق أندرويد", desc: "تطبيق بسيط لأندرويد: أداة أو فكرة عندك، بيتثبت من ملف APK.",
      feats: ["شاشات بسيطة", "بيشتغل من غير نت", "ملف APK جاهز"] },
    { icon: "game",  name: "لعبة", desc: "لعبة بسيطة في المتصفح أو لأندرويد: فكرة، تحكم، ومستويات.",
      feats: ["بتشتغل في المتصفح", "أو نسخة أندرويد", "تعديلات بعد التسليم"] },
    { icon: "game",  name: "لعبة 3D أو مشروع أكبر", desc: "مشروع أكبر زي دانجر سيتي أو سباق الصحاب: عالم 3D أو لعب أونلاين.",
      feats: ["عالم 3D", "أو لعب أونلاين", "وقت أطول"] }
  ],

  /* لينكات السوشيال — غيّر اللينك بس، والأيقونة بتاخده لوحدها */
  social: {
    whatsapp:  "https://wa.me/201505299711",
  },

  /* الأسعار:
     list = السعر قبل الخصم
     sale = السعر اللي المشتري بيدفعه وقت العرض
     الأسماء دي مربوطة بالمنتجات، متغيّرهاش. غيّر الأرقام بس. */
  products: {
    /* ألعاب */
    "sikka":          { list: 80,  sale: 40 },
    "dos":            { list: 80,  sale: 40 },
    "chess":          { list: 40,  sale: 20 },
    "domino":         { list: 40,  sale: 20 },
    "xo":             { list: 30,  sale: 15 },
    "danger-city":    { list: 100, sale: 50 },
    "sbaq-alsohab":   { list: 60,  sale: 30 },
    /* تطبيقات */
    "warsha":         { list: 60,  sale: 30 },
    "callx":          { list: 60,  sale: 30 },
    "callx-launcher": { list: 40,  sale: 20 },
    "callx-lock":     { list: 30,  sale: 15 },
    "linkx":          { list: 60,  sale: 30 },
    "lifeos":         { list: 120, sale: 60 },
    "khazna":         { list: 60,  sale: 30 },
    "controlx":       { list: 50,  sale: 25 },
    "velox":      { list: 40,  sale: 20 },
    "zenolife":       { list: 60,  sale: 30 },
    "teacherfinance": { list: 100, sale: 50 },
    "fixora":        { list: 80,  sale: 40 }
  }
};
