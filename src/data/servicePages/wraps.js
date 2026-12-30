// Wraps & Signage service pages. Drafted copy for Nick to review; stand-in photos from ./images.js.
import { wrapsCover, businessCover, printCover, brandingCover, heroScene, coastScene } from './images.js';
import { page, TOWNS } from './common.js';

export default [
  page({
    slug: 'vehicle-wraps',
    offering: 'Vehicle Wraps',
    parent: 'wraps',
    metaTitle: 'Vehicle Wraps in Sarasota, Venice & Southwest Florida | Osprey Visuals',
    metaDescription:
      'Custom vehicle wraps and fleet graphics for trucks, vans, trailers and cars in Sarasota, Manatee and Charlotte counties. Designed, printed and installed by Osprey Visuals.',
    title: 'Custom vehicle wraps.',
    accent: 'Advertising that goes where you go.',
    intro: [
      'Your work vehicle is on the road every day. It should be working for your business the whole time.',
      'We design, print and install vehicle wraps that turn trucks, vans, trailers and cars into clear, professional advertising customers notice and remember.',
    ],
    image: { src: wrapsCover, alt: 'A vehicle wrap designed and installed by Osprey Visuals' },
    identity: {
      eyebrow: 'Seen everywhere',
      title: 'Your vehicle is your billboard.',
      body: [
        'Every job site, parking lot and stoplight is a chance for someone to see your business. A well-designed wrap makes sure they remember it.',
        'Good wrap design isn’t about cramming in information. It’s about a bold look, a readable name and one clear way to reach you.',
        'We design with the shape of your vehicle in mind, so door handles, seams and windows don’t break up your message.',
      ],
    },
    services: {
      eyebrow: 'What we offer',
      title: 'Our vehicle wrap services.',
      items: [
        { name: 'Full Wraps', text: 'Complete coverage that changes the look of the whole vehicle.' },
        { name: 'Partial Wraps', text: 'Strategic coverage that blends graphics with your vehicle’s paint for a strong look at a lower cost.' },
        { name: 'Fleet Graphics', text: 'Consistent branding across multiple vehicles, so your whole fleet is instantly recognizable.' },
        { name: 'Trailer Wraps', text: 'Large, high-visibility graphics for enclosed and work trailers.' },
        { name: 'Design, Print & Install', text: 'One team handles the design, printing and installation, so nothing gets lost between vendors.', wide: true },
      ],
    },
    process: {
      steps: [
        { name: 'Measure.', text: 'We confirm your vehicle’s make, model and details so the design fits its real shape.' },
        { name: 'Design.', text: 'We create a wrap design and show it on a template of your vehicle for approval.' },
        { name: 'Print.', text: 'Once approved, your graphics are printed and prepared for installation.' },
        { name: 'Install.', text: 'Your wrap is installed carefully, with attention to edges, seams and detail.' },
      ],
    },
    applications: {
      image: { src: heroScene, alt: 'A branded vehicle on a Southwest Florida road' },
      title: 'Wraps for every kind of vehicle.',
      body: [
        'Whether you have one truck or a growing fleet, we tailor the design and coverage to your vehicle and budget.',
        'Because we also design logos and signage, your wrap matches the rest of your brand.',
      ],
      list: [
        'Pickup trucks and work trucks',
        'Cargo and sprinter vans',
        'Box trucks and service vehicles',
        'Enclosed and utility trailers',
        'Company cars and SUVs',
        'Food trucks and specialty vehicles',
      ],
      after: 'Every wrap is designed to be readable at a glance, even at highway speed.',
    },
    local: {
      image: { src: businessCover, alt: 'Branded business vehicles' },
      title: 'Vehicle wraps in Southwest Florida.',
      body: [
        `Osprey Visuals designs and installs vehicle wraps for businesses throughout ${TOWNS}.`,
        'We work with contractors, plumbers, electricians, HVAC and pool companies, landscapers, cleaning services, food trucks and delivery businesses.',
        'If your vehicle is on Southwest Florida roads every day, we’ll make sure people know whose it is.',
      ],
    },
    faq: {
      items: [
        { q: 'How much does a vehicle wrap cost?', a: 'Price depends on the vehicle, how much of it is covered and the complexity of the design. Contact us with your vehicle details for a personalized quote.' },
        { q: 'What’s the difference between a full and partial wrap?', a: 'A full wrap covers the whole vehicle. A partial wrap covers selected areas and uses your vehicle’s paint as part of the design, which lowers the cost.' },
        { q: 'How long does a vehicle wrap last?', a: 'Lifespan depends on the material, sun exposure and care. We’ll talk through options and care tips when we quote your project.' },
        { q: 'Will a wrap damage my paint?', a: 'A professionally installed and removed wrap is designed to sit on top of factory paint. Paint that’s already chipped, oxidized or repainted may react differently, so we look at its condition first.' },
        { q: 'Can you wrap my whole fleet to match?', a: 'Yes. We design fleet graphics that adapt to different vehicle sizes while keeping your branding consistent.' },
        { q: 'Do you design the wrap too?', a: 'Yes. We handle design, printing and installation, or we can work from artwork you already have.' },
      ],
    },
    cta: {
      title: 'Put your business on the road.',
      text: 'Tell us about your vehicle and your business. We’ll design a wrap that gets you noticed everywhere you drive.',
    },
    related: ['Logo Design', 'Window Graphics', 'Commercial Signage', 'Brand Identity', 'Storefront Graphics', 'Yard Signs'],
  }),
  page({
    slug: 'window-graphics',
    offering: 'Window Graphics',
    parent: 'wraps',
    metaTitle: 'Window Graphics & Decals in Sarasota & Southwest Florida | Osprey Visuals',
    metaDescription:
      'Storefront window graphics, lettering, perforated vinyl, frosted privacy film and vehicle window decals for businesses in Sarasota, Manatee and Charlotte counties.',
    title: 'Window graphics.',
    accent: 'Turn glass into advertising.',
    intro: [
      'Your windows are some of the most valuable space your business has.',
      'We design and install window lettering, decals, perforated graphics and frosted film that tell people who you are, what you do and when you’re open.',
    ],
    image: { src: businessCover, alt: 'Storefront window graphics by Osprey Visuals' },
    identity: {
      eyebrow: 'Seen from the street',
      title: 'Make your windows work for you.',
      body: [
        'People decide whether to stop in before they reach your door. Clear window graphics answer their first questions: who you are, what you offer and whether you’re open.',
        'Window graphics can also add privacy, block glare or dress up an empty space, all without a permanent change to the building.',
        'We design graphics that match your brand and stay readable from the sidewalk and the parking lot.',
      ],
    },
    services: {
      eyebrow: 'What we offer',
      title: 'Our window graphics services.',
      items: [
        { name: 'Lettering & Hours', text: 'Clean vinyl lettering for your name, services, hours and contact information.' },
        { name: 'Perforated Window Film', text: 'Full-color graphics that are visible from outside while still letting you see out.' },
        { name: 'Frosted & Privacy Film', text: 'Etched-glass looks for offices, conference rooms and storefronts.' },
        { name: 'Promotional Graphics', text: 'Seasonal and sale graphics designed to be swapped out as your offers change.' },
        { name: 'Vehicle Window Decals', text: 'Rear-window graphics and lettering for cars, trucks and vans.', wide: true },
      ],
    },
    process: {
      steps: [
        { name: 'Measure.', text: 'We measure your glass and note frames, doors and anything that affects the layout.' },
        { name: 'Design.', text: 'We create a layout and show how it will look on your actual windows.' },
        { name: 'Produce.', text: 'Your graphics are printed or cut from the right material for the job.' },
        { name: 'Install.', text: 'We install cleanly, with straight lines and smooth, bubble-free application.' },
      ],
    },
    applications: {
      image: { src: printCover, alt: 'Printed window graphics and decals' },
      title: 'Graphics for every kind of glass.',
      body: [
        'From a single door decal to a full storefront, we match the material to what you need: visibility, privacy or both.',
        'Graphics can be permanent or designed to be changed out when your promotions change.',
      ],
      list: [
        'Storefront windows and doors',
        'Office and conference room glass',
        'Restaurant and retail displays',
        'Hours, logos and contact info',
        'Vehicle rear windows',
        'Seasonal and promotional campaigns',
      ],
      after: 'Every design is planned to look good from outside and work well from inside.',
    },
    local: {
      image: { src: coastScene, alt: 'Southwest Florida coastal town' },
      title: 'Window graphics in Southwest Florida.',
      body: [
        `Osprey Visuals designs and installs window graphics for businesses throughout ${TOWNS}.`,
        'We work with retailers, restaurants, salons, offices, medical and professional practices, real estate offices and service businesses.',
        'If people pass your windows every day, we’ll help make sure they know what’s inside.',
      ],
    },
    faq: {
      items: [
        { q: 'How much do window graphics cost?', a: 'It depends on the size of the glass, the material and the design. Send us your window measurements or photos and we’ll put together a quote.' },
        { q: 'Can I still see out through window graphics?', a: 'With perforated window film, yes. It shows a full-color image from outside while you can still see out from inside.' },
        { q: 'Are window graphics permanent?', a: 'No. Vinyl window graphics can be removed, which makes them a good fit for leased spaces and changing promotions.' },
        { q: 'Do window graphics hold up in Florida sun?', a: 'Material choice matters in strong sun. We’ll recommend options suited to your windows and how long you want the graphics to last.' },
        { q: 'Can you add frosted privacy film to my office?', a: 'Yes. Frosted film adds privacy and a clean, etched-glass look, and can include your logo or a pattern.' },
        { q: 'Do you install, or just print?', a: 'We design, produce and install window graphics, or can supply print-ready graphics if you prefer.' },
      ],
    },
    cta: {
      title: 'Make your windows work harder.',
      text: 'Send us a photo of your windows and tell us what you want them to say. We’ll design graphics that get noticed.',
    },
    related: ['Storefront Graphics', 'Commercial Signage', 'Vehicle Wraps', 'Branded Storefronts', 'Logo Design', 'Banners & Table Tents'],
  }),
  page({
    slug: 'yard-signs',
    offering: 'Yard Signs',
    parent: 'wraps',
    metaTitle: 'Custom Yard Signs in Sarasota & Southwest Florida | Osprey Visuals',
    metaDescription:
      'Custom yard signs for contractors, real estate, events, political campaigns and businesses in Sarasota, Manatee and Charlotte counties. Designed and printed by Osprey Visuals.',
    title: 'Custom yard signs.',
    accent: 'Simple, effective, local.',
    intro: [
      'Few things work harder for a local business than a sign in the right yard.',
      'We design and print custom yard signs that are bold, readable and built to stand out on job sites, lawns, roadsides and events.',
    ],
    image: { src: printCover, alt: 'Custom yard signs by Osprey Visuals' },
    identity: {
      eyebrow: 'Neighborhood marketing',
      title: 'Get seen where your work happens.',
      body: [
        'When neighbors see your sign in front of a finished job, they see proof of your work and a way to reach you.',
        'Yard signs only get a few seconds of attention, so the design has to be simple: a clear name, a short message and a phone number or website that’s easy to read from the street.',
        'We design signs that match your brand and stay readable from a passing car.',
      ],
    },
    services: {
      eyebrow: 'What we offer',
      title: 'Our yard sign services.',
      items: [
        { name: 'Contractor & Job Site Signs', text: 'Signs that advertise your work while you’re on the job and after you leave.' },
        { name: 'Real Estate Signs', text: 'For sale, open house and agent signs that match your brokerage branding.' },
        { name: 'Event & Directional Signs', text: 'Signs that guide guests and promote openings, fundraisers and events.' },
        { name: 'Campaign Signs', text: 'Bold, readable signs for local elections and community causes.' },
        { name: 'Stakes & Hardware', text: 'Signs supplied ready to put in the ground, so you can set them out the day you get them.', wide: true },
      ],
    },
    process: {
      steps: [
        { name: 'Plan.', text: 'We talk through where your signs will go, how many you need and what they should say.' },
        { name: 'Design.', text: 'We create a bold, readable design and send you a proof.' },
        { name: 'Print.', text: 'Once approved, your signs are printed on durable material.' },
        { name: 'Deliver.', text: 'Your signs are ready to use, with stakes or hardware if you need them.' },
      ],
    },
    applications: {
      image: { src: heroScene, alt: 'A neighborhood street in Southwest Florida' },
      title: 'Signs for every occasion.',
      body: [
        'Yard signs are one of the most affordable ways to get local attention.',
        'We’ll help you choose sizes and quantities that fit your budget and how you plan to use them.',
      ],
      list: [
        'Contractor and home service job sites',
        'Real estate listings and open houses',
        'Grand openings and events',
        'Political and community campaigns',
        'School, team and graduation signs',
        'Directional and parking signs',
      ],
      after: 'Each sign is designed to be read in a few seconds from the street.',
    },
    local: {
      image: { src: businessCover, alt: 'Local business signage' },
      title: 'Yard signs in Southwest Florida.',
      body: [
        `Osprey Visuals designs and prints yard signs for businesses and organizations throughout ${TOWNS}.`,
        'We work with contractors, landscapers, pool and roofing companies, real estate agents, schools, churches, campaigns and event organizers.',
        'Whether you need ten signs or a few hundred, we’ll help your name show up all over the neighborhood.',
      ],
    },
    faq: {
      items: [
        { q: 'How much do yard signs cost?', a: 'Price depends on size, quantity and whether you need one or two sides printed. Contact us with what you need for a quote.' },
        { q: 'Do yard signs come with stakes?', a: 'We can supply stakes or other hardware so your signs are ready to put out right away.' },
        { q: 'Can you print on both sides?', a: 'Yes. Double-sided signs are visible to traffic from both directions.' },
        { q: 'How long do yard signs last outside?', a: 'It depends on the material and how long they’re exposed to sun and weather. Tell us how you plan to use them and we’ll recommend the right option.' },
        { q: 'Can you design my sign?', a: 'Yes. We design signs that are bold and easy to read, or we can print from your existing artwork.' },
        { q: 'Do you make real estate signs?', a: 'Yes. We design and print real estate signs, riders and open house signs.' },
      ],
    },
    cta: {
      title: 'Get your name in the neighborhood.',
      text: 'Tell us how many signs you need and where they’re going. We’ll design signs that get noticed from the street.',
    },
    related: ['Commercial Signage', 'Vehicle Wraps', 'Banners & Table Tents', 'Feather Flags & Tents', 'Logo Design', 'Business Cards'],
  }),
  page({
    slug: 'commercial-signage',
    offering: 'Commercial Signage',
    parent: 'wraps',
    metaTitle: 'Commercial Signage in Sarasota & Southwest Florida | Osprey Visuals',
    metaDescription:
      'Business signs, wall graphics, wayfinding and indoor and outdoor signage for companies in Sarasota, Manatee and Charlotte counties. Designed, produced and installed by Osprey Visuals.',
    title: 'Commercial signage.',
    accent: 'Signs that build your business.',
    intro: [
      'Your signs are often the first thing customers see and the last thing they remember.',
      'We design, produce and install commercial signage, inside and out, that helps customers find you, understand what you do and trust your business.',
    ],
    image: { src: businessCover, alt: 'Commercial signage by Osprey Visuals' },
    identity: {
      eyebrow: 'First impressions',
      title: 'Professional signs, professional business.',
      body: [
        'Faded, mismatched or hard-to-read signs make even great businesses look tired. Clean, consistent signage does the opposite.',
        'We plan signs around how people move through and around your space: what they see from the road, at the door and once they’re inside.',
        'Every sign matches your brand, so your building, vehicles and marketing all look like the same company.',
      ],
    },
    services: {
      eyebrow: 'What we offer',
      title: 'Our commercial signage services.',
      items: [
        { name: 'Exterior Business Signs', text: 'Building, entrance and property signs that help customers find you.' },
        { name: 'Interior & Lobby Signs', text: 'Logo walls, reception signs and branded displays that make a strong first impression.' },
        { name: 'Wall Graphics & Murals', text: 'Large-format graphics that bring your brand into your space.' },
        { name: 'Wayfinding & Directional', text: 'Clear signs that guide visitors through offices, campuses and facilities.' },
        { name: 'ADA & Safety Signs', text: 'Room identification, safety and regulatory signs designed to match your branding.', wide: true },
      ],
    },
    process: {
      steps: [
        { name: 'Survey.', text: 'We look at your space, sightlines and any landlord or HOA requirements.' },
        { name: 'Design.', text: 'We design your signs and show how they’ll look in place.' },
        { name: 'Produce.', text: 'Signs are produced using materials suited to their location and purpose.' },
        { name: 'Install.', text: 'We install your signage cleanly and securely.' },
      ],
    },
    applications: {
      image: { src: brandingCover, alt: 'Branded signage and materials' },
      title: 'Signage for every space.',
      body: [
        'From a single lobby sign to a full building package, we match materials and sizes to the space and the budget.',
        'We also handle the details that are easy to forget, like hours, suite numbers and directional signs.',
      ],
      list: [
        'Offices and professional suites',
        'Retail stores and restaurants',
        'Warehouses and industrial facilities',
        'Medical and dental practices',
        'Gyms, salons and studios',
        'Property management and HOAs',
      ],
      after: 'Every sign is planned to be readable, durable and consistent with your brand.',
    },
    local: {
      image: { src: coastScene, alt: 'Southwest Florida business district' },
      title: 'Commercial signage in Southwest Florida.',
      body: [
        `Osprey Visuals provides commercial signage for businesses throughout ${TOWNS}.`,
        'We work with offices, retailers, restaurants, contractors, medical practices, property managers and growing companies of all sizes.',
        'From your first sign to a full rebrand of your space, we’ll help your business look as good as the work you do.',
      ],
    },
    faq: {
      items: [
        { q: 'How much does commercial signage cost?', a: 'It depends on the size, materials, quantity and installation. Contact us with your project details for a personalized quote.' },
        { q: 'Do I need a permit for my sign?', a: 'Many exterior signs require approval from your city, county, landlord or HOA. We’ll help you understand what your project may need before production.' },
        { q: 'Do you make indoor and outdoor signs?', a: 'Yes. We design and produce both, using materials suited to each location.' },
        { q: 'Can you install my signs?', a: 'Yes. We handle installation for most signage projects.' },
        { q: 'Can you match my existing branding?', a: 'Absolutely. We design within your logo, colors and fonts so your signage looks consistent.' },
        { q: 'Can you replace or update old signs?', a: 'Yes. We can refresh, replace or add to existing signage to bring your space up to date.' },
      ],
    },
    cta: {
      title: 'Look like the business you are.',
      text: 'Tell us about your space and what your signs need to do. We’ll design signage that makes a professional impression.',
    },
    related: ['Storefront Graphics', 'Window Graphics', 'Branded Storefronts', 'Yard Signs', 'Vehicle Wraps', 'Brand Identity'],
  }),
  page({
    slug: 'storefront-graphics',
    offering: 'Storefront Graphics',
    parent: 'wraps',
    metaTitle: 'Storefront Graphics in Sarasota & Southwest Florida | Osprey Visuals',
    metaDescription:
      'Storefront signs, window graphics, door vinyl and entrance branding for shops, restaurants and offices in Sarasota, Manatee and Charlotte counties.',
    title: 'Storefront graphics.',
    accent: 'Make them stop and step inside.',
    intro: [
      'Your storefront has one job: get people through the door.',
      'We design and install storefront graphics, from signs and window displays to door vinyl and entrance branding, that make your business easy to find and hard to ignore.',
    ],
    image: { src: businessCover, alt: 'Storefront graphics by Osprey Visuals' },
    identity: {
      eyebrow: 'Curb appeal',
      title: 'Your storefront is your first impression.',
      body: [
        'Customers judge a business from the sidewalk. A clean, branded storefront tells them you’re open, professional and worth a visit.',
        'We look at your storefront as one piece: signs, windows, doors and entrance working together instead of competing for attention.',
        'The result is a front that looks intentional and matches the rest of your brand.',
      ],
    },
    services: {
      eyebrow: 'What we offer',
      title: 'Our storefront graphics services.',
      items: [
        { name: 'Storefront Signs', text: 'Main signs designed to be seen from the road, the parking lot and across the street.' },
        { name: 'Window Displays', text: 'Full-window and partial graphics that showcase your products, services and personality.' },
        { name: 'Door Graphics', text: 'Hours, logos, contact info and welcome messaging right where customers enter.' },
        { name: 'Promotional Graphics', text: 'Changeable graphics for sales, seasons and new offerings.' },
        { name: 'Grand Opening Packages', text: 'Coordinated signs, window graphics and banners to launch a new location.', wide: true },
      ],
    },
    process: {
      steps: [
        { name: 'Visit.', text: 'We look at your storefront from the street, the sidewalk and the door.' },
        { name: 'Design.', text: 'We design a coordinated look for your signs, windows and entrance.' },
        { name: 'Produce.', text: 'Each piece is produced using materials suited to sun, weather and glass.' },
        { name: 'Install.', text: 'We install everything cleanly so your storefront is ready for customers.' },
      ],
    },
    applications: {
      image: { src: printCover, alt: 'Storefront promotional graphics' },
      title: 'For every kind of storefront.',
      body: [
        'Whether you’re in a strip center, a downtown street or a standalone building, we design around what customers actually see when they approach.',
        'We can also work within landlord and shopping center sign requirements.',
      ],
      list: [
        'Retail shops and boutiques',
        'Restaurants, cafés and bars',
        'Salons, spas and studios',
        'Offices and professional services',
        'Strip center and plaza units',
        'New locations and grand openings',
      ],
      after: 'Every element is designed to work together and invite people in.',
    },
    local: {
      image: { src: coastScene, alt: 'Southwest Florida main street' },
      title: 'Storefront graphics in Southwest Florida.',
      body: [
        `Osprey Visuals designs and installs storefront graphics for businesses throughout ${TOWNS}.`,
        'We work with retailers, restaurants, salons, gyms, offices and service businesses opening new locations or refreshing existing ones.',
        'If your storefront isn’t bringing people in, we’ll help change that.',
      ],
    },
    faq: {
      items: [
        { q: 'How much do storefront graphics cost?', a: 'It depends on the size of your storefront and which pieces you need. Send us a photo and your goals and we’ll put together a quote.' },
        { q: 'Can you work with my landlord’s sign rules?', a: 'Yes. Share your lease or center sign criteria and we’ll design within those requirements.' },
        { q: 'Can my storefront graphics be changed later?', a: 'Many storefront graphics are removable vinyl, so you can update promotions and seasonal displays.' },
        { q: 'Do you offer grand opening signage?', a: 'Yes. We can coordinate signs, window graphics and banners for a new location.' },
        { q: 'Do you install?', a: 'Yes. We design, produce and install storefront graphics.' },
        { q: 'Can you match the rest of my branding?', a: 'Absolutely. Your storefront will match your logo, colors and existing materials.' },
      ],
    },
    cta: {
      title: 'Give people a reason to walk in.',
      text: 'Send us a photo of your storefront and tell us what you want customers to know. We’ll design a front that brings them in.',
    },
    related: ['Window Graphics', 'Commercial Signage', 'Branded Storefronts', 'Banners & Table Tents', 'Brand Refresh', 'Feather Flags & Tents'],
  }),
];
