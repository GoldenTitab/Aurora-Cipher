(function (root) {
  'use strict';
  var STR = {
    fa: {
      eyebrow: 'تبدیل چیدمان کیبورد', subtitle: 'فارسی ↔ انگلیسی، خودکار و آفلاین',
      quickTest: 'آزمایش سریع', quickHint: 'متن رو بنویس؛ نتیجه زنده با همون الگوریتم اصلی ساخته می‌شه.',
      input: 'متن ورودی', output: 'نتیجه', inputPh: 'مثلاً sghl ]di یا اثممخ…', outputPh: 'نتیجه اینجا میاد',
      smart: 'اصلاح هوشمند', toFa: 'به فارسی', toEn: 'به انگلیسی', copy: 'کپی نتیجه', copied: 'کپی شد ✓', copyFail: 'کپی خودکار نشد',
      clear: 'پاک کردن', swap: 'جابه‌جایی با نتیجه', settings: 'تنظیمات', openOptions: 'تنظیمات کامل',
      enabled: 'فعال بودن Cipher', enabledSub: 'بررسی و تبدیل متن در صفحه‌ها',
      autoConvert: 'تبدیل خودکار هنگام تایپ', autoConvertSub: 'وقتی جهت اشتباه مطمئن تشخیص داده بشه، متن خودش اصلاح می‌شه',
      showButton: 'دکمه شناور پیشنهاد', showButtonSub: 'نمایش پیشنهاد کنار کادر نوشتن',
      warnBeforeSend: 'بررسی پیش از ارسال', warnBeforeSendSub: 'با Enter، قبل از ارسال خطای قطعی رو نشون بده',
      fixNumbers: 'یکدست‌سازی اعداد', fixNumbersSub: '۱۲۳ ↔ 123 همراه متن تبدیل‌شده',
      fixZwnj: 'اصلاح نیم‌فاصله', fixZwnjSub: 'می روم ← می‌روم',
      scope: 'محدوده فعالیت', scopeAll: 'همه کادرهای متنی', scopeChat: 'فقط چت و کادرهای چندخطی',
      language: 'زبان رابط', theme: 'تم', themeDark: 'تیره Aurora Glass', themeLight: 'روشن Aurora Glass', themeSystem: 'خودکار (سیستم)',
      shortcut: 'میانبر تبدیل', shortcutSub: 'داخل هر کادر متنی، متن فعلی رو با الگوریتم هوشمند تبدیل می‌کنه',
      privacy: 'حریم خصوصی و امنیت', privacyText: 'همه‌چیز روی همین دستگاه پردازش می‌شه؛ هیچ متنی به سرور نمی‌ره، ردیابی و آنالیتیکس نداریم و فقط مجوز storage برای تنظیمات استفاده می‌شه. کادر رمز عبور و کادرهای حساس هرگز بررسی نمی‌شن.',
      localOnly: 'کاملاً محلی و آفلاین', version: 'نسخه',
      btn: 'تبدیل متن', fixAll: 'اصلاح هوشمند همه', forceFa: 'کل متن ← فارسی', forceEn: 'کل متن ← انگلیسی',
      close: 'بستن', fixSend: 'اصلاح و ارسال', keep: 'همین بمونه', apply: 'اعمال',
      layoutFa: 'کیبورد اشتباه: فارسی', layoutEn: 'کیبورد اشتباه: انگلیسی', zwnj: 'نیم‌فاصله',
      ambiguous: 'هر دو معنی می‌ده، انتخاب کن', title: 'Cipher — پیشنهاد تبدیل',
      changed: 'تبدیل شد', unchanged: 'تغییری لازم نیست', autoFixed: 'خودکار اصلاح شد'
    },
    en: {
      eyebrow: 'Keyboard layout converter', subtitle: 'Persian ↔ English, automatic and offline',
      quickTest: 'Quick test', quickHint: 'Type and the result updates live with the same core algorithm.',
      input: 'Input text', output: 'Result', inputPh: 'e.g. sghl ]di or اثممخ…', outputPh: 'Result appears here',
      smart: 'Smart fix', toFa: 'To Persian', toEn: 'To English', copy: 'Copy result', copied: 'Copied ✓', copyFail: 'Copy failed',
      clear: 'Clear', swap: 'Swap with result', settings: 'Settings', openOptions: 'Full settings',
      enabled: 'Cipher enabled', enabledSub: 'Check and convert text on pages',
      autoConvert: 'Auto-convert while typing', autoConvertSub: 'Fixes text itself when the wrong layout is detected confidently',
      showButton: 'Floating suggestion button', showButtonSub: 'Show suggestions next to the text box',
      warnBeforeSend: 'Check before sending', warnBeforeSendSub: 'On Enter, show confident layout errors before sending',
      fixNumbers: 'Normalize digits', fixNumbersSub: '۱۲۳ ↔ 123 together with converted text',
      fixZwnj: 'Fix half-space (ZWNJ)', fixZwnjSub: 'Joins standard Persian prefix/suffix patterns',
      scope: 'Where Cipher works', scopeAll: 'All text fields', scopeChat: 'Chat and multiline boxes only',
      language: 'Interface language', theme: 'Theme', themeDark: 'Dark Aurora Glass', themeLight: 'Light Aurora Glass', themeSystem: 'Automatic (system)',
      shortcut: 'Convert shortcut', shortcutSub: 'Converts the current field with the smart algorithm',
      privacy: 'Privacy and security', privacyText: 'Everything runs on this device. No text is sent to a server, there is no tracking or analytics, and the only permission is storage for settings. Password and sensitive fields are never checked.',
      localOnly: 'Fully local and offline', version: 'Version',
      btn: 'Fix text', fixAll: 'Smart-fix all', forceFa: 'Whole text → Persian', forceEn: 'Whole text → English',
      close: 'Close', fixSend: 'Fix and send', keep: 'Keep as is', apply: 'Apply',
      layoutFa: 'Wrong layout: Persian', layoutEn: 'Wrong layout: English', zwnj: 'Half-space (ZWNJ)',
      ambiguous: 'Both make sense — pick one', title: 'Cipher — layout suggestions',
      changed: 'Converted', unchanged: 'No change needed', autoFixed: 'Auto-fixed'
    }
  };
  function t(lang, key) { return (STR[lang] || STR.fa)[key] || STR.en[key] || key; }
  root.CipherI18n = { STR: STR, t: t };
})(typeof window !== 'undefined' ? window : globalThis);
if (typeof module !== 'undefined' && module.exports) module.exports = globalThis.CipherI18n;
