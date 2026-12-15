// Full inner-page content — English. Register: institutional (5/5), written for executive and procurement readers.
const quote = { type: 'cta', title: 'Share your lanes and monthly volume to receive a defined commercial proposal.', button: 'Request a Proposal', href: '/contact' }
const indCta = { type: 'cta', title: 'Outline your operating requirements, and we will propose the appropriate service structure.', button: 'Request a Proposal', href: '/contact' }

const svcLinks = [
  ['Container Transportation', 'Contracted movement between ports and facilities.', '/services/container-transportation'],
  ['Dedicated Fleet', 'Allocated capacity for recurring volume.', '/services/dedicated-fleet'],
  ['GPS Tracking & Client Portal', 'Shipment visibility and performance records.', '/services/gps-tracking'],
  ['Insured Transportation', 'Insurance across vehicle, cargo and driver.', '/services/insured-transportation'],
  ['SLA-Based Transport', 'Service levels defined and measured by contract.', '/services/sla-transport'],
  ['Cross-Border Transport', 'Regional road freight, including customs stages.', '/services/cross-border'],
  ['Logistics Consulting', 'Review of transport cost and operating design.', '/services/logistics-consulting'],
]

// Shared so the four operating standards read identically wherever they appear.
const pillars = [
  ['Owned fleet', 'Vehicles are company-owned and drivers are directly employed.\nOperational responsibility rests with MMB and is not transferred to subcontractors.', 'fleet'],
  ['Shipment visibility', 'Every vehicle reports by GPS to a client portal operated by MMB.\nShipment position is available to your team throughout the movement.', 'gps'],
  ['Insurance', 'Vehicle, cargo and driver are insured on every trip.\nRisk protection is part of the service structure, not a separate arrangement.', 'shield'],
  ['Contracted service levels', 'Pickup windows, performance measures and pricing terms are agreed in writing before the first movement.\nPerformance is assessed against defined commitments.', 'sla'],
]

