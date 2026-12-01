// All Strata copy lives here so every page tells the same story.
const m = (f) => `/media/${f}`;

export const brand = {
  name: 'Strata',
  suffix: '.studio',
  legal: 'Strata Studio LLC',
  city: 'Sonoma, CA',
  founded: 2011,
  homesBuilt: 58,
  phone: '(707) 555-0148',
  phoneHref: 'tel:+17075550148',
  email: 'hello@strata.studio',
  address: ['412 Vine Hill Rd', 'Sebastopol, CA 95472'],
  hours: 'Mon to Fri, 8 to 6',
};

export const nav = [
  { to: '/homes', label: 'Homes' },
  { to: '/studio', label: 'Studio' },
  { to: '/services', label: 'Services' },
  { to: '/process', label: 'Process' },
  { to: '/estimate', label: 'Estimate' },
  { to: '/journal', label: 'Journal' },
];

export const mobileNav = [
  { to: '/homes', label: 'Selected', light: 'homes' },
  { to: '/studio', label: 'The', light: 'studio' },
  { to: '/services', label: 'Services' },
  { to: '/process', label: 'Process' },
  { to: '/services#materials', label: 'Materials' },
  { to: '/estimate', label: 'Cost', light: 'estimate' },
  { to: '/journal', label: 'Journal' },
  { to: '/contact', label: 'Contact' },
];

export const places = [
  ['Healdsburg', ''], ['Glen', 'Ellen'], ['Bodega', 'Bay'], ['Kenwood', ''],
  ['Sebastopol', ''], ['Dry Creek', 'Valley'], ['Calistoga', ''], ['Russian', 'River'],
];

export const homes = [
  {
    slug: 'vine-ridge', name: 'Vine Ridge Residence', short: 'Vine Ridge', year: 2025,
    place: 'Healdsburg', area: '4,640 sq ft', beds: '4 bed · 4.5 bath', note: '14 mo build',
    img: m('p1.jpg'), alt: 'Vine Ridge Residence front facade with cedar and pale stone',
    psf: 418, sqft: 4640, months: 14,
    summary: 'A long cedar bar set on a stone plinth, turned to catch the vineyard view and shade the west glass from the late harvest sun.',
    story: [
      'The owners bought eleven acres of old Zinfandel on a south-facing ridge. They wanted to keep every vine, see the valley from the kitchen and never feel the 4 pm heat.',
      'We pulled the house back to the one flat shelf on the lot and split it in two: a stone base for living and a cedar volume above for sleeping, cantilevered 14 feet to shade the terrace.',
    ],
    gallery: [m('p2.jpg'), m('p3.jpg'), m('i2.jpg')],
  },
  {
    slug: 'lantern-house', name: 'Lantern House', short: 'Lantern House', year: 2024,
    place: 'Glen Ellen', area: '3,880 sq ft', beds: '3 bed · 3.5 bath', note: '12 mo build',
    img: m('p3.jpg'), alt: 'Lantern House at dusk, cedar and stone with lit windows after a winter storm',
    psf: 436, sqft: 3880, months: 12,
    summary: 'Built for winter light. A glass core glows through cedar screens, and the whole house reads like a lantern from the road below.',
    story: [
      'The lot sits in a cold pocket of the valley where fog settles until noon. The brief was simple: make the house feel warm on the grey days.',
      'A two-storey glass stair hall pulls light deep into the plan. Cedar wings wrap it on both sides and hold the bedrooms away from the road.',
    ],
    gallery: [m('p1.jpg'), m('i1.jpg'), m('p4.jpg')],
  },
  {
    slug: 'fieldstone', name: 'Fieldstone House', short: 'Fieldstone', year: 2024,
    place: 'Bodega Bay', area: '5,120 sq ft', beds: '5 bed · 5 bath', note: 'Glass studio',
    img: m('p4.jpg'), alt: 'Fieldstone House with cedar cladding and a glass upper floor',
    psf: 452, sqft: 5120, months: 15,
    summary: 'Stone walls gathered from the site, a glass painting studio on top and a roof tuned for coastal wind.',
    story: [
      'Every stone in the lower walls came out of the foundation dig. We sorted, stacked and stored them for eight months before the masons laid them back.',
      'The upper floor is a north-lit studio wrapped in low-iron glass, braced against 70 mph gusts off the Pacific.',
    ],
    gallery: [m('p13.jpg'), m('i3.jpg'), m('p11.jpg')],
  },
  {
    slug: 'canopy-house', name: 'Canopy House', short: 'Canopy House', year: 2023,
    place: 'Russian River', area: '2,620 sq ft', beds: 'Steel + glass', note: 'Built on piers',
    img: m('p7.jpg'), alt: 'Canopy House, a glass and steel home in the trees',
    psf: 474, sqft: 2620, months: 11,
    summary: 'A steel and glass pavilion lifted on piers above the flood line, living among the redwoods instead of in a clearing.',
    story: [
      'The river floods this bench every few winters. Rather than fight it, we lifted the house nine feet on twelve steel piers and let the water pass underneath.',
      'No tree over six inches was cut. The deck threads between trunks and the bedrooms sit at canopy height.',
    ],
    gallery: [m('p9.jpg'), m('i1.jpg'), m('p6.jpg')],
  },
  {
    slug: 'long-shadow', name: 'Long Shadow House', short: 'Long Shadow', year: 2022,
    place: 'Dry Creek Valley', area: '3,760 sq ft', beds: 'Dry-stack stone', note: '30% slope',
    img: m('p8.jpg'), alt: 'Long Shadow House, a low dark stone and timber home under a deep roof',
    psf: 441, sqft: 3760, months: 13,
    summary: 'A low house under a deep dark roof, set into a 30% slope that two other builders called unbuildable.',
    story: [
      'We stepped the plan down the hill in three terraces so no room is more than four steps from the next, and every oak on the lot stayed standing.',
      'The roof overhangs eleven feet on the south side. In August the glass is in full shade by 1 pm.',
    ],
    gallery: [m('p10.jpg'), m('i4.jpg'), m('p12.jpg')],
  },
  {
    slug: 'stonecourt', name: 'Stonecourt', short: 'Stonecourt', year: 2021,
    place: 'Kenwood', area: '4,380 sq ft', beds: '4 bed · 4 bath', note: 'Courtyard plan',
    img: m('p2.jpg'), alt: 'Stonecourt with a cedar entry tower',
    psf: 409, sqft: 4380, months: 13,
    summary: 'A courtyard house around an old olive tree, with a cedar entry tower that frames Sugarloaf Ridge.',
    story: [
      'The plan wraps three sides of a courtyard so every room opens to the same tree and the same cool air at dusk.',
      'A cedar tower marks the front door and hides the stair, framing the ridge from the landing like a picture window.',
    ],
    gallery: [m('p5.jpg'), m('i2.jpg'), m('p6.jpg')],
  },
];

