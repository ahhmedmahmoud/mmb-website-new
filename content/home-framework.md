# HOME PAGE — Content Framework (Section 16 Format)

> **Status:** Draft v1 · 2026-12-13
> **Based on:** MASTER FRAMEWORK §16 · MMB Brand Persona (approved) · Competitor analysis (NOSCO, OTS, HSuez, Elmenawy, Trella, Naqla)
> **TOV:** Clear. Direct. Warm. · **Arabic register:** 100% MSA with Egyptian sensibility (zero colloquial)
> **Notation:** `[Information Required]` = needs client confirmation before launch · `[SEO]` = ranking target

---

## 1 · Page Objective

Convert B2B visitors (freight forwarders, 3PLs, importers, factory logistics managers) into qualified RFQ leads by establishing that MMB **owns** its fleet, **operates** a 24/7 control room, and **commits in writing** via SLA contracts — three claims the broker/platform competitors cannot match.

## 2 · Primary Audience

- **Freight forwarders** needing a reliable asset-owning sub-contractor for inland container moves (not another broker)
- **3PL operations managers** tired of unverified capacity from sub-sub-contractors
- **Import/export managers** at factories (FMCG, pharma, consumer goods) who care about on-time delivery + cargo integrity
- **Freight brokers** who want MMB as their silent "trucking arm" for client-facing contracts

## 3 · Primary CTA

**«اطلب عرض سعر»** → `/contact` (form: route, container size, monthly volume, contact)
**Secondary CTA:** «تعرّف على آلية العمل» → `#process`

## 4 · Page Narrative

A B2B reader lands on a page that is not a brochure. It opens with a confident one-line claim ("الطريق نحفظه.. ونحميه"), proves it in 15 seconds with a live 3D view of the journey and four verifiable trust markers (owned fleet, GPS, insurance, SLA). From there, the narrative walks the reader through: **who we are → what we do → why it matters → what we move → how we operate → where we reach → how to start → the problem we solve → the proof → the ask.** By the final CTA, the reader has seen enough evidence to request a quote without a sales call in between.

---

## SECTION A — Hero

**Headline (AR):** الطريق نحفظه.. ونحميه.
**Headline (EN):** We know the road. We own the journey.
**Eyebrow:** نقل حاويات ٢٠ و٤٠ قدم · B2B
**Body:** شاحنات نملكها. سائقون دربناهم بأيدينا. وغرفة تحكم ترصد شحنتك طوال الطريق.
**Primary CTA:** اطلب عرض سعر
**Secondary CTA:** تعرّف على آلية العمل

**Visual Direction:** Fullscreen 3D cinematic scene of a container truck moving across an isometric route: Port → Road → Facility → Return. Four interactive scene tabs at bottom. Side GPS rail with 4 dots indicating journey progress. Minimal yellow accent (one word underline only).

**UX Notes:**
- Hero height: 100vh on first screen, 400vh total (sticky-scroll with scene progression)
- Scroll indicator at bottom, mono typeface, pulsing animation
- 3D scene pauses when offscreen (performance)
- Scene tabs are clickable (snap scroll to that camera angle)

**SEO Notes:**
- `<h1>` = headline
- Meta title: "MMB for Logistics | نقل حاويات ٢٠ و٤٠ قدم بأسطول مملوك"
- Primary keywords: نقل حاويات مصر، نقل حاويات ٢٠ قدم، نقل حاويات ٤٠ قدم، شركة نقل حاويات القاهرة
- Secondary: نقل حاويات من الميناء، نقل بري للحاويات، container trucking Egypt

---

## SECTION B — About (Positioning Statement)

**Headline:** لسنا وسيطًا ولا منصة.. نحن شريك نقل.
**Eyebrow:** من نحن