export default {
  ui: { faq: 'Frequently asked questions', fits: 'Relevant to', youGet: 'Scope of service', related: 'Relevant services', pains: 'Operating risks we address', how: 'Our approach', problem: 'The business context', back: 'Back', readTime: 'Reading time', notFound: 'The requested page is not available.', home: 'Return to home' },

  '/services': { meta: 'Services', blocks: [
    { type: 'hero', eyebrow: 'Services', title: 'Container transport,\nmanaged as one system.', body: 'MMB Logistics serves businesses whose operations depend on the timely movement of containers.\nOur services are delivered through a company-owned fleet under a common operating standard.', cta: ['Request a Proposal', '/contact'] },
    { type: 'challenge',
      marketTag: 'The business context',
      marketTitle: 'Fragmented supply weakens accountability.',
      marketBody: 'Haulage, tracking, insurance and contractual terms are frequently held by separate parties.\nWhere performance falls short, responsibility for the outcome is difficult to establish.',
      mmbTag: 'The MMB operating model',
      mmbTitle: 'A single point of accountability.',
      mmbBody: 'Execution, monitoring, insurance and service commitments are managed within one operating structure.\nThe company that moves your container is the company that answers for it.' },
    { type: 'usps', eyebrow: 'Operating standards', title: 'The controls behind every engagement.', items: pillars },
    { type: 'links', title: 'Capabilities', items: svcLinks.slice(0, 6) },
    { type: 'checks', eyebrow: 'Service baseline', title: 'A consistent standard across accounts.', body: 'Visibility, insurance and contractual terms form part of the core service.', items: ['Company-owned vehicle', 'Directly employed driver', 'GPS monitoring', 'Vehicle, cargo and driver insurance', 'Named operations coordinator'] },
    { type: 'cta', title: 'Discuss your freight profile to determine the appropriate service structure.', button: 'Contact our team', href: '/contact' },
  ] },

  '/services/container-transportation': { meta: 'Container Transportation', blocks: [
    { type: 'hero', eyebrow: 'Service 01 · Container Transportation', title: 'Protecting schedules\nfrom port to facility.', body: 'MMB transports 20 ft and 40 ft containers across principal freight corridors in Egypt.\nEach movement is executed with company-owned vehicles and managed by our operations team from collection to delivery.', cta: ['Request a Proposal', '/contact'] },
    { type: 'problem', text: 'Where transport is not secured at customs clearance, the business carries demurrage exposure and risk to production continuity.' },
    { type: 'cards', eyebrow: 'Our approach', title: 'Controlled execution, from booking to delivery.', items: [['Advance planning', 'Collection is scheduled once container details are confirmed.'], ['Controlled assignment', 'Vehicles and drivers are allocated from our own operation.'], ['Managed completion', 'A coordinator oversees each movement through delivery.']] },
    { type: 'checks', title: 'Scope of service', items: ['20 ft and 40 ft full container loads', 'Import movements, port to facility', 'Export movements, facility to port', 'Empty container return', 'GPS monitoring', 'Insurance'], fits: 'Importers, exporters, manufacturers and freight forwarders' },
    { type: 'faq', items: [['Are refrigerated containers within scope?', 'Not currently. The service covers dry 20 ft and 40 ft containers.'], ['Is loose or part-load cargo accepted?', 'No. The service is limited to full container loads.'], ['Which areas are covered?', 'Principal ports and industrial corridors in Egypt. Share your route for confirmation of coverage.']] },
    quote,
  ] },

  '/services/dedicated-fleet': { meta: 'Dedicated Fleet', blocks: [
    { type: 'hero', eyebrow: 'Service 02 · Dedicated Fleet', title: 'Assured capacity\nwithout capital commitment.', body: 'Recurring freight volume requires capacity that can be planned.\nMMB allocates vehicles from its own fleet to your schedule, without requiring you to acquire, maintain or staff a fleet.', cta: ['Request a Proposal', '/contact'] },
    { type: 'problem', text: 'Seasonal capacity shortages and rate movement reduce the reliability of production and delivery planning.' },
    { type: 'cards', eyebrow: 'Our approach', title: 'Capacity structured around your demand.', cols: 2, items: [['Allocated vehicles', 'An agreed number of vehicles assigned to your account.'], ['Scheduling priority', 'Your movements are planned first.'], ['Seasonal adjustment', 'Allocation is reviewed against your demand cycle.'], ['Continuity of personnel', 'Drivers familiar with your sites and procedures.']] },
    { type: 'checks', title: 'Scope of service', items: ['Dedicated vehicles', 'Monthly transport plan', 'Periodic performance reporting', 'Named account coordinator', 'Service Level Agreement'], fits: 'Manufacturers, consumer goods companies, 3PL providers and exporters with recurring volume' },
    { type: 'faq', items: [['Is a minimum volume required?', 'This depends on the route and monthly container volume, which we assess with you.'], ['What is the contract term?', 'The term is agreed with each client. Longer terms support greater rate stability.']] },
    quote,
  ] },

  '/services/gps-tracking': { meta: 'GPS Tracking & Client Portal', blocks: [
    { type: 'hero', eyebrow: 'Service 03 · Client Portal & GPS Tracking', title: 'Visibility that supports\nbetter decisions.', body: 'The client portal provides shipment position and trip status in real time, together with the performance record of completed movements.', cta: ['Request a Demonstration', '/contact'] },
    { type: 'problem', text: 'Without reliable shipment data, internal planning and client communication depend on manual follow-up.' },
    { type: 'cards', eyebrow: 'Our approach', title: 'One source of shipment information.', cols: 2, items: [['Live position', 'Real-time location of assigned vehicles.'], ['Trip status', 'Collection, transit, arrival and delivery.'], ['Performance history', 'Records of completed movements.'], ['System integration', 'API access to tracking data on request.']] },
    { type: 'statement', text: 'Extend shipment visibility to your own clients, under your name, without fleet ownership.', note: 'For freight forwarders and 3PL providers' },
    { type: 'checks', title: 'Scope of service', items: ['Client portal account', 'Live tracking', 'Status notifications', 'Downloadable reports', 'API access on request'], fits: 'Freight forwarders, 3PL providers and businesses that report shipment status to their clients' },
    { type: 'faq', items: [['Is tracking charged separately?', 'No. It forms part of every trip.'], ['Can tracking access be shared with our clients?', 'Yes. Tracking links can be shared.']] },
    quote,
  ] },

  '/services/insured-transportation': { meta: 'Insured Transportation', blocks: [
    { type: 'hero', eyebrow: 'Service 04 · Insured Transportation', title: 'Limiting exposure\nwhile cargo is in transit.', body: 'Shipments carried by MMB are supported by insurance covering the vehicle, the cargo and the driver for the duration of the journey.', cta: ['Request a Proposal', '/contact'] },
    { type: 'problem', text: 'Where transport is uninsured, the financial consequence of an incident may rest with the cargo owner.' },
    { type: 'cards', eyebrow: 'Our approach', title: 'Risk protection built into execution.', items: [['Vehicle', 'Equipment risk is insured.'], ['Cargo', 'Insured from collection to delivery.'], ['Driver', 'Driver insurance on every trip.'], ['Documentation', 'Policy documents for your clients and internal governance.']] },
    { type: 'checks', title: 'Relevant to', items: ['High-value cargo', 'Export operations', 'Businesses with formal risk requirements'] },
    { type: 'faq', items: [['What value is covered?', 'Cover is determined by cargo type and value. The applicable limit is stated in the proposal.']] },
    quote,
  ] },

  '/services/sla-transport': { meta: 'SLA-Based Transport', blocks: [
    { type: 'hero', eyebrow: 'Service 05 · SLA-Based Transport', title: 'Performance expectations,\ndefined before execution.', body: 'Service Level Agreements set out delivery commitments, performance measures and responsibilities, providing a transparent basis for managing the relationship.', cta: ['Request a Proposal', '/contact'] },
    { type: 'problem', text: 'Informal arrangements leave pricing open to revision and provide limited recourse when delivery falls behind schedule.' },
    { type: 'cards', eyebrow: 'Governance terms', title: 'What the agreement defines.', cols: 2, items: [['Delivery windows', 'Agreed collection and delivery times.'], ['Performance measures', 'On-time performance, measured and reported.'], ['Fuel adjustment', 'Changes in fuel price applied by a stated formula.'], ['Communication', 'Named contacts and advance notice of delay.']] },
    { type: 'checks', title: 'Relevant to', items: ['Businesses seeking a long-term transport partner', 'Forwarders that commit to service levels with their own clients'] },
    { type: 'faq', items: [['How are delays addressed?', 'The agreement sets out the commitments and the applicable remedies.']] },
    quote,
  ] },

  '/services/cross-border': { meta: 'Cross-Border Transport', blocks: [
    { type: 'hero', eyebrow: 'Service 06 · Cross-Border Transport', title: 'Continuity of responsibility\nacross borders.', body: 'MMB provides road freight between Egypt and regional markets, managing customs and border stages through to final delivery with attention to compliance, visibility and schedule.', cta: ['Request a Proposal', '/contact'] },
    { type: 'problem', text: 'Multiple carriers and intermediaries increase the risk of documentation gaps, border delay and incomplete information.' },
    { type: 'cards', eyebrow: 'Our approach', title: 'One carrier, from origin to destination.', cols: 2, items: [['Single vehicle', 'No carrier transfer between collection and delivery.'], ['Planned procedures', 'Customs and border stages included in the trip plan.'], ['Continuous visibility', 'GPS monitoring across the journey.'], ['Compliance and insurance', 'Regulatory requirements addressed and insurance in place.']] },
    { type: 'checks', title: 'Scope of service', items: ['Regional road freight', 'Customs coordination', 'GPS monitoring', 'Insurance', 'Agreed delivery commitments'], fits: 'Exporters, international forwarders and companies trading in regional markets' },
    { type: 'faq', items: [['Which destinations are served?', 'Duba in Saudi Arabia, with operations through the Nuweiba and Aqaba crossing. Salloum is planned. Share your destination to confirm feasibility and timing.']] },
    quote,
  ] },

  '/services/logistics-consulting': { meta: 'Logistics Consulting', blocks: [
    { type: 'hero', eyebrow: 'Service 07 · Logistics Consulting', title: 'Turning operating data\ninto transport decisions.', body: 'MMB applies its container transport experience to the review of client operations, identifying time and cost inefficiencies and recommending a model aligned with volume and growth plans.', cta: ['Request a Consultation', '/contact'] },
    { type: 'problem', text: 'Rising transport cost and recurring demurrage are difficult to control where their causes are not visible.' },
    { type: 'cards', eyebrow: 'Scope of review', title: 'From assessment to an actionable plan.', cols: 2, items: [['Cost analysis', 'Cost by lane and opportunities for reduction.'], ['Capacity planning', 'Balance between spot and dedicated capacity.'], ['Demurrage management', 'Port collection structured to limit penalties.'], ['Carrier governance', 'Service levels and measures to require of carriers.']] },
    { type: 'checks', title: 'Relevant to', items: ['Manufacturers with expanding operations', 'Importers and exporters', 'Companies reviewing transport contracts'] },
    quote,
  ] },

  '/about': { meta: 'About', blocks: [
    { type: 'hero', eyebrow: 'Corporate overview',
      title: 'Built for businesses\nthat depend on delivery.',
      body: 'MMB Logistics is an Egyptian B2B container transport company.\nWe operate a company-owned fleet with GPS monitoring and insurance on every trip, serving freight forwarders, manufacturers, exporters and logistics providers.' },
    { type: 'split', eyebrow: 'Operating model',
      title: 'Control of assets, people and information.',
      body: [
        'Delivery performance depends on three factors: the vehicle, the driver and the information available while cargo is moving.\nThe MMB model places all three under direct management.',
        '**Assets**\nVehicles are registered to MMB, serviced in our own workshop and operated under our name.\nThis supports a consistent standard across movements.',
        '**People**\nDrivers are employed by MMB, trained in safety and client conduct, and supervised through the control room.\nAccountability for performance remains within the organisation.',
        '**Information**\nGPS monitoring, a client portal and API access connect execution with your planning and reporting.',
        'MMB is not a marketplace or a brokerage.\nWe contract, execute and remain accountable in our own name.'
      ]},
    { type: 'cards', eyebrow: 'Mission and vision', title: 'Strategic direction.', cols: 2, items: [
      ['Mission', 'To establish real-time visibility, insurance and contracted service levels as standard practice in Egyptian container transport.'],
      ['Vision', 'To be a leading reference for dependable, technology-enabled B2B container transport in Egypt.'],
    ]},
    { type: 'usps', eyebrow: 'Operating standards', title: 'Four controls applied to every trip.', items: pillars },
    { type: 'cards', eyebrow: 'Focus and coverage', title: 'A focused B2B mandate.', cols: 2, items: [
      ['Client profile', 'Freight forwarders, 3PL providers, manufacturers and exporters that require formal, insured and trackable transport.'],
      ['Geographic coverage', 'Principal corridors, ports and industrial zones in Egypt, with regional movements to Saudi Arabia.'],
    ]},
    { type: 'cards', eyebrow: 'Principles', title: 'How we conduct the business.', cols: 3, items: [
      ['Ownership', 'We carry responsibility for the movements we accept, from collection to delivery.'],
      ['Transparency', 'Clients have access to shipment status, reporting and material updates.'],
      ['Commitment', 'What we undertake to deliver is set out in writing, including pricing terms.'],
      ['Protection', 'Vehicle, cargo and driver are insured on every trip.'],
      ['Responsiveness', 'Movements are monitored continuously and exceptions are communicated promptly.'],
    ]},
    { type: 'cards', eyebrow: 'Capabilities', title: 'Services within one operating structure.', cols: 3, items: [
      ['Container transportation', '20 ft and 40 ft full containers, between port and facility.'],
      ['Dedicated fleet', 'Allocated capacity for recurring volume.'],
      ['Tracking and client portal', 'Consolidated shipment information, with API access.'],
      ['Insured transportation', 'Insurance across vehicle, cargo and driver.'],
      ['SLA-based transport', 'Written and measurable service commitments.'],
      ['Cross-border transport', 'Saudi Arabia and regional markets, including customs stages.'],
    ]},
    { type: 'table', eyebrow: 'Model comparison', title: 'Where accountability sits.', head: ['', 'Broker / Platform', 'Contractor', 'MMB'], rows: [['Vehicle ownership', 'Third party', 'Contractor or network', 'MMB'], ['Driver management', 'Not direct', 'Variable', 'MMB'], ['GPS monitoring', 'Variable', 'Limited', 'Every vehicle'], ['Insurance', 'Variable', 'Partial or none', 'Vehicle, cargo, driver'], ['Service Level Agreement', 'Occasional', 'Uncommon', 'Standard']] },
    { type: 'cta', title: 'Discuss your transport requirements with our team.', button: 'Request a Proposal', href: '/contact' },
  ] },

  '/industries': { meta: 'Industries', blocks: [
    { type: 'hero', eyebrow: 'Sectors and business situations', title: 'Relevant wherever\ncontainer timing matters.', body: 'MMB works with businesses only.\nEach engagement is structured around the client’s operating cycle and delivered with a company-owned fleet.' },
    { type: 'challenge',
      marketTag: 'The business context',
      marketTitle: 'Different pressures, a common dependency.',
      marketBody: 'Exporters work to vessel cut-offs, manufacturers protect line continuity, importers manage demurrage and forwarders protect client relationships.\nEach depends on transport that is available and visible.',
      mmbTag: 'The MMB operating model',
      mmbTitle: 'Adapted by sector, governed by one standard.',
      mmbBody: 'Planning reflects your timing, sites and priorities.\nThe controls remain constant: owned fleet, shipment visibility, insurance and contracted service levels.' },
    { type: 'usps', eyebrow: 'Across every sector', title: 'The basis of the engagement.', items: pillars },
    { type: 'links', title: 'Select your business profile', items: [
      ['Freight Forwarders', 'Client-facing visibility and service commitments.', '/industries/freight-forwarders'],
      ['3PL & Logistics', 'Capacity that scales with contracted volume.', '/industries/3pl'],
      ['Importers', 'Port collection and demurrage control.', '/industries/importers'],
      ['Exporters', 'Delivery ahead of vessel cut-off.', '/industries/exporters'],
      ['Manufacturers', 'Supply continuity for production.', '/industries/manufacturers'],
      ['FMCG & Distribution', 'Planned capacity for recurring volume.', '/industries/fmcg'],
    ] },
    { type: 'cta', title: 'If your sector is not listed and your operation moves containers, we welcome a discussion.', button: 'Contact our team', href: '/contact' },
  ] },

  '/industries/freight-forwarders': { meta: 'Freight Forwarders', blocks: [
    { type: 'hero', eyebrow: 'Freight Forwarders', title: 'Supporting the commitments\nyou make to clients.', body: 'MMB operates as a transport arm for freight forwarders, providing shipment visibility, service agreements and insurance without the need for fleet ownership.', cta: ['Request a Proposal', '/contact'] },
    { type: 'pains', items: ['Bookings that are confirmed but not fulfilled.', 'Client reporting that depends on calls to drivers.', 'Service commitments that subcontracted capacity cannot support.'] },
    { type: 'split', eyebrow: 'Our approach', title: 'Capacity you can present with confidence.', body: ['Company-owned vehicles support dependable bookings. Tracking links and performance reports can be presented under your name, and your client agreements can be built on ours.'] },
    { type: 'related', items: [0, 2, 4] }, indCta,
  ] },
  '/industries/3pl': { meta: '3PL & Logistics', blocks: [
    { type: 'hero', eyebrow: '3PL & Logistics Providers', title: 'Scaling capacity\nwithout scaling assets.', body: 'MMB provides dedicated vehicles, scheduling priority and service standards that can be reflected in your own client contracts, with API access to tracking data.', cta: ['Request a Proposal', '/contact'] },
    { type: 'pains', items: ['Capacity shortages and rate movement in peak periods.', 'Variable contractor standards that affect client relationships.', 'Capital cost and risk associated with fleet ownership.'] },
    { type: 'related', items: [1, 4, 2] }, indCta,
  ] },
  '/industries/importers': { meta: 'Importers', blocks: [
    { type: 'hero', eyebrow: 'Importers', title: 'Reducing idle time\nafter customs clearance.', body: 'Collection is planned in advance, cargo is delivered to your warehouse or factory, and the empty container is returned to port.', cta: ['Request a Proposal', '/contact'] },
    { type: 'pains', items: ['Demurrage accruing while transport is unconfirmed.', 'Agreed prices revised on fuel grounds.', 'Limited information on container position.'] },
    { type: 'split', eyebrow: 'Our approach', title: 'Controlled movement from quay to facility.', body: ['Advance booking, a defined fuel adjustment clause and live tracking from port to delivery point.'] },
    { type: 'related', items: [0, 4, 3] }, indCta,
  ] },
  '/industries/exporters': { meta: 'Exporters', blocks: [
    { type: 'hero', eyebrow: 'Exporters', title: 'Protecting the\nvessel schedule.', body: 'Containers are moved from factory or packhouse to port ahead of cut-off, or overland to regional markets with customs stages managed, under monitoring and insurance.', cta: ['Request a Proposal', '/contact'] },
    { type: 'pains', items: ['Late collection resulting in a missed vessel.', 'Constrained capacity during export season.', 'High-value cargo carried without insurance.'] },
    { type: 'related', items: [0, 1, 3] },
    indCta,
  ] },
  '/industries/manufacturers': { meta: 'Manufacturers', blocks: [
    { type: 'hero', eyebrow: 'Manufacturers', title: 'Safeguarding\nproduction continuity.', body: 'Inbound materials and outbound goods move to agreed schedules, with dedicated capacity available and oversight from our control room.', cta: ['Request a Proposal', '/contact'] },
    { type: 'pains', items: ['Late materials that interrupt production.', 'Transport sourced afresh for each movement.', 'No single point of accountability.'] },
    { type: 'related', items: [1, 0, 4] }, indCta,
  ] },
  '/industries/fmcg': { meta: 'FMCG & Distribution', blocks: [
    { type: 'hero', eyebrow: 'FMCG & Distribution', title: 'Consistency for\nrecurring distribution.', body: 'Recurring volume is served through dedicated vehicles, a fixed schedule and periodic performance reporting.', cta: ['Request a Proposal', '/contact'] },
    { type: 'related', items: [1, 2, 4] }, indCta,
  ] },

  '/fleet': { meta: 'Fleet & Tracking', blocks: [
    { type: 'hero', eyebrow: 'Fleet and control', title: 'The assets behind\nour commitments.', body: 'MMB owns its fleet and monitors it from a central control room.\nDirect control is the basis on which service commitments are made.', visual: 'truck' },
    { type: 'challenge',
      marketTag: 'The business context',
      marketTitle: 'Variable assets produce variable performance.',
      marketBody: 'Where capacity is sourced trip by trip, vehicle condition, driver capability and accountability may differ with every movement.',
      mmbTag: 'The MMB operating model',
      mmbTitle: 'One fleet under one operating system.',
      mmbBody: 'Vehicles are owned and identified.\nDrivers are employed and trained.\nMovements are monitored from a single control room.' },
    { type: 'usps', eyebrow: 'Operating infrastructure', title: 'The foundations of dependable execution.', items: [
      ['Owned vehicles', 'Vehicle selection, equipment and maintenance are managed by MMB, supporting a consistent road standard.', 'fleet'],
      ['Employed drivers', 'Recruitment, training and performance review are conducted in-house.', 'wheel'],
      ['GPS on every vehicle', 'Live position data is available to clients through the portal.', 'gps'],
      ['24/7 control room', 'The operations team monitors movements continuously and acts on exceptions.', 'eye'],
    ]},
    { type: 'cards', eyebrow: 'Fleet management', title: 'Ownership supports assurance.', items: [['Allocation control', 'Vehicle assignment and timing are determined by MMB.'], ['Preventive inspection', 'Vehicles are inspected before departure.'], ['Consistency', 'Common equipment and procedures across trips.']] },
    { type: 'containers' },
    { type: 'cards', eyebrow: 'Trailers', title: '13.6 m curtainsider trailers.', cols: 1, items: [['13.6 m curtainsider', 'Fully opening side curtains support efficient loading and unloading from either side.']] },
    { type: 'stats', items: [['100%', 'GPS-monitored fleet'], ['100%', 'Vehicle, cargo and driver insured'], ['100%', 'Company-owned'], ['20 / 40', 'ft · full containers']] },
    { type: 'cards', eyebrow: 'Drivers', title: 'Selected, trained and supervised in-house.', body: 'Driver capability is managed as part of service quality, covering safety, container handling and client conduct.', cols: 4, items: [['Selection', 'Interview and assessment before appointment.'], ['Training', 'Safety, load handling and client conduct.'], ['Monitoring', 'Speed, route and driving hours.'], ['Insurance', 'Cover for every driver.']] },
    { type: 'cards', eyebrow: 'Control room', title: 'Continuous operational oversight.', body: 'Vehicle position, shipment status and route changes are monitored in real time, and exceptions are raised with the client.', items: [['Position', 'Every vehicle, around the clock.'], ['Status', 'Each stage from loading to delivery.'], ['Exceptions', 'Stops and route deviations acted upon promptly.'], ['Communication', 'Proactive updates to the client.']] },
    { type: 'tracker', eyebrow: 'Shipment tracking', title: 'Status at every milestone.', items: [['Booked', 'Trip confirmed and vehicle assigned.'], ['En route to collection', 'Vehicle proceeding to port.'], ['Collected', 'Container loaded.'], ['In transit', 'Live position and estimated arrival.'], ['Delivered', 'Proof of delivery available in the portal.']], sample: 'Sample data' },
    { type: 'cards', eyebrow: 'Client portal', title: 'Management information in one place.', items: [['Live map', 'All active vehicles.'], ['Trip status', 'Booking through delivery.'], ['History', 'Completed movements in detail.'], ['Reports', 'On-time performance by route.'], ['Sharing', 'Tracking links for your clients.'], ['API', 'Integration with your systems.']] },
    { type: 'cards', eyebrow: 'Road safety', title: 'Safety is planned before departure.', items: [['Route planning', 'Routes and timing, including night movements, reflect traffic conditions.'], ['Early notification', 'Expected delays are communicated in advance.'], ['Insurance', 'Cargo and driver cover.']] },
    { type: 'statement', text: 'Professional drivers are invited to apply.', note: 'Careers', link: ['Submit an application', '/contact'] },
    { type: 'cta', title: 'Arrange a demonstration of the client portal and a review of the fleet.', button: 'Request a Demonstration', href: '/contact' },
  ] },

  '/insights': { meta: 'Insights', blocks: [
    { type: 'hero', eyebrow: 'Insights', title: 'Informing transport\ndecisions.', body: 'Practical guidance for businesses moving containers in Egypt, covering demurrage, carrier selection and contract terms.' },
    { type: 'challenge',
      marketTag: 'The business context',
      marketTitle: 'Incomplete information carries a cost.',
      marketBody: 'Container selection, demurrage exposure and carrier model each have direct cost implications, which may only become visible at invoicing.',
      mmbTag: 'MMB perspective',
      mmbTitle: 'Guidance grounded in operations.',
      mmbBody: 'Our publications draw on operating experience and address the questions clients raise, from port procedures to agreement clauses.' },
    { type: 'usps', eyebrow: 'Areas of coverage', title: 'Supporting cost and schedule control.', items: [
      ['Guides', 'Structured guidance on container movements, from port collection to factory delivery.', 'sla'],
      ['Ports and customs', 'Demurrage, cut-off times and customs procedures in practice.', 'shield'],
      ['Contracts and costs', 'Contract structure, essential clauses and sources of additional charges.', 'gps'],
      ['Transport technology', 'Tracking, portals and APIs, to support informed provider selection.', 'fleet'],
    ]},
    { type: 'posts', cats: ['All', 'Guides', 'Ports & Customs', 'Contracts & Costs', 'Transport Tech', 'MMB News'], read: 'Read', items: [
      ['Contracts & Costs', '7 questions to ask a trucking company before you sign', '/insights/7-questions'],
      ['Guides', 'Port to factory: a structured guide to container movement'],
      ['Guides', '20 ft or 40 ft: selecting the appropriate container'],
      ['Ports & Customs', 'Understanding and limiting demurrage'],
      ['Contracts & Costs', 'Contractor or owned fleet: the operating differences'],
      ['Contracts & Costs', 'The role of an SLA in freight transport'],
      ['Transport Tech', 'GPS tracking: the information clients should expect'],
      ['Ports & Customs', 'Meeting the vessel cut-off: guidance for exporters'],
      ['Guides', 'Dedicated or spot capacity: choosing the model'],
    ], soon: 'Coming soon' },
    { type: 'newsletter', title: 'A monthly briefing on container transport in Egypt.', ph: 'Business email', btn: 'Subscribe', note: 'You may unsubscribe at any time.', ok: 'Subscription confirmed ✓ The first issue will follow.' },
  ] },

  '/insights/7-questions': { meta: '7 questions before you sign', blocks: [
    { type: 'article', cat: 'Contracts & Costs', title: '7 questions to ask a container trucking company before you sign', time: '4 min',
      intro: ['Carrier selection is more than a price decision. A lower rate offers little value if late delivery results in demurrage or affects your own client commitments.', 'The following questions support a structured evaluation.'],
      sections: [
        ['1. Who owns the vehicles?', 'Much of the market relies on contractors and independent vehicles. This is a legitimate model, but the contracted company may not control the vehicle. Establish who owns it and who employs the driver.'],
        ['2. What shipment visibility is provided?', 'Verbal estimates are not tracking. Confirm whether every vehicle carries GPS, whether your team can view position directly and whether access can be shared with your clients.'],
        ['3. What insurance applies?', 'Request the scope of cover, the applicable limit and the party liable following an incident, for both cargo and driver.'],
        ['4. Are service levels contractual?', 'A Service Level Agreement should define collection and delivery windows, the measurement of on-time performance and the consequences of delay.'],
        ['5. How are fuel price changes applied?', 'Price adjustment may be reasonable. The contract should state the formula by which it is calculated.'],
        ['6. Who is accountable for the account?', 'A named contact should own the relationship and provide advance notice of delays.'],
        ['7. What capacity serves your route?', 'National coverage claims should be tested against the specific lane, the vehicles available and the frequency of operation.'],
      ],
      outro: 'The lowest quotation is not necessarily the lowest total cost. Clear answers to these seven questions indicate a carrier able to manage risk as well as movement.',
      plug: 'At MMB, vehicles are company-owned and GPS-monitored, trips are insured, and agreements include service levels and a stated fuel clause.' },
    { type: 'cta', title: 'Planning your next container movement?', button: 'Request a Proposal', href: '/contact' },
  ] },

  '/contact': { meta: 'Request a Proposal', blocks: [{ type: 'contact' }] },
  contact: {
    eyebrow: 'Commercial enquiries', title: 'Request a transport proposal.', body: 'The form takes approximately two minutes. Our team will respond with a proposal within one business day.',
    step: ['Shipment', 'Your details'], next: 'Continue', prev: 'Back', send: 'Submit Request', sending: 'Submitting…', privacy: 'Your information is held in confidence and is not shared.',
    fields: {
      service: ['Service type', ['Single trip', 'Recurring', 'Dedicated fleet', 'Not sure']],
      size: ['Container size', ['20 ft', '40 ft', 'Both']],
      from: ['Origin', 'e.g. Alexandria Port'], to: ['Destination', 'e.g. 6th of October City'],
      volume: ['Containers per month (approx.)', ['1 to 5', '6 to 20', '21 to 50', '50+']],
      cargo: ['Cargo type', 'Optional'], date: ['Earliest date required'],
      name: ['Full name'], company: ['Company'],
      biz: ['Business type', ['Freight forwarding', '3PL', 'Import/Export', 'Manufacturer', 'FMCG', 'Other']],
      phone: ['Mobile', '01xxxxxxxxx'], email: ['Business email', 'name@company.com'],
      via: ['Preferred contact method', ['Phone', 'WhatsApp', 'Email']], notes: ['Additional requirements'],
    },
    err: { req: 'This field is required.', phone: 'Enter an 11-digit mobile number.', email: 'Enter a valid email address.' },
    ok: ['Request received ✓', 'Thank you, {name}. We will review the details and send a proposal within one business day. For urgent requirements, call 0223104136.'],
    next3: ['Next steps', [['Route review', 'We confirm that the route is within coverage.'], ['Clarification', 'We contact you if further detail is required.'], ['Proposal', 'Pricing, service levels and insurance terms.']]],
    includes: 'Each proposal covers: company-owned vehicle · GPS monitoring · insurance · Service Level Agreement',
    details: [['Address', '10th Sector, Ibrahim El-Dowiny St., Block 3, Plot 64, Ground Floor, Maadi, Cairo'], ['Phone', '0223104136'], ['Email', 'info@mmbass.com']],
    other: [['Driver careers', 'Apply here'], ['Partnerships and suppliers', 'info@mmbass.com'], ['Press and media', 'info@mmbass.com']],
    whatsapp: 'Contact us on WhatsApp',
  },
}
