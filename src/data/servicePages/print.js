// Print & Promo service pages. Drafted copy for Nick to review; stand-in photos from ./images.js.
import { printCover, brandingCover, businessCover, customCover, heroScene, coastScene } from './images.js';
import { page, TOWNS } from './common.js';

export default [
  page({
    slug: 'business-cards',
    offering: 'Business Cards',
    parent: 'print',
    metaTitle: 'Custom Business Cards in Sarasota & Southwest Florida | Osprey Visuals',
    metaDescription:
      'Custom business card design and printing for businesses in Sarasota, Manatee and Charlotte counties. Professional cards that match your brand.',
    title: 'Custom business cards.',
    accent: 'Small card. Big impression.',
    intro: [
      'A business card is often the one piece of your brand someone takes home.',
      'We design and print business cards that look professional, feel substantial and make it easy for people to remember and reach you.',
    ],
    image: { src: printCover, alt: 'Custom business cards by Osprey Visuals' },
    identity: {
      eyebrow: 'Still matters',
      title: 'The handshake you leave behind.',
      body: [
        'Even in a digital world, business cards are still how many local deals start: at job sites, networking events, counters and front doors.',
        'A well-designed card tells people you take your business seriously before they ever visit your website.',
        'We design cards that are clean, readable and consistent with the rest of your brand.',
      ],
    },
    services: {
      eyebrow: 'What we offer',
      title: 'Our business card services.',
      items: [
        { name: 'Card Design', text: 'Custom layouts built around your logo, colors and the information customers need.' },
        { name: 'Printing', text: 'Cards printed on quality stock, ready to hand out.' },
        { name: 'Specialty Finishes', text: 'Ask about options like matte, gloss and other finishes to make your card stand out.' },
        { name: 'QR Codes', text: 'Add a code that links to your website, reviews or contact card.' },
        { name: 'Team Cards', text: 'Matching cards for every employee, easy to reorder as your team grows.', wide: true },
      ],
    },
    process: {
      steps: [
        { name: 'Gather.', text: 'You send us your logo, contact details and any ideas you have.' },
        { name: 'Design.', text: 'We design your card and send a proof of the front and back.' },
        { name: 'Approve.', text: 'You review the proof and request any changes.' },
        { name: 'Print.', text: 'We print your cards and get them to you, ready to hand out.' },
      ],
    },
    applications: {
      image: { src: brandingCover, alt: 'Business cards with matching brand materials' },
      title: 'Cards that fit your brand.',
      body: [
        'Your business card should look like it belongs with your trucks, signs and website.',
        'We design cards that carry your brand consistently, whether you’re a one-person shop or a growing team.',
      ],
      list: [
        'Contractors and home service pros',
        'Real estate and insurance agents',
        'Salons, spas and wellness businesses',
        'Restaurants and retail shops',
        'Consultants and professional services',
        'New businesses and startups',
      ],
      after: 'Every card is designed to be easy to read and easy to remember.',
    },
    local: {
      image: { src: businessCover, alt: 'Local business materials' },
      title: 'Business cards in Southwest Florida.',
      body: [
        `Osprey Visuals designs and prints business cards for businesses throughout ${TOWNS}.`,
        'We work with contractors, agents, salons, restaurants, consultants, nonprofits and new business owners getting ready to launch.',
        'Whether you need your first set of cards or a fresh design, we’ll help you make a strong impression.',
      ],
    },
    faq: {
      items: [
        { q: 'How much do business cards cost?', a: 'It depends on quantity, paper and finish. Contact us with what you need for a personalized quote.' },
        { q: 'Can you design my card if I already have a logo?', a: 'Yes. We’ll build your card around your existing logo and colors.' },
        { q: 'What if I don’t have a logo yet?', a: 'We also offer logo design, so we can create your logo and cards together.' },
        { q: 'Can you add a QR code?', a: 'Yes. QR codes can link to your website, Google reviews, a booking page or a digital contact card.' },
        { q: 'Can you make cards for my whole team?', a: 'Yes. We create a matching template so every employee’s card looks consistent.' },
        { q: 'Can I reorder later?', a: 'Yes. We keep your design on file so reordering is simple.' },
      ],
    },
    cta: {
      title: 'Make every handshake count.',
      text: 'Send us your logo and details. We’ll design business cards you’ll be proud to hand out.',
    },
    related: ['Logo Design', 'Brochures & Flyers', 'Marketing Materials', 'Brand Identity', 'Promotional Products', 'Apparel (Shirts, Hats, etc.)'],
  }),
  page({
    slug: 'brochures-flyers',
    offering: 'Brochures & Flyers',
    parent: 'print',
    metaTitle: 'Brochure & Flyer Design and Printing in Sarasota | Osprey Visuals',
    metaDescription:
      'Custom brochures, flyers, postcards and rack cards designed and printed for businesses in Sarasota, Manatee and Charlotte counties.',
    title: 'Brochures & flyers.',
    accent: 'Print that gets picked up.',
    intro: [
      'A good flyer or brochure gets your message into someone’s hands and keeps it there.',
      'We design and print brochures, flyers, postcards and rack cards that look professional, read quickly and make it easy for customers to take the next step.',
    ],
    image: { src: printCover, alt: 'Brochures and flyers by Osprey Visuals' },
    identity: {
      eyebrow: 'Clear and simple',
      title: 'Say more in less space.',
      body: [
        'People skim. A strong headline, good photos and a clear call to action matter more than fitting in every detail.',
        'We organize your information so customers understand what you offer and how to reach you in seconds.',
        'Every piece is designed to match your brand and printed to look and feel professional.',
      ],
    },
    services: {
      eyebrow: 'What we offer',
      title: 'Our brochure & flyer services.',
      items: [
        { name: 'Flyers', text: 'Single-sheet designs for handouts, events, bulletin boards and promotions.' },
        { name: 'Brochures', text: 'Bi-fold and tri-fold layouts that explain your services in more detail.' },
        { name: 'Postcards & Mailers', text: 'Direct mail pieces for neighborhoods and customer lists.' },
        { name: 'Rack Cards', text: 'Slim cards for counters, lobbies and visitor displays.' },
        { name: 'Design & Printing', text: 'We design and print, so your pieces arrive ready to hand out or mail.', wide: true },
      ],
    },
    process: {
      steps: [
        { name: 'Plan.', text: 'We talk about your audience, your message and how the piece will be used.' },
        { name: 'Design.', text: 'We lay out your content with headlines, images and a clear call to action.' },
        { name: 'Proof.', text: 'You review and approve a proof before printing.' },
        { name: 'Print.', text: 'We print your pieces and get them to you, ready to go.' },
      ],
    },
    applications: {
      image: { src: brandingCover, alt: 'Printed brochures and flyers' },
      title: 'Print for every purpose.',
      body: [
        'The right format depends on where people will find it and how much they need to know.',
        'We’ll help you choose the size, fold and quantity that fits your goals and budget.',
      ],
      list: [
        'Neighborhood mailers and door hangers',
        'Service menus and price lists',
        'Event and fundraiser promotions',
        'Real estate and open house handouts',
        'Tourism and visitor rack cards',
        'Trade show and sales handouts',
      ],
      after: 'Every piece is designed to be easy to read and easy to act on.',
    },
    local: {
      image: { src: coastScene, alt: 'Southwest Florida community' },
      title: 'Brochures & flyers in Southwest Florida.',
      body: [
        `Osprey Visuals designs and prints brochures and flyers for businesses and organizations throughout ${TOWNS}.`,
        'We work with home service companies, restaurants, real estate agents, tourism businesses, nonprofits, churches and event organizers.',
        'From a single run of flyers to an ongoing mail campaign, we’ll help your message get noticed.',
      ],
    },
    faq: {
      items: [
        { q: 'How much do brochures or flyers cost?', a: 'Pricing depends on size, folds, paper, quantity and design work. Contact us with your project for a quote.' },
        { q: 'What’s the difference between a brochure and a flyer?', a: 'A flyer is usually a single flat sheet. A brochure is folded and holds more detail about your services.' },
        { q: 'Can you help write the content?', a: 'Yes. We can help shape your headline and message so the piece is clear and persuasive.' },
        { q: 'Can you design postcards for direct mail?', a: 'Yes. We design mailers sized and laid out for mailing.' },
        { q: 'Can I print with my own printer?', a: 'Yes. We can provide print-ready files, or handle printing for you.' },
        { q: 'Can you add a QR code?', a: 'Yes. A QR code can send people to your website, a special offer or a booking page.' },
      ],
    },
    cta: {
      title: 'Put your message in their hands.',
      text: 'Tell us what you’re promoting and who it’s for. We’ll design print pieces that get picked up and read.',
    },
    related: ['Marketing Materials', 'Business Cards', 'Banners & Table Tents', 'Promotional Products', 'Social Media Graphics', 'Logo Design'],
  }),
  page({
    slug: 'apparel',
    offering: 'Apparel (Shirts, Hats, etc.)',
    parent: 'print',
    breadcrumb: 'Custom Apparel',
    metaTitle: 'Custom Shirts, Hats & Branded Apparel in Sarasota | Osprey Visuals',
    metaDescription:
      'Custom shirts, hats, uniforms and branded apparel for businesses, teams and events in Sarasota, Manatee and Charlotte counties.',
    title: 'Custom apparel.',
    accent: 'Wear your brand.',
    intro: [
      'Branded apparel makes your team look professional and turns every shirt into a walking advertisement.',
      'We design and produce custom shirts, hats and uniforms for businesses, teams, events and organizations.',
    ],
    image: { src: customCover, alt: 'Custom branded apparel by Osprey Visuals' },
    identity: {
      eyebrow: 'Look like a team',
      title: 'Professional from head to toe.',
      body: [
        'When your crew shows up in matching branded shirts and hats, customers know exactly who you are and that you’re a real, established business.',
        'Apparel also travels. Every time a customer or employee wears your shirt around town, more people see your name.',
        'We help you choose garments and placements that look good, wear well and match your brand.',
      ],
    },
    services: {
      eyebrow: 'What we offer',
      title: 'Our custom apparel services.',
      items: [
        { name: 'Shirts & Polos', text: 'T-shirts, performance shirts and polos for crews, staff and events.' },
        { name: 'Hats', text: 'Branded caps and hats that complete your team’s look.' },
        { name: 'Uniforms', text: 'Consistent workwear that makes your team easy to recognize on the job.' },
        { name: 'Event & Team Apparel', text: 'Shirts for fundraisers, races, reunions, teams and community events.' },
        { name: 'Apparel Artwork', text: 'Designs prepared for the decoration method, so your logo looks sharp on fabric.', wide: true },
      ],
    },
    process: {
      steps: [
        { name: 'Choose.', text: 'We help you pick garments, colors, sizes and quantities.' },
        { name: 'Design.', text: 'We place your logo or artwork and send a mockup for approval.' },
        { name: 'Produce.', text: 'Your apparel is decorated using a method suited to the design and garment.' },
        { name: 'Deliver.', text: 'Your order is ready to wear, sorted by size.' },
      ],
    },
    applications: {
      image: { src: printCover, alt: 'Branded apparel and promotional items' },
      title: 'Apparel for every crew.',
      body: [
        'From a handful of shirts for a small crew to a full uniform program, we tailor the order to your needs.',
        'We’ll recommend garments that hold up to Florida heat and the kind of work you do.',
      ],
      list: [
        'Contractor and field crew uniforms',
        'Restaurant and retail staff shirts',
        'Company hats and caps',
        'Event, race and fundraiser shirts',
        'School, team and club apparel',
        'Customer giveaways and merch',
      ],
      after: 'Every item is designed to make your brand look good wherever it’s worn.',
    },
    local: {
      image: { src: heroScene, alt: 'Southwest Florida scene' },
      title: 'Custom apparel in Southwest Florida.',
      body: [
        `Osprey Visuals provides custom apparel for businesses and organizations throughout ${TOWNS}.`,
        'We work with contractors, restaurants, landscapers, cleaning companies, schools, sports teams, churches and nonprofits.',
        'Whether you need shirts for a crew of five or an event of five hundred, we’ll help your brand get worn.',
      ],
    },
    faq: {
      items: [
        { q: 'How much do custom shirts cost?', a: 'It depends on the garment, quantity, number of colors and decoration method. Contact us with your order details for a quote.' },
        { q: 'Is there a minimum order?', a: 'Minimums depend on the garment and decoration method. Tell us what you need and we’ll let you know your options.' },
        { q: 'Do you do screen printing or embroidery?', a: 'We’ll recommend the right decoration method for your design, garment and quantity. Ask us about what’s available for your project.' },
        { q: 'Can you put my logo on hats?', a: 'Yes. We produce branded hats and caps.' },
        { q: 'Can you design the shirt artwork?', a: 'Yes. We can design custom artwork or prepare your existing logo for apparel.' },
        { q: 'Can I reorder for new employees?', a: 'Yes. We keep your artwork on file so it’s easy to reorder.' },
      ],
    },
    cta: {
      title: 'Put your brand on your team.',
      text: 'Tell us what you need, how many and when. We’ll help you create apparel your team will want to wear.',
    },
    related: ['Promotional Products', 'Logo Design', 'Custom Design', 'Business Cards', 'Brand Identity', 'Trade Show Displays'],
  }),
  page({
    slug: 'promotional-products',
    offering: 'Promotional Products',
    parent: 'print',
    metaTitle: 'Promotional Products & Branded Merch in Sarasota | Osprey Visuals',
    metaDescription:
      'Branded promotional products, giveaways, stickers and merch for businesses and events in Sarasota, Manatee and Charlotte counties.',
    title: 'Promotional products.',
    accent: 'Your brand, in their hands.',
    intro: [
      'The best promotional products get used every day, and remind people of your business every time.',
      'We help you choose and brand promotional items, stickers and merch that fit your audience, your budget and your brand.',
    ],
    image: { src: printCover, alt: 'Branded promotional products by Osprey Visuals' },
    identity: {
      eyebrow: 'Useful and memorable',
      title: 'Giveaways people actually keep.',
      body: [
        'A promotional product only works if someone keeps it. Useful, well-designed items stay on desks, in trucks and in kitchens for years.',
        'We help you pick items that make sense for your customers, not just whatever is cheapest.',
        'Every item is designed to carry your logo clearly and consistently with the rest of your brand.',
      ],
    },
    services: {
      eyebrow: 'What we offer',
      title: 'Our promotional product services.',
      items: [
        { name: 'Stickers & Decals', text: 'Custom stickers for packaging, giveaways, laptops and toolboxes.' },
        { name: 'Drinkware', text: 'Branded tumblers, bottles and mugs that get used every day.' },
        { name: 'Event Giveaways', text: 'Items for trade shows, festivals, fundraisers and open houses.' },
        { name: 'Customer Gifts', text: 'Thoughtful branded gifts for clients, referrals and employees.' },
        { name: 'Product Sourcing & Branding', text: 'We help you find the right items and handle the branding, so you get one finished order.', wide: true },
      ],
    },
    process: {
      steps: [
        { name: 'Ideas.', text: 'We talk about your audience, your event or goal and your budget.' },
        { name: 'Select.', text: 'We recommend items that fit and show you options.' },
        { name: 'Mockup.', text: 'We place your logo and send a mockup for approval.' },
        { name: 'Produce.', text: 'Your items are branded and delivered, ready to hand out.' },
      ],
    },
    applications: {
      image: { src: customCover, alt: 'Custom branded merchandise' },
      title: 'For every occasion.',
      body: [
        'Promotional products work best when they match the moment: a trade show, a grand opening, a thank-you to a loyal customer.',
        'We’ll help you choose items that fit the occasion and leave the right impression.',
      ],
      list: [
        'Trade shows and expos',
        'Grand openings and anniversaries',
        'Customer and referral thank-yous',
        'Employee gifts and onboarding',
        'Community events and sponsorships',
        'Retail merch and packaging',
      ],
      after: 'The goal is an item people keep, and a brand they remember.',
    },
    local: {
      image: { src: businessCover, alt: 'Local business branding' },
      title: 'Promotional products in Southwest Florida.',
      body: [
        `Osprey Visuals provides promotional products for businesses and organizations throughout ${TOWNS}.`,
        'We work with contractors, real estate professionals, restaurants, retailers, nonprofits, schools and event organizers.',
        'Whatever you’re promoting, we’ll help you put your name on something people will use.',
      ],
    },
    faq: {
      items: [
        { q: 'How much do promotional products cost?', a: 'It depends on the item, quantity and branding method. Tell us what you’re looking for and your budget, and we’ll suggest options.' },
        { q: 'Is there a minimum order?', a: 'Minimums vary by product. We’ll let you know the options for the items you’re interested in.' },
        { q: 'How long do orders take?', a: 'Timing depends on the product and quantity. If you have an event date, let us know early so we can plan around it.' },
        { q: 'Can you make custom stickers?', a: 'Yes. We design and produce custom stickers and decals in many shapes and sizes.' },
        { q: 'Can you help me pick products?', a: 'Yes. We’ll recommend items that fit your audience, budget and goals.' },
        { q: 'Can you design the artwork?', a: 'Yes. We can prepare your logo or create custom artwork for your products.' },
      ],
    },
    cta: {
      title: 'Give them something to remember.',
      text: 'Tell us about your event, audience or goal. We’ll help you choose branded products people will keep.',
    },
    related: ['Apparel (Shirts, Hats, etc.)', 'Custom Products', 'Trade Show Displays', 'Business Cards', 'Laser Engraving', 'Marketing Materials'],
  }),
  page({
    slug: 'banners-table-tents',
    offering: 'Banners & Table Tents',
    parent: 'print',
    metaTitle: 'Custom Banners & Table Tents in Sarasota & SW Florida | Osprey Visuals',
    metaDescription:
      'Vinyl banners, retractable banners, table covers and table tents for businesses and events in Sarasota, Manatee and Charlotte counties.',
    title: 'Banners & table tents.',
    accent: 'Big, bold and ready for anywhere.',
    intro: [
      'When you need to be seen at an event, a job site or a storefront, banners deliver.',
      'We design and print vinyl banners, retractable banners, table covers and table tents that make your business easy to spot and look professional wherever you set up.',
    ],
    image: { src: printCover, alt: 'Custom banners by Osprey Visuals' },
    identity: {
      eyebrow: 'Be seen',
      title: 'Large-format impact.',
      body: [
        'Banners are one of the fastest, most affordable ways to get attention, whether you’re announcing a grand opening or standing out at a crowded event.',
        'Good banner design is simple and bold: a clear name, a short message and colors that pop from a distance.',
        'We design banners and table displays that match your brand and look sharp up close or from across the room.',
      ],
    },
    services: {
      eyebrow: 'What we offer',
      title: 'Our banner & table tent services.',
      items: [
        { name: 'Vinyl Banners', text: 'Durable banners for storefronts, fences, job sites and events.' },
        { name: 'Retractable Banners', text: 'Portable pop-up stands that set up in seconds for trade shows and lobbies.' },
        { name: 'Table Covers', text: 'Branded table throws that make your booth look polished.' },
        { name: 'Table Tents', text: 'Small tabletop displays for menus, specials, QR codes and promotions.' },
        { name: 'Event Kits', text: 'Coordinated banners, table covers and signage for a complete event setup.', wide: true },
      ],
    },
    process: {
      steps: [
        { name: 'Plan.', text: 'We talk about where your banner will hang and how far away people will see it.' },
        { name: 'Design.', text: 'We design a bold layout that reads at a distance.' },
        { name: 'Print.', text: 'Your banner is printed and finished for how it will be hung or displayed.' },
        { name: 'Deliver.', text: 'Your banners and displays are ready to set up.' },
      ],
    },
    applications: {
      image: { src: brandingCover, alt: 'Event and display materials' },
      title: 'For every event and location.',
      body: [
        'Indoor or outdoor, temporary or long-term, we match the material and finish to where it will be used.',
        'We can add grommets, pole pockets or stands so your banner is ready to hang.',
      ],
      list: [
        'Grand openings and sales',
        'Trade shows and expos',
        'Job site and fence banners',
        'Restaurant specials and menus',
        'Festivals, markets and fundraisers',
        'Sports teams and school events',
      ],
      after: 'Every banner is designed to be noticed and easy to read.',
    },
    local: {
      image: { src: coastScene, alt: 'Southwest Florida event setting' },
      title: 'Banners & table tents in Southwest Florida.',
      body: [
        `Osprey Visuals designs and prints banners and table displays for businesses and organizations throughout ${TOWNS}.`,
        'We work with retailers, restaurants, contractors, vendors, nonprofits, schools, churches and event organizers.',
        'From a single banner to a full event kit, we’ll help you stand out.',
      ],
    },
    faq: {
      items: [
        { q: 'How much does a banner cost?', a: 'It depends on size, material, finishing and quantity. Contact us with your dimensions and use for a quote.' },
        { q: 'Can banners be used outdoors?', a: 'Yes. We’ll recommend materials and finishing suited to outdoor use.' },
        { q: 'What is a retractable banner?', a: 'A retractable banner rolls into its own base and pulls up onto a stand in seconds. It’s popular for trade shows, lobbies and events.' },
        { q: 'What are table tents used for?', a: 'Table tents are small folded displays for tables and counters, often used for menus, specials, QR codes and promotions.' },
        { q: 'Can you add grommets or pole pockets?', a: 'Yes. We finish banners for how you plan to hang them.' },
        { q: 'Can you design my banner?', a: 'Yes. We design banners that are bold and easy to read, or can print from your artwork.' },
      ],
    },
    cta: {
      title: 'Get noticed at your next event.',
      text: 'Tell us where you’ll set up and what you need. We’ll design banners and displays that make your business stand out.',
    },
    related: ['Trade Show Displays', 'Feather Flags & Tents', 'Yard Signs', 'Brochures & Flyers', 'Promotional Products', 'Storefront Graphics'],
  }),
];