**Body:**
شركة مصرية متخصصة في نقل الحاويات للشركات. أسطولنا مملوك بالكامل، وسائقونا موظفون لدينا، وغرفة التحكم تتابع كل رحلة. الشركة التي تتعاقد معها هي التي تنفّذ الشحنة.. دون سلاسل مقاولين، ولا طرف ثانٍ تسأله عن حاويتك. ولأن الأسطول مملوك لنا بالكامل، تعتمد علينا شركات شحن ووسطاء كذراع تنفيذ لعملائهم.

**CTA:** تعرّف علينا أكثر → `/about`

**Visual Direction:** Full-width section, text left-aligned (RTL), large display heading, body text in `--text-2`. Behind: a subtle cinematic shot or 3D rendered MMB truck [Placeholder for now].

**UX Notes:**
- Section padding: `clamp(96px, 14vw, 200px)`
- Heading max-width: 16ch for intentional line breaks
- Reveal animation: mask-slide on heading + fade-up on body

**SEO Notes:**
- Internal link to `/about`
- Semantic markup: `<section>` with `<h2>`

---

## SECTION C — Services (What we do)

**Headline:** كل ما تحتاجه حاويتك.. من التحميل حتى التسليم.
**Eyebrow:** خدماتنا

**Body (lead):**
سبع خدمات أساسية مبنية على نفس الأسطول ونفس غرفة التحكم. تختار ما يناسبك.. ونحن ننفّذ.

**Services (7 cards):**

1. **نقل الحاويات** — من الرصيف إلى باب منشأتك، ومن منشأتك إلى الرصيف. ٢٠ و٤٠ قدم FCL.
2. **أسطول مخصص** — لديك شحنات أسبوعية؟ نخصّص شاحنات تحت تصرفك، بأولوية في الجدولة.
3. **التتبّع وبوابة العميل** — شاشة واحدة لجميع شحناتك: موقعها، حالتها، تقاريرها، وربط مباشر بنظامك.
4. **النقل المؤمَّن** — الشاحنة والشحنة والسائق، جميعها مغطاة بالتأمين. وتغطية إضافية للبضائع عالية القيمة.
5. **النقل بعقود SLA** — مواعيد مكتوبة، ومعايير نقيسها معك، وبنود ثابتة من رحلة إلى أخرى.
6. **النقل عبر الحدود** — من مصر إلى السعودية والأسواق الإقليمية. ننسّق إجراءات الجمارك ونسلّم إلى باب العميل.
7. **الاستشارات اللوجستية** — ندرس عملية النقل لديك بالأرقام، ونقترح نموذجًا أخف تكلفةً.

**CTA:** استكشف كل الخدمات → `/services`

**Visual Direction:** 7 cards in asymmetric grid (3+4 or 2+2+3). Each card: icon + title + 2-line description. Hover: yellow border + lift. Dark backdrop (`--paper-2`).

**UX Notes:**
- Service titles at `clamp(20px, 2vw, 28px)` display font
- Icons use `--y` on outlined background
- Each card links to `/services#<slug>`

**SEO Notes:**
- Each service title is an `<h3>`
- Target keywords: نقل حاويات مؤمَّن، عقود SLA نقل، تتبع حاويات GPS، نقل عبر الحدود مصر السعودية

---

## SECTION D — Why MMB (Differentiators)

**Headline:** ليس كل نقل آمنًا.. MMB يد أمينة.
**Eyebrow:** لماذا MMB

**7 reasons (one dominant + 6 supporting):**

