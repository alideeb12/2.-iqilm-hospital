# قاعدة البيانات
لا توجد قاعدة بيانات ولا خادم خلفي في هذه النسخة، ولا يلزم أي إعداد.
البيانات تُنشأ من js/data.js عند أول تشغيل وتُحفظ في LocalStorage بالمفتاح `iqlim-v1`.
تبقى في متصفح الجهاز فقط، وتختلف بين http://localhost:8000 وفتح الملف مباشرة.

## إعادة البيانات التجريبية (تحذف تعديلاتك)
افتح أدوات المطور F12 ثم Console ونفّذ: `localStorage.removeItem('iqlim-v1'); location.reload()`

## نسخ البيانات احتياطياً
في Console: `copy(localStorage.getItem('iqlim-v1'))` ثم الصقها في ملف نصي.

## لاحقاً
خادم (مثل Node.js أو FastAPI) مع SQLite للتجربة أو PostgreSQL للإنتاج. جداول مقترحة:
specialties, doctors, patients, invoices, team, messages, consultations, users.
تُستبدل الدالتان load و save في js/common.js بطلبات API.