export const team = [
  { name: 'Mara Okafor, AIA', role: 'Founding principal, architecture', since: 2011, img: m('t1.jpg') },
  { name: 'Jonah Whitley', role: 'Partner, construction', since: 2013, img: m('t2.jpg') },
  { name: 'Felix Moreau', role: 'Lead superintendent', since: 2016, img: m('t3.jpg') },
  { name: 'Ines Calder', role: 'Interiors + millwork', since: 2019, img: m('t4.jpg') },
];

export const stats = [
  { n: 58, unit: '', label: 'Homes designed and built since 2011' },
  { n: 96, unit: '%', label: 'Finished within 3% of the contract price' },
  { n: 13, unit: 'mo', label: 'Average build, slab to keys' },
  { n: 9, unit: '', label: 'Design awards, including 3 AIA Redwood Empire' },
];

export const awards = [
  'AIA Redwood Empire Design Award 2025',
  'Sonoma Green Building Gold',
  'California Architects Board',
  '10 yr structural warranty',
];

export const services = [
  {
    n: '01', title: 'Design', light: '+ permit',
    text: "Architecture, site plan and a full permit set, drawn around your lot's views, trees and slope.",
    items: ['Drone, soil and sun study in week one', '3D walk-through before you sign off', 'Fixed fee, no hourly billing'],
    img: m('p11.jpg'), alt: 'Concrete modern home rendering', price: 'From 8%', priceNote: 'of build cost',
  },
  {
    n: '02', title: 'Build', light: '+ manage',
    text: 'Our own superintendents and framing crews. One budget sheet, updated every Friday.',
    items: ['One superintendent per home, start to finish', 'Weekly photo log and cost report', '10 year structural warranty'],
    img: m('p12.jpg'), alt: 'Concrete frame of a Strata home under construction', price: 'From $395', priceNote: 'per sq ft',
  },
  {
    n: '03', title: 'Interiors', light: '+ millwork',
    text: 'Kitchens, built-ins, lighting and furniture, drawn with the house so nothing feels added later.',
    items: ['Walnut and oak millwork from our shop', 'Lighting plan with every fixture priced', 'Move-in ready furniture packages'],
    img: m('i1.jpg'), alt: 'Concrete and glass living room with a lake view', price: 'Fixed', priceNote: 'scope packages',
  },
];