- **[BIG] أسطول مملوك ١٠٠٪** — شاحنة MMB هي فعلًا شاحنة MMB. لا مقاول من الباطن، ولا «السائق وجد رحلة أخرى».
- **غرفة تحكم ٢٤/٧** — فريق يرى شحنتك بينما تنام. وأي ملاحظة تصلك منّا قبل أن تسأل.
- **تأمين شامل** — الشاحنة والشحنة والسائق جميعها مغطاة. المخاطرة التي يتجاهلها السوق.. نحن نحملها.
- **تخصص واحد** — حاويات ٢٠ و٤٠ قدم للشركات. لا نقدّم كل الخدمات اللوجستية.. نتقن هذه.
- **عقد SLA واضح** — مواعيد مكتوبة، معايير نقيسها معك، وبند واضح للوقود. بلا فواتير مفاجئة.
- **ربط API مع نظامك** — بيانات التتبّع تصل إلى نظامك مباشرة، لتقدّمها لعميلك باسمك أنت.
- **شحنات عالية القيمة** — إجراءات تأمين ومتابعة أعلى للبضائع ذات القيمة المرتفعة.

**Visual Direction:** 3-column grid. Left column: one large dark card ("أسطول مملوك ١٠٠٪") with yellow accent glow. Other 6: smaller cards with icon + title + line. Yellow hover border.

**UX Notes:**
- Grid: 3 cols → 2 cols at 960px → 1 col at 640px
- Big card spans full height on desktop

**SEO Notes:**
- Target: شركة نقل حاويات موثوقة، نقل حاويات بتأمين شامل، أسطول مملوك نقل

---

## SECTION E — Container Showcase

**Headline:** تخصصنا: الحاويات الكاملة ٢٠ و٤٠ قدم.
**Eyebrow:** الحاويات التي ننقلها

**Body:**
نركّز على نوعين لنتقنهما: الحاويات القياسية ٢٠ قدم للبضائع الثقيلة، و٤٠ قدم للبضائع الحجمية.

**Specs Table (per size):**
- الطول الخارجي · العرض · الارتفاع · السعة · الحمولة القصوى
- ٢٠ قدم: ٦٫٠٦ م · ٢٫٤٤ م · ٢٫٥٩ م · ≈ ٣٣ م³ · ≈ ٢٨ طن
- ٤٠ قدم: ١٢٫١٩ م · ٢٫٤٤ م · ٢٫٥٩ م · ≈ ٦٧ م³ · ≈ ٢٦ طن

**Note:** القيم تقريبية للحاويات القياسية الجافة، وتختلف الحمولة المسموح بها على الطريق وفق اللوائح.

**Visual Direction:** Interactive 3D container model, draggable to spin. Toggle between 20ft and 40ft. Specs appear as overlay panel on the side.

**UX Notes:**
- Drag hint: «اسحب لتدوير الحاوية»
- Specs fade-in with stagger animation on toggle

**SEO Notes:**
- Mark up specs as `<dl>` with `<dt>/<dd>` pairs for semantic clarity
- Target: مواصفات حاوية ٢٠ قدم، مواصفات حاوية ٤٠ قدم

---

## SECTION F — Fleet & Control Room (NEW SECTION — not in current site)

**Headline:** أسطولنا.. وعيوننا على الطريق.
**Eyebrow:** الأسطول والغرفة

**Body:**
`[Information Required: fleet count — e.g., "X شاحنة"]` شاحنة مملوكة بالكامل، مجهّزة بنظام تتبّع GPS، وتُتابَع من غرفة تحكم لا تنام. فريق عملياتنا يرى موقع كل شاحنة، وحالة كل شحنة، لحظة بلحظة.

**Two columns:**

**العمود الأول — الأسطول:**
- `[Information Required]` شاحنة تراكتور (رأس سحب) مملوكة
- نوعان من المقطورات:
  - **براد (Reefer) 13.60 م** — للشحنات المبرّدة والمجمدة
  - **ستائرية (Curtainsider) 13.60 م** — للشحنات الجافة
- عمر الأسطول: `[Information Required]`
- نسبة التجديد السنوي: `[Information Required]`

**العمود الثاني — غرفة التحكم:**
- يعمل ٢٤ ساعة يوميًا، ٧ أيام أسبوعيًا
- تتبّع GPS لحظي لكل شاحنة
- إنذار مبكر للتأخيرات قبل حدوثها
- تواصل مباشر مع السائق في أي لحظة
- تقارير دورية للعميل

