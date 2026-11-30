المرحلة الثانية: Setret (قلعة الجبل) — مضافة بعد مرحلة Rooftop.

ما تغيّر: Game.js فقط (تعريف المرحلة stage_setret بنفس بيانات GAME_STPe كما هي، مدخل في الخريطة بعد Rooftop، وتعريفات الأعداء الناقصة: thug, ranger, knife_ninja, convoy_rifle, gang_boss). لا شيء آخر تغيّر. السلالم والدرج والتسلق كلها موجودة أصلاً في محرك Game.js وتعمل بنفس كود GAME_STPe.

إضافة الرسومات (الطريقة السهلة):
  1) انسخ المجلد الذي تملكه  art\public\assets  إلى أي مكان (أو اتركه مكانه)
  2) شغّل add_setret_art.bat  (المسار الافتراضي: C:\Users\Martil\Desktop\GAME STP\art\public\assets)
     أو من cmd:  add_setret_art.bat "المسار\art\public\assets"
  هذا ينسخ assets\setret إلى images\setret، وينسخ شخصيات ranger و convoy_rifle و convoy_chief (gang_boss يستخدم رسم convoy_chief) ويسجّلها في images\index.json مع خلفية setret.
الطريقة اليدوية: انسخ assets\setret إلى images\setret، وهذه الشخصيات من assets\characters إلى images\characters مع إضافة مدخلاتها في images\index.json.
ثم شغّل start.bat.

شاشة Home (اختيار المرحلة): تظهر عند بدء اللعبة وبعد الفوز (زر MAP) وعند الخروج من مرحلة، وفيها بطاقة لكل مرحلة (Rooftop و Setret) + Bag + Settings.