export const hotspots = [
  { key: 'Roof', title: 'Solar-ready standing seam', text: 'Twelve panels sit flush on a 2° roof, out of sight from the road. They cover about 85% of a year of power.', group: 'roof' },
  { key: 'Cantilever', title: '14 ft cedar cantilever', text: 'The upper floor reaches past the base to shade the west glass from the 5 pm sun. Measured heat gain dropped 31% versus an unshaded wall.', group: 'cedar' },
  { key: 'Glazing', title: 'Low-E glass, north first', text: 'The biggest openings face north and east for steady daylight. West glass is held to 12% of the wall.', group: 'glass' },
  { key: 'Plinth', title: 'Fieldstone plinth', text: 'A thick stone base stores the cool of the night and gives it back in the afternoon, holding the living floor about 6° cooler.', group: 'stone' },
  { key: 'Cistern', title: '12,000 gallon cistern', text: 'Every drop off the roof is caught and stored for the garden. It carries the landscape through a dry September.', group: 'cist' },
  { key: 'Pool', title: 'Lap pool as a cooling pond', text: 'The pool sits upwind of the terrace so evening breezes cross the water before they reach the doors.', group: 'pool' },
];

export const steps = [
  {
    k: '01', label: 'Site walk', title: 'Site', light: 'walk', when: 'Weeks 1 to 2', media: 'video',
    text: 'An architect and a builder read your land with you: slope, trees, views, soil and where the 5 pm sun lands.',
    items: ['Drone survey + topo', 'Soil and septic check', 'Sun and wind study', 'First budget range'],
    meta: [['2', 'weeks'], ['$0', 'cost to you'], ['1', 'meeting on site']],
  },
  {
    k: '02', label: 'Concept', title: 'Concept', light: 'design', when: 'Weeks 3 to 10', media: m('p6.jpg'), alt: 'Concept rendering of a concrete courtyard home',
    text: 'Three site plans, then one. You walk the chosen scheme in 3D and we price it before any detail is drawn.',
    items: ['Three massing options', '3D walk-through', 'Line-item budget', 'Material palette'],
    meta: [['8', 'weeks'], ['3', 'options'], ['±5%', 'budget accuracy']],
  },
  {
    k: '03', label: 'Permits', title: 'Permit', light: 'set', when: 'Months 3 to 7', media: m('p9.jpg'), alt: 'Hillside homes after permit approval',
    text: 'A full permit set, structural and energy calcs. We file, chase and answer every county comment for you.',
    items: ['Full drawing set', 'Title 24 energy calcs', 'County submittal', 'Fixed build price'],
    meta: [['5', 'months avg.'], ['120+', 'sheets drawn'], ['1', 'fixed contract']],
  },
  {
    k: '04', label: 'Build', title: 'Build', light: 'phase', when: 'Months 8 to 20', media: m('p12.jpg'), alt: 'Concrete frame and stair core during the build',
    text: 'One superintendent runs your site from slab to keys. Photos and a cost report land in your inbox every Friday.',
    items: ['Weekly photo log', 'Friday cost report', 'Monthly site meeting', 'Our own framing crews'],
    meta: [['13', 'months avg.'], ['52', 'Friday reports'], ['1', 'phone number']],
  },
  {
    k: '05', label: 'Keys', title: 'Move', light: 'in', when: 'Month 20+', media: m('i2.jpg'), alt: 'Finished walnut and stone kitchen ready for move in',
    text: 'A walkthrough, a binder of every finish and a 10 year warranty. We come back after your first summer and winter.',
    items: ['Owner walkthrough', 'Finish binder', '1 year check-ins', '10 yr structural warranty'],
    meta: [['10', 'yr warranty'], ['2', 'seasonal visits'], ['24h', 'service reply']],
  },
];

