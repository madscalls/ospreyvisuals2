// Business Solutions service pages. Drafted copy for Nick to review; stand-in photos from ./images.js.
import { businessCover, brandingCover, printCover, wrapsCover, heroScene, coastScene } from './images.js';
import { page, TOWNS } from './common.js';

export default [
  page({
    slug: 'branded-storefronts',
    offering: 'Branded Storefronts',
    parent: 'business',
    metaTitle: 'Branded Storefronts & Business Interiors in Sarasota | Osprey Visuals',
    metaDescription:
      'Complete branded storefronts and interiors: signs, window graphics, wall graphics and displays for businesses in Sarasota, Manatee and Charlotte counties.',
    title: 'Branded storefronts.',
    accent: 'Your brand, inside and out.',
    intro: [
      'A branded storefront makes your business feel complete from the parking lot to the checkout counter.',
      'We plan, design and install coordinated branding for your whole space, including exterior signs, windows, walls and displays, so every part of your location tells the same story.',
    ],
    image: { src: businessCover, alt: 'A branded storefront by Osprey Visuals' },
    identity: {
      eyebrow: 'The full experience',
      title: 'More than a sign out front.',
      body: [
        'Customers notice when a space feels put together. Matching signs, graphics and displays make a business feel established and trustworthy.',
        'A branded storefront brings every piece together under one plan instead of adding signs one at a time.',
        'The result is a location that looks professional, feels intentional and is easy to remember.',
      ],
    },
    services: {
      eyebrow: 'What we offer',
      title: 'Our branded storefront services.',
      items: [
        { name: 'Exterior Signage', text: 'Main signs, entrance graphics and building branding.' },
        { name: 'Window & Door Graphics', text: 'Coordinated window displays, hours and door branding.' },
        { name: 'Interior Wall Graphics', text: 'Logo walls, murals and branded feature walls.' },
        { name: 'Displays & Point of Sale', text: 'Counter signs, menus and product displays.' },
        { name: 'One Coordinated Plan', text: 'A single design plan for your whole space, produced and installed by one team.', wide: true },
      ],
    },
    process: {
      steps: [
        { name: 'Walkthrough.', text: 'We visit your space and see it the way customers do.' },
        { name: 'Plan.', text: 'We design a coordinated branding plan for inside and out.' },
        { name: 'Produce.', text: 'Every piece is produced to match, using materials suited to each spot.' },
        { name: 'Install.', text: 'We install everything so your space is ready for customers.' },
      ],
    },
    applications: {
      image: { src: brandingCover, alt: 'Coordinated brand materials' },
      title: 'For new and existing locations.',
      body: [
        'Whether you’re opening a new location or updating one you’ve had for years, we can brand it from top to bottom.',
        'We can phase the work to fit your budget and timeline.',
      ],
      list: [
        'New business openings',
        'Retail stores and showrooms',
        'Restaurants and cafés',
        'Offices and reception areas',
        'Salons, gyms and studios',
        'Rebrands and remodels',
      ],
      after: 'Every part of your space works together to represent your brand.',
    },
    local: {
      image: { src: coastScene, alt: 'Southwest Florida town' },
      title: 'Branded storefronts in Southwest Florida.',
      body: [
        `Osprey Visuals creates branded storefronts and interiors for businesses throughout ${TOWNS}.`,
        'We work with retailers, restaurants, offices, salons, gyms and growing businesses opening new locations.',
        'If you want your space to look as good as your business, we’ll help make it happen.',
      ],
    },
    faq: {
      items: [
        { q: 'What is a branded storefront?', a: 'It’s a coordinated set of signs, window graphics, wall graphics and displays designed together so your whole location matches your brand.' },
        { q: 'How much does it cost?', a: 'It depends on the size of your space and which pieces you need. Contact us to schedule a walkthrough and quote.' },
        { q: 'Can the work be done in phases?', a: 'Yes. We can plan the full look and roll it out in stages to fit your budget.' },
        { q: 'Can you work with landlord requirements?', a: 'Yes. Share your lease or center criteria and we’ll design within them.' },
        { q: 'Do you install everything?', a: 'Yes. We handle installation for the signs and graphics we produce.' },
        { q: 'Can you help with a grand opening?', a: 'Yes. We can coordinate your storefront branding with banners, flags and promotional materials for opening day.' },
      ],
    },
    cta: {
      title: 'Make your space unforgettable.',
      text: 'Tell us about your location and your vision. We’ll plan branding that brings your whole space together.',
    },
    related: ['Storefront Graphics', 'Commercial Signage', 'Window Graphics', 'Custom Business Packages', 'Brand Identity', 'On-Site Branding'],
  }),
  page({
    slug: 'trade-show-displays',
    offering: 'Trade Show Displays',
    parent: 'business',
    metaTitle: 'Trade Show Displays & Booth Graphics in Sarasota | Osprey Visuals',
    metaDescription:
      'Trade show booths, backdrops, retractable banners, table covers and event displays for businesses in Sarasota, Manatee and Charlotte counties.',
    title: 'Trade show displays.',
    accent: 'Own the room.',
    intro: [
      'At a busy trade show, you have seconds to pull people toward your booth.',
      'We design and produce trade show displays, including backdrops, banners, table covers and signage, that make your booth easy to spot and look professional.',
    ],
    image: { src: printCover, alt: 'Trade show display by Osprey Visuals' },
    identity: {
      eyebrow: 'Stand out',
      title: 'Your booth is your storefront for the day.',
      body: [
        'A crowded show floor is full of booths competing for attention. Bold, clear graphics give people a reason to walk over.',
        'We design displays that tell visitors who you are and what you do from across the aisle.',
        'Portable, reusable displays mean you can set up quickly at every event.',
      ],
    },
    services: {
      eyebrow: 'What we offer',
      title: 'Our trade show display services.',
      items: [
        { name: 'Backdrops', text: 'Large graphic walls that frame your booth and grab attention.' },
        { name: 'Retractable Banners', text: 'Portable stands that set up in seconds.' },
        { name: 'Table Covers', text: 'Branded table throws for a polished look.' },
        { name: 'Handouts & Giveaways', text: 'Brochures, cards and promotional items to take home.' },
        { name: 'Complete Booth Packages', text: 'A coordinated booth design with everything you need to set up and stand out.', wide: true },
      ],
    },
    process: {
      steps: [
        { name: 'Plan.', text: 'We talk about your booth size, event and goals.' },
        { name: 'Design.', text: 'We design a coordinated booth that reads from a distance.' },
        { name: 'Produce.', text: 'Your displays are printed and assembled.' },
        { name: 'Deliver.', text: 'Everything is ready for your event, with setup tips if you need them.' },
      ],
    },
    applications: {
      image: { src: brandingCover, alt: 'Event display materials' },
      title: 'For every kind of event.',
      body: [
        'From a single table at a local expo to a full booth at a regional show, we size your display to the space and budget.',
        'Reusable pieces help you get value from your display at event after event.',
      ],
      list: [
        'Trade shows and expos',
        'Home and garden shows',
        'Job fairs and recruiting events',
        'Farmers markets and festivals',
        'Conferences and seminars',
        'Community and chamber events',
      ],
      after: 'Every display is designed to draw people in and start conversations.',
    },
    local: {
      image: { src: businessCover, alt: 'Local business at an event' },
      title: 'Trade show displays in Southwest Florida.',
      body: [
        `Osprey Visuals designs and produces trade show displays for businesses throughout ${TOWNS}.`,
        'We work with contractors, home service companies, vendors, nonprofits, healthcare providers and businesses exhibiting at local and regional events.',
        'Wherever you’re setting up, we’ll help you stand out.',
      ],
    },
    faq: {
      items: [
        { q: 'How much does a trade show display cost?', a: 'It depends on your booth size and which pieces you need. Contact us with your event details for a quote.' },
        { q: 'How far ahead should I order?', a: 'As early as possible. Let us know your event date so we can plan design and production around it.' },
        { q: 'Are the displays reusable?', a: 'Many display pieces, like retractable banners and table covers, are designed to be used again and again.' },
        { q: 'Can you design my whole booth?', a: 'Yes. We can design a coordinated booth with backdrops, banners, table covers and handouts.' },
        { q: 'Are the displays easy to set up?', a: 'Portable displays like retractable banners set up quickly without tools. We’ll explain setup for anything you order.' },
        { q: 'Can you make giveaways for the event?', a: 'Yes. We offer promotional products and printed handouts to go with your booth.' },
      ],
    },
    cta: {
      title: 'Make your next event count.',
      text: 'Tell us about your event and booth space. We’ll design a display that brings people to you.',
    },
    related: ['Banners & Table Tents', 'Feather Flags & Tents', 'Promotional Products', 'Brochures & Flyers', 'On-Site Branding', 'Apparel (Shirts, Hats, etc.)'],
  }),
  page({
    slug: 'feather-flags-tents',
    offering: 'Feather Flags & Tents',
    parent: 'business',
    metaTitle: 'Custom Feather Flags & Event Tents in Sarasota | Osprey Visuals',
    metaDescription:
      'Custom feather flags, branded canopy tents and outdoor event displays for businesses in Sarasota, Manatee and Charlotte counties.',
    title: 'Feather flags & tents.',
    accent: 'Get seen from the road.',
    intro: [
      'Feather flags and branded tents catch the eye from a distance and tell people exactly where to go.',
      'We design custom feather flags and canopy tents for storefronts, events, markets and job sites.',
    ],
    image: { src: businessCover, alt: 'Custom feather flags by Osprey Visuals' },
    identity: {
      eyebrow: 'Movement gets attention',
      title: 'Hard to miss.',
      body: [
        'Flags move, and movement catches the eye. A row of branded feather flags makes your location impossible to drive past without noticing.',
        'A branded tent turns a simple outdoor setup into a professional booth customers can find from across the field.',
        'We design flags and tents that are bold, simple and readable from a distance.',
      ],
    },
    services: {
      eyebrow: 'What we offer',
      title: 'Our flag & tent services.',
      items: [
        { name: 'Feather Flags', text: 'Tall, branded flags for storefronts, roadsides and events.' },
        { name: 'Canopy Tents', text: 'Branded pop-up tents for markets, festivals and outdoor events.' },
        { name: 'Flag Hardware', text: 'Poles and bases for ground, pavement or other setups.' },
        { name: 'Matching Event Graphics', text: 'Table covers and banners that match your tent and flags.' },
        { name: 'Custom Design', text: 'Bold, simple designs made to be read from a distance and in motion.', wide: true },
      ],
    },
    process: {
      steps: [
        { name: 'Plan.', text: 'We talk about where you’ll use your flags or tent and how you’ll set up.' },
        { name: 'Design.', text: 'We design graphics that read from a distance.' },
        { name: 'Produce.', text: 'Your flags or tent graphics are printed and prepared.' },
        { name: 'Deliver.', text: 'Your order arrives ready to set up, with hardware if you need it.' },
      ],
    },
    applications: {
      image: { src: heroScene, alt: 'Outdoor event in Southwest Florida' },
      title: 'For outdoor visibility.',
      body: [
        'Flags and tents are built for outdoor events and roadside visibility.',
        'We’ll help you choose sizes and bases that fit where and how you’ll use them.',
      ],
      list: [
        'Storefronts and roadside visibility',
        'Grand openings and sales events',
        'Farmers markets and festivals',
        'Sports events and tournaments',
        'Open houses and model homes',
        'Job sites and outdoor promotions',
      ],
      after: 'Your brand stays visible, even in a crowded outdoor space.',
    },
    local: {
      image: { src: coastScene, alt: 'Southwest Florida outdoors' },
      title: 'Feather flags & tents in Southwest Florida.',
      body: [
        `Osprey Visuals designs feather flags and branded tents for businesses and organizations throughout ${TOWNS}.`,
        'We work with retailers, car lots, restaurants, vendors, real estate professionals, sports organizations and event organizers.',
        'Wherever you set up outdoors, we’ll help people find you.',
      ],
    },
    faq: {
      items: [
        { q: 'How much do feather flags cost?', a: 'It depends on size, quantity and the hardware you need. Contact us for a personalized quote.' },
        { q: 'Do flags come with poles and bases?', a: 'We can supply hardware suited to how and where you’ll set up.' },
        { q: 'Can I use feather flags in the wind?', a: 'Feather flags are designed for outdoor use, but strong winds and storms can damage any flag. We recommend taking them in during severe weather.' },
        { q: 'Can you brand a canopy tent?', a: 'Yes. We design branded tents for markets, festivals and events.' },
        { q: 'Are flags single or double-sided?', a: 'Both options are available. We’ll help you choose based on where they’ll be seen.' },
        { q: 'Can you design the flag?', a: 'Yes. We design flags that are bold and readable at a distance.' },
      ],
    },
    cta: {
      title: 'Be the booth they find first.',
      text: 'Tell us where you’re setting up and what you need. We’ll design flags and tents that get noticed.',
    },
    related: ['Banners & Table Tents', 'Trade Show Displays', 'Yard Signs', 'On-Site Branding', 'Promotional Products', 'Storefront Graphics'],
  }),
  page({
    slug: 'on-site-branding',
    offering: 'On-Site Branding',
    parent: 'business',
    metaTitle: 'On-Site Branding & Job Site Signage in Sarasota | Osprey Visuals',
    metaDescription:
      'Job site signs, fence banners, wall graphics and on-site branding for businesses, contractors and events in Sarasota, Manatee and Charlotte counties.',
    title: 'On-site branding.',
    accent: 'Your brand, wherever the work happens.',
    intro: [
      'Your business doesn’t only happen at your front door. It happens on job sites, at events and at client locations.',
      'We create on-site branding, from job site signs and fence banners to wall graphics and installed displays, that keeps your name visible wherever you work.',
    ],
    image: { src: businessCover, alt: 'On-site branding by Osprey Visuals' },
    identity: {
      eyebrow: 'Visible everywhere',
      title: 'Brand every location.',
      body: [
        'A job site with your name on it is free advertising for as long as the work lasts. So is a branded wall at a client’s office or an event venue.',
        'On-site branding makes your business look organized and professional, even outside your own location.',
        'We design and install graphics that fit each site and match your brand.',
      ],
    },
    services: {
      eyebrow: 'What we offer',
      title: 'Our on-site branding services.',
      items: [
        { name: 'Job Site Signs', text: 'Contractor and project signs that advertise your work in progress.' },
        { name: 'Fence Banners & Screens', text: 'Large banners and printed screens for construction fences.' },
        { name: 'Wall & Floor Graphics', text: 'Branded graphics installed in offices, venues and event spaces.' },
        { name: 'Event Branding', text: 'Signage and graphics that brand an event space for the day.' },
        { name: 'Installation', text: 'We install on site, so your branding goes up right the first time.', wide: true },
      ],
    },
    process: {
      steps: [
        { name: 'Visit.', text: 'We look at the site and plan placement and sizes.' },
        { name: 'Design.', text: 'We design graphics that fit the space and your brand.' },
        { name: 'Produce.', text: 'Your graphics are produced with materials suited to the site.' },
        { name: 'Install.', text: 'We install on site and make sure everything looks right.' },
      ],
    },
    applications: {
      image: { src: wrapsCover, alt: 'Branding applied on site' },
      title: 'For every kind of site.',
      body: [
        'Temporary or long-term, indoor or outdoor, we match materials to how long the branding needs to last.',
        'We can also remove and replace graphics as projects and events change.',
      ],
      list: [
        'Construction and job sites',
        'New developments and model homes',
        'Event venues and conferences',
        'Client offices and partner locations',
        'Sponsorship and community events',
        'Temporary and pop-up locations',
      ],
      after: 'Your name stays visible wherever your business shows up.',
    },
    local: {
      image: { src: coastScene, alt: 'Southwest Florida area' },
      title: 'On-site branding in Southwest Florida.',
      body: [
        `Osprey Visuals provides on-site branding for businesses throughout ${TOWNS}.`,
        'We work with contractors, builders, developers, property managers, event organizers and companies with multiple locations.',
        'Wherever your work happens, we’ll make sure people know it’s yours.',
      ],
    },
    faq: {
      items: [
        { q: 'What is on-site branding?', a: 'On-site branding is signage and graphics installed where your business is working or appearing, such as job sites, event venues and client locations.' },
        { q: 'How much does it cost?', a: 'It depends on the site, the size and the materials. Contact us with your project details for a quote.' },
        { q: 'Do you make construction fence banners?', a: 'Yes. We design and produce fence banners and printed screens for job sites.' },
        { q: 'Can you install the graphics?', a: 'Yes. We install on site for most projects.' },
        { q: 'Can graphics be removed afterward?', a: 'Many on-site graphics are designed to be temporary and removable. We’ll recommend materials based on how long you need them.' },
        { q: 'Do I need permission for job site signs?', a: 'Some sites, HOAs and municipalities have sign rules. Check with the property owner or local authority, and we can help you plan around requirements.' },
      ],
    },
    cta: {
      title: 'Put your name on the job.',
      text: 'Tell us about your site or event. We’ll design branding that keeps your business visible.',
    },
    related: ['Yard Signs', 'Commercial Signage', 'Feather Flags & Tents', 'Trade Show Displays', 'Vehicle Wraps', 'Branded Storefronts'],
  }),
  page({
    slug: 'custom-business-packages',
    offering: 'Custom Business Packages',
    parent: 'business',
    metaTitle: 'Custom Branding & Signage Packages in Sarasota | Osprey Visuals',
    metaDescription:
      'Custom business packages that combine logo design, signage, vehicle graphics, print and digital for businesses in Sarasota, Manatee and Charlotte counties.',
    title: 'Custom business packages.',
    accent: 'Everything you need, under one roof.',
    intro: [
      'Starting or growing a business means needing a lot of things at once: a logo, signs, vehicle graphics, cards, a website.',
      'We put together custom packages that combine the services you need into one coordinated project, with one team and one consistent look.',
    ],
    image: { src: brandingCover, alt: 'Custom business package by Osprey Visuals' },
    identity: {
      eyebrow: 'One team',
      title: 'Skip the juggling.',
      body: [
        'Working with a different vendor for every piece leads to mismatched colors, missed details and a lot of your time spent coordinating.',
        'A custom package puts everything in one place. The same team designs your logo, wraps your truck, prints your cards and builds your website.',
        'The result is a brand that looks consistent everywhere, and a lot less hassle for you.',
      ],
    },
    services: {
      eyebrow: 'What can be included',
      title: 'Build your package.',
      items: [
        { name: 'Branding', text: 'Logo design, brand identity and brand refreshes.' },
        { name: 'Vehicles & Signs', text: 'Vehicle wraps, storefront graphics and commercial signage.' },
        { name: 'Print & Apparel', text: 'Business cards, marketing materials, apparel and promotional products.' },
        { name: 'Digital', text: 'Websites, social media graphics and online assets.' },
        { name: 'Tailored to You', text: 'Packages are built around what your business actually needs, not a one-size-fits-all bundle.', wide: true },
      ],
    },
    process: {
      steps: [
        { name: 'Consult.', text: 'We talk about your business, your goals and what you need.' },
        { name: 'Plan.', text: 'We put together a package and a timeline that fits your budget.' },
        { name: 'Create.', text: 'We design and produce each piece with a consistent look.' },
        { name: 'Launch.', text: 'Everything rolls out together, so your brand shows up complete.' },
      ],
    },
    applications: {
      image: { src: wrapsCover, alt: 'Branding across vehicles and signs' },
      title: 'Packages for every stage.',
      body: [
        'Whether you’re launching a new business, opening a new location or refreshing your brand, a package keeps everything moving together.',
        'We can also phase a package over time to fit your budget.',
      ],
      list: [
        'New business launch packages',
        'New location and grand opening packages',
        'Fleet and vehicle branding packages',
        'Rebrand and refresh packages',
        'Trade show and event packages',
        'Ongoing design and print support',
      ],
      after: 'One team, one plan and one consistent brand.',
    },
    local: {
      image: { src: businessCover, alt: 'Local business fully branded' },
      title: 'Custom business packages in Southwest Florida.',
      body: [
        `Osprey Visuals builds custom branding and signage packages for businesses throughout ${TOWNS}.`,
        'We work with new businesses, contractors, home service companies, restaurants, retailers and growing companies.',
        'If you need more than one thing, we’ll help you get it all done right, together.',
      ],
    },
    faq: {
      items: [
        { q: 'What’s included in a custom package?', a: 'Whatever your business needs. Packages can include branding, vehicle graphics, signage, print, apparel and digital services.' },
        { q: 'How much does a package cost?', a: 'It depends on what’s included. Contact us with your goals and we’ll put together a personalized quote.' },
        { q: 'Can I spread the work out over time?', a: 'Yes. We can plan a package in phases to fit your budget and timeline.' },
        { q: 'Why choose a package instead of individual services?', a: 'A package keeps everything consistent and coordinated, and saves you the time of managing multiple vendors.' },
        { q: 'I’m just starting my business. Where do I begin?', a: 'Usually with your logo and brand identity, since everything else builds on them. We’ll help you prioritize.' },
        { q: 'Can I add services later?', a: 'Yes. Your brand files stay on hand, so adding new pieces later is easy.' },
      ],
    },
    cta: {
      title: 'Let’s build your package.',
      text: 'Tell us about your business and what you need. We’ll put together a package that covers it all.',
    },
    related: ['Logo Design', 'Vehicle Wraps', 'Branded Storefronts', 'Website Design', 'Business Cards', 'Brand Identity'],
  }),
];