**CTA:** تابع الأسطول والتتبع → `/fleet`

**Visual Direction:** Split-screen layout. Left: stylized dashboard mockup showing GPS map with moving truck dots + alerts. Right: 3D render of MMB branded truck. Both with subtle animated elements.

**UX Notes:**
- Dashboard can be a looping GIF or Lottie animation
- Mobile: stack vertically, dashboard first

**SEO Notes:**
- Target: غرفة تحكم نقل، تتبع حاويات لايف، أسطول نقل حاويات مصر

---

## SECTION G — Two-Way (Import + Export)

**Headline:** من الميناء إلى منشأتك.. ومن منشأتك إلى الميناء.
**Eyebrow:** في الاتجاهين

**Two cards:**

1. **استيراد** (ميناء ← منشأة)
   نستلم الحاوية فور الإفراج عنها ونسلّمها لمصنعك أو مخزنك، ثم نعيد الحاوية الفارغة إلى الميناء.

2. **تصدير** (منشأة ← ميناء)
   ننقل حاويات التصدير من موقع التعبئة إلى الميناء قبل موعد الـ Cut-off، أو عبر الحدود إلى الأسواق الإقليمية.

**Visual Direction:** Two horizontal flowing paths. First: left-to-right with port icon → truck → factory icon. Second: right-to-left with factory → truck → port. Animated on scroll.

**UX Notes:**
- Reveal animation plays when section enters viewport
- Icons use brand chevron accent

**SEO Notes:**
- Target: نقل حاويات استيراد، نقل حاويات تصدير، نقل حاويات قبل Cut-off

---

## SECTION H — Industries

**Headline:** إن كانت حاوياتك بحاجة إلى التحرك.. فنحن معك.
**Eyebrow:** القطاعات التي نخدمها

**Items (6 industries):**
- شركات الشحن والفورواردرز
- شركات 3PL واللوجستيات
- المستوردون والمصدّرون
- المصانع
- شركات FMCG
- المخازن ومراكز التوزيع

**CTA:** استكشف القطاعات بالتفصيل → `/industries`

**Visual Direction:** 3x2 grid of hover-reactive cards. Each card: industry icon + name + a small arrow indicator.

**UX Notes:**
- Arrow icon rotates 360° on hover
- Cards keep same height

**SEO Notes:**
- Target per industry: نقل حاويات لـ[قطاع]، مثل «نقل حاويات للمصانع» و«نقل حاويات لشركات الشحن»

---

## SECTION I — Coverage (Map)

**Headline:** من موانئ مصر إلى مناطقها الصناعية.. وحتى السعودية.
**Eyebrow:** نطاق التغطية

**Body:**
نخدم موانئ الإسكندرية والدخيلة، وبورسعيد شرق وغرب، ودمياط، والسخنة، وسفاجا، ونربطها بالمناطق الصناعية الكبرى. وعبر الحدود نصل إلى ضبا في السعودية، ونعمل من منفذ نويبع – العقبة، ومنفذ السلوم قريبًا.

**Places list (9):**
- موانئ: الإسكندرية والدخيلة، بورسعيد شرق وغرب، دمياط، السخنة، سفاجا
- مناطق صناعية: القاهرة، ٦ أكتوبر، العاشر من رمضان
- حدود: منفذ نويبع – العقبة، السلوم (قريبًا)
- خارجية: ضبا – السعودية

**Visual Direction:** Interactive 3D map of Egypt + KSA border. Clickable city pins. Routes drawn between ports and industrial zones. Day-night toggle optional.

**UX Notes:**
- Click a pin → camera zooms to that city, info panel appears
- Legend: port / industrial zone / border crossing / international destination
- Hint: «اضغط على أي مدينة للاقتراب منها»
- Reset button: «عرض مصر كاملة»