export const materials = [
  { name: 'Western red cedar', cat: 'Exterior', origin: 'Rain screen cladding · British Columbia', desc: 'Clear grade, oiled every 4 years. Breathes through the fog season and turns silver if you let it.', specs: ['1x6 shiplap', 'Class B fire', '40+ yr life'], sw: m('sw-cedar.jpg'), big: m('mx-cedar.jpg'), seen: m('p1.jpg') },
  { name: 'Sonoma fieldstone', cat: 'Exterior', origin: 'Plinth walls · Sonoma County', desc: 'Gathered within 40 miles. Dense, cool to the touch and laid dry so the walls can move with the ground.', specs: ['Dry-stack', '18 in walls', 'Local quarry'], sw: m('sw-stone.jpg'), big: m('sw-stone.jpg'), seen: m('p5.jpg') },
  { name: 'Board-formed concrete', cat: 'Structure', origin: 'Foundations + cores · poured on site', desc: 'Cast against rough-sawn boards so the grain prints into the wall. Thermal mass that evens out the day.', specs: ['5,000 psi', '30% fly ash', 'Sealed matte'], sw: m('sw-concrete.jpg'), big: m('sw-concrete.jpg'), seen: m('p11.jpg') },
  { name: 'Standing seam steel', cat: 'Roof', origin: 'Roofing · Sacramento', desc: 'Low-slope standing seam in a dark matte finish. Hidden clips, no exposed fasteners, ready for solar.', specs: ['24 gauge', 'Cool roof rated', '50 yr finish'], sw: 'tx-metal', big: 'tx-metal-big', seen: m('p8.jpg') },
  { name: 'Low-E glass', cat: 'Envelope', origin: 'Glazing · triple pane', desc: 'Spectrally selective coating that lets light in and keeps summer heat out. Argon filled for the cold nights.', specs: ['U 0.22', 'SHGC 0.25', 'Low-iron'], sw: 'tx-glass', big: 'tx-glass', seen: m('p7.jpg') },
  { name: 'Walnut veneer', cat: 'Interior', origin: 'Millwork · our shop', desc: 'Book-matched walnut for kitchens and built-ins, finished with hard wax oil that is easy to repair.', specs: ['Book-matched', 'FSC certified', 'Hardwax oil'], sw: m('sw-walnut.jpg'), big: m('sw-walnut.jpg'), seen: m('i2.jpg') },
  { name: 'Porcelain slab', cat: 'Interior', origin: 'Counters + floors · Italy', desc: 'Large format slabs with almost no joints. Will not stain, scorch or etch from a glass of red.', specs: ['12 mm', 'Heat proof', 'Zero sealing'], sw: m('sw-floor.jpg'), big: m('sw-floor.jpg'), seen: m('i1.jpg') },
  { name: 'White oak floors', cat: 'Interior', origin: 'Wide plank · rift and quartered', desc: 'Wide planks with a pale natural oil. Rift sawn so the boards stay flat through wet winters and dry summers.', specs: ['8 in plank', 'Rift sawn', 'Natural oil'], sw: 'tx-oak', big: 'tx-oak', seen: m('p13.jpg') },
];

export const reviews = [
  { img: m('p5.jpg'), house: 'Olive Court · Kenwood', quote: 'They told us the porch would shade the stone by 3 pm. It does, every single day. That is the kind of detail we did not know to ask for.', who: 'Hannah and Marco Bellini', av: m('a2.jpg') },
  { img: m('p6.jpg'), house: 'Courtyard House · Glen Ellen', quote: 'Fixed price, and the final number came in $12,800 under it. I have built twice before and never seen that.', who: 'Priya Natarajan', av: m('a3.jpg') },
  { img: m('p13.jpg'), house: 'Fieldstone House · Bodega Bay', quote: 'Felix sent photos every Friday for 14 months. We lived in Chicago the whole build and never felt out of the loop.', who: 'Claire Donnelly', av: m('t4.jpg') },
  { img: m('p10.jpg'), house: 'Long Shadow House · Dry Creek Valley', quote: 'Our lot was a 30% slope everyone else called unbuildable. Strata set the house into it and kept every oak.', who: 'Sam and Rosa Alvarez', av: m('a1.jpg') },
  { img: m('p2.jpg'), house: 'Stonecourt · Kenwood', quote: 'One contract, one phone number. When a window arrived cracked, it was replaced in eight days and I never made a call.', who: 'Owen Park', av: m('t2.jpg') },
];

