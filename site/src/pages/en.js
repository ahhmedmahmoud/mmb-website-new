// Full inner-page content — English. Written for English readers, not translated line by line from the Arabic.
const quote = { type: 'cta', title: "Share your route and volume to receive a defined commercial offer.", button: 'Request a Quote', href: '/contact' }
const indCta = { type: 'cta', title: "Outline your operating requirements and we will propose a transport model to match.", button: 'Request a Quote', href: '/contact' }

const svcLinks = [
  ['Container Transportation', 'Container movement between port and facility.', '/services/container-transportation'],
  ['Dedicated Fleet', 'Reserved capacity for recurring volume.', '/services/dedicated-fleet'],
  ['GPS Tracking & Client Portal', 'Live shipment visibility in one portal.', '/services/gps-tracking'],
  ['Insured Transportation', 'Insurance for truck, cargo and driver.', '/services/insured-transportation'],
  ['SLA-Based Transport', 'Service levels in writing, and measured.', '/services/sla-transport'],
  ['Cross-Border Transport', 'Regional freight, from customs to delivery.', '/services/cross-border'],
  ['Logistics Consulting', 'Transport planning and cost optimisation.', '/services/logistics-consulting'],
]

// Shared so the four pillars read identically wherever they appear.
const pillars = [
  ['Owned fleet', "We own every truck and employ every driver.\nNo rented or subcontracted capacity, so responsibility remains clearly with MMB.", 'fleet'],
  ['Live tracking', "Every truck carries GPS that feeds our own client portal.\nContainer location is available at any time without manual follow-up.", 'gps'],
  ['Full insurance', "Truck, cargo and driver are insured on every trip.\nCover is built into the service rather than left to the client to arrange.", 'shield'],
  ['Written SLA', "Pickup windows, performance targets and pricing terms, signed before the first trip.\nExpectations are defined in advance and performance can be measured against them.", 'sla'],
]

