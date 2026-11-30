/* وصّل لأهلك: كل البلاد العربية.
   البلد بينختار من ?c=xx أو من آخر اختيار على هالجهاز. الكلام الأصلي بالموقع شامي، وكل لهجة بتترجمه بجدول بملف i18n/<لهجة>.js،
   مفتاحه بصمة النص الشامي (FNV-1a)، فإذا نقص شي بيضل النص الشامي.
   Flags: flag-icons (MIT), flags/LICENSE. */
(function (w, d) {
  'use strict';

  /* fixed: [شهر، يوم] بالميلادي. national: أعياد البلد الوطنية، مكتوبة بلهجته */
  var COUNTRIES = [
    { code: 'sy', city: 'دمشق', clock: 'دمشق', inCountry: 'بسوريا', name: 'سوريا', dialect: 'syr', cap: 'الشام', capIn: 'بالشام', capOn: 'عالشام', tz: 'Asia/Damascus', lat: 33.5138, lon: 36.2765,
      dial: '963', phone: '+963 9•• ••• •••', stripes: ['#007A3D', '#FFFFFF', '#000000'], xmas: [12, 25],
      groups: [
        ['دمشق', ['المزّة', 'المالكي', 'أبو رمانة', 'كفرسوسة', 'المهاجرين', 'ركن الدين', 'الميدان', 'باب توما', 'القصاع', 'الشعلان', 'دمّر', 'برزة', 'الشاغور', 'القدم', 'الصالحية', 'المزرعة', 'العباسيين', 'القابون', 'التجارة', 'الجسر الأبيض']],
        ['ريف دمشق', ['جرمانا', 'صحنايا', 'أشرفية صحنايا', 'داريا', 'المعضمية', 'قدسيا', 'ضاحية قدسيا', 'التل', 'دوما', 'حرستا', 'عربين', 'الكسوة', 'السيدة زينب', 'جديدة عرطوز', 'قطنا', 'الزبداني', 'بلودان', 'مضايا', 'يبرود', 'النبك', 'الضمير', 'معلولا', 'صيدنايا']],
        ['حلب', ['حلب الجديدة', 'الفرقان', 'الجميلية', 'العزيزية', 'السليمانية', 'الشهباء', 'الحمدانية', 'سيف الدولة', 'صلاح الدين', 'الأعظمية', 'الموكامبو', 'المحافظة', 'باب الفرج', 'الشيخ مقصود', 'منبج', 'الباب', 'عفرين', 'إعزاز', 'جرابلس', 'السفيرة']],
        ['حمص', ['الإنشاءات', 'الوعر', 'الغوطة', 'الحمرا', 'الزهراء', 'الخالدية', 'عكرمة', 'باب السباع', 'وادي الذهب', 'تدمر', 'الرستن', 'تلبيسة', 'القصير', 'تلكلخ']],
        ['حماة', ['حماة المدينة', 'سلمية', 'مصياف', 'محردة', 'السقيلبية', 'صوران', 'كفرنبودة']],
        ['اللاذقية', ['اللاذقية المدينة', 'الزراعة', 'الأميركان', 'الشيخ ضاهر', 'مشروع الصليبة', 'جبلة', 'القرداحة', 'الحفة', 'كسب']],
        ['طرطوس', ['طرطوس المدينة', 'بانياس', 'صافيتا', 'الدريكيش', 'الشيخ بدر', 'القدموس']],
        ['إدلب', ['إدلب المدينة', 'معرة النعمان', 'سراقب', 'أريحا', 'جسر الشغور', 'خان شيخون', 'سرمدا', 'الدانا', 'حارم']],
        ['درعا', ['درعا المدينة', 'إزرع', 'نوى', 'الصنمين', 'بصرى الشام', 'جاسم', 'طفس', 'داعل', 'الحراك']],
        ['السويداء', ['السويداء المدينة', 'شهبا', 'صلخد', 'القريّا']],
        ['القنيطرة', ['مدينة البعث', 'خان أرنبة', 'القنيطرة']],
        ['دير الزور', ['دير الزور المدينة', 'الميادين', 'البوكمال', 'العشارة']],
        ['الرقة', ['الرقة المدينة', 'الطبقة', 'تل أبيض']],
        ['الحسكة', ['الحسكة المدينة', 'القامشلي', 'رأس العين', 'المالكية', 'عامودا']]
      ],
      national: [
        { name: 'عيد التحرير', fixed: [12, 8], since: 2024, band: 'الشام عم تتزيّن، والأعلام عالبلكونات. خلّي فرحة العيد توصل لبيت أهلك: حلو العيد، ورد، وعلم جديد للبلكون.', line: 'الشام بتتزيّن: حلو العيد، ورد، وعلم جديد للبلكون.', amount: 50, cats: ['sweets', 'gift'], note: 'لعيد التحرير: حلو العيد وورد، وعلم سوريا للبلكون' },
        { name: 'عيد الثورة السورية', fixed: [3, 18], line: 'ذكرى انطلاق الثورة. لمّة حلوة بالبيت، وعلم عالبلكون.', amount: 40, cats: ['sweets', 'gift'], note: 'لذكرى انطلاق الثورة: حلو، وعلم سوريا للبيت' },
        { name: 'عيد الجلاء', fixed: [4, 17], line: 'عيد الاستقلال، والشام بعزّ الربيع.', amount: 40, cats: ['sweets', 'produce'], note: 'لعيد الجلاء' }
      ] },
    { code: 'lb', city: 'بيروت', clock: 'بيروت', inCountry: 'بلبنان', name: 'لبنان', dialect: 'leb', cap: 'بيروت', capIn: 'ببيروت', capOn: 'على بيروت', tz: 'Asia/Beirut', lat: 33.8938, lon: 35.5018,
      dial: '961', phone: '+961 •• ••• •••', stripes: ['#ED1C24', '#FFFFFF', '#00A651', '#FFFFFF', '#ED1C24'], xmas: [12, 25],
      groups: [['بيروت', ['الأشرفية', 'الحمرا', 'فردان', 'رأس بيروت', 'المزرعة', 'الطريق الجديدة', 'بدارو', 'المصيطبة']], ['جبل لبنان', ['الضاحية', 'بعبدا', 'المتن', 'جونيه وكسروان', 'جبيل', 'عاليه', 'الشوف']], ['المحافظات', ['طرابلس', 'عكار', 'زغرتا', 'صيدا', 'صور', 'النبطية', 'زحلة', 'البقاع الغربي', 'بعلبك', 'الهرمل']]],
      national: [{ name: 'عيد الاستقلال', fixed: [11, 22], line: 'العلم عالبلكون، وحلو للعيلة.', amount: 40, cats: ['sweets', 'gift'], note: 'لعيد الاستقلال: حلو وعلم لبنان للبيت' }] },
    { code: 'jo', city: 'عمّان', clock: 'عمّان', inCountry: 'بالأردن', name: 'الأردن', dialect: 'jor', cap: 'عمّان', capIn: 'بعمّان', capOn: 'على عمّان', tz: 'Asia/Amman', lat: 31.9454, lon: 35.9284,
      dial: '962', phone: '+962 7• ••• ••••', stripes: ['#000000', '#FFFFFF', '#007A3D'], xmas: [12, 25],
      groups: [['عمّان', ['عبدون', 'الشميساني', 'جبل عمّان', 'الصويفية', 'خلدا', 'تلاع العلي', 'الجبيهة', 'ماركا', 'طبربور', 'الهاشمي', 'جبل الحسين', 'مرج الحمام', 'أبو نصير', 'وادي السير']], ['المحافظات', ['الزرقاء', 'الرصيفة', 'إربد', 'السلط', 'مادبا', 'جرش', 'عجلون', 'المفرق', 'الكرك', 'الطفيلة', 'معان', 'العقبة']]],
      national: [{ name: 'عيد الاستقلال', fixed: [5, 25], line: 'العلم عالبرندة، وحلو للعيلة.', amount: 40, cats: ['sweets', 'gift'], note: 'لعيد الاستقلال: حلو وعلم الأردن للبيت' }] },
    { code: 'ps', city: 'القدس', clock: 'القدس', inCountry: 'بفلسطين', name: 'فلسطين', dialect: 'pal', cap: 'القدس', capIn: 'بالقدس', capOn: 'عالقدس', tz: 'Asia/Hebron', lat: 31.7683, lon: 35.2137,
      dial: '970', phone: '+970 5• ••• ••••', stripes: ['#000000', '#FFFFFF', '#009736'], xmas: [12, 25],
      groups: [['الضفة', ['القدس', 'رام الله والبيرة', 'نابلس', 'الخليل', 'بيت لحم', 'جنين', 'طولكرم', 'قلقيلية', 'أريحا', 'سلفيت', 'طوباس']], ['غزة', ['مدينة غزة', 'جباليا', 'دير البلح', 'خانيونس', 'رفح']]],
      national: [{ name: 'ذكرى إعلان الاستقلال', fixed: [11, 15], line: 'علم فلسطين عالشباك، ولمّة حلوة بالدار.', amount: 40, cats: ['sweets', 'gift'], note: 'لذكرى الاستقلال: حلو وعلم فلسطين للدار' }] },
    { code: 'eg', city: 'القاهرة', clock: 'القاهرة', inCountry: 'في مصر', name: 'مصر', dialect: 'egy', cap: 'مصر', capIn: 'في مصر', capOn: 'على مصر', tz: 'Africa/Cairo', lat: 30.0444, lon: 31.2357,
      dial: '20', phone: '+20 1•• ••• ••••', stripes: ['#CE1126', '#FFFFFF', '#000000'], xmas: [1, 7],
      groups: [['القاهرة الكبرى', ['مصر الجديدة', 'مدينة نصر', 'المعادي', 'الزمالك', 'وسط البلد', 'شبرا', 'عين شمس', 'المطرية', 'حلوان', 'التجمع الخامس', 'الشروق', 'العبور', 'الجيزة', 'الدقي', 'المهندسين', 'الهرم', 'فيصل', '٦ أكتوبر', 'الشيخ زايد']], ['المحافظات', ['الإسكندرية', 'القليوبية', 'المنصورة', 'طنطا', 'الزقازيق', 'بنها', 'شبين الكوم', 'دمنهور', 'كفر الشيخ', 'دمياط', 'بورسعيد', 'الإسماعيلية', 'السويس', 'الفيوم', 'بني سويف', 'المنيا', 'أسيوط', 'سوهاج', 'قنا', 'الأقصر', 'أسوان', 'الغردقة', 'شرم الشيخ', 'مرسى مطروح']]],
      national: [{ name: 'عيد ثورة يوليو', fixed: [7, 23], line: 'العيد الوطني: حاجة حلوة للبيت، وعلم مصر في البلكونة.', amount: 40, cats: ['sweets', 'gift'], note: 'للعيد الوطني: حلويات وعلم مصر' }] },
    { code: 'sd', city: 'الخرطوم', clock: 'الخرطوم', inCountry: 'في السودان', name: 'السودان', dialect: 'sud', cap: 'الخرطوم', capIn: 'في الخرطوم', capOn: 'على الخرطوم', tz: 'Africa/Khartoum', lat: 15.5007, lon: 32.5599,
      dial: '249', phone: '+249 9•• ••• •••', stripes: ['#D21034', '#FFFFFF', '#000000'],
      groups: [['ولاية الخرطوم', ['الخرطوم', 'أم درمان', 'بحري', 'الخرطوم شرق', 'جبل أولياء']], ['الولايات', ['بورتسودان', 'ود مدني', 'كسلا', 'القضارف', 'عطبرة', 'شندي', 'الدامر', 'الأبيض', 'كوستي', 'سنار', 'دنقلا', 'الفاشر', 'نيالا']]],
      national: [{ name: 'عيد الاستقلال', fixed: [1, 1], line: 'عيد الاستقلال وراس السنة: حلاوة وهدية للبيت.', amount: 40, cats: ['sweets', 'gift'], note: 'لعيد الاستقلال: حلاوة وعلم السودان' }] },
    { code: 'iq', city: 'بغداد', clock: 'بغداد', inCountry: 'بالعراق', name: 'العراق', dialect: 'irq', cap: 'بغداد', capIn: 'ببغداد', capOn: 'على بغداد', tz: 'Asia/Baghdad', lat: 33.3152, lon: 44.3661,
      dial: '964', phone: '+964 7•• ••• ••••', stripes: ['#CE1126', '#FFFFFF', '#000000'], xmas: [12, 25],
      groups: [['بغداد', ['المنصور', 'الكرادة', 'الأعظمية', 'الكاظمية', 'زيونة', 'اليرموك', 'الجادرية', 'حي الجامعة', 'الدورة', 'مدينة الصدر', 'بغداد الجديدة', 'الشعلة']], ['المحافظات', ['البصرة', 'الموصل', 'أربيل', 'السليمانية', 'دهوك', 'كركوك', 'النجف', 'كربلاء', 'الحلة', 'الكوت', 'الديوانية', 'الناصرية', 'العمارة', 'السماوة', 'الرمادي', 'الفلوجة', 'بعقوبة', 'تكريت', 'سامراء']]],
      national: [{ name: 'اليوم الوطني', fixed: [10, 3], line: 'علم العراق عالسطح، وحلو للبيت.', amount: 40, cats: ['sweets', 'gift'], note: 'لليوم الوطني: حلو وعلم العراق' }] },
    { code: 'sa', city: 'الرياض', clock: 'مكة المكرمة', inCountry: 'بالسعودية', name: 'السعودية', dialect: 'gulf', cap: 'الرياض', capIn: 'في الرياض', capOn: 'على الرياض', tz: 'Asia/Riyadh', lat: 24.7136, lon: 46.6753,
      dial: '966', phone: '+966 5• ••• ••••', stripes: ['#006C35', '#FFFFFF', '#006C35'],
      groups: [['المدن', ['الرياض', 'جدة', 'مكة المكرمة', 'المدينة المنورة', 'الدمام', 'الخبر', 'الظهران', 'الأحساء', 'الجبيل', 'الطائف', 'أبها', 'خميس مشيط', 'تبوك', 'بريدة', 'عنيزة', 'حائل', 'جازان', 'نجران', 'ينبع', 'القطيف']]],
      national: [{ name: 'اليوم الوطني', fixed: [9, 23], line: 'اليوم الوطني: حلا وورد وعلم أخضر للبيت.', amount: 50, cats: ['sweets', 'gift'], note: 'لليوم الوطني: حلا وعلم السعودية' },
        { name: 'يوم التأسيس', fixed: [2, 22], line: 'يوم التأسيس: قهوة وتمر وضيافة للأهل.', amount: 40, cats: ['pantry', 'sweets'], note: 'ليوم التأسيس: قهوة وتمر' }] },
    { code: 'kw', city: 'مدينة الكويت', clock: 'الكويت', inCountry: 'بالكويت', name: 'الكويت', dialect: 'gulf', cap: 'الكويت', capIn: 'في الكويت', capOn: 'على الكويت', tz: 'Asia/Kuwait', lat: 29.3759, lon: 47.9774,
      dial: '965', phone: '+965 •••• ••••', stripes: ['#007A3D', '#FFFFFF', '#CE1126'],
      groups: [['المحافظات', ['العاصمة', 'حولي', 'السالمية', 'الفروانية', 'الجهراء', 'الأحمدي', 'الفحيحيل', 'مبارك الكبير', 'صباح السالم', 'الجابرية']]],
      national: [{ name: 'العيد الوطني وعيد التحرير', fixed: [2, 25], line: 'الأعلام بكل مكان: حلا وورد وعلم الكويت للبيت.', amount: 50, cats: ['sweets', 'gift'], note: 'للأعياد الوطنية: حلا وعلم الكويت' }] },
    { code: 'ae', city: 'أبوظبي ودبي', clock: 'الإمارات', inCountry: 'بالإمارات', digits: 'latn', name: 'الإمارات', dialect: 'gulf', cap: 'الإمارات', capIn: 'في الإمارات', capOn: 'على الإمارات', tz: 'Asia/Dubai', lat: 24.4539, lon: 54.3773,
      dial: '971', phone: '+971 5• ••• ••••', stripes: ['#00732F', '#FFFFFF', '#000000'],
      groups: [['الإمارات', ['أبوظبي', 'دبي', 'الشارقة', 'عجمان', 'العين', 'رأس الخيمة', 'الفجيرة', 'أم القيوين', 'خورفكان', 'كلباء']]],
      national: [{ name: 'عيد الاتحاد', fixed: [12, 2], line: 'عيد الاتحاد: حلا وورد وعلم الإمارات للبيت.', amount: 50, cats: ['sweets', 'gift'], note: 'لعيد الاتحاد: حلا وعلم الإمارات' }] },
    { code: 'qa', city: 'الدوحة', clock: 'الدوحة', inCountry: 'بقطر', name: 'قطر', dialect: 'gulf', cap: 'الدوحة', capIn: 'في الدوحة', capOn: 'على الدوحة', tz: 'Asia/Qatar', lat: 25.2854, lon: 51.531,
      dial: '974', phone: '+974 •••• ••••', stripes: ['#8A1538', '#FFFFFF', '#8A1538'],
      groups: [['قطر', ['الدوحة', 'الريان', 'الوكرة', 'الخور', 'أم صلال', 'الشمال', 'الضعاين', 'لوسيل', 'مسيعيد']]],
      national: [{ name: 'اليوم الوطني', fixed: [12, 18], line: 'اليوم الوطني: حلا وورد وعلم قطر للبيت.', amount: 50, cats: ['sweets', 'gift'], note: 'لليوم الوطني: حلا وعلم قطر' }] },
    { code: 'bh', city: 'المنامة', clock: 'البحرين', inCountry: 'بالبحرين', name: 'البحرين', dialect: 'gulf', cap: 'البحرين', capIn: 'في البحرين', capOn: 'على البحرين', tz: 'Asia/Bahrain', lat: 26.2285, lon: 50.586,
      dial: '973', phone: '+973 •••• ••••', stripes: ['#FFFFFF', '#CE1126', '#CE1126'],
      groups: [['البحرين', ['المنامة', 'المحرق', 'الرفاع', 'مدينة عيسى', 'مدينة حمد', 'سترة', 'الحد', 'جدحفص', 'البديع']]],
      national: [{ name: 'العيد الوطني', fixed: [12, 16], line: 'العيد الوطني: حلا وورد وعلم البحرين للبيت.', amount: 50, cats: ['sweets', 'gift'], note: 'للعيد الوطني: حلا وعلم البحرين' }] },
    { code: 'om', city: 'مسقط', clock: 'مسقط', inCountry: 'في عُمان', name: 'عُمان', dialect: 'gulf', cap: 'مسقط', capIn: 'في مسقط', capOn: 'على مسقط', tz: 'Asia/Muscat', lat: 23.588, lon: 58.3829,
      dial: '968', phone: '+968 9••• ••••', stripes: ['#FFFFFF', '#DB161B', '#008000'],
      groups: [['عُمان', ['مسقط', 'مطرح', 'السيب', 'بوشر', 'العامرات', 'صلالة', 'صحار', 'نزوى', 'صور', 'البريمي', 'عبري', 'الرستاق', 'إبراء']]],
      national: [{ name: 'العيد الوطني', fixed: [11, 20], line: 'العيد الوطني: حلوى عمانية وورد وعلم عُمان للبيت.', amount: 50, cats: ['sweets', 'gift'], note: 'للعيد الوطني: حلوى عمانية وعلم عُمان' }] },
    { code: 'ye', city: 'صنعاء', clock: 'صنعاء', inCountry: 'في اليمن', name: 'اليمن', dialect: 'yem', cap: 'صنعاء', capIn: 'في صنعاء', capOn: 'على صنعاء', tz: 'Asia/Aden', lat: 15.3694, lon: 44.191,
      dial: '967', phone: '+967 7•• ••• •••', stripes: ['#CE1126', '#FFFFFF', '#000000'],
      groups: [['المدن', ['صنعاء', 'عدن', 'تعز', 'الحديدة', 'إب', 'ذمار', 'المكلا', 'سيئون', 'مأرب', 'حجة', 'عمران', 'البيضاء']]],
      national: [{ name: 'عيد الوحدة', fixed: [5, 22], line: 'عيد الوحدة: حلا وورد وعلم اليمن للبيت.', amount: 40, cats: ['sweets', 'gift'], note: 'لعيد الوحدة: حلا وعلم اليمن' }] },
    { code: 'ly', city: 'طرابلس', clock: 'طرابلس', inCountry: 'في ليبيا', name: 'ليبيا', dialect: 'lby', cap: 'طرابلس', capIn: 'في طرابلس', capOn: 'على طرابلس', tz: 'Africa/Tripoli', lat: 32.8872, lon: 13.1913,
      dial: '218', phone: '+218 9• ••• ••••', stripes: ['#E70013', '#000000', '#239E46'], digits: 'latn',
      groups: [['المدن', ['طرابلس', 'بنغازي', 'مصراتة', 'الزاوية', 'زليتن', 'الخمس', 'غريان', 'صبراتة', 'سرت', 'البيضاء', 'درنة', 'طبرق', 'سبها', 'المرج']]],
      national: [{ name: 'عيد الاستقلال', fixed: [12, 24], line: 'عيد الاستقلال: حلويات وعلم ليبيا للحوش.', amount: 40, cats: ['sweets', 'gift'], note: 'لعيد الاستقلال: حلويات وعلم ليبيا' }] },
    { code: 'tn', city: 'تونس العاصمة', clock: 'تونس', inCountry: 'في تونس', name: 'تونس', dialect: 'tun', cap: 'تونس', capIn: 'في تونس', capOn: 'على تونس', tz: 'Africa/Tunis', lat: 36.8065, lon: 10.1815,
      dial: '216', phone: '+216 •• ••• •••', stripes: ['#E70013', '#FFFFFF', '#E70013'], digits: 'latn',
      groups: [['تونس الكبرى', ['تونس العاصمة', 'أريانة', 'بن عروس', 'منوبة', 'المرسى', 'حلق الوادي']], ['الولايات', ['صفاقس', 'سوسة', 'المنستير', 'المهدية', 'نابل', 'الحمامات', 'بنزرت', 'القيروان', 'قابس', 'مدنين', 'جربة', 'قفصة', 'باجة', 'جندوبة', 'الكاف', 'توزر']]],
      national: [{ name: 'عيد الاستقلال', fixed: [3, 20], line: 'عيد الاستقلال: حلو وعلم تونس للدار.', amount: 40, cats: ['sweets', 'gift'], note: 'لعيد الاستقلال: حلو وعلم تونس' }] },
    { code: 'dz', city: 'الجزائر العاصمة', clock: 'الجزائر', inCountry: 'في الجزائر', name: 'الجزائر', dialect: 'dza', cap: 'الجزائر', capIn: 'في الجزائر', capOn: 'على الجزائر', tz: 'Africa/Algiers', lat: 36.7538, lon: 3.0588,
      dial: '213', phone: '+213 5•• •• •• ••', stripes: ['#006233', '#FFFFFF', '#D21034'], digits: 'latn',
      groups: [['الولايات', ['الجزائر العاصمة', 'وهران', 'قسنطينة', 'عنابة', 'البليدة', 'سطيف', 'باتنة', 'تيزي وزو', 'بجاية', 'تلمسان', 'الشلف', 'بومرداس', 'تيبازة', 'سيدي بلعباس', 'بسكرة', 'ورقلة', 'غرداية', 'مستغانم', 'جيجل', 'المدية']]],
      national: [{ name: 'عيد الاستقلال', fixed: [7, 5], line: 'عيد الاستقلال: حلويات والعلم في البالكون.', amount: 40, cats: ['sweets', 'gift'], note: 'لعيد الاستقلال: حلويات وعلم الجزائر' },
        { name: 'عيد الثورة', fixed: [11, 1], line: 'ذكرى أول نوفمبر: لمّة في الدار وحلويات.', amount: 40, cats: ['sweets'], note: 'لعيد الثورة: حلويات' }] },
    { code: 'ma', city: 'الرباط والدار البيضاء', clock: 'المغرب', inCountry: 'فالمغرب', name: 'المغرب', dialect: 'mar', cap: 'المغرب', capIn: 'فالمغرب', capOn: 'على المغرب', tz: 'Africa/Casablanca', lat: 34.0209, lon: -6.8416,
      dial: '212', phone: '+212 6•• ••• •••', stripes: ['#C1272D', '#006233', '#C1272D'], digits: 'latn',
      groups: [['المدن', ['الدار البيضاء', 'الرباط', 'سلا', 'تمارة', 'القنيطرة', 'فاس', 'مكناس', 'مراكش', 'طنجة', 'تطوان', 'أكادير', 'وجدة', 'الناظور', 'الجديدة', 'آسفي', 'بني ملال', 'خريبكة', 'العيون']]],
      national: [{ name: 'عيد العرش', fixed: [7, 30], line: 'عيد العرش: حلويات وورد، والعلم فالدار.', amount: 40, cats: ['sweets', 'gift'], note: 'لعيد العرش: حلويات وعلم المغرب' },
        { name: 'عيد الاستقلال', fixed: [11, 18], line: 'عيد الاستقلال: حلويات وأتاي للعائلة.', amount: 40, cats: ['sweets', 'pantry'], note: 'لعيد الاستقلال: حلويات' }] },
    { code: 'mr', city: 'نواكشوط', clock: 'نواكشوط', inCountry: 'في موريتانيا', name: 'موريتانيا', dialect: 'mrt', cap: 'نواكشوط', capIn: 'فانواكشوط', capOn: 'على نواكشوط', tz: 'Africa/Nouakchott', lat: 18.0735, lon: -15.9582,
      dial: '222', phone: '+222 •• •• •• ••', stripes: ['#D01C1F', '#00A95C', '#D01C1F'], digits: 'latn',
      groups: [['المدن', ['نواكشوط', 'نواذيبو', 'روصو', 'كيفة', 'أطار', 'كيهيدي', 'الزويرات', 'النعمة', 'العيون', 'ألاك']]],
      national: [{ name: 'عيد الاستقلال', fixed: [11, 28], line: 'عيد الاستقلال: حلوى وعلم موريتانيا للدار.', amount: 40, cats: ['sweets', 'gift'], note: 'لعيد الاستقلال: حلوى وعلم موريتانيا' }] },
    { code: 'so', city: 'مقديشو', clock: 'مقديشو', inCountry: 'في الصومال', winter: false, name: 'الصومال', dialect: 'fus', cap: 'مقديشو', capIn: 'في مقديشو', capOn: 'على مقديشو', tz: 'Africa/Mogadishu', lat: 2.0469, lon: 45.3182,
      dial: '252', phone: '+252 6• ••• ••••', stripes: ['#4189DD', '#FFFFFF', '#4189DD'],
      groups: [['المدن', ['مقديشو', 'هرجيسا', 'بوصاصو', 'كيسمايو', 'بيدوا', 'جالكعيو', 'بربرة', 'غروي']]],
      national: [{ name: 'عيد الاستقلال', fixed: [7, 1], line: 'عيد الاستقلال: حلوى وعلم الصومال للبيت.', amount: 40, cats: ['sweets', 'gift'], note: 'لعيد الاستقلال: حلوى وعلم الصومال' }] },
    { code: 'dj', city: 'جيبوتي', clock: 'جيبوتي', inCountry: 'في جيبوتي', winter: false, name: 'جيبوتي', dialect: 'fus', cap: 'جيبوتي', capIn: 'في جيبوتي', capOn: 'على جيبوتي', tz: 'Africa/Djibouti', lat: 11.5721, lon: 43.1456,
      dial: '253', phone: '+253 77 •• •• ••', stripes: ['#6AB2E7', '#FFFFFF', '#12AD2B'],
      groups: [['المدن', ['جيبوتي العاصمة', 'علي صبيح', 'تاجورة', 'دخيل', 'أوبوك', 'عرتا']]],
      national: [{ name: 'عيد الاستقلال', fixed: [6, 27], line: 'عيد الاستقلال: حلوى وعلم جيبوتي للبيت.', amount: 40, cats: ['sweets', 'gift'], note: 'لعيد الاستقلال: حلوى وعلم جيبوتي' }] },
    { code: 'km', city: 'موروني', clock: 'موروني', inCountry: 'في جزر القمر', winter: false, name: 'جزر القمر', dialect: 'fus', cap: 'موروني', capIn: 'في موروني', capOn: 'على موروني', tz: 'Indian/Comoro', lat: -11.7172, lon: 43.2473,
      dial: '269', phone: '+269 3•• •• ••', stripes: ['#FFC61E', '#FFFFFF', '#CE1126', '#3A75C4'],
      groups: [['الجزر', ['موروني', 'موتسامودو', 'فومبوني', 'ميتسامهولي', 'دوموني']]],
      national: [{ name: 'عيد الاستقلال', fixed: [7, 6], line: 'عيد الاستقلال: حلوى وعلم القمر للبيت.', amount: 40, cats: ['sweets', 'gift'], note: 'لعيد الاستقلال: حلوى وعلم جزر القمر' }] }
  ];
  /* المجموعات بشاشة اختيار البلد */
  var REGIONS = [
    ['بلاد الشام', ['sy', 'lb', 'jo', 'ps']],
    ['وادي النيل', ['eg', 'sd']],
    ['العراق والخليج واليمن', ['iq', 'sa', 'kw', 'ae', 'qa', 'bh', 'om', 'ye']],
    ['المغرب العربي', ['ly', 'tn', 'dz', 'ma', 'mr']],
    ['القرن الأفريقي وجزر القمر', ['so', 'dj', 'km']]
  ];
  /* عيد الأم بـ ٢١ آذار مش بكل البلاد */
  var MOTHERS_DAY = { sy: 1, lb: 1, jo: 1, ps: 1, eg: 1, sd: 1, iq: 1, sa: 1, kw: 1, ae: 1, qa: 1, bh: 1, om: 1, ye: 1, ly: 1 };
  var LATN = { ae: 1, ly: 1, tn: 1, dz: 1, ma: 1, mr: 1 };

  var KEY = 'wassel-country', byCode = {};
  COUNTRIES.forEach(function (c) {
    byCode[c.code] = c;
    c.mothersDay = !!MOTHERS_DAY[c.code];
    if (c.winter !== false) c.winter = true;
    c.digits = LATN[c.code] ? 'latn' : 'arab';
    c.flag = 'flags/' + c.code + '.svg';
    c.locale = 'ar-' + c.code.toUpperCase() + '-u-nu-' + c.digits;
    c.areas = [];
    c.groups.forEach(function (g) { g[1].forEach(function (a) { c.areas.push(a); }); });
  });

  /* FNV-1a على وحدات UTF-16، نفس اللي بأداة الاستخراج */
  function hash(s) { var x = 0x811c9dc5; for (var i = 0; i < s.length; i++) { x ^= s.charCodeAt(i); x = Math.imul(x, 0x01000193) >>> 0; } return x.toString(36); }
  function norm(s) { return String(s).replace(/\s+/g, ' ').trim(); }
  function each(list, fn) { Array.prototype.forEach.call(list, fn); }

  var script = d.currentScript, base = script && script.src ? script.src.replace(/[^\/]*$/, '') : '';
  var noLoad = !!(script && script.hasAttribute('data-noi18n')), noSave = !!(script && script.hasAttribute('data-nosave'));

  /* the choice: ?c=xx wins, then this device's last choice, then Syria */
  var chosen = null, fromUrl = null;
  try { var m = /[?&]c=([a-z]{2})(?:&|$)/i.exec(w.location.search); if (m && byCode[m[1].toLowerCase()]) fromUrl = m[1].toLowerCase(); } catch (e) { }
  try { var saved = w.localStorage.getItem(KEY); if (saved && byCode[saved]) chosen = saved; } catch (e) { }
  if (fromUrl) { if (!noSave) { chosen = fromUrl; try { w.localStorage.setItem(KEY, fromUrl); } catch (e) { } } }
  var C = byCode[fromUrl || chosen || 'sy'];
  var BUILT = { cap: C.cap, capIn: C.capIn, capOn: C.capOn, country: C.name, inCountry: C.inCountry, clock: C.clock };

  function fill(s, v) {
    return String(s).replace(/\{(\w+)\}/g, function (all, k) { return v && v[k] != null ? v[k] : BUILT[k] != null ? BUILT[k] : all; });
  }

  var I18N = {
    dicts: {}, country: C, noLoad: noLoad, chosen: !!(chosen || fromUrl), countries: COUNTRIES, regions: REGIONS, byCode: byCode, hash: hash, norm: norm, fill: fill, base: base,
    add: function (id, data) { this.dicts[id] = data || {}; },
    dict: function () { var dd = this.dicts[C.dialect]; return dd && dd.s ? dd.s : null; },
    digits: function (s) { return C.digits === 'latn' ? String(s).replace(/[٠-٩]/g, function (c) { return String(c.charCodeAt(0) - 0x660); }) : String(s); },
    /* t('قديش بدك تصرف؟') or t('بعد {n} أيام', { n: 3 }): the Syrian wording is the key */
    t: function (s, v) {
      var D = this.dict(), out = s;
      if (D) { var x = D[hash(norm(s))]; if (x != null) out = x; }
      return this.digits(fill(out, v));
    },
    has: function (s) { var D = this.dict(); return !!(D && D[hash(norm(s))] != null); },
    /* the page as written: templates in data-t, whole blocks in data-th, every other text node and label by its Syrian original */
    dom: function (root) {
      root = root || d.body;
      if (!root) return;
      var D = this.dict(), self = this, latn = C.digits === 'latn', seen = w.__i18nSeen;
      each(root.querySelectorAll('[data-t]'), function (el) { if (seen) seen.push(norm(el.getAttribute('data-t'))); el.textContent = self.t(el.getAttribute('data-t')); });
      if (!D && !latn && !seen) return;
      each(root.querySelectorAll('[data-th]'), function (el) {
        var k = norm(el.innerHTML); if (seen) seen.push(k);
        var x = D ? D[hash(k)] : null;
        if (x != null) { el.innerHTML = fill(x); el.setAttribute('data-th-done', ''); }
      });
      var skip = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1, NOSCRIPT: 1 };
      var tw = d.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: function (n) { var p = n.parentNode; return p && !skip[p.nodeName] && !(p.closest && p.closest('[data-no-i18n],[data-t],[data-th-done]')) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT; } });
      var list = [], node; while ((node = tw.nextNode())) list.push(node);
      list.forEach(function (n) {
        var raw = n.nodeValue, key = norm(raw);
        if (!key || !/[؀-ۿ]/.test(key)) { if (latn && /[٠-٩]/.test(raw)) n.nodeValue = self.digits(raw); return; }
        if (seen) seen.push(key);
        var tr = D ? D[hash(key)] : null;
        var out = tr != null ? raw.replace(raw.trim(), fill(tr)) : raw;
        out = self.digits(out);
        if (out !== raw) n.nodeValue = out;
      });
      ['placeholder', 'aria-label', 'title', 'alt', 'content'].forEach(function (a) {
        each(root.querySelectorAll('[' + a + ']'), function (el) {
          if (el.closest('[data-no-i18n]')) return;
          var v = el.getAttribute(a), key = norm(v); if (!key || !/[؀-ۿ]/.test(key)) return;
          if (seen) seen.push(key);
          var tr = D ? D[hash(key)] : null, out = self.digits(tr != null ? fill(tr) : v);
          if (out !== v) el.setAttribute(a, out);
        });
      });
    },
    /* the page is ready to be seen */
    ready: function () { d.documentElement.classList.remove('i18n-wait'); },
    set: function (code) {
      if (!byCode[code]) return;
      var kept = false;
      try { w.localStorage.setItem(KEY, code); kept = w.localStorage.getItem(KEY) === code; } catch (e) { }
      /* a browser that keeps nothing: the choice rides along in the address instead */
      var q = w.location.search.replace(/([?&])c=[a-z]{2}(&|$)/i, function (a, p, q) { return q ? p : ''; }).replace(/[?&]$/, '');
      if (!kept) q += (q ? '&' : '?') + 'c=' + code;
      var u = w.location.pathname + q + w.location.hash;
      if (code === C.code && !fromUrl) { this.close(); return; }
      w.location.replace(u);
    },
    keep: function () { try { w.localStorage.setItem(KEY, C.code); } catch (e) { } this.chosen = true; }
  };
  w.WASSEL_I18N = I18N;
  w.WASSEL_COUNTRY = C;

  /* early: the flag's stripes on the bar, the language tag, and the dialect table before the page script runs */
  var root = d.documentElement;
  root.setAttribute('data-country', C.code);
  root.setAttribute('lang', 'ar-' + C.code.toUpperCase());
  var st = C.stripes, n = st.length;
  root.style.setProperty('--ribbon', 'linear-gradient(to bottom,' + st.map(function (c, i) { return c + ' ' + (i * 100 / n).toFixed(2) + '% ' + ((i + 1) * 100 / n).toFixed(2) + '%'; }).join(',') + ')');
  if (!noLoad && (C.dialect !== 'syr' || C.digits === 'latn')) {
    root.classList.add('i18n-wait');
    setTimeout(function () { root.classList.remove('i18n-wait'); }, 2500);
  }
  if (!noLoad && C.dialect !== 'syr') d.write('<script src="' + base + 'i18n/' + C.dialect + '.js?v=1"><\/script>');

  /* the flag picture, for canvases that paint it */
  var flag = I18N.flag = { img: null, ok: false, fns: [], on: function (fn) { if (this.ok) fn(); else this.fns.push(fn); } };
  try {
    flag.img = new Image();
    flag.img.onload = function () { flag.ok = true; var f = flag.fns; flag.fns = []; f.forEach(function (fn) { try { fn(); } catch (e) { } }); };
    flag.img.src = base + C.flag;
  } catch (e) { }

  /* ---------- the picker: a sheet of every Arab country, each with its time right now ---------- */
  var CSS = '' +
    '.wc-sheet{border:0;padding:0;margin:auto;width:min(640px,calc(100% - 24px));max-height:min(88vh,760px);border-radius:26px;background:var(--paper,#FFFDF7);color:var(--ink,#2C2825);box-shadow:0 30px 80px rgba(0,0,0,.35);overflow:hidden;font-family:var(--font-body,inherit)}' +
    '.wc-sheet[open]{display:flex;flex-direction:column}' +
    '.wc-sheet::backdrop{background:rgba(20,14,10,.55);-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px)}' +
    '.wc-head{position:relative;padding:26px 26px 14px;border-bottom:1px solid var(--line,#E6DCCB)}' +
    '.wc-head::before{content:"";position:absolute;inset-inline:0;top:0;height:6px;background:var(--ribbon)}' +
    '.wc-head h2{margin:0;font-family:var(--font-hand,inherit);font-size:34px;line-height:1.25;font-weight:700}' +
    '.wc-head p{margin:6px 0 0;color:var(--ink-2,#6E5D52);font-size:15px;line-height:1.7;max-width:46ch}' +
    '.wc-x{position:absolute;top:18px;inset-inline-end:16px;width:40px;height:40px;border-radius:50%;border:1px solid var(--line,#E6DCCB);background:transparent;color:inherit;cursor:pointer;display:grid;place-items:center}' +
    '.wc-x:hover{border-color:var(--ink-2,#6E5D52)}.wc-x svg{width:18px;height:18px}' +
    '.wc-list{overflow-y:auto;padding:8px 26px 26px;overscroll-behavior:contain}' +
    '.wc-list h3{margin:18px 0 8px;font-size:13.5px;font-weight:600;color:var(--ink-2,#6E5D52)}' +
    '.wc-list ul{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}' +
    '.wc-c{width:100%;display:grid;grid-template-columns:auto minmax(0,1fr) auto;align-items:center;gap:12px;padding:10px 12px;border-radius:14px;border:1px solid var(--line,#E6DCCB);background:var(--bg,#F7F1E6);color:inherit;font:inherit;text-align:start;cursor:pointer;min-height:56px}' +
    '.wc-c:hover{border-color:var(--ink-2,#6E5D52)}' +
    '.wc-c img{width:34px;height:25.5px;border-radius:4px;box-shadow:0 0 0 1px rgba(0,0,0,.12);object-fit:cover}' +
    '.wc-c b{display:block;font-size:16px;font-weight:700;line-height:1.3}' +
    '.wc-c small{display:block;font-size:12.5px;color:var(--ink-2,#6E5D52);line-height:1.4}' +
    '.wc-c time{font-size:13px;color:var(--ink-2,#6E5D52);font-variant-numeric:tabular-nums;white-space:nowrap}' +
    '.wc-c[aria-current="true"]{border-color:var(--primary,#007A3D);box-shadow:inset 0 0 0 1px var(--primary,#007A3D);background:var(--primary-tint,#E5F1EA)}' +
    '.wc-c:focus-visible,.wc-x:focus-visible{outline:3px solid var(--primary,#007A3D);outline-offset:2px}' +
    '@media (max-width:560px){.wc-sheet{width:100%;max-width:none;max-height:92vh;margin:auto 0 0;border-radius:24px 24px 0 0}.wc-head{padding:22px 18px 12px}.wc-head h2{font-size:30px}.wc-list{padding:4px 18px 22px}.wc-list ul{grid-template-columns:minmax(0,1fr)}}' +
    '@media (prefers-reduced-motion:no-preference){.wc-sheet[open]{animation:wcIn .32s cubic-bezier(.2,.8,.2,1)}@keyframes wcIn{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:none}}}' +
    '.cbtn{display:inline-flex;align-items:center;gap:8px;min-height:40px;padding:0 12px 0 10px;border-radius:999px;border:1px solid var(--line,#E6DCCB);background:var(--paper,#FFFDF7);color:var(--ink,#2C2825);font:inherit;font-weight:600;font-size:14.5px;line-height:1;cursor:pointer;flex:none;-webkit-tap-highlight-color:transparent}' +
    '.cbtn img{width:24px;height:18px;border-radius:3px;box-shadow:0 0 0 1px rgba(0,0,0,.14);object-fit:cover;flex:none}' +
    '.cbtn:hover{border-color:var(--ink-2,#6E5D52)}' +
    '.cbtn:focus-visible{outline:3px solid var(--primary,#007A3D);outline-offset:2px}';

  function ensureCss() {
    if (d.getElementById('wcCss')) return;
    var s = d.createElement('style'); s.id = 'wcCss'; s.textContent = CSS; (d.head || d.documentElement).appendChild(s);
  }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function timeIn(c) { try { return new Intl.DateTimeFormat(C.locale, { timeZone: c.tz, hour: 'numeric', minute: '2-digit' }).format(new Date()); } catch (e) { return ''; } }
  var dlg = null, timer = null, opener = null;
  function build(first) {
    var t = function (s, v) { return I18N.t(s, v); };
    var html = '<form method="dialog" class="wc-card" style="display:contents">' +
      '<div class="wc-head"><h2 id="wcTitle">' + esc(first ? t('أهلك وين؟') : t('اختار بلد أهلك')) + '</h2>' +
      '<p>' + esc(t('منوصّل لكل البلاد العربية. اختار البلد، والموقع بيحكيلك بلهجته وبيعرف مدنه وأعياده.')) + '</p>' +
      '<button class="wc-x" value="close" aria-label="' + esc(t('سكّر')) + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button></div>' +
      '<div class="wc-list">' + REGIONS.map(function (r) {
        return '<h3>' + esc(t(r[0])) + '</h3><ul>' + r[1].map(function (code) {
          var c = byCode[code];
          return '<li><button type="button" class="wc-c" data-cc="' + code + '"' + (code === C.code ? ' aria-current="true"' : '') + '>' +
            '<img src="' + base + c.flag + '" alt="" width="34" height="26" loading="lazy"><span><b>' + esc(c.name) + '</b><small>' + esc(c.city || c.clock) + '</small></span><time data-tz="' + c.tz + '"></time></button></li>';
        }).join('') + '</ul>';
      }).join('') + '</div></form>';
    var el = d.createElement('dialog');
    el.className = 'wc-sheet'; el.id = 'wcPicker'; el.setAttribute('aria-labelledby', 'wcTitle'); el.setAttribute('data-no-i18n', '');
    el.innerHTML = html;
    el.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('[data-cc]');
      if (b) { I18N.set(b.getAttribute('data-cc')); return; }
      if (e.target === el) I18N.close();
    });
    el.addEventListener('close', function () {
      clearInterval(timer); timer = null;
      if (!I18N.chosen) I18N.keep();
      if (opener && opener.focus) try { opener.focus(); } catch (e) { }
    });
    return el;
  }
  function paintTimes() { if (!dlg) return; each(dlg.querySelectorAll('time[data-tz]'), function (el) { var c = { tz: el.getAttribute('data-tz') }; el.textContent = timeIn(c); }); }
  I18N.open = function (opts) {
    opts = opts || {};
    ensureCss();
    if (dlg && dlg.parentNode) dlg.parentNode.removeChild(dlg);
    dlg = build(!!opts.first);
    d.body.appendChild(dlg);
    opener = d.activeElement;
    paintTimes(); timer = setInterval(paintTimes, 20000);
    if (dlg.showModal) { try { dlg.showModal(); } catch (e) { dlg.setAttribute('open', ''); } } else dlg.setAttribute('open', '');
    var cur = dlg.querySelector('[aria-current="true"]');
    if (cur) { try { cur.focus({ preventScroll: true }); cur.scrollIntoView({ block: 'center' }); } catch (e) { } }
  };
  I18N.close = function () { if (dlg) { if (dlg.close) { try { dlg.close(); } catch (e) { } } else { dlg.removeAttribute('open'); clearInterval(timer); } } };
  /* every [data-country-btn] shows this country's flag and name, and opens the picker */
  I18N.mount = function (root) {
    ensureCss();
    each((root || d).querySelectorAll('[data-country-btn]'), function (b) {
      if (b.__wc) return; b.__wc = 1;
      var img = b.querySelector('img'), nm = b.querySelector('[data-cname]');
      if (img) { img.src = base + C.flag; img.alt = ''; }
      if (nm) nm.textContent = C.name;
      b.setAttribute('aria-haspopup', 'dialog');
      b.setAttribute('aria-label', I18N.t('البلد: {country}. غيّر البلد'));
      b.addEventListener('click', function (e) { e.preventDefault(); I18N.open(); });
    });
  };
})(window, document);