export const articles = [
  {
    slug: 'designing-for-harvest-heat', tag: 'Design', read: '8 min read', img: m('p10.jpg'),
    alt: 'White modern homes on a waterfront hillside',
    title: 'How we design for 104 degree harvest weeks',
    dek: 'Overhang depth, glass ratios and why the west wall gets the fewest windows. With the numbers from 12 homes we metered.',
    body: [
      'Sonoma summers are mild until they are not. A typical August swings 40 degrees between dawn and late afternoon, and a handful of harvest weeks push past 100. A house that is comfortable in May can cook in September.',
      'We metered twelve finished homes for two summers. The pattern was clear: the west wall decides how hot the house gets. Homes with more than 15% west glass ran their cooling twice as long as those under 10%.',
      'So we start every plan by turning the long side of the house north and south, then sizing overhangs for the sun angle on September 1, not June 21. On most lots that means a 6 to 11 foot roof edge on the south side.',
      'The second lever is mass. A stone or concrete floor soaks up the cool night air when the windows are open and gives it back slowly the next afternoon. Paired with good overhangs, it holds living spaces about 6 degrees cooler with no machinery at all.',
    ],
  },
  {
    slug: 'sonoma-permits-real-timeline', tag: 'Permits', read: '5 min', img: m('i4.jpg'),
    alt: 'Concrete home with a garden walk, ready for permit review',
    title: 'Sonoma County permits in 2026: a real timeline',
    dek: 'What actually happens between submittal and approval, and how to keep it under six months.',
    body: [
      'The county website says eight to twelve weeks. Our median over the last 20 homes is 19 weeks from first submittal to issued permit, and the spread runs from 11 to 31.',
      'Most of that time is not review, it is waiting for a second and third round of comments. The single biggest delay is an incomplete septic design, so we commission it in the first month, before concept design is finished.',
      'Fire-safe standards add a round on almost every rural lot. We design defensible space, ember-resistant vents and Class A roofs from the start so the fire marshal has nothing to send back.',
    ],
  },
  {
    slug: 'walnut-oak-or-cedar', tag: 'Materials', read: '4 min', img: m('i3.jpg'),
    alt: 'Stone wall with wood framed windows',
    title: 'Walnut, oak or cedar? Choosing wood for a coastal house',
    dek: 'Three woods we use every week, where each one belongs and how they age in fog and sun.',
    body: [
      'Cedar belongs outside. It is light, stable and full of natural oils that resist rot. Leave it alone and it greys to silver in about three years; oil it every four and it keeps its colour.',
      'White oak is our floor of choice. Rift sawn boards stay flat through wet winters, and a natural oil finish can be spot repaired instead of sanded.',
      'Walnut is for things you touch: cabinet fronts, stair rails, the edge of a kitchen island. It darkens slightly in the first year and then holds steady.',
    ],
  },
  {
    slug: 'building-on-a-slope', tag: 'Site', read: '6 min', img: m('p8.jpg'),
    alt: 'Low dark stone and timber home on a slope',
    title: 'What a 30% slope really costs to build on',
    dek: 'Retaining walls, piers and access roads, priced from four hillside homes we finished.',
    body: [
      'A steep lot usually costs $40 to $60 more per square foot than a flat one. Most of that goes into the ground: deeper footings, retaining walls and a road the concrete truck can climb.',
      'The cheapest way down a hill is to step with it. Terracing the plan in short runs means shorter walls, less fill and rooms that each get their own view.',
      'Piers can beat retaining walls when the slope passes 35%, especially on soils that drain well. We decide after the soil report, not before.',
    ],
  },
  {
    slug: 'why-fixed-price', tag: 'Process', read: '5 min', img: m('p12.jpg'),
    alt: 'Concrete frame of a home under construction',
    title: 'Why we sign a fixed price before we break ground',
    dek: 'How one team drawing and building the house lets us stand behind a single number.',
    body: [
      'Cost-plus contracts move risk to the owner. We price every line item at the end of permits and sign one number, with a written allowance for the few choices still open.',
      'It only works because the people drawing the house also build it. Our superintendents review the drawings before they are finished and price what they will actually do.',
      'Over the last five years, 96% of our homes finished within 3% of that number, most of them under it.',
    ],
  },
  {
    slug: 'first-site-walk', tag: 'Guide', read: '3 min', img: m('p9.jpg'),
    alt: 'Hillside homes above the water',
    title: 'What to bring to your first site walk',
    dek: 'A short list that turns a 90 minute walk into a real first budget.',
    body: [
      'Bring the survey if you have one, any old septic or well records and a rough list of rooms. Photos of houses you like help more than anything you can describe.',
      'Wear shoes you can walk a hillside in. We will pace out the flat ground, mark the trees worth keeping and note where the afternoon sun lands.',
      'You leave with a first budget range and a one page summary of what the land is telling us.',
    ],
  },
];

export const faqs = [
  ['Do I need to own land before we talk?', 'No. About a third of our owners call us while they are still choosing a lot. We will walk up to three sites with you and tell you what each one would cost to build on.'],
  ['Can you work with my own architect?', 'Yes, as a builder only. Most owners choose the full studio because one team drawing and building the house is what lets us sign a fixed price.'],
  ['How far do you travel?', 'We build within about 90 minutes of Sebastopol: Sonoma, Napa and Marin counties and the coast from Bodega Bay to Sea Ranch.'],
  ['What is not included in the estimate?', 'Land, permit fees, utility connection charges and loose furniture. Everything else, from site work to the last light fixture, is in the number.'],
  ['What happens after move-in?', 'We visit after your first summer and your first winter, fix anything that has moved and answer service calls within 24 hours for the first two years.'],
];

export const media = m;