**SEO Notes:**
- Target: نقل حاويات من ميناء الإسكندرية، نقل حاويات بورسعيد، نقل حاويات مصر السعودية

---

## SECTION J — Process (How it works)

**Headline:** أربع خطوات.. وحاويتك على الطريق.
**Eyebrow:** آلية العمل

**Steps:**
1. **تواصل معنا** — حدّد المسار ونوع الحاوية والكمية.
2. **استلم عرضك** — عرض سعر واضح واتفاقية SLA مكتوبة.
3. **نتولى التحميل** — شاحنتنا وسائقنا في الموعد المحدد.
4. **تابع حتى التسليم** — لحظة بلحظة عبر بوابة العميل.

**CTA:** اطلب عرض سعر الآن → `/contact`

**Visual Direction:** Horizontal 4-step rail. Each step: number (mono font, large) + title + description. Connected by a thin yellow line that fills on scroll.

**UX Notes:**
- Mobile: vertical stack with numbered circles
- Active step on scroll highlights with yellow accent

**SEO Notes:**
- Mark up as `<ol>` with `<li>` for steps
- Target: كيف تطلب نقل حاويات، خطوات تعاقد نقل حاويات

---

## SECTION K — Problem (The pain)

**Headline:** الشاحنة لم تصل.. ولا أحد يعرف أين الشحنة.
**Eyebrow:** لماذا يمثل النقل تحديًا في مصر؟

**Body:**
إن كنت تعمل في الشحن أو التصدير، فالمشهد مألوف: مقاول يُرسل شاحنة ليست له، سائق لا يرد على الهاتف، ولا تتبّع تطمئن به عميلك. وإن وقع طارئ، لا تأمين يحميك. هذا ليس سوء حظ.. هو نمط عمل السوق.

**3-Card Comparison:**
| | **المقاولون** | **الشاحنات الفردية** | **MMB** |
|---|---|---|---|
| | يعملون بشاحناتهم وشاحنات من شبكتهم؛ فتتوزع المسؤولية على أطراف كثيرة. | تكلفة أقل، لكن دون تأمين أو تتبّع أو ضمان للحضور. | نعمل بشاحناتنا فقط. شاحنتنا، وسائقنا، ومسؤوليتنا. |

**Visual Direction:** 3 cards side-by-side. First two have muted grey borders; MMB card has yellow accent + chevron icon + slight scale-up emphasis.

**UX Notes:**
- Cards reveal on scroll with stagger
- MMB card draws the eye via color and scale

**SEO Notes:**
- Target: مخاطر نقل الحاويات، مشاكل شركات النقل في مصر

---

## SECTION L — Stats + Moving Ticker

**Stats (4 numbers):**
- `[Information Required]` شاحنة · أسطول مملوك للشركة
- `[Information Required]` ميناء · نغطيها شهريًا
- `٢٤/٧` · غرفة تحكم تتابع كل شحنة
- `١٠٠٪` · تأمين على كل حاوية

**Alt verified-today version (if numbers not ready):**
- `١٠٠٪` أسطول مملوك
- `GPS` تتبّع مباشر لكل شاحنة
- `٢٠/٤٠` قدم · حاويات FCL
- `SLA` عقود بالتزامات واضحة

**Moving Ticker:**
نحرّك مصر إلى الأمام.. حاوية تلو الأخرى. · للنقل اليوم شأن كبير. · [تكرار]

**Visual Direction:** Stats in a horizontal 4-column strip with vertical dividers (Bloomberg Terminal feel). Numbers in large JetBrains Mono. Ticker above with horizontal auto-scroll, chevron separators.

**UX Notes:**
- Numbers animate with count-up when section enters viewport
- Ticker pauses on hover

**SEO Notes:**
- Marked up with `<dl>` pattern for screen readers

---

## SECTION M — Insights (Blog teasers)

**Headline:** اعرف الطريق قبل أن تشحن.
**Eyebrow:** من المدونة