export default {
  ui: { faq: 'Common questions', fits: 'Best for', youGet: "What's included", related: 'Recommended services', pains: 'Operating challenges we address', how: 'Our approach', problem: 'The business challenge', back: 'Back', readTime: 'Read time', notFound: "We can't find that page.", home: 'Back to home' },

  '/services': { meta: 'Services', blocks: [
    { type: 'hero', eyebrow: 'Our services', title: 'Six services.\nOne standard.', body: "MMB Logistics is focused on B2B container transport.\nEach service is delivered through a company-owned fleet under a single operating standard.", cta: ['Request a Quote', '/contact'] },
    { type: 'challenge',
      marketTag: 'The market reality',
      marketTitle: 'Fragmented supply. Diluted accountability.',
      marketBody: "Haulage, tracking, insurance and contracting often sit with separate parties.\nWhen performance falls short, no single party is accountable for the outcome.",
      mmbTag: 'The MMB model',
      mmbTitle: 'One partner. One line of accountability.',
      mmbBody: "Our services operate as one integrated system under our direct management.\nThe company that moves your container also monitors it and answers for it." },
    { type: 'usps', eyebrow: 'Behind every service', title: 'Four operating standards, applied to every trip.', items: pillars },
    { type: 'links', title: 'Our six core services', items: svcLinks.slice(0, 6) },
    { type: 'checks', eyebrow: 'Standard on every trip', title: 'One standard of service across every account.', body: 'Tracking, insurance and contractual terms form part of the core service rather than optional additions.', items: ['A company-owned truck', 'A trained, employed driver', 'Live GPS', 'Full insurance', 'A named operations coordinator'] },
    { type: 'cta', title: "Discuss your freight profile with our team to identify the appropriate service model.", button: 'Contact our team', href: '/contact' },
  ] },

  '/services/container-transportation': { meta: 'Container Transportation', blocks: [
    { type: 'hero', eyebrow: 'Service 01 · Container Transportation', title: 'Port-to-door container transport,\ndelivered to schedule.', body: "We move 20 ft and 40 ft containers along Egypt's main freight corridors.\nOur own trucks and operations team handle each shipment from pickup to delivery, safely and on schedule.", cta: ['Request a Quote', '/contact'] },
    { type: 'problem', text: "A cleared container without confirmed transport exposes the business to demurrage and production delays." },
    { type: 'cards', eyebrow: 'Our approach', title: 'Capacity confirmed before it is needed.', items: [['Planned in advance', 'Collection is scheduled once container details are confirmed.'], ['Our truck, our driver', 'Assignments are controlled by us, not by the spot market.'], ['Managed to completion', 'A coordinator manages each trip through to delivery.']] },
    { type: 'checks', title: "What's included", items: ['20 and 40 ft full containers', 'Port to factory and back', 'Factory to warehouse', 'Empty container return', 'GPS tracking', 'Insurance'], fits: 'Importers, exporters, manufacturers and freight forwarders' },
    { type: 'faq', items: [['Do you move refrigerated containers?', 'Not currently. Our focus is dry 20 ft and 40 ft containers.'], ['Do you carry loose cargo or part loads?', 'No. We handle full container loads only.'], ['Which areas do you cover?', "Egypt's main ports and industrial corridors, with coverage expanding. Share your route for confirmation."]] },
    quote,
  ] },

  '/services/dedicated-fleet': { meta: 'Dedicated Fleet', blocks: [
    { type: 'hero', eyebrow: 'Service 02 · Dedicated Fleet', title: 'Dedicated capacity,\nwithout capital investment.', body: "Recurring volume requires assured capacity.\nWe allocate trucks from our own fleet to your schedule, without the cost of acquiring, maintaining and staffing a fleet.", cta: ['Request a Quote', '/contact'] },
    { type: 'problem', text: "Peak-season shortages and rate volatility undermine production and delivery planning." },
    { type: 'cards', eyebrow: 'Our approach', title: 'Capacity you can plan around.', cols: 2, items: [['Reserved trucks', 'An agreed number of trucks, allocated to your account.'], ['Priority scheduling', 'Your loads are scheduled first.'], ['Seasonal flexibility', 'Capacity adjusts to your demand cycle.'], ['Consistent drivers', 'Assigned personnel familiar with your site and procedures.']] },
    { type: 'checks', title: "What's included", items: ['Dedicated trucks', 'Monthly transport plan', 'Regular performance report', 'One account coordinator', 'Written SLA'], fits: 'Manufacturers, consumer goods, 3PLs and exporters with steady volume' },
    { type: 'faq', items: [['Is there a minimum volume?', "It depends on the route and monthly container volume. Our team will assess both with you."], ['How long is the contract?', 'The term is agreed with you. Longer terms support greater rate stability.']] },
    quote,
  ] },

  '/services/gps-tracking': { meta: 'GPS Tracking & Client Portal', blocks: [
    { type: 'hero', eyebrow: 'Service 03 · Client Portal & GPS Tracking', title: 'Shipment visibility\nacross every stage.', body: 'Our client portal shows your shipments in real time.\nTrip status and performance data are available from booking to delivery.', cta: ['Request a Portal Demo', '/contact'] },
    { type: 'problem', text: "Without reliable shipment data, every customer enquiry becomes a chain of unanswered calls." },
    { type: 'cards', eyebrow: 'Our approach', title: 'A single view of every movement.', cols: 2, items: [['Live location', 'Real-time position of every assigned truck.'], ['Trip status', 'Picked up, on the road, arrived, delivered.'], ['History and reports', 'Trip history with performance records.'], ['API access', 'Direct data integration with your systems.']] },
    { type: 'statement', text: 'Extend live tracking to your customers under your own brand, without fleet ownership.', note: 'For forwarders and 3PLs' },
    { type: 'checks', title: "What's included", items: ['Client portal account', 'Live tracking', 'Status notifications', 'Downloadable reports', 'API on request'], fits: 'Forwarders, 3PLs and businesses that report shipment status to their own customers' },
    { type: 'faq', items: [['Does tracking cost extra?', 'No. It comes with every trip.'], ['Can I share a tracking link with my customer?', 'Yes. Tracking links can be shared with your customers.']] },
    quote,
  ] },

  '/services/insured-transportation': { meta: 'Insured Transportation', blocks: [
    { type: 'hero', eyebrow: 'Service 04 · Insured Transportation', title: 'Cargo protection\nfrom pickup to delivery.', body: 'Every shipment we carry is backed by comprehensive insurance.\nThis reduces client exposure and protects cargo value for the duration of the journey.', cta: ['Request a Quote', '/contact'] },
    { type: 'problem', text: 'When uninsured transport is involved in an incident, the financial loss often falls on the cargo owner.' },
    { type: 'cards', eyebrow: 'Our approach', title: 'Insurance built into every trip.', items: [['The truck', 'Equipment risk is insured and does not transfer to you.'], ['The cargo', 'Insured from pickup to delivery.'], ['The driver', 'Driver cover forms part of your risk protection.'], ['The paperwork', 'Policy documentation for your customers and internal governance.']] },
    { type: 'checks', title: 'Best for', items: ['High-value cargo', 'Exporters', 'Businesses with strict risk requirements'] },
    { type: 'faq', items: [['How much is covered?', 'Cover is determined by cargo type and value, and the limit is stated in your offer.']] },
    quote,
  ] },

  '/services/sla-transport': { meta: 'SLA-Based Transport', blocks: [
    { type: 'hero', eyebrow: 'Service 05 · SLA-Based Transport', title: "Service commitments,\ndefined by contract.", body: 'We work under Service Level Agreements that set out what to expect, how performance is measured and who is accountable.\nThe result is a transparent and accountable working relationship.', cta: ['Request a Quote', '/contact'] },
    { type: 'problem', text: 'Verbal arrangements leave pricing open to change and provide no basis for addressing late delivery.' },
    { type: 'cards', eyebrow: 'Our approach', title: 'Every commitment written down and measured.', cols: 2, items: [['Delivery windows', 'Pickup and delivery times agreed up front.'], ['Performance targets', 'On-time performance is measured and reported.'], ['Fuel clause', 'Fuel price changes follow a formula in the contract.'], ['Clear contacts', "Named contacts and early notice of any delay."]] },
    { type: 'checks', title: 'Best for', items: ['Businesses looking for a long-term partner', 'Forwarders who offer SLAs to their own customers'] },
    { type: 'faq', items: [['How are delays handled?', 'The SLA sets out our commitments and the remedies from day one.']] },
    quote,
  ] },

  '/services/cross-border': { meta: 'Cross-Border Transport', blocks: [
    { type: 'hero', eyebrow: 'Service 06 · Cross-Border Transport', title: 'One accountable carrier\nfor regional freight.', body: 'We move road freight between Egypt and regional markets.\nOur own fleet and operations team manage each stage, from customs and border procedures to final delivery, supporting compliance, visibility and on-time delivery.', cta: ['Request a Quote', '/contact'] },
    { type: 'problem', text: 'Multiple carriers and agents create documentation gaps, border delays and limited visibility.' },
    { type: 'cards', eyebrow: 'Our approach', title: 'One accountable carrier, start to finish.', cols: 2, items: [['No hand-offs', 'The same truck from pickup to delivery.'], ['Procedures handled', 'Customs and border steps are built into the trip plan.'], ['Tracked throughout', 'Live GPS for the entire journey.'], ['Compliant and insured', 'Regulatory compliance and full insurance cover.']] },
    { type: 'checks', title: "What's included", items: ['Regional road freight', 'Customs coordination', 'GPS tracking', 'Full insurance', 'Delivery time commitments'], fits: 'Exporters, international forwarders and companies trading in the region' },
    { type: 'faq', items: [['Which destinations do you serve?', "We currently reach Duba in Saudi Arabia and operate through the Nuweiba–Aqaba crossing, with Salloum coming soon. Share your destination and we will confirm feasibility and timing."]] },
    quote,
  ] },

  '/services/logistics-consulting': { meta: 'Logistics Consulting', blocks: [
    { type: 'hero', eyebrow: 'Service 07 · Logistics Consulting', title: 'Operating insight for\nbetter transport decisions.', body: 'We apply what we know from running container transport to your operation.\nWe assess current movements, identify inefficiencies in time and cost, and design a model aligned to your volume and growth.', cta: ['Book a Consultation', '/contact'] },
    { type: 'problem', text: "Rising transport costs and recurring demurrage are difficult to control without visibility of their causes." },
    { type: 'cards', eyebrow: 'Scope of review', title: 'From diagnosis to an actionable plan.', cols: 2, items: [['Cost analysis', 'Cost per lane and opportunities for reduction.'], ['Capacity planning', 'The appropriate balance of spot and dedicated capacity.'], ['Demurrage reduction', 'Structured port collection to limit penalty exposure.'], ['Carrier standards', 'The SLA terms and targets to require from your carriers.']] },
    { type: 'checks', title: 'Best for', items: ['Manufacturers with growing operations', 'Importers and exporters', 'Companies reviewing their transport contracts'] },
    quote,
  ] },

  '/about': { meta: 'About', blocks: [
    { type: 'hero', eyebrow: 'Who we are',
      title: 'Accountable container transport\nfor Egyptian business.',
      body: "MMB Logistics is an Egyptian company that moves containers for businesses.\nWe own our trucks, track every one by GPS and insure every trip.\nFreight forwarders, manufacturers, exporters and logistics operators rely on us across Egypt's busiest freight corridors." },
    { type: 'split', eyebrow: 'Our model',
      title: 'We own the trucks. We employ the drivers. We run the technology.',
      body: [
        "Our model places the three determinants of delivery performance under direct company control.",
        "**The trucks are ours.**\nEvery one is registered to MMB, serviced in our own workshop and sent out under our name.\nNo rented or contractor vehicles are used, so service standards remain consistent from trip to trip.",
        "**The drivers are ours.**\nWe hire them, train them in safety and customer conduct, and follow their performance from the control room.\nThey are MMB employees with a defined career path, not operators engaged trip by trip.",
        "**The technology is ours to run.**\nGPS on every vehicle, a client portal we manage ourselves, and an API that feeds tracking data into your systems.\nIt is applied as a working management tool on every trip.",
        "MMB is neither a marketplace nor a broker.\nWe contract, execute and remain accountable in our own name."
      ]},
    { type: 'cards', eyebrow: 'Mission & vision', title: 'Strategic direction.', cols: 2, items: [
      ['Our mission', 'To raise the standard of container trucking in Egypt, so that live tracking, full insurance and contracted service levels are what every customer gets as a matter of course.'],
      ['Our vision', "To be Egypt's most reliable and modern B2B container transport partner, known for consistency, openness and technology that earns its place."],
    ]},
    { type: 'usps', eyebrow: 'What we deliver', title: 'Four pillars, on every trip.', items: pillars },
    { type: 'cards', eyebrow: 'Focus & coverage', title: 'Businesses only.\nBuilt for Egypt\'s freight routes.', cols: 2, items: [
      ['Who we serve', 'Freight forwarders, 3PLs, manufacturers and exporters who need a formal, insured and trackable transport partner.'],
      ['Where we work', "Egypt's main corridors, ports and industrial zones, with a growing network across the country."],
    ]},
    { type: 'cards', eyebrow: 'Our values', title: 'Five principles behind every decision.', cols: 3, items: [
      ['Ownership', 'Company-owned assets, employed drivers and in-house control.\nWe carry responsibility from collection to delivery.'],
      ['Openness', 'Clients have access to live tracking, regular reporting and proactive updates.'],
      ['Commitment', 'A written SLA that spells out what we deliver.\nNo surprise invoices.'],
      ['Protection', 'Truck, cargo and driver insured on every trip.'],
      ['Responsiveness', 'Shipments are monitored around the clock and material changes are communicated promptly.'],
    ]},
    { type: 'cards', eyebrow: 'What we offer', title: 'Six services. One standard.', cols: 3, items: [
      ['Container transportation', '20 and 40 ft full containers, from port to your site and back.'],
      ['Dedicated fleet', 'Reserved trucks for recurring shipments, operated to MMB standards.'],
      ['Tracking and client portal', 'All your shipments on one screen, with an API into your system.'],
      ['Insured transportation', 'Cover for truck, cargo and driver on every trip.'],
      ['SLA-based transport', 'Written, measurable commitments and clear pricing.'],
      ['Cross-border transport', 'To Saudi Arabia and regional markets, with customs clearance included.'],
    ]},
    { type: 'table', eyebrow: "How we compare", title: 'Where accountability sits, by operating model.', head: ['', 'Broker / Platform', 'Contractor', 'MMB'], rows: [['Who owns the truck?', 'Someone else', 'Them or their network', 'We do'], ['Who manages the driver?', 'No one directly', 'Sometimes them', 'We do'], ['GPS tracking', 'It depends', 'Rarely', 'Every truck'], ['Insurance', 'Varies', 'Partial or none', 'Full'], ['SLA contract', 'Sometimes', 'No', 'Always']] },
    { type: 'cta', title: 'Discuss your transport requirements with our team.', button: 'Request a Quote', href: '/contact' },
  ] },

  '/industries': { meta: 'Industries', blocks: [
    { type: 'hero', eyebrow: 'Industries we serve', title: 'Sector requirements differ.\nThe operating standard does not.', body: "We work with businesses only.\nWhether you move containers for your customers, your factory or your export orders, we build the service around how you operate, on trucks we own." },
    { type: 'challenge',
      marketTag: 'The market reality',
      marketTitle: 'Different pressures, a shared dependency.',
      marketBody: "Exporters face vessel cut-offs, manufacturers protect line continuity, importers manage demurrage and forwarders protect client relationships.\nEach depends on transport that is available and visible.",
      mmbTag: 'The MMB model',
      mmbTitle: 'Shaped to your sector. Held to one standard.',
      mmbBody: "Before the first trip we learn how you actually work, then plan around your timing and priorities.\nWhat never changes: our own fleet, live tracking, full insurance and a written SLA."
    },
    { type: 'usps',
      eyebrow: 'In every sector',
      title: 'Why businesses choose us.',
      items: pillars
    },
    { type: 'links', title: 'Select your sector', items: [
      ['Freight Forwarders', 'Client-facing visibility and service levels.', '/industries/freight-forwarders'],
      ['3PL & Logistics', 'Assured capacity as volumes grow.', '/industries/3pl'],
      ['Importers', 'Timely port collection and demurrage control.', '/industries/importers'],
      ['Exporters', 'Delivery ahead of vessel cut-off.', '/industries/exporters'],
      ['Manufacturers', 'Supply continuity for production.', '/industries/manufacturers'],
      ['FMCG & Distribution', 'Consistent capacity for recurring volume.', '/industries/fmcg'],
    ] },
    { type: 'cta', title: "If your sector is not listed and you move containers, we welcome a discussion.", button: 'Contact us', href: '/contact' },
  ] },

  '/industries/freight-forwarders': { meta: 'Freight Forwarders', blocks: [
    { type: 'hero', eyebrow: 'Freight Forwarders', title: 'A transport arm\nbehind your client commitments.', body: 'Offer your clients live tracking, written SLAs and full insurance without fleet ownership.\nWe operate as your transport arm under your brand.', cta: ['Request a Quote', '/contact'] },
    { type: 'pains', items: ['Contractor confirmations that do not hold on the day.', 'Client updates that depend on a phone call to the driver.', "Client SLA requirements that subcontracted capacity cannot support."] },
    { type: 'split', eyebrow: 'Our approach', title: 'Transport capacity you can offer as your own.', body: ["Company-owned trucks provide assured bookings. Share tracking links, present performance reports under your name and build your client SLA on ours."] },
    { type: 'related', items: [0, 2, 4] }, indCta,
  ] },
  '/industries/3pl': { meta: '3PL & Logistics', blocks: [
    { type: 'hero', eyebrow: '3PL & Logistics Providers', title: 'Scalable capacity,\nwithout fleet ownership.', body: 'Capacity scales with your volume.\nDedicated trucks, priority scheduling and consistent standards you can write into your own contracts, plus an API that feeds tracking into your systems.', cta: ['Request a Quote', '/contact'] },
    { type: 'pains', items: ['Peak-season capacity shortages and rate volatility.', 'Inconsistent contractor standards that affect your client relationships.', "Fleet ownership that adds unplanned capital cost and risk."] },
    { type: 'related', items: [1, 4, 2] }, indCta,
  ] },
  '/industries/importers': { meta: 'Importers', blocks: [
    { type: 'hero', eyebrow: 'Importers', title: 'Planned collection,\nfrom clearance to delivery.', body: 'Each additional day at port adds cost.\nWe plan the pickup ahead, deliver to your warehouse or factory on time, and return the empty container to port.', cta: ['Request a Quote', '/contact'] },
    { type: 'pains', items: ['Demurrage accumulating while transport is unconfirmed.', 'Agreed prices revised after the fact on fuel grounds.', "No reliable view of container location."] },
    { type: 'split', eyebrow: 'Our approach', title: 'Controlled movement from quay to door.', body: ['Advance booking, a defined fuel clause and live tracking from port to door.'] },
    { type: 'related', items: [0, 4, 3] }, indCta,
  ] },
  '/industries/exporters': { meta: 'Exporters', blocks: [
    { type: 'hero', eyebrow: 'Exporters', title: 'Export transport\nplanned around the cut-off.', body: 'We take your containers from factory or packhouse to the quay before cut-off, or overland to regional markets with customs handled.\nCompany-owned trucks, continuous monitoring and cargo insurance.', cta: ['Request a Quote', '/contact'] },
    { type: 'pains', items: ['Late collection that causes a missed vessel.', 'Constrained capacity during export season.', 'High-value cargo carried without insurance.'] },
    { type: 'related', items: [0, 1, 3] },
    indCta,
  ] },
  '/industries/manufacturers': { meta: 'Manufacturers', blocks: [
    { type: 'hero', eyebrow: 'Manufacturers', title: 'Transport that supports\nproduction continuity.', body: 'Raw materials in and finished goods out, on fixed schedules you can plan production around.\nDedicated capacity when you need it, watched from our control room.', cta: ['Request a Quote', '/contact'] },
    { type: 'pains', items: ['Late materials that interrupt production.', 'Transport sourced afresh for every movement.', 'No single point of accountability.'] },
    { type: 'related', items: [1, 0, 4] }, indCta,
  ] },
  '/industries/fmcg': { meta: 'FMCG & Distribution', blocks: [
    { type: 'hero', eyebrow: 'FMCG & Distribution', title: 'Recurring volume,\nmanaged to a fixed schedule.', body: 'Recurring volume calls for a committed partner.\nDedicated trucks, a fixed schedule and measured performance reporting.', cta: ['Request a Quote', '/contact'] },
    { type: 'related', items: [1, 2, 4] }, indCta,
  ] },

  '/fleet': { meta: 'Fleet & Tracking', blocks: [
    { type: 'hero', eyebrow: 'Fleet & tracking', title: 'A company-owned fleet,\nvisible in real time.', body: "Direct control of the fleet is the basis of every commitment we make.", visual: 'truck' },
    { type: 'challenge',
      marketTag: 'The market reality',
      marketTitle: 'Variable assets, variable standards.',
      marketBody: 'Each trip can bring a different truck, driver and condition.\nStandards vary and accountability is unclear.',
      mmbTag: 'The MMB model',
      mmbTitle: 'One fleet under one operating system.',
      mmbBody: 'Every truck is ours and identified.\nEvery driver is employed and trained.\nEvery trip is followed from one control room.' },
    { type: 'usps', eyebrow: 'The system', title: 'The foundations of reliability.', items: [
      ['Owned trucks', 'Every vehicle is registered to MMB.\nWe choose, equip and maintain them, which keeps road standards consistent.', 'fleet'],
      ['In-house drivers', 'We hire them, train them in safety and customer conduct, and review their performance ourselves.\nThey are part of the organisation.', 'wheel'],
      ['GPS on every truck', 'Live positions flow into our client portal.\nShipment location is available at any time.', 'gps'],
      ['24/7 control room', 'Our operations team watches every trip around the clock and acts on problems before they reach you.', 'eye'],
    ]},
    { type: 'cards', eyebrow: 'The fleet', title: 'Fleet ownership underpins delivery assurance.', items: [['Full control', 'Truck assignment and timing remain under our control.'], ['Planned maintenance', "Vehicles are inspected before departure."], ['Consistency', 'The same equipment and standards on every trip.']] },
    { type: 'containers' },
    { type: 'cards', eyebrow: 'Trailers', title: '13.6 m curtainsider trailers,\nmade for fast side loading.', cols: 1, items: [['13.6 m curtainsider', 'Fully opening side curtains support efficient loading and unloading from either side.']] },
    { type: 'stats', items: [['100%', 'GPS-tracked'], ['100%', 'Truck, cargo & driver insured'], ['100%', 'Company-owned'], ['20 / 40', 'ft · full containers']] },
    { type: 'cards', eyebrow: 'Our drivers', title: 'Drivers selected, trained and managed in-house.', body: 'We choose our drivers carefully and train them in safety, container handling and customer conduct. GPS monitoring protects both them and your cargo.', cols: 4, items: [['Selection', 'Interviewed and assessed before hiring.'], ['Training', 'Safety, load handling, customer conduct.'], ['Monitoring', 'Speed, route and driving hours.'], ['Insurance', 'Every driver is covered.']] },
    { type: 'cards', eyebrow: 'Control room', title: 'Continuous operational oversight.', body: 'Our team monitors truck position, shipment status and changes in real time, and raises any issue with you proactively.', items: [['Live location', 'Every truck, around the clock.'], ['Shipment status', 'Each step from loading to delivery.'], ['Instant alerts', 'Stops and route changes are dealt with right away.'], ['Client updates', 'Proactive updates on shipment progress.']] },
    { type: 'tracker', eyebrow: 'Live tracking', title: 'Shipment status at every milestone.', items: [['Booked', 'Trip confirmed, truck assigned.'], ['Heading to pickup', 'Truck on its way to the port.'], ['Picked up', 'Container loaded.'], ['In transit', 'Live location and arrival time.'], ['Delivered', 'Proof of delivery on the portal.']], sample: 'Sample data' },
    { type: 'cards', eyebrow: 'Client portal', title: 'All your trips on one screen.', items: [['Live map', 'Every active truck in one view.'], ['Trip status', 'From booking to delivery.'], ['History', 'Past trips in detail.'], ['Reports', 'On-time rate and performance by route.'], ['Sharing', 'Tracking links for your customers.'], ['API', 'Data integration with your systems.']] },
    { type: 'cards', eyebrow: 'Safety on the road', title: 'Safety is managed before departure.', items: [['Smarter routing', 'Routes and timing, including night runs, are planned around traffic conditions.'], ['Early warning', 'Delays are communicated in advance.'], ['Full insurance', 'For cargo and driver.']] },
    { type: 'statement', text: 'Careers for professional drivers.', note: 'Careers', link: ['Apply now', '/contact'] },
    { type: 'cta', title: 'Arrange a demonstration of our client portal and fleet.', button: 'Request a Demo', href: '/contact' },
  ] },

  '/insights': { meta: 'Insights', blocks: [
    { type: 'hero', eyebrow: 'Insights', title: 'Practical intelligence\nfor container logistics.', body: "Practical guidance for businesses moving containers in Egypt: demurrage, carrier selection and contract terms.\nPrepared by our operations team." },
    { type: 'challenge',
      marketTag: 'The market reality',
      marketTitle: 'Decisions made on incomplete information.',
      marketBody: "Container selection, demurrage exposure and carrier model all carry direct cost implications, often identified only after invoicing.",
      mmbTag: 'The MMB model',
      mmbTitle: 'Guidance drawn from live operations.',
      mmbBody: "Each month our team publishes a practical guide drawn from real shipments.\nEach guide addresses a question raised by our clients, from port procedures to SLA clauses."
    },
    { type: 'usps',
      eyebrow: 'What we write about',
      title: 'Insight that supports cost and time control.',
      items: [
        ['Guides', 'Structured guidance on container movements, from port collection to factory delivery.', 'sla'],
        ['Ports and customs', "Demurrage, cut-off times and customs procedures, as they work in practice.", 'shield'],
        ['Contracts and costs', 'How to read a transport contract, which clauses to insist on and where hidden charges creep in.', 'gps'],
        ['Transport tech', "Tracking, portals and APIs explained, to support informed provider selection.", 'fleet'],
      ]
    },
    { type: 'posts', cats: ['All', 'Guides', 'Ports & Customs', 'Contracts & Costs', 'Transport Tech', 'MMB News'], read: 'Read', items: [
      ['Contracts & Costs', '7 questions to ask a trucking company before you sign', '/insights/7-questions'],
      ['Guides', 'Port to factory: moving a container, step by step'],
      ['Guides', '20 ft or 40 ft: which container fits your cargo?'],
      ['Ports & Customs', 'What demurrage is, and how to avoid it'],
      ['Contracts & Costs', 'Contractor or owned fleet: what actually differs'],
      ['Contracts & Costs', 'What a trucking SLA is, and why you need one'],
      ['Transport Tech', 'GPS tracking: what you should be able to see'],
      ['Ports & Customs', "Making the vessel cut-off: a guide for exporters"],
      ['Guides', 'Dedicated fleet or one-off trips: when each makes sense'],
    ], soon: 'Coming soon' },
    { type: 'newsletter', title: 'Egypt container trucking, once a month in your inbox.', ph: 'Work email', btn: 'Subscribe', note: 'No spam. Unsubscribe any time.', ok: "You're in ✓ Your first issue will arrive soon." },
  ] },

  '/insights/7-questions': { meta: '7 questions before you sign', blocks: [
    { type: 'article', cat: 'Contracts & Costs', title: '7 questions to ask a container trucking company before you sign', time: '4 min',
      intro: ["Carrier selection is more than a price decision. A low-cost trip that arrives a day late can cost more in demurrage than it saved, before any effect on your customer.", 'Seven questions to ask before signing.'],
      sections: [
        ['1. Are these your trucks?', 'Much of the market runs on contractors and independent trucks. There\'s nothing wrong with that in itself, but the company you hired doesn\'t control the truck. If the driver gets a better offer, your shipment waits. The answer to look for: "We own the trucks and employ the drivers."'],
        ['2. Can I track my shipment live?', '"Almost there" isn\'t tracking. Is there GPS on every truck? Can you check the location yourself without calling? Can you send your customer a link?'],
        ['3. Are the cargo and driver insured?', 'Ask what is covered, up to what amount and who pays after an accident. If the reply is "nothing ever happens," you have your answer.'],
        ['4. Will timings and standards be in writing?', 'A phone agreement is worth little in a dispute. A good SLA sets pickup and delivery windows, a measured on-time rate and what happens when the carrier is late.'],
        ['5. What happens to the price if diesel goes up?', 'It will probably change, and that\'s normal. Ask by what formula. A serious carrier puts a fuel clause in the contract rather than surprising you on the invoice.'],
        ['6. Who do I call when something goes wrong?', 'One named person should own your account, pick up the phone and warn you about delays before you ask.'],
        ['7. Do you really cover my route?', '"We cover all of Egypt" can mean two trucks on your lane. Ask about your exact route and how often they run it.'],
      ],
      outro: "The cheapest quote isn't always the best value. The company that answers all seven with confidence is likely to save you money and trouble.",
      plug: 'At MMB we own the trucks, every one has GPS, insurance is comprehensive, and contracts include an SLA and a clear fuel clause.' },
    { type: 'cta', title: 'Planning your next container movement?', button: 'Request a Quote', href: '/contact' },
  ] },

  '/contact': { meta: 'Request a Quote', blocks: [{ type: 'contact' }] },
  contact: {
    eyebrow: 'Request a Quote', title: 'Request a transport proposal.', body: 'Completion takes about two minutes. Our team responds with a defined quote within one business day.',
    step: ['Shipment', 'Your details'], next: 'Next', prev: 'Back', send: 'Send Request', sending: 'Sending…', privacy: 'Your details are held in confidence and are not shared.',
    fields: {
      service: ['Service type', ['Single trip', 'Recurring', 'Dedicated fleet', 'Not sure']],
      size: ['Container size', ['20 ft', '40 ft', 'Both']],
      from: ['From', 'e.g. Alexandria Port'], to: ['To', 'e.g. 6th of October City'],
      volume: ['Containers per month (approx.)', ['1–5', '6–20', '21–50', '50+']],
      cargo: ['Cargo type', 'Optional'], date: ['Earliest date needed'],
      name: ['Full name'], company: ['Company'],
      biz: ['Business type', ['Freight forwarding', '3PL', 'Import/Export', 'Manufacturer', 'FMCG', 'Other']],
      phone: ['Mobile', '01xxxxxxxxx'], email: ['Work email', 'name@company.com'],
      via: ['How should we reach you?', ['Phone', 'WhatsApp', 'Email']], notes: ['Anything else?'],
    },
    err: { req: 'Please fill in this field.', phone: 'Enter an 11-digit mobile number.', email: "That email address doesn't look right." },
    ok: ['Request received ✓', "Thanks, {name}. We'll review the details and send your quote within one business day. For urgent requirements, call 0223104136."],
    next3: ['What happens next', [['We check your route', 'And confirm we can cover it.'], ['We call you', 'Only if we need more detail.'], ['You get a clear offer', 'Price, SLA and insurance details.']]],
    includes: 'Every offer includes: an MMB-owned truck · live GPS · full insurance · a written SLA',
    details: [['Address', '10th Sector, Ibrahim El-Dowiny St., Block 3, Plot 64, Ground Floor, Maadi, Cairo'], ['Phone', '0223104136'], ['Email', 'info@mmbass.com']],
    other: [['Driver careers', 'Apply here'], ['Partnerships and suppliers', 'info@mmbass.com'], ['Press and media', 'info@mmbass.com']],
    whatsapp: 'Chat on WhatsApp',
  },
}
