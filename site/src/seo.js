export const SITE_ORIGIN = 'https://mmbass.com'
export const SITE_NAME = 'MMB for Logistics'

const home = {
  ar: {
    title: 'MMB for Logistics | نقل حاويات ٢٠ و٤٠ قدم بأسطول مملوك',
    description: 'نقل حاويات جافة ٢٠ و٤٠ قدم للشركات في مصر، بأسطول مملوك، تتبّع GPS، وتأمين وعقود SLA وفق التعاقد. من الميناء إلى منشأتك.',
  },
  en: {
    title: 'MMB for Logistics | B2B container transport in Egypt',
    description: 'Dry 20ft and 40ft FCL container trucking in Egypt on a company-owned fleet, with GPS monitoring, insurance and contracted service levels.',
  },
}

const inner = (arTitle, arDesc, enTitle, enDesc) => ({
  ar: { title: `${arTitle} | ${SITE_NAME}`, description: arDesc },
  en: { title: `${enTitle} | ${SITE_NAME}`, description: enDesc },
})

export const SEO = {
  '/': home,
  '/about': inner('من نحن', 'شركة مصرية لنقل الحاويات للشركات بأسطول مملوك وغرفة تحكم تتتابع كل رحلة.', 'About', 'Corporate overview of MMB Logistics: company-owned fleet, employed drivers and central operational control.'),
  '/services': inner('خدماتنا', 'خدمات نقل الحاويات الجافة ٢٠ و٤٠ قدم: أسطول مخصص، تتبّع GPS، تأمين وفق العقد، SLA، ونقل عبر الحدود.', 'Services', 'Dry 20/40ft FCL trucking, dedicated fleet, GPS tracking, contract insurance, SLA and cross-border moves.'),
  '/services/container-transportation': inner('نقل الحاويات', 'نقل FCL جاف ٢٠ و٤٠ قدم بين الموانئ والمناطق الصناعية في مصر.', 'Container Transportation', 'Dry 20/40ft FCL haulage between Egyptian ports and industrial zones.'),
  '/services/dedicated-fleet': inner('أسطول مخصص', 'شاحنات محجوزة لعملياتك المتكررة بأولوية في الجدولة.', 'Dedicated Fleet', 'Reserved capacity and priority scheduling for recurring volume.'),
  '/services/gps-tracking': inner('التتبّع وبوابة العميل', 'تتبّع GPS لشاحنات MMB ومتابعة للعملاء المتعاقدين.', 'GPS Tracking', 'GPS tracking on MMB trucks and updates for contracted accounts.'),
  '/services/insured-transportation': inner('النقل المؤمَّن', 'تغطية تأمينية تُحدَّد بنودها في عقد النقل.', 'Insured Transportation', 'Insurance cover as specified in the transport contract.'),
  '/services/sla-transport': inner('النقل بعقود SLA', 'مواعيد ومعايير مكتوبة وقابلة للقياس.', 'SLA Transport', 'Written, measurable pickup and delivery commitments.'),
  '/services/cross-border': inner('النقل عبر الحدود', 'نقل بري من مصر إلى السعودية والأسواق الإقليمية.', 'Cross-Border', 'Road freight from Egypt to Saudi Arabia and regional markets.'),
  '/services/logistics-consulting': inner('الاستشارات اللوجستية', 'تحليل تكلفة ومسارات نقل الحاويات وخفض الأرضيات.', 'Logistics Consulting', 'Container transport cost, routing and demurrage consulting.'),
  '/industries': inner('القطاعات', 'نقل حاويات لشركات الشحن و3PL والمستوردين والمصانع ومراكز التوزيع.', 'Industries', 'Container trucking for forwarders, 3PLs, importers, factories and distribution.'),
  '/industries/freight-forwarders': inner('شركات الشحن', 'ذراع نقل بأسطول مملوك لشركات الفورواردرز.', 'Freight Forwarders', 'An owned-fleet trucking arm for freight forwarders.'),
  '/industries/3pl': inner('شركات 3PL', 'سعة نقل ثابتة لشركات اللوجستيات دون شراء أسطول.', '3PL', 'Scalable trucking capacity for 3PLs without fleet ownership.'),
  '/industries/importers': inner('المستوردون', 'استلام الحاوية بعد الإفراج وتسليمها للمنشأة وإعادة الفارغة.', 'Importers', 'Port pickup after clearance, delivery to site, empty return.'),
  '/industries/exporters': inner('المصدّرون', 'نقل حاويات التصدير إلى الميناء قبل موعد الـ Cut-off.', 'Exporters', 'Export containers delivered to port ahead of vessel cut-off.'),
  '/industries/manufacturers': inner('المصانع', 'نقل خامات ومنتجات بمواعيد تبني عليها خطة الإنتاج.', 'Manufacturers', 'Scheduled inbound materials and outbound goods for production continuity.'),
  '/industries/fmcg': inner('FMCG والتوزيع', 'نقل حاويات جافة بأحجام ثابتة لشركات السلع الاستهلاكية.', 'FMCG', 'Dry container transport for recurring FMCG volume.'),
  '/industries/warehousing': inner('المخازن ومراكز التوزيع', 'جدولة استلام وتسليم الحاويات للمخازن ومراكز التوزيع.', 'Warehousing', 'Scheduled container in/out for warehouses and DCs.'),
  '/fleet': inner('الأسطول والتتبع', 'أسطول مملوك لـ MMB مع تتبّع GPS وغرفة تحكم.', 'Fleet & Tracking', 'MMB-owned trucks, GPS tracking and a control room.'),
  '/insights': inner('المدونة', 'أدلة عملية لنقل الحاويات في مصر: أرضيات، عقود، و٢٠ مقابل ٤٠ قدم.', 'Insights', 'Practical guides on container trucking in Egypt: demurrage, contracts, 20 vs 40ft.'),
  '/insights/7-questions': inner('٧ أسئلة قبل التعاقد', 'سبعة أسئلة يجب طرحها على أي شركة نقل حاويات قبل التوقيع.', '7 questions before you sign', 'Seven questions to ask any container trucking company before you sign.'),
  '/insights/port-to-factory': inner('من الميناء إلى المصنع', 'كيف تنقل حاويتك من الميناء إلى المصنع دون أرضيات أو تأخير.', 'Port to factory', 'How to move a container from port to factory without demurrage.'),
  '/insights/20-vs-40': inner('حاوية ٢٠ أم ٤٠ قدم', 'كيف تختار مقاس الحاوية المناسب لشحنتك.', '20ft vs 40ft', 'How to choose between a 20ft and 40ft container.'),
  '/contact': inner('اطلب عرض سعر', 'اطلب عرض سعر لنقل حاويات ٢٠ و٤٠ قدم في مصر.', 'Request a Proposal', 'Request a commercial proposal for 20 ft and 40 ft container transport in Egypt.'),
}