**3 posts:**
1. **أدلة عملية** — كيف تنقل حاويتك من الميناء إلى المصنع دون أرضيات أو تأخير
2. **أدلة عملية** — حاوية ٢٠ أم ٤٠ قدم؟ كيف تختار
3. **العقود والتكاليف** — ٧ أسئلة يجب طرحها على أي شركة نقل قبل التعاقد

**Read CTA per card:** اقرأ →

**Visual Direction:** 3-card grid. Each card: category tag (small) + title (large) + read link. Thumbnail image optional [Placeholder].

**UX Notes:**
- Full card is clickable (not just the read link)
- Hover: yellow accent on title

**SEO Notes:**
- Target: blog posts rank for long-tail logistics queries
- Each card has schema.org/Article markup

---

## SECTION N — Final CTA

**Headline:** خطوتك الأولى تفتح لك الطريق.

**Body:**
نرحّب بشراكات جديدة مع شركات الشحن والمصانع والمصدّرين الباحثين عن نقل يُعتمد عليه. أرسل لنا تفاصيل أعمالك، وسنتواصل معك بعرض خلال يوم عمل واحد.

**Primary CTA:** اطلب عرض سعر → `/contact`
**Secondary:** أو اتصل بنا على `+2 022 310 4136`

**Visual Direction:** Full-width yellow section with massive display heading (up to 140px). Dark body text for high contrast. Moving truck lane at the bottom.

**UX Notes:**
- Section is intentionally oversized to feel like an ending
- The yellow is the one earned moment of color in the page
- Border-radius on top: creates a ribbon effect above footer

**SEO Notes:**
- Target: اطلب عرض سعر نقل حاويات، تواصل شركة نقل حاويات

---

## Validation List (needs client confirmation before launch)

| # | Claim | Status |
|---|---|---|
| 1 | Fleet size (truck count) | ⏳ awaiting |
| 2 | Monthly trip volume | ⏳ awaiting |
| 3 | Named customer logos (with permission) | ⏳ awaiting |
| 4 | Insurance amount/underwriter | ⏳ awaiting |
| 5 | Founding year framing ("شركة جيل جديد" vs. "experienced founders") | ⏳ awaiting |
| 6 | ISO/FIATA certification status | ⏳ awaiting |
| 7 | Driver count + training program details | ⏳ awaiting |
| 8 | Response time SLA (hours?) | ⏳ awaiting |
| 9 | Actual photography (trucks, drivers, control room) | ⏳ awaiting |
| 10 | Blog content (3 articles for insights section) | ⏳ awaiting |

---

## Global SEO Strategy

**Primary (home page targets):**
- نقل حاويات مصر
- شركة نقل حاويات القاهرة
- نقل حاويات ٢٠ قدم
- نقل حاويات ٤٠ قدم
- نقل حاويات من الميناء

**Secondary:**
- نقل حاويات الإسكندرية
- نقل حاويات بورسعيد
- شركة نقل بري حاويات
- نقل حاويات بتتبّع GPS
- نقل حاويات مؤمَّن

**Long-tail:**
- أسعار نقل الحاويات من الإسكندرية للقاهرة
- شركات نقل حاويات موثوقة في مصر
- نقل حاويات من مصر للسعودية

**Meta Description:**
نقل حاويات ٢٠ و٤٠ قدم للشركات في مصر، بأسطول مملوك ١٠٠٪، تتبّع GPS لايف، وتأمين شامل وعقود SLA. من الميناء إلى منشأتك، ومن منشأتك إلى العالم.

---

## Sign-off

Once this framework is approved:
1. I translate it into English (same structure)
2. Update `i18n.js` with final copy
3. Build the new Fleet+ControlRoom section (currently missing from site)
4. Replace placeholders as `[Information Required]` items are confirmed
5. Produce the same framework doc for About, Services, Industries, Fleet, Insights, Contact pages
