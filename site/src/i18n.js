import { createContext, useContext } from 'react'

export const LangContext = createContext({ lang: 'ar', t: (k) => k })
export const useLang = () => useContext(LangContext)

export const content = {
  ar: {
    nav: ['الرئيسية', 'من نحن', 'خدماتنا', 'القطاعات', 'الأسطول والتتبع', 'المدونة'],
    navTo: ['/', '/about', '/services', '/industries', '/fleet', '/insights'],
    quote: 'اطلب عرض سعر',
    langSwitch: 'EN',
    hero: {
      eyebrow: 'نقل حاويات ٢٠ و٤٠ قدم · B2B',
      title: ['الطريق حافظنا..', 'وحافظينه.'],
      sub: 'ننقل حاوياتك من الميناء إلى منشأتك ومنها إلى الميناء، بأسطول مملوك لنا بالكامل، وتتبّع مباشر على مدار الساعة، وتغطية تأمينية شاملة لكل رحلة.',
      cta2: 'تعرّف على آلية العمل',
      hint: 'اضغط على الشاحنة لعرض بيانات الرحلة',
      usp: [
        ['أسطول مملوك ١٠٠٪', 'تُحمَّل الحاوية على شاحنة MMB، لا شاحنة مقاول'],
        ['تتبّع GPS + تأمين شامل', 'موقعها أمامك لحظة بلحظة، ومؤمَّن عليها بالكامل'],
        ['في موعد الـ SLA', 'وصلت إلى باب المنشأة كما تم الاتفاق'],
        ['تم التسليم ✓', 'والشاحنة عائدة للرحلة التالية'],
      ],
    },
    scenes: [
      { k: 'الميناء', d: 'نستلم حاويتك من الرصيف فور الإفراج عنها.' },
      { k: 'الطريق', d: 'شاحنتنا وسائقنا، وشحنتك تحت نظرك طوال الرحلة.' },
      { k: 'المنشأة', d: 'تسليم على باب منشأتك في موعد الـ SLA.' },
      { k: 'العودة', d: 'إعادة الحاوية الفارغة أو نقل حاوية التصدير معنا.' },
    ],
    truckCard: {
      trip: 'رقم الرحلة', box: 'حاوية', from: 'من', to: 'إلى', status: 'الحالة',
      transit: 'في الطريق', eta: 'الوصول المتوقع', insured: 'مؤمَّنة', gps: 'GPS مباشر',
      sample: 'بيانات توضيحية', close: 'إغلاق',
      routes: [['ميناء الإسكندرية', '٦ أكتوبر'], ['ميناء بورسعيد شرق', 'العاشر من رمضان'], ['ميناء الدخيلة', 'القاهرة'], ['ميناء سفاجا', 'ضبا – السعودية']],
    },
    stats: [
      ['١٠٠٪', 'أسطول مملوك للشركة'],
      ['GPS', 'تتبّع مباشر لكل شاحنة'],
      ['٢٠ / ٤٠', 'قدم · حاويات FCL'],
      ['SLA', 'عقود بالتزامات واضحة'],
    ],
    moving: {
      title: 'نحرّك مصر إلى الأمام.. حاوية تلو الأخرى.',
      tag: 'النقل بقى ليه كبير.',
    },
    problem: {
      eyebrow: 'لماذا يمثل النقل تحديًا في مصر؟',
      title: 'الشاحنة لم تصل.. ولا أحد يعرف أين الشحنة.',
      body: 'إن كنت تعمل في الشحن أو التصدير، فالمشهد مألوف لك: مقاول يرسل شاحنة لا يملكها، وسائق يتعذّر الوصول إليه، ولا تتبّع تطمئن به عميلك، وإن وقع طارئ.. لا تأمين يغطيك. هذا ليس سوء حظ، بل نمط عمل سائد في السوق.',
      cards: [
        ['المقاولون', 'يعملون بشاحناتهم وشاحنات من شبكتهم؛ فتتوزع المسؤولية على أطراف كثيرة.'],
        ['الشاحنات الفردية', 'تكلفة أقل، لكن دون تأمين أو تتبّع أو ضمان للحضور.'],
        ['MMB', 'نعمل بشاحناتنا فقط. شاحنتنا، وسائقنا، ومسؤوليتنا.'],
      ],
    },
    about: {
      eyebrow: 'من نحن',
      title: 'لسنا وسيطًا ولا منصة.. نحن شريك نقل.',
      body: 'MMB شركة مصرية متخصصة في نقل الحاويات للشركات. نموذجنا واضح: نمتلك الشاحنات، وندير السائقين بأنفسنا، ونوظّف التقنية لنرفع عنك عبء المتابعة. ولأن الأسطول ملكنا، تعتمد علينا أيضًا شركات الشحن والوسطاء كذراع تنفيذ لشحنات عملائهم. حين تتعاقد مع MMB تحصل على MMB — المعدات نفسها، ومعايير السائقين نفسها، ومستوى الخدمة نفسه، في كل مرة.',
      link: 'تعرّف علينا أكثر',
    },
    services: {
      eyebrow: 'خدماتنا',
      title: 'كل ما تحتاجه حاويتك.. من التحميل حتى التسليم.',
      items: [
        ['نقل الحاويات', 'حاويات ٢٠ و٤٠ قدم بين الموانئ والمصانع والمخازن والمناطق الصناعية.'],
        ['أسطول مخصص', 'لأعمالك المتكررة: شاحنات ثابتة وأولوية في الجدولة.'],
        ['التتبّع وبوابة العميل', 'موقع شحنتك لحظة بلحظة، وسجل رحلاتك وتقاريرها، وربط API بأنظمتك.'],
        ['النقل المؤمَّن', 'تغطية تأمينية شاملة للشاحنة والشحنة والسائق، وحماية معززة للشحنات عالية القيمة.'],
        ['النقل بعقود SLA', 'مواعيد ومعايير مكتوبة وقابلة للقياس.'],
        ['النقل عبر الحدود', 'نقل بري إقليمي من الإجراءات الجمركية والحدودية حتى التسليم النهائي.'],
        ['الاستشارات اللوجستية', 'تحليل عمليات النقل لديك وتصميم نموذج أكثر كفاءة وأقل تكلفة.'],
      ],
    },
    why: {
      eyebrow: 'لماذا MMB',
      title: 'مش كل نقل أمان.. MMB إيد أمينة.',
      items: [
        ['أسطول مملوك ١٠٠٪', 'لا مقاولين من الباطن، ولا «الشاحنة تأخرت لأن السائق وجد رحلة أخرى».'],
        ['رؤية كاملة للطريق', 'كل شاحنة مزوّدة بـ GPS ومتصلة بمنصتنا؛ فتقدّم لعميلك معلومة دقيقة لا «قرّب يوصل».'],
        ['تأمين شامل', 'للشاحنة والشحنة والسائق. المخاطرة التي يتجاهلها أغلب السوق، نتحملها نحن.'],
        ['عقود بمعايير واضحة', 'اتفاقيات SLA، ومواعيد تسليم ملزمة، وبند واضح لتعديل أسعار الوقود.'],
        ['تخصص واحد', 'حاويات ٢٠ و٤٠ قدم FCL للشركات. لا نقدّم كل شيء؛ نركّز على هذا وحده.'],
        ['ربط API مع أنظمتك', 'بيانات التتبّع تصل مباشرة إلى نظامك، لتقدّمها لعملائك باسم شركتك.'],
        ['حماية الشحنات عالية القيمة', 'إجراءات تأمين ومتابعة معززة للبضائع ذات القيمة المرتفعة.'],
      ],
    },
    twoWay: {
      eyebrow: 'في الاتجاهين',
      title: 'من الميناء إلى منشأتك.. ومن منشأتك إلى الميناء.',
      items: [
        ['استيراد', 'ميناء ← منشأة', 'نستلم الحاوية فور الإفراج عنها ونسلّمها لمصنعك أو مخزنك، ثم نعيد الحاوية الفارغة إلى الميناء.'],
        ['تصدير', 'منشأة ← ميناء', 'ننقل حاويات التصدير من موقع التعبئة إلى الميناء قبل موعد الـ Cut-off، أو عبر الحدود إلى الأسواق الإقليمية.'],
      ],
    },
    team: {
      eyebrow: 'فريق التشغيل والمتابعة',
      title: 'الفريق اللي وراء كل رحلة.',
      body: 'التقنية وحدها لا تكفي. من غرفة تحكم تعمل ٢٤ ساعة، يتابع فريقنا كل شاحنة وكل شحنة، ويتدخل قبل أن تتحول الملاحظة إلى مشكلة، ويُبقيك على اطلاع.. دون أن تضطر للسؤال.',
      items: [
        ['غرفة التحكم ٢٤/٧', 'نرى كل شاحنة وكل شحنة لحظة بلحظة، ليلًا ونهارًا.', 'eye'],
        ['سائقون مدرَّبون', 'نختارهم ونؤهلهم ونتابع أداءهم بأنفسنا.', 'wheel'],
        ['مدير حساب مخصص', 'جهة اتصال واحدة مسؤولة عن أعمالك.', 'handshake'],
        ['إنذار مبكر', 'إخطار مسبق بأي تأخير محتمل قبل أن تسأل.', 'bolt'],
      ],
    },
    containers: {
      eyebrow: 'الحاويات التي ننقلها',
      title: 'تخصصنا: الحاويات الكاملة ٢٠ و٤٠ قدم.',
      hint: 'اسحب لتدوير الحاوية',
      specs: ['الطول الخارجي', 'العرض', 'الارتفاع', 'السعة', 'الحمولة القصوى'],
      items: [
        { k: '٢٠ قدم', d: 'مناسبة للبضائع الثقيلة كالمعادن والخامات ومواد البناء.', v: ['٦٫٠٦ م', '٢٫٤٤ م', '٢٫٥٩ م', '≈ ٣٣ م³', '≈ ٢٨ طن'] },
        { k: '٤٠ قدم', d: 'الأنسب للبضائع كبيرة الحجم كالسلع الاستهلاكية والأجهزة والأثاث.', v: ['١٢٫١٩ م', '٢٫٤٤ م', '٢٫٥٩ م', '≈ ٦٧ م³', '≈ ٢٦ طن'] },
      ],
      note: 'القيم تقريبية للحاويات القياسية الجافة، وتختلف الحمولة المسموح بها على الطريق وفق اللوائح.',
    },
    industries: {
      eyebrow: 'القطاعات التي نخدمها',
      title: 'إن كانت حاوياتك بحاجة إلى التحرك.. فنحن معك.',
      items: ['شركات الشحن والفورواردرز', 'شركات 3PL واللوجستيات', 'المستوردون والمصدّرون', 'المصانع', 'شركات FMCG', 'المخازن ومراكز التوزيع'],
    },
    process: {
      eyebrow: 'آلية العمل',
      title: 'أربع خطوات.. وحاويتك على الطريق.',
      steps: [
        ['تواصل معنا', 'حدّد المسار ونوع الحاوية والكمية.'],
        ['استلم عرضك', 'عرض سعر واضح واتفاقية SLA مكتوبة.'],
        ['نتولى التحميل', 'شاحنتنا وسائقنا في الموعد المحدد.'],
        ['تابع حتى التسليم', 'لحظة بلحظة عبر بوابة العميل.'],
      ],
    },
    coverage: {
      eyebrow: 'نطاق التغطية',
      title: 'من موانئ مصر إلى مناطقها الصناعية.. وحتى السعودية.',
      body: 'نخدم موانئ الإسكندرية والدخيلة، وبورسعيد شرق وغرب، ودمياط، والسخنة، وسفاجا، ونربطها بالمناطق الصناعية الكبرى. وعبر الحدود نصل إلى ضبا في السعودية، ونعمل من منفذ نويبع – العقبة، ومنفذ السلوم قريبًا.',
      places: ['الإسكندرية والدخيلة', 'بورسعيد شرق وغرب', 'دمياط', 'السخنة', 'سفاجا', 'منفذ نويبع – العقبة', 'السلوم (قريبًا)', 'ضبا – السعودية', 'القاهرة', '٦ أكتوبر', 'العاشر من رمضان'],
      legend: ['ميناء', 'منطقة صناعية', 'منفذ ووجهة خارجية'], hint: 'اضغط على أي مدينة للاقتراب منها', back: 'عرض مصر كاملة',
    },
    insights: {
      eyebrow: 'من المدونة',
      title: 'اعرف الطريق قبل أن تشحن.',
      read: 'اقرأ',
      items: [
        ['أدلة عملية', 'كيف تنقل حاويتك من الميناء إلى المصنع دون أرضيات أو تأخير'],
        ['أدلة عملية', 'حاوية ٢٠ أم ٤٠ قدم؟ كيف تختار'],
        ['العقود والتكاليف', '٧ أسئلة يجب طرحها على أي شركة نقل قبل التعاقد'],
      ],
    },
    cta: {
      title: 'خطوتك الأولى تفتح لك الطريق.',
      body: 'نرحّب بشراكات جديدة مع شركات الشحن والمصانع والمصدّرين الباحثين عن نقل يُعتمد عليه. أرسل لنا تفاصيل أعمالك، وسنتواصل معك بعرض خلال يوم عمل واحد.',
      or: 'أو اتصل بنا على',
    },
    footer: {
      slogan: 'الطريق حافظنا وحافظينه',
      address: 'القطاع العاشر، شارع إبراهيم الدويني، بلوك ٣ قطعة ٦٤، الدور الأرضي، المعادي، القاهرة',
      rights: '© ٢٠٢٦ MMB for Logistics. جميع الحقوق محفوظة.',
      links: 'روابط', contact: 'تواصل',
    },
  },

  en: {
    nav: ['Home', 'About', 'Services', 'Industries', 'Fleet & Tracking', 'Insights'],
    navTo: ['/', '/about', '/services', '/industries', '/fleet', '/insights'],
    quote: 'Request a Quote',
    langSwitch: 'ع',
    hero: {
      eyebrow: '20ft & 40ft Container Transport · B2B',
      title: ['We know the road.', 'The road knows us.'],
      sub: 'We move your containers port-to-door and back — on a 100% company-owned fleet, with live GPS tracking and full insurance on every trip.',
      cta2: 'See How We Work',
      hint: 'Click the truck to see its trip',
      usp: [
        ['100% our own fleet', 'Loaded onto an MMB truck, not a contractor'],
        ['Live GPS + full insurance', 'Seen every second, covered every kilometre'],
        ['On SLA time', 'At your factory door, exactly as agreed'],
        ['Delivered ✓', 'And the truck heads back for the next job'],
      ],
    },
    scenes: [
      { k: 'Port', d: 'We collect your container the moment it clears.' },
      { k: 'On the Road', d: 'Our truck, our driver, your eyes on it the whole way.' },
      { k: 'Factory', d: 'Delivered to your door, on the SLA time.' },
      { k: 'Back to Port', d: 'Empties and export boxes return with us.' },
    ],
    truckCard: {
      trip: 'Trip', box: 'Container', from: 'From', to: 'To', status: 'Status',
      transit: 'In transit', eta: 'ETA', insured: 'Insured', gps: 'Live GPS',
      sample: 'Sample data', close: 'Close',
      routes: [['Alexandria Port', '6th of October'], ['Port Said East', '10th of Ramadan'], ['El Dekheila Port', 'Cairo'], ['Safaga Port', 'Duba – Saudi Arabia']],
    },
    stats: [
      ['100%', 'Company-owned fleet'],
      ['GPS', 'Live tracking on every truck'],
      ['20 / 40', 'ft · FCL containers'],
      ['SLA', 'Contract-grade commitments'],
    ],
    moving: {
      title: 'Moving Egypt forward — one container at a time.',
      tag: 'Transport, done at scale.',
    },
    problem: {
      eyebrow: 'Why trucking in Egypt hurts',
      title: "The truck didn't show. And nobody knows where your cargo is.",
      body: "If you work in freight or exports, you've lived this: a contractor sends a truck that isn't his, a driver goes dark, there's no tracking to share with your client — and when something goes wrong, there's no insurance behind you. That's not bad luck. That's how most of the market operates.",
      cards: [
        ['Contractors', 'Their trucks plus whoever is in their network. Accountability spread thin.'],
        ['Independent trucks', "Cheaper, but no insurance, no tracking, no guarantee they'll show."],
        ['MMB', 'We run only our own trucks. Our truck, our driver, our responsibility.'],
      ],
    },
    about: {
      eyebrow: 'Who we are',
      title: 'Not a broker. A transport partner.',
      body: "MMB is an Egyptian company dedicated to B2B container transport. Our model is simple: own the trucks, manage the drivers ourselves, and use technology so you don't have to worry. And because the fleet is ours, freight companies and brokers also rely on us as the trucking arm for their clients' shipments. When you book MMB, you get MMB — same equipment, same driver standards, same service, every single time.",
      link: 'More about us',
    },
    services: {
      eyebrow: 'Services',
      title: 'Everything your container needs — from pickup to delivery.',
      items: [
        ['Container Transportation', '20ft and 40ft FCL between ports, factories, warehouses and industrial zones.'],
        ['Dedicated Fleet', 'Recurring volume? Reserved capacity and priority scheduling.'],
        ['GPS Tracking & Portal', 'See your shipment live, plus trip history and reports in one place.'],
        ['Insured Transportation', 'Full cover for the truck, cargo and driver on every trip.'],
        ['SLA-Based Transport', 'Written, measurable service standards. What we agree on is what you get.'],
        ['Cross-Border Transport', 'Regional road freight, from customs and border procedures to final delivery.'],
        ['Logistics Consulting', 'We analyse your transport operations and design a leaner, lower-cost model.'],
      ],
    },
    why: {
      eyebrow: 'Why MMB',
      title: 'Not every transport is safe. MMB is safe hands.',
      items: [
        ['100% Owned Fleet', 'No subcontractors, no "the driver took another job."'],
        ['Eyes on the Road', 'Every truck is GPS-tracked and system-connected. Give your clients real answers, not "almost there."'],
        ['Full Insurance', 'Truck, cargo and driver covered. The risk most operators ignore, we carry.'],
        ['Real Contracts', 'SLAs, committed delivery times and a clear fuel-adjustment clause. No surprise invoices.'],
        ['One Specialty', "20/40ft FCL for businesses. We don't do everything — we focus on this."],
        ['API-Connected', 'Tracking data flows straight into your systems, so you can serve your clients under your own brand.'],
        ['High-Value Cargo', 'Enhanced insurance and monitoring for high-value shipments.'],
      ],
    },
    twoWay: {
      eyebrow: 'Both directions',
      title: 'Port to your door — and your door to port.',
      items: [
        ['Import', 'Port → Facility', 'We collect the moment your container clears, deliver to your factory or warehouse, and return the empty to port.'],
        ['Export', 'Facility → Port', 'We move export containers from your loading site to port before cut-off, or across the border to regional markets.'],
      ],
    },
    team: {
      eyebrow: 'Operations & monitoring team',
      title: 'The team behind every trip.',
      body: 'Technology alone is not enough. From a 24-hour control room, our team follows every truck and every shipment, steps in before problems happen, and keeps you informed.',
      items: [
        ['24/7 control room', 'We follow every truck on the road, day and night.', 'eye'],
        ['Trained drivers', 'Selected, trained and supervised by us.', 'wheel'],
        ['Dedicated account manager', 'One accountable point of contact for your business.', 'handshake'],
        ['Early warning', 'Notice of any likely delay before you have to ask.', 'bolt'],
      ],
    },
    containers: {
      eyebrow: 'The containers we move',
      title: 'Our specialty: full 20ft and 40ft containers.',
      hint: 'Drag to rotate',
      specs: ['External length', 'Width', 'Height', 'Capacity', 'Max payload'],
      items: [
        { k: '20 ft', d: 'Ideal for heavy, dense cargo such as metals, raw materials and building supplies.', v: ['6.06 m', '2.44 m', '2.59 m', '≈ 33 m³', '≈ 28 t'] },
        { k: '40 ft', d: 'Best for high-volume cargo such as consumer goods, appliances and furniture.', v: ['12.19 m', '2.44 m', '2.59 m', '≈ 67 m³', '≈ 26 t'] },
      ],
      note: 'Approximate values for standard dry containers; permitted road payload varies with regulations.',
    },
    industries: {
      eyebrow: 'Who we work with',
      title: "If your containers need to move, we're with you.",
      items: ['Freight Forwarders', '3PL & Logistics Providers', 'Importers & Exporters', 'Manufacturers', 'FMCG Companies', 'Warehousing & Distribution'],
    },
    process: {
      eyebrow: 'How it works',
      title: "Four steps, and your container's on the road.",
      steps: [
        ['Tell us', 'Route, container type, volume.'],
        ['Get your offer', 'Clear pricing and a written SLA.'],
        ['We pick up', 'Our truck, our driver, on time.'],
        ['Track to delivery', 'Live, from the portal.'],
      ],
    },
    coverage: {
      eyebrow: 'Coverage',
      title: "From Egypt's ports to its industrial zones — and on to Saudi Arabia.",
      body: 'We serve Alexandria and El Dekheila, Port Said East and West, Damietta, Sokhna and Safaga, linking them to the main industrial zones. Across the border we reach Duba in Saudi Arabia, operate through the Nuweiba – Aqaba crossing, and Salloum is coming soon.',
      places: ['Alexandria & El Dekheila', 'Port Said East & West', 'Damietta', 'Sokhna', 'Safaga', 'Nuweiba – Aqaba crossing', 'Salloum (soon)', 'Duba – Saudi Arabia', 'Cairo', '6th of October', '10th of Ramadan'],
      legend: ['Port', 'Industrial zone', 'Border & abroad'], hint: 'Tap any city to zoom in', back: 'Back to all of Egypt',
    },
    insights: {
      eyebrow: 'Insights',
      title: 'Know the road before you ship.',
      read: 'Read',
      items: [
        ['Guides', 'Port to factory without demurrage or delays'],
        ['Guides', '20ft or 40ft? How to choose'],
        ['Contracts & Costs', '7 questions to ask any trucking company before you sign'],
      ],
    },
    cta: {
      title: 'Your first step opens the road.',
      body: "We're taking on new B2B partners — forwarders, manufacturers and exporters who need transport they can rely on. Send us your details and we'll get back with an offer within one business day.",
      or: 'Or call',
    },
    footer: {
      slogan: 'We know the road.',
      address: '10th Sector, Ibrahim El-Dowiny St., Block 3, Plot 64, Ground Floor, Maadi, Cairo',
      rights: '© 2026 MMB for Logistics. All rights reserved.',
      links: 'Links', contact: 'Contact',
    },
  },
}