export const ROUTES = Object.keys(SEO)

export function metaFor(path, lang = 'ar') {
  const key = path.replace(/\/$/, '') || '/'
  return (SEO[key] || SEO['/'])[lang] || (SEO[key] || SEO['/']).ar
}

export function setTag(selector, attrs) {
  let el = document.head.querySelector(selector)
  if (!el) {
    el = document.createElement(selector.startsWith('meta') ? 'meta' : selector.startsWith('link') ? 'link' : 'meta')
    document.head.appendChild(el)
  }
  Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v))
  return el
}

export function applySeo(path, lang) {
  const m = metaFor(path, lang)
  const url = `${SITE_ORIGIN}${path === '/' ? '/' : path}`
  document.title = m.title
  setTag('meta[name="description"]', { name: 'description', content: m.description })
  setTag('meta[property="og:title"]', { property: 'og:title', content: m.title })
  setTag('meta[property="og:description"]', { property: 'og:description', content: m.description })
  setTag('meta[property="og:url"]', { property: 'og:url', content: url })
  setTag('meta[property="og:type"]', { property: 'og:type', content: 'website' })
  setTag('meta[property="og:locale"]', { property: 'og:locale', content: lang === 'ar' ? 'ar_EG' : 'en_US' })
  setTag('link[rel="canonical"]', { rel: 'canonical', href: url })
  setTag('link[hreflang="ar"]', { rel: 'alternate', hreflang: 'ar', href: url })
  setTag('link[hreflang="en"]', { rel: 'alternate', hreflang: 'en', href: url })
  let ld = document.getElementById('mmb-ld')
  if (!ld) {
    ld = document.createElement('script')
    ld.type = 'application/ld+json'
    ld.id = 'mmb-ld'
    document.head.appendChild(ld)
  }
  ld.textContent = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_NAME,
    url: SITE_ORIGIN,
    email: 'info@mmbass.com',
    telephone: '+20-2-23104136',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '10th Sector, Ibrahim El-Dowiny St., Block 3, Plot 64',
      addressLocality: 'Maadi',
      addressRegion: 'Cairo',
      addressCountry: 'EG',
    },
  })
}
