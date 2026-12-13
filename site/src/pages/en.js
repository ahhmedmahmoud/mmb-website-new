// Full inner-page content — English. Source: content/*.md
const quote = { type: 'cta', title: "Tell us your route and volume — we'll send a clear offer.", button: 'Request a Quote', href: '/contact' }
const indCta = { type: 'cta', title: "Tell us how your operation runs — we'll suggest the setup.", button: 'Request a Quote', href: '/contact' }

const svcLinks = [
  ['Container Transportation', 'Port to factory, factory to port.', '/services/container-transportation'],
  ['Dedicated Fleet', 'Reserved trucks for recurring volume.', '/services/dedicated-fleet'],
  ['GPS Tracking & Client Portal', 'Your shipment, live.', '/services/gps-tracking'],
  ['Insured Transportation', 'Truck, cargo and driver covered.', '/services/insured-transportation'],
  ['SLA-Based Transport', 'Written and measured.', '/services/sla-transport'],
  ['Cross-Border Transport', 'From customs to final delivery.', '/services/cross-border'],
  ['Logistics Consulting', 'Plan smarter, spend less on transport.', '/services/logistics-consulting'],
]

export default {
  ui: { faq: 'FAQ', fits: 'Best for', youGet: "What you get", related: 'Recommended services', pains: "We know what you're dealing with", how: 'How we solve it', problem: 'The problem', back: 'Back', readTime: 'Read time', notFound: "This page doesn't exist.", home: 'Go home' },

  '/services': { meta: 'Services', blocks: [
    { type: 'hero', eyebrow: 'Our services', title: 'Six services.\nOne operational standard.', body: "At MMB Logistics, we don't do everything in logistics.\nWe specialise in B2B container transport — and build every service on assets we own.", cta: ['Request a Quote', '/contact'] },
{ type: 'challenge',
  marketTag: 'The market challenge',
  marketTitle: 'Scattered services. Lost accountability.',
  marketBody: "Transport, tracking, insurance, contract — each at a different party.\nWhen something breaks, nobody answers for all of it.",
  mmbTag: 'The MMB answer',
  mmbTitle: 'Everything — from one source.',
  mmbBody: "At MMB, the six services run as one integrated system under our control.\nOne party executes, monitors, and answers to you." },
{ type: 'usps', eyebrow: 'What sets every service apart', title: 'Four standards. On every trip. No exceptions.', items: [
  ['Owned fleet', "Every truck in the MMB fleet is registered to the company.\nEvery driver is on our payroll — we don't rent, we don't subcontract. Responsibility never gets split, and answers never get delayed.", 'fleet'],
  ['Live tracking', "GPS on every vehicle, piped into a portal we run ourselves.\nYour shipment's location is visible minute by minute — without a phone call, without a wait.", 'gps'],
  ['Full insurance', 'Truck, cargo and driver — covered by comprehensive insurance on every trip.\nThe risk the market ignores.. we carry it for you.', 'shield'],
  ['SLA contract', 'A written Service Level Agreement, signed before the first trip.\nPickup windows, measurable KPIs, no surprise invoices — because commitment is measured, not spoken.', 'sla'],
]},
{ type: 'links', title: 'The six services', items: svcLinks.slice(0, 6) },
{ type: 'checks', eyebrow: 'Every trip', title: 'No "premium package." This is our baseline.', body: 'Elsewhere, tracking, insurance and contracts are sold as add-ons. With us they come with every trip — no need to ask.', items: ['MMB-owned truck', 'Trained, monitored driver', 'Live GPS', 'Full insurance', 'An operations coordinator who answers'] },
{ type: 'cta', title: "Not sure where to start? Tell us what you move — we'll suggest the setup.", button: 'Talk to us', href: '/contact' },
  ] },

  '/services/container-transportation': { meta: 'Container Transportation', blocks: [
    { type: 'hero', eyebrow: 'Service 01 · Container Transportation', title: 'From port quay to your door.\nOn schedule. Every time.', body: "We provide reliable transportation solutions for 20 ft and 40 ft containers across Egypt's major logistics corridors.\nThrough our company-owned fleet and experienced operations team, we ensure every shipment is managed efficiently, safely, and on schedule from pickup to final delivery.", cta: ['Request a Quote', '/contact'] },
{ type: 'problem', text: "The container's cleared, and the truck is still \"on its way.\" Every hour costs you demurrage, and your production line is waiting." },
    { type: 'cards', eyebrow: 'How we solve it', title: 'No more "the truck is on its way."', items: [['We book ahead', 'Send us the container details and pickup is planned.'], ["Our truck, not a contractor's", 'No driver jumping to a better job.'], ['Watched all the way', 'A coordinator stays on it until delivery.']] },
{ type: 'checks', title: 'What you get', items: ['20/40ft FCL', 'Port ↔ factory', 'Factory ↔ warehouse', 'Empty return', 'GPS tracking', 'Insurance'], fits: 'Importers, exporters, manufacturers, forwarders' },
{ type: 'faq', items: [['Do you move reefers?', "Not at the moment; we focus on dry 20ft and 40ft containers."], ['Do you handle loose cargo or LCL?', 'No, we handle full container loads only.'], ['Which areas do you cover?', "Egypt's key port and industrial corridors, and growing. Tell us your route and we'll confirm."]] },
quote,
] },

'/services/dedicated-fleet': { meta: 'Dedicated Fleet', blocks: [
{ type: 'hero', eyebrow: 'Service 02 · Dedicated Fleet', title: 'Fixed capacity.\nMMB standards.', body: "If your containers move every week, you shouldn't be hunting for a truck every time.\nWe assign you capacity from our own fleet — ran by us, with priority scheduling and our full standards — without the cost of buying, maintaining, or staffing a fleet.", cta: ['Request a Quote', '/contact'] },
    { type: 'problem', text: 'In peak season trucks vanish and rates spike. You need something fixed to plan production around.' },
    { type: 'cards', eyebrow: 'How we solve it', title: 'Fixed capacity to build your plan on.', cols: 2, items: [['Reserved capacity', 'An agreed number of trucks, ready for you.'], ['Priority scheduling', 'Your loads come first.'], ['Flexible', 'Scale up or down with the season.'], ['Familiar faces', 'The same drivers learn your site and procedures.']] },
    { type: 'checks', title: 'What you get', items: ['Dedicated trucks', 'Monthly transport plan', 'Periodic performance report', 'One account coordinator', 'SLA'], fits: 'Manufacturers, FMCG, 3PLs, steady-volume exporters' },
    { type: 'faq', items: [["What's the minimum volume?", "It depends on your route and monthly container count. Talk to us and we'll work it out."], ['How long is the contract?', 'Agreed with you; longer terms mean steadier rates.']] },
    quote,
  ] },

  '/services/gps-tracking': { meta: 'GPS Tracking & Client Portal', blocks: [
    { type: 'hero', eyebrow: 'Service 03 · Client Interface & GPS Tracking', title: 'Your shipment in plain sight.\nAt every stage of the journey.', body: 'Visibility is essential to modern logistics.\nOur Client Portal gives customers real-time access to transportation data, allowing them to track shipments, monitor performance, and stay informed throughout every stage of the journey.', cta: ['Request a Portal Demo', '/contact'] },
    { type: 'problem', text: "Your client asks \"where's my shipment?\" You call the contractor, who calls the driver, who isn't picking up." },
    { type: 'cards', eyebrow: 'How we solve it', title: 'Everything on one screen.', cols: 2, items: [['Live location', 'The truck on the map, in real time.'], ['Trip status', 'Picked up, in transit, arrived, delivered.'], ['History & reports', 'Every past trip and its performance in one place.'], ['API connection', 'Plug the data straight into your own system.']] },
    { type: 'statement', text: 'Give your clients live tracking under your name — without owning a truck.', note: 'For forwarders & 3PLs' },
    { type: 'checks', title: 'What you get', items: ['Client portal account', 'Live tracking', 'Status notifications', 'Downloadable reports', 'API on request'], fits: 'Forwarders, 3PLs, anyone whose client asks "where is it?"' },
    { type: 'faq', items: [['Is tracking extra?', 'No, it comes with every trip.'], ['Can I share a tracking link with my client?', 'Yes.']] },
    quote,
  ] },

  '/services/insured-transportation': { meta: 'Insured Transportation', blocks: [
    { type: 'hero', eyebrow: 'Service 04 · Insured Transportation', title: 'Comprehensive cover.\nFrom pickup to delivery.', body: 'Every shipment transported by MMB is supported by comprehensive insurance coverage, helping clients reduce risk and protect valuable cargo.\nOur commitment to safety and accountability provides added confidence throughout the transportation process.', cta: ['Request a Quote', '/contact'] },
    { type: 'problem', text: 'An independent truck, an accident on the road, damaged goods. Who pays? Usually you.' },
    { type: 'cards', eyebrow: 'How we solve it', title: 'Insurance is part of the trip, not an add-on.', items: [['Truck cover', 'The truck itself is insured, so no equipment risk lands on you.'], ['Cargo cover', 'Your cargo is insured from pickup to delivery.'], ['Driver cover', 'Our drivers are insured, which protects you too.'], ['Clear paperwork', 'Policy documents you can show your client or management.']] },
    { type: 'checks', title: 'Best for', items: ['High-value cargo', 'Exporters', 'Anyone who hates surprises'] },
    { type: 'faq', items: [['What value is covered?', 'Set by cargo type and value, and stated in your offer.']] },
    quote,
  ] },

  '/services/sla-transport': { meta: 'SLA-Based Transport', blocks: [
    { type: 'hero', eyebrow: 'Service 05 · SLA-Based Transportation', title: 'A professional partnership.\nWritten into every contract.', body: 'We operate through structured Service Level Agreements (SLAs) that establish clear expectations, performance standards, and accountability measures.\nThis approach ensures a professional, transparent, and dependable logistics partnership.', cta: ['Request a Quote', '/contact'] },
    { type: 'problem', text: 'A phone agreement, rates that change "because diesel went up," and nothing to point to when a delivery is late.' },
    { type: 'cards', eyebrow: 'How we solve it', title: 'Every commitment written and measured.', cols: 2, items: [['Committed timings', 'Agreed pickup and delivery windows.'], ['Performance KPIs', 'On-time rate measured and reported to you.'], ['Fuel clause', 'Fuel price changes follow a clear formula in the contract. No surprises.'], ['Clear communication', 'Who to call, when, and early notice of any delay.']] },
    { type: 'checks', title: 'Best for', items: ['Businesses needing a long-term partner', 'Forwarders offering SLAs to their own clients'] },
    { type: 'faq', items: [["What if you're late?", 'Commitments and remedies are written into the SLA from day one.']] },
quote,
] },

'/services/cross-border': { meta: 'Cross-Border Transport', blocks: [
{ type: 'hero', eyebrow: 'Service 06 · Cross-Border Transportation', title: 'Connecting businesses across regional markets.\nOn-time. Compliant. Visible.', body: 'We provide reliable cross-border transportation solutions, connecting businesses across regional markets through safe and efficient road freight.\nWith our owned fleet and experienced operations team, we manage every stage — from customs and border procedures to final delivery — with a focus on reliability, visibility, compliance, and on-time delivery.', cta: ['Request a Quote', '/contact'] },
{ type: 'problem', text: 'An international shipment passed between several carriers and agents, missing paperwork at the border, and nobody holding the full picture.' },
{ type: 'cards', eyebrow: 'How we solve it', title: 'One accountable carrier, origin to destination.', cols: 2, items: [['Owned fleet', 'The same truck from pickup to delivery — no carrier hand-offs.'], ['Procedures managed', 'Customs and border formalities built into the trip plan.'], ['Continuous tracking', 'Live GPS visibility for the entire journey.'], ['Compliance & insurance', 'Regulatory compliance and full insurance cover.']] },
{ type: 'checks', title: 'What you get', items: ['Regional road freight', 'Customs coordination', 'GPS tracking', 'Full insurance', 'On-time delivery commitments'], fits: 'Exporters, international forwarders, and businesses trading in regional markets' },
{ type: 'faq', items: [['Which destinations do you serve?', 'We currently reach Duba in Saudi Arabia and operate through the Nuweiba – Aqaba crossing, with Salloum coming soon. Share your destination and we will confirm feasibility and timing.']] },
quote,
] },

'/services/logistics-consulting': { meta: 'Logistics Consulting', blocks: [
{ type: 'hero', eyebrow: 'Service 07 · Logistics Consulting', title: 'Road experience.\nApplied to your decisions.', body: 'We put our operating experience in container transport to work for you.\nWe analyse your current transport operations, pinpoint waste in time and cost, and design a transport model that fits your volume and growth path.', cta: ['Book a consultation', '/contact'] },
{ type: 'problem', text: 'Transport costs that rise every year, recurring demurrage, and no clear view of where the leak is.' },
{ type: 'cards', eyebrow: 'Consulting areas', title: 'From diagnosis to an executable plan.', cols: 2, items: [['Cost analysis', 'Break down transport cost per lane and find savings.'], ['Route & capacity planning', 'The right mix of spot trips and dedicated fleet.'], ['Demurrage reduction', 'Organise port pickups to avoid delay penalties.'], ['Contract standards', 'Define SLA requirements and KPIs for your carriers.']] },
{ type: 'checks', title: 'Best for', items: ['Manufacturers with growing operations', 'Importers and exporters', 'Companies reviewing existing transport contracts'] },
quote,
] },

'/about': { meta: 'About', blocks: [
{ type: 'hero', eyebrow: 'Who we are',
title: 'MMB Logistics.\nThe reliability modern supply chains demand.',
body: "MMB Logistics is an Egyptian B2B container transportation company built to deliver the reliability, visibility, and professionalism that modern supply chains demand.\nWe operate a fully company-owned fleet of trucks equipped with real-time GPS tracking and comprehensive insurance.\nWe serve freight forwarders, manufacturers, exporters, and logistics operators across Egypt's most critical freight corridors." },
    { type: 'split', eyebrow: 'Our model',
      title: 'Own the assets. Manage the people. Leverage the technology.',
      body: [
        "Our model is simple — and rare in the Egyptian market:\nwe own the assets, we manage the people ourselves, and we leverage technology at every stage of the trip.",
        "**Own the assets:**\nEvery truck in the MMB fleet is registered to the company, serviced in our own workshop, and leaves for the road under our name.\nWe don't rent, and we don't lean on contractor trucks — so the service standard doesn't shift from one trip to the next.",
        "**Manage the people:**\nWe hire our drivers ourselves, train them in safety and client-handling, and watch their performance from the control room.\nOur driver is part of MMB, with a career path inside the company — not 'a guy who happens to own a truck'.",
        "**Leverage the technology:**\nGPS on every vehicle, a client portal we run ourselves, and an API feed that drops tracking data straight into our client's systems.\nTechnology here isn't a slogan — it's a daily tool that lifts the level of every trip.",
        "We are not a marketplace.\nWe are not a broker.\nWe are a dedicated, professional transportation partner — contract with us once, and everything after that happens in our name, on our responsibility."
      ]},
    { type: 'cards', eyebrow: 'Mission & vision', title: "Where we're headed.", cols: 2, items: [
      ['Our mission', 'To set a new operational standard for container trucking in Egypt — where real-time tracking, full insurance, and contractual service levels are the baseline, not a premium.'],
      ['Our vision', "To become Egypt's most reliable and modern B2B container transportation partner — delivering consistency, transparency, and technology-backed logistics to every client we serve."],
    ]},
{ type: 'usps', eyebrow: 'What we deliver', title: 'Four pillars. On every trip.', items: [
  ['Owned fleet', "Every truck in the MMB fleet is registered to the company.\nEvery driver is on our payroll — we don't rent, we don't subcontract. Responsibility never gets split, and answers never get delayed.", 'fleet'],
  ['Live tracking', "GPS on every vehicle, piped into a portal we run ourselves.\nYour shipment's location is visible minute by minute — without a phone call, without a wait.", 'gps'],
  ['Full insurance', 'Truck, cargo and driver — covered by comprehensive insurance on every trip.\nThe risk the market ignores.. we carry it for you.', 'shield'],
  ['SLA contract', 'A written Service Level Agreement, signed before the first trip.\nPickup windows, measurable KPIs, no surprise invoices — because commitment is measured, not spoken.', 'sla'],
]},
{ type: 'cards', eyebrow: 'Focus & coverage', title: 'Exclusively B2B.\nBuilt for Egypt\'s freight corridors.', cols: 2, items: [
['Our focus', 'Exclusively B2B.\nWe serve freight forwarders, 3PLs, manufacturers, and exporters who need a formal, insured, and trackable transportation partner.'],
['Our coverage', "Operating across Egypt's major logistics corridors, ports, and industrial zones — with a growing network supporting nationwide freight operations."],
    ]},
    { type: 'cards', eyebrow: 'Our values', title: 'Five principles that shape every decision.', cols: 3, items: [
      ['Full ownership', 'We own the truck.\nWe employ the driver.\nWe run the control room.\nEverything is in our hands — so your container arrives on our full responsibility.'],
      ['Transparency', 'Our screens are open to our clients.\nLive tracking.\nRegular reports.\nData that reaches you before you ask.'],
      ['Commitment', 'A written SLA that spells out what we deliver.\nA clear clause for every detail.\nNo surprise invoices.'],
      ['Protection', 'Full insurance on truck, cargo and driver.\nThe risk the market ignores.. we carry it.'],
      ['Responsiveness', "A team watching your shipment while you sleep.\nAny issue reaches you before you ask."],
    ]},
    { type: 'cards', eyebrow: 'What we offer', title: 'Six services. One standard.', cols: 3, items: [
      ['Container transportation', '20ft & 40ft FCL.\nFrom port to your facility, and back.'],
      ['Dedicated fleet', 'Trucks we keep running for your weekly shipments at priority.\nUnder our control, to our standards.'],
      ['Tracking & client portal', 'One screen for all your shipments.\nWith an API into your system.'],
      ['Insured transportation', 'Comprehensive cover on truck, cargo and driver.\nOn every trip.'],
      ['SLA-based transportation', 'Written, measurable commitments.\nNo surprise invoices.'],
      ['Cross-border transportation', 'To Saudi Arabia and regional markets.\nWith customs clearance included.'],
    ]},
    { type: 'table', eyebrow: "How we're built differently", title: 'Not a platform. Not a broker. We are the fleet.', head: ['', 'Broker / Platform', 'Contractor', 'MMB'], rows: [['Who owns the truck?', 'Someone else', 'Him or his network', 'Us'], ['Who manages the driver?', 'No one directly', 'Sometimes', 'Us'], ['GPS tracking', 'Depends', 'Rarely', 'Every truck'], ['Insurance', 'Varies', 'Partial or none', 'Full'], ['SLA contract', 'Sometimes', 'No', 'Always']] },
{ type: 'cta', title: "Container transport your business deserves.\nStart a conversation today.", button: 'Request a Quote', href: '/contact' },
] },

'/industries': { meta: 'Industries', blocks: [
{ type: 'hero', eyebrow: 'Industries we serve', title: 'Every business moves differently.\nWe get yours.', body: 'At MMB Logistics, we work with businesses only (B2B).\nWhether you move containers for your clients, your factory, or your exports — we have a setup built around how you operate, on a fleet we own end-to-end.' },
    { type: 'challenge',
      marketTag: 'In the market',
      marketTitle: 'Every business — and its own set of surprises.',
      marketBody: "The exporter races the vessel cut-off. The manufacturer fears a stopped line. The importer pays demurrage they never budgeted for. The forwarder takes an angry call from a client.\nDifferent scenes — one cause: a carrier you can't locate right now.",
      mmbTag: 'With MMB',
      mmbTitle: 'A solution shaped per industry — built on the same foundation.',
      mmbBody: "We study how you actually operate before the first trip, and design execution around your rhythm and priorities.\nBut the foundation never changes: owned fleet, live tracking, full insurance, SLA contract.\nThat's how you get a setup that understands your sector — without compromising on the standard."
    },
    { type: 'usps',
      eyebrow: 'The four pillars',
      title: 'Why businesses across every sector choose us.',
      items: [
        ['Owned fleet', "Every truck registered to MMB. Every driver on our payroll.\nWe don't subcontract, we don't rent — so the standard is identical, whatever your sector.", 'fleet'],
        ['Live tracking', "A client portal we run ourselves, GPS on every vehicle.\nYou see your shipment minute by minute — and answer your client before they ask.", 'gps'],
        ['Full insurance', 'Truck, cargo and driver — comprehensive cover on every trip.\nIn a market that ignores the risk, we carry it for you.', 'shield'],
        ['SLA contract', 'A written Service Level Agreement, signed before the first trip.\nWindows, measurable KPIs, no surprise invoices — because commitment is measured, not spoken.', 'sla'],
      ]
    },
    { type: 'links', title: 'Choose your business', items: [
      ['Freight Forwarders', '"Your client asks where it is?"', '/industries/freight-forwarders'],
      ['3PL & Logistics', '"Need capacity you can count on?"', '/industries/3pl'],
      ['Importers', '"Container cleared, truck still coming?"', '/industries/importers'],
      ['Exporters', '"The vessel cut-off waits for no one."', '/industries/exporters'],
      ['Manufacturers', '"The line is waiting for materials."', '/industries/manufacturers'],
      ['FMCG & Distribution', '"Steady volume, every week."', '/industries/fmcg'],
    ] },
    { type: 'cta', title: "Don't see your business? If you move containers, talk to us.", button: 'Contact us', href: '/contact' },
] },

'/industries/freight-forwarders': { meta: 'Freight Forwarders', blocks: [
{ type: 'hero', eyebrow: 'Freight Forwarders', title: 'You sell your client a service.\nWe make it look even better.', body: 'Offer your clients live tracking, written SLAs, and full insurance — without owning a single truck.\nWe are the trucking arm that operates under your name.', cta: ['Request a Quote', '/contact'] },
    { type: 'pains', items: ['The contractor confirms at night and no-shows in the morning.', 'Your client wants a report; all you have is "the driver says he\'s close."', "Your client wants an SLA, and you can't guarantee the people under you."] },
{ type: 'split', eyebrow: 'How we solve it', title: 'A trucking arm you can sell under your name.', body: ["Our own truck means a real appointment. GPS and a tracking link you can share. Performance reports you present under your name. A written SLA you can build your own client's SLA on."] },
    { type: 'related', items: [0, 2, 4] }, indCta,
  ] },
  '/industries/3pl': { meta: '3PL & Logistics', blocks: [
    { type: 'hero', eyebrow: '3PL & Logistics Providers', title: 'Steady trucking capacity.\nWithout buying a truck.', body: 'When your volume grows, we grow with it.\nA dedicated fleet, priority scheduling, and consistent standards you can write into your own client contracts.\nPlus an API feed that drops tracking data straight into your systems.', cta: ['Request a Quote', '/contact'] },
    { type: 'pains', items: ['In peak season trucks disappear and rates explode.', 'Every contractor delivers differently — and your client blames you.', "Buying a fleet is a cost and risk you didn't plan for."] },
{ type: 'related', items: [1, 4, 2] }, indCta,
] },
'/industries/importers': { meta: 'Importers', blocks: [
{ type: 'hero', eyebrow: 'Importers', title: 'Container cleared?\nOur truck is already waiting.', body: 'Every day at the port costs you demurrage.\nWe plan pickup in advance and deliver to your warehouse or factory on time.\nThen we return the empty to port — without you lifting a finger.', cta: ['Request a Quote', '/contact'] },
{ type: 'pains', items: ["Demurrage piling up because there's no truck.", 'A price was agreed, then "diesel went up."', 'No idea where the container is.'] },
    { type: 'split', eyebrow: 'How we solve it', title: 'Quay to door, no surprises.', body: ['Advance booking, a clear fuel clause in the contract, and live tracking from port to door.'] },
    { type: 'related', items: [0, 4, 3] }, indCta,
  ] },
  '/industries/exporters': { meta: 'Exporters', blocks: [
    { type: 'hero', eyebrow: 'Exporters', title: "The vessel cut-off doesn't wait.\nNeither do we.", body: 'From your factory or packhouse to the port quay before cut-off.\nOnward to regional markets across the border, with customs cleared end-to-end.\nAll on a truck we own, with continuous monitoring, and full insurance on your cargo.', cta: ['Request a Quote', '/contact'] },
{ type: 'pains', items: ['The truck was late and the shipment missed the vessel.', 'Export season, and every truck is booked.', 'High-value goods on an uninsured truck.'] },
{ type: 'related', items: [0, 1, 3] },
indCta,
] },
'/industries/manufacturers': { meta: 'Manufacturers', blocks: [
{ type: 'hero', eyebrow: 'Manufacturers', title: "Your production line shouldn't stop for a truck.", body: 'Raw materials in, finished goods out.\nOn fixed schedules you can plan production around.\nWith dedicated capacity on demand, watched from our control room.', cta: ['Request a Quote', '/contact'] },
    { type: 'pains', items: ['Materials late, line stopped.', 'Hunting for a truck every single time.', 'No single person accountable.'] },
    { type: 'related', items: [1, 0, 4] }, indCta,
  ] },
  '/industries/fmcg': { meta: 'FMCG & Distribution', blocks: [
    { type: 'hero', eyebrow: 'FMCG & Distribution', title: 'Steady volume.\nSteady transport.', body: 'When containers move every week, you need a partner — not a contractor.\nDedicated trucks under our control.\nA fixed schedule.\nAnd regular performance reports with the numbers on the page.', cta: ['Request a Quote', '/contact'] },
    { type: 'related', items: [1, 2, 4] }, indCta,
  ] },

  '/fleet': { meta: 'Fleet & Tracking', blocks: [
    { type: 'hero', eyebrow: 'Fleet & tracking', title: 'Every truck you see is ours.\nEvery truck of ours, you can see.', body: "At MMB Logistics, every component of the fleet is in our hands.\nThat is what makes the commitments real — not just words.", visual: 'truck' },
{ type: 'challenge',
  marketTag: 'The market challenge',
  marketTitle: 'Trucks with no identity. Standards that drift.',
  marketBody: 'In the market, every trip brings a different truck, a different driver, a different condition.\nNo guaranteed standard. No single party accountable.',
  mmbTag: 'The MMB answer',
  mmbTitle: 'One system. Under one roof.',
  mmbBody: 'At MMB, every truck is owned and named.\nEvery driver is employed and trained.\nEvery trip is watched from a single control room.' },
{ type: 'usps', eyebrow: 'The system', title: 'Four pillars that make reliability possible.', items: [
  ['Owned trucks', 'Every vehicle in the MMB fleet is registered to the company.\nMaintenance, selection and fit-out are all ours — so the standard on the road never changes.', 'fleet'],
  ['In-house drivers', 'We hire our own drivers, train them in safety and client-handling, and watch their performance ourselves.\nOur driver is part of MMB — not "a truck passing through".', 'wheel'],
  ['GPS on every truck', 'A tracker fitted to every vehicle, piped live into our portal.\nYour shipment is visible to you, exactly where it is, whenever you look.', 'gps'],
  ['24/7 control room', 'An ops team watching every trip around the clock.\nSees issues early, and acts on them before they reach you.', 'eye'],
]},
{ type: 'cards', eyebrow: 'The fleet', title: 'Why own the trucks? So when we say "yes," we mean it.', items: [['Full control', 'We decide when a truck moves, not a contractor with another job.'], ['Scheduled maintenance', "Trucks are checked before they leave, so they don't break down en route."], ['Same standard every time', 'Same equipment, same standards, every trip.']] },
    { type: 'containers' },
    { type: 'cards', eyebrow: 'Trailers', title: '13.60 m curtainsider trailer.\nBuilt for fast side-loading.', cols: 1, items: [['Curtainsider 13.60 m', 'A trailer with fully opening curtain sides, for faster loading and unloading from either side.']] },
    { type: 'stats', items: [['100%', 'GPS-tracked'], ['100%', 'Truck, cargo & driver insured'], ['100%', 'Company-owned'], ['20 / 40', 'ft · FCL']] },
    { type: 'cards', eyebrow: 'Our drivers', title: 'Our drivers aren\'t just "someone with a truck."', body: 'We select our drivers ourselves and train them in safety, container handling and client conduct. We monitor driving with GPS — not to watch them, but to protect them and your cargo.', cols: 4, items: [['Selection', 'Interviewed and assessed before hiring.'], ['Training', 'Safety, load handling, client conduct.'], ['Monitoring', 'Speed, route and driving hours.'], ['Insurance', 'For every driver.']] },
    { type: 'cards', eyebrow: 'Control room', title: 'A 24-hour control room that sees every truck and every shipment.', body: 'From our control room we follow every truck on the road in real time: where it is, the state of the cargo, and anything new on the trip. If something needs attention, you hear it from us first.', items: [['Live location', 'Every truck on screen, day and night.'], ['Shipment status', 'From loading to delivery, step by step.'], ['Instant alerts', 'Any stop or route deviation is handled right away.'], ['Client updates', 'Know what is new without having to call.']] },
    { type: 'tracker', eyebrow: 'Live tracking', title: '"Where\'s my shipment?" — a question you won\'t need to ask again.', items: [['Booked', 'Trip confirmed, truck assigned.'], ['En route to pickup', 'Truck heading to port.'], ['Picked up', 'Container loaded.'], ['In transit', 'Live location and ETA.'], ['Delivered', 'Arrived, proof of delivery on the portal.']], sample: 'Sample data' },
    { type: 'cards', eyebrow: 'Client portal', title: 'All your trips, on one screen.', items: [['Live map', 'All your active trucks on one map.'], ['Trip status', 'From booking to delivery.'], ['History', 'Every past trip in detail.'], ['Reports', 'On-time rate and performance by route.'], ['Share', 'Send your client a tracking link.'], ['API', 'Feed the data into your own system.']] },
    { type: 'cards', eyebrow: 'Safety on the road', title: 'The road is management, safety, expertise and trust.', items: [['Smarter routes', "We watch traffic, pick the fastest road, and run at night when it's better."], ['Early warning', "If there's a delay, you'll know before you ask."], ['Full insurance', 'On cargo and driver.']] },
{ type: 'statement', text: 'Professional driver? Work for a company that values you.', note: 'Careers', link: ['Apply now', '/contact'] },
{ type: 'cta', title: "See it for yourself — we'll demo the portal and show you a truck.", button: 'Request a Demo', href: '/contact' },
  ] },

  '/insights': { meta: 'Insights', blocks: [
    { type: 'hero', eyebrow: 'Insights', title: 'Know the road.\nBefore you ship.', body: "Practical guides from MMB Logistics for anyone moving containers in Egypt.\nCutting demurrage, choosing a trucking partner, reading your contract.\nFrom people who live on the road every day." },
    { type: 'challenge',
      marketTag: 'In the market',
      marketTitle: 'Every day.. a question, and a decision that costs.',
      marketBody: "Between '20ft or 40ft?', 'How do I avoid demurrage?' and 'What's the difference between a subcontractor and an owned-fleet carrier?' — businesses make decisions that cost them thousands every year.\nBecause the information was incomplete.. or arrived after the invoice.",
      mmbTag: 'With MMB',
      mmbTitle: 'We share what we know — from the road, not from the books.',
      mmbBody: "We publish a practical guide every month, written by our own team from real shipments.\nFrom port procedures to SLA clauses, every piece answers one real question — the kind our clients actually ask.\nBecause a market that understands more.. gets better service."
    },
    { type: 'usps',
      eyebrow: 'What we write about',
      title: "Knowledge that saves you money — and time.",
      items: [
        ['Guides', 'Step-by-step walkthroughs of everything container-related.\nFrom port pick-up to factory delivery — in plain language, no insider jargon.', 'sla'],
        ['Ports & Customs', "Everything you need on demurrage, cut-off windows, and customs procedures.\nDetails from the field, not from the official brochure.", 'shield'],
        ['Contracts & Costs', "How to read a transport contract, which clauses to insist on.\nAnd where the hidden costs quietly get added to your invoice.", 'gps'],
        ['Transport Tech', "Clear explanations of tracking systems, client portals, and API feeds.\nSo you choose the provider that serves your business — not the one that dazzles your eye.", 'fleet'],
      ]
    },
    { type: 'posts', cats: ['All', 'Guides', 'Ports & Customs', 'Contracts & Costs', 'Transport Tech', 'MMB News'], read: 'Read', items: [
      ['Contracts & Costs', '7 questions to ask any trucking company before you sign', '/insights/7-questions'],
      ['Guides', 'Port-to-factory container transport: a step-by-step guide'],
      ['Guides', '20ft vs 40ft container: which one fits your cargo?'],
      ['Ports & Customs', 'What is demurrage — and how to avoid it'],
      ['Contracts & Costs', 'Contractor or owned fleet? The real difference'],
      ['Contracts & Costs', 'What is an SLA in trucking — and why you need one'],
      ['Transport Tech', 'GPS shipment tracking: what you should be able to see'],
      ['Ports & Customs', "Making the vessel cut-off: an exporter's guide"],
['Guides', 'Dedicated fleet vs spot trucking: when each makes sense'],
], soon: 'Coming soon' },
{ type: 'newsletter', title: 'Egypt Container Trucking Update — once a month, in your inbox.', ph: 'Work email', btn: 'Subscribe', note: 'No spam. Unsubscribe anytime.', ok: "You're in ✓ The first issue is on its way soon." },
  ] },

  '/insights/7-questions': { meta: '7 questions before you sign', blocks: [
    { type: 'article', cat: 'Contracts & Costs', title: '7 questions to ask any container trucking company before you sign', time: '4 min',
      intro: ["Choosing a container trucking company isn't just a price decision. A cheap trip that runs a day late can cost you more in demurrage than the whole price difference — not to mention the client who's waiting.", 'So before you sign, ask these:'],
      sections: [
        ['1. Are these your trucks, or someone else\'s?', 'Much of the market runs on contractors or independent trucks. That\'s not wrong in itself, but it means the person you hired doesn\'t control the truck. If the driver finds a better job, your shipment waits. The answer you want: "We own the trucks and employ the drivers."'],
        ['2. Can I track the shipment live?', '"Almost there" isn\'t tracking. Ask: is there GPS on every truck? Can I see the location myself without calling? Can I send a link to my client?'],
        ['3. Is the cargo insured? And the driver?', 'Ask about insurance in detail: what it covers, up to how much, and who pays after an accident. If the answer is "nothing ever goes wrong" — that is an answer.'],
        ['4. Is there a written contract with timings and standards?', 'A phone agreement disappears the moment there\'s a dispute. A good contract (SLA) sets pickup and delivery windows, a measured on-time rate, and what happens if they\'re late.'],
        ['5. Will the price change if diesel goes up?', 'Probably, and that\'s normal. The right question is: by what formula? A serious company writes a clear fuel-adjustment clause into the contract, instead of surprising you with a different invoice.'],
        ['6. Who do I call if something goes wrong?', 'There should be one person responsible for your account, who answers, and who tells you about a delay before you ask.'],
        ['7. Do you actually cover my route?', 'Some companies say "we cover all of Egypt" with two trucks on your route. Ask about your specific route and how many trips they run on it.'],
      ],
      outro: "Bottom line: the cheapest offer isn't always the best value. The company that answers these 7 questions with confidence is the one that will save you money and headaches.",
plug: 'At MMB: we own the trucks, every truck has GPS, insurance is comprehensive, and contracts come with an SLA and a clear fuel clause.' },
{ type: 'cta', title: 'Got a container to move?', button: 'Request a Quote', href: '/contact' },
] },

'/contact': { meta: 'Request a Quote', blocks: [{ type: 'contact' }] },
contact: {
eyebrow: 'Request a Quote', title: "Tell us where it's going. We'll get it there.", body: 'Fill this in two minutes and our team will reply with a clear quote within one business day.',
step: ['Shipment', 'Your details'], next: 'Next', prev: 'Back', send: 'Send Request', sending: 'Sending…', privacy: 'Your details stay with us. We never share them.',
fields: {
service: ['Service type', ['Single trip', 'Recurring', 'Dedicated fleet', 'Not sure']],
size: ['Container size', ['20 ft', '40 ft', 'Both']],
from: ['From', 'e.g. Alexandria Port'], to: ['To', 'e.g. 6th of October City'],
volume: ['Approx. containers per month', ['1–5', '6–20', '21–50', '50+']],
cargo: ['Cargo type', 'Optional'], date: ['Earliest date needed'],
name: ['Full name'], company: ['Company'],
biz: ['Business type', ['Freight forwarding', '3PL', 'Import/Export', 'Manufacturer', 'FMCG', 'Other']],
phone: ['Mobile', '01xxxxxxxxx'], email: ['Work email', 'name@company.com'],
via: ['Preferred contact', ['Phone', 'WhatsApp', 'Email']], notes: ['Anything else?'],
},
err: { req: 'This field is required.', phone: 'Enter a valid mobile number (11 digits).', email: "That email doesn't look right." },
    ok: ['Request received ✓', 'Thanks, {name}. Our team will review the details and reply with a quote within one business day. In a hurry? Call 0223104136.'],
    next3: ['What happens next?', [['We check your route', 'And confirm we cover it.'], ['We call you', 'If we need more detail.'], ['You get a clear offer', 'Price, SLA and insurance details.']]],
    includes: 'Every offer includes: MMB-owned truck · Live GPS · Full insurance · SLA contract',
    details: [['Address', '10th Sector, Ibrahim El-Dowiny St., Block 3, Plot 64, Ground Floor, Maadi, Cairo'], ['Phone', '0223104136'], ['Email', 'info@mmbass.com']],
    other: [['Driver looking for work?', 'Apply here'], ['Partnerships & suppliers', 'info@mmbass.com'], ['Press & media', 'info@mmbass.com']],
    whatsapp: 'Chat on WhatsApp',
  },
}
