# JALAL GOLD PRO AI — خطوات التشغيل

1. أنشئ حساباً مجانياً على https://supabase.com ثم مشروعاً جديداً (New project).
2. افتح SQL Editor، الصق محتوى ملف setup.sql كاملاً، واضغط Run.
3. من Project Settings ← API انسخ Project URL و anon public key، وضعهما في config.js.
4. (للتجربة) من Authentication ← Providers ← Email عطّل "Confirm email" لتسجّل بدون رسالة تأكيد.
5. ارفع المجلد كاملاً على Netlify (اسحب المجلد في netlify.com/drop) أو GitHub Pages، واربطه بدومينك.
6. افتح الموقع وسجّل حسابك أنت أولاً (طلب انضمام)، ثم شغّل هذا السطر في SQL Editor:
   update public.profiles set is_admin = true, status = 'approved' where email = 'ايميلك';
7. ادخل على admin.html بحسابك: من هناك تعدّل الموقع وتقبل أو ترفض الطلبات وتصلك الإشعارات.

ملاحظات أمان:
- لا تضع service_role key في أي ملف. المفتاح الموجود في config.js (anon) عام بطبيعته، والحماية تتم عبر سياسات setup.sql.
- admin.html لا يفتح إلا لحساب is_admin = true، والقاعدة نفسها ترفض أي تعديل من غير المدير.
