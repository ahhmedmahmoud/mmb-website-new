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
      title: ['الطريق نحفظه..', 'ونحميه.'],
      sub: 'شاحنات نملكها. سائقون دربناهم بأيدينا. وغرفة تحكم ترصد شحنتك طوال الطريق.',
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
      { k: 'الطريق', d: 'شاحنتنا وسائقنا، وشحنتك أمام ناظريك طوال الرحلة.' },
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
      tag: 'للنقل اليوم شأن كبير.',
    },
    problem: {
      eyebrow: 'لماذا يمثل النقل تحديًا في مصر؟',
      title: 'الشاحنة لم تصل.. ولا أحد يعرف أين الشحنة.',
      body: 'إن كنت تعمل في الشحن أو التصدير، فالمشهد مألوف: مقاول يُرسل شاحنة ليست له، سائق لا يرد على الهاتف، ولا تتبّع تطمئن به عميلك. وإن وقع طارئ، لا تأمين يحميك. هذا ليس سوء حظ.. هو نمط عمل السوق.',
      cards: [
        ['المقاولون', 'يعملون بشاحناتهم وشاحنات من شبكتهم؛ فتتوزع المسؤولية على أطراف كثيرة.'],
        ['الشاحنات الفردية', 'تكلفة أقل، لكن دون تأمين أو تتبّع أو ضمان للحضور.'],
        ['MMB', 'نعمل بشاحناتنا فقط. شاحنتنا، وسائقنا، ومسؤوليتنا.'],
      ],
    },
    about: {
      eyebrow: 'من نحن',
      title: 'لسنا وسيطًا ولا منصة.. نحن شريك نقل.',
      body: 'MMB Logistics شركة مصرية متخصّصة في نقل الحاويات بين الشركات (B2B)، تأسّست لتُقدّم الموثوقية والشفافية التي تحتاجها سلاسل الإمداد الحديثة.\nنُشغّل أسطولًا مملوكًا بالكامل، مُجهَّزًا بأنظمة تتبّع GPS لحظية وتغطية تأمينية شاملة، ويقوده سائقون موظّفون لدينا ومُدرَّبون وفق معاييرنا.\nكل شحنة تُتابَع من غرفة تحكّمنا على مدار الساعة، بعقد خدمة واضح (SLA) تعرف فيه مسبقًا ما ستحصل عليه.\nنخدم شركات الشحن، والمصانع، والمصدّرين، ومزوّدي الخدمات اللوجستية (3PLs) عبر أهم محاور الشحن في مصر — ونعمل كذراع تنفيذ لعدد منهم بفضل الأسطول المملوك بالكامل.',
      link: 'تعرّف علينا أكثر',
    },
    services: {
      eyebrow: 'خدماتنا',
      title: 'كل ما تحتاجه حاويتك.. من التحميل حتى التسليم.',
      items: [
        ['نقل الحاويات الجافة', 'من الرصيف إلى باب منشأتك، ومن منشأتك إلى الرصيف. ٢٠ و٤٠ قدم FCL.'],
        ['النقل المبرّد (Reefer)', 'مقطورات برّاد ١٣.٦٠ م للشحنات المبرّدة والمجمّدة بدرجات حرارة مضبوطة.'],
        ['أسطول مخصص', 'لديك شحنات أسبوعية؟ نحتفظ بشاحنات نشغّلها بأنفسنا لخدمتك بأولوية في الجدولة.'],
        ['التتبّع وبوابة العميل', 'شاشة واحدة لجميع شحناتك: موقعها، حالتها، تقاريرها، وربط مباشر بنظامك.'],
        ['النقل المؤمَّن', 'الشاحنة والشحنة والسائق، جميعها مغطاة بالتأمين. وتغطية إضافية للبضائع عالية القيمة.'],
        ['النقل بعقود SLA', 'مواعيد مكتوبة، ومعايير نقيسها معك، وبنود ثابتة من رحلة إلى أخرى.'],
        ['النقل عبر الحدود', 'من مصر إلى السعودية والأسواق الإقليمية. ننسّق إجراءات الجمارك ونسلّم إلى باب العميل.'],
        ['الاستشارات اللوجستية', 'ندرس عملية النقل لديك بالأرقام، ونقترح نموذجًا أخف تكلفةً.'],
      ],
    },
    why: {
      eyebrow: 'لماذا MMB',
      title: 'ليس كل نقل آمنًا.. MMB يد أمينة.',
      items: [
        ['أسطول مملوك ١٠٠٪', 'شاحنة MMB هي فعلًا شاحنة MMB. لا مقاول من الباطن، ولا «السائق وجد رحلة أخرى».'],
        ['غرفة تحكم ٢٤/٧', 'فريق يرى شحنتك بينما تنام. وأي ملاحظة تصلك منّا قبل أن تسأل.'],
        ['تأمين شامل', 'الشاحنة والشحنة والسائق جميعها مغطاة. المخاطرة التي يتجاهلها السوق.. نحن نحملها.'],
        ['تخصص واحد', 'حاويات ٢٠ و٤٠ قدم للشركات. لا نقدّم كل الخدمات اللوجستية.. نتقن هذه.'],
        ['عقد SLA واضح', 'مواعيد مكتوبة، معايير نقيسها معك، وبند واضح للوقود. بلا فواتير مفاجئة.'],
        ['ربط API مع نظامك', 'بيانات التتبّع تصل إلى نظامك مباشرة، لتقدّمها لعميلك باسمك أنت.'],
        ['شحنات عالية القيمة', 'إجراءات تأمين ومتابعة أعلى للبضايع ذات القيمة المرتفعة.'],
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
    fleetRoom: {
      eyebrow: 'الأسطول وغرفة التحكم',
      title: 'أسطولنا.. وعيوننا على الطريق.',
      body: 'شاحنات مملوكة بالكامل، مجهّزة بنظام تتبّع GPS، وتُتابَع من غرفة تحكم لا تنام. فريق عملياتنا يرى موقع كل شاحنة وحالة كل شحنة، لحظة بلحظة.',
      fleet: {
        heading: 'الأسطول',
        intro: 'شاحنات تراكتور مملوكة بالكامل، مع نوعين من المقطورات لتغطية جميع أنواع الشحنات.',
        items: [
          ['براد (Reefer) 13.60 م', 'للشحنات المبرّدة والمجمّدة بدرجات حرارة مضبوطة.', 'shield'],
          ['ستائرية (Curtainsider) 13.60 م', 'للشحنات الجافة ذات التحميل الجانبي السريع.', 'container'],
          ['صيانة داخلية', 'ورشة ومتابعة فنية تحافظ على الأسطول في أعلى جاهزية.', 'wrench'],
        ],
        stat: ['١٠٠٪', 'أسطول مملوك', '— صفر شاحنات مقاول من الباطن'],
      },
      room: {
        heading: 'غرفة التحكم',
        intro: 'عمليات ٢٤/٧ يرصد فيها فريقنا كل شحنة ويتدخّل قبل تحوّل الملاحظة إلى مشكلة.',
        items: [
          ['متابعة ٢٤/٧', 'نرى كل شاحنة وكل شحنة لحظة بلحظة، ليلًا ونهارًا.', 'eye'],
          ['سائقون مدرَّبون', 'نختارهم ونؤهّلهم ونتابع أداءهم بأنفسنا.', 'wheel'],
          ['إنذار مبكر', 'إخطار مسبق بأي تأخير محتمل قبل أن تسأل عنه.', 'bolt'],
          ['مدير حساب مخصّص', 'جهة اتصال واحدة مسؤولة عن أعمالك.', 'handshake'],
        ],
        stat: ['٢٤/٧', 'غرفة تحكم', '— فريق يرى شحنتك بينما تنام'],
      },
      cta: 'تابع الأسطول والتتبع',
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
      slogan: 'الطريق نحفظه ونحميه',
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
      sub: 'Our truck. Our driver. Our control room watching your shipment the whole way.',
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
      title: 'The truck never showed. And nobody knows where your cargo is.',
      body: "If you work in freight or exports, you know the scene: a contractor sends a truck that isn't his, the driver goes dark, there's no tracking you can share with your client. And if something goes wrong, there's no insurance behind you. That's not bad luck — that's how the market runs.",
      cards: [
        ['Contractors', 'Their trucks plus whoever is in their network. Accountability spread thin.'],
        ['Independent trucks', "Cheaper, but no insurance, no tracking, no guarantee they'll show."],
        ['MMB', 'We run only our own trucks. Our truck, our driver, our responsibility.'],
      ],
    },
    about: {
      eyebrow: 'Who we are',
      title: 'Not a broker. A transport partner.',
      body: "MMB Logistics is an Egyptian B2B container transportation company built to deliver the reliability and transparency modern supply chains demand.\nWe operate a fully company-owned fleet, equipped with real-time GPS and comprehensive insurance, driven by in-house drivers trained to our standards.\nEvery shipment is watched 24/7 from our control room, under a written SLA that tells you exactly what you're getting.\nWe serve freight forwarders, manufacturers, exporters and 3PLs across Egypt's major freight corridors — and act as the trucking arm for several of them, thanks to our fully-owned fleet.",
      link: 'More about us',
    },
    services: {
      eyebrow: 'Services',
      title: 'Everything your container needs — from pickup to delivery.',
      items: [
        ['Dry Container Transport', 'Port to your door, and your door to port. 20ft and 40ft FCL.'],
        ['Reefer Transport', '13.60 m refrigerated trailers for chilled and frozen cargo at controlled temperatures.'],
        ['Dedicated Fleet', 'Weekly shipments? We keep trucks running under our control, serving you at priority.'],
        ['GPS Tracking & Portal', 'One screen for every shipment: location, status, reports, and a direct feed into your system.'],
        ['Insured Transportation', 'Truck, cargo and driver are covered. Extra cover for high-value shipments.'],
        ['SLA-Based Transport', 'Written times, measurable standards, and terms that do not shift from one trip to the next.'],
        ['Cross-Border Transport', 'From Egypt to Saudi Arabia and the regional markets. We handle customs and deliver door-to-door.'],
        ['Logistics Consulting', 'We look at your transport in numbers, and propose a leaner, lower-cost model.'],
      ],
    },
    why: {
      eyebrow: 'Why MMB',
      title: 'Not every transport is safe. MMB is safe hands.',
      items: [
        ['100% Our Fleet', 'An MMB truck is actually an MMB truck. No subcontractor, no "the driver took another job."'],
        ['24/7 Control Room', 'Someone is watching your shipment while you sleep. If something needs attention, you hear it from us first.'],
        ['Full Insurance', 'Truck, cargo and driver — all covered. The risk most operators ignore, we carry.'],
        ['One Specialty', "20/40ft FCL for businesses. We don't do everything in logistics — we do this right."],
        ['Clear SLA Contracts', 'Written times, measurable standards and a clear fuel clause. No surprise invoices.'],
        ['API Into Your System', 'Tracking data flows straight into your system, so you can serve your clients under your own name.'],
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
    fleetRoom: {
      eyebrow: 'Fleet & Control Room',
      title: 'Our fleet. Our eyes on the road.',
      body: 'Company-owned trucks, GPS-equipped, watched from a control room that never sleeps. Our operations team sees every truck and every shipment, in real time.',
      fleet: {
        heading: 'The Fleet',
        intro: 'Owned tractor units with two trailer types, built to cover every kind of shipment.',
        items: [
          ['Reefer 13.60m', 'Temperature-controlled trailers for chilled and frozen loads.', 'shield'],
          ['Curtainsider 13.60m', 'Dry-goods trailers with fast side-loading.', 'container'],
          ['In-house maintenance', 'Workshop and technical team keeping the fleet road-ready.', 'wrench'],
        ],
        stat: ['100%', 'Owned fleet', '— zero sub-contractor trucks'],
      },
      room: {
        heading: 'The Control Room',
        intro: '24/7 operations desk tracking every shipment, stepping in before issues become problems.',
        items: [
          ['24/7 monitoring', 'Every truck and every shipment, day and night.', 'eye'],
          ['Trained drivers', 'Selected, trained and supervised by us.', 'wheel'],
          ['Early warning', 'Notice of any likely delay before you have to ask.', 'bolt'],
          ['Dedicated account manager', 'One accountable point of contact for your business.', 'handshake'],
        ],
        stat: ['24/7', 'Control Room', '— a team watching while you sleep'],
      },
      cta: 'Explore fleet & tracking',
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
