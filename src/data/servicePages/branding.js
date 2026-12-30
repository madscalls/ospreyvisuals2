// Branding & Design service pages. Drafted copy for Nick to review; stand-in photos from ./images.js.
import { brandingCover, printCover, businessCover, wrapsCover, customCover, coastScene } from './images.js';

export default [
  {
    slug: 'logo-design',
    offering: 'Logo Design', // the name on the Services page card that links here
    parent: 'branding',
    metaTitle: 'Custom Logo Design in Sarasota, Venice & Southwest Florida | Osprey Visuals',
    metaDescription:
      'Custom logo design, logo redesign and production-ready artwork for businesses in Sarasota, Manatee and Charlotte counties. Built to work on trucks, signs, print and the web.',
    breadcrumb: 'Logo Design',
    title: 'Custom logo design.',
    accent: 'Built to be recognized.',
    intro: [
      'Your logo is often the first introduction to your business. Make it count.',
      'At Osprey Visuals, we create distinctive, professional logos that reflect who you are, what you do, and where your business is going.',
    ],
    image: { src: brandingCover, alt: 'Logo and branding work by Osprey Visuals' },

    identity: {
      eyebrow: 'More than a logo',
      title: 'Give your business an identity.',
      body: [
        'A great logo does more than look good. It communicates your identity, establishes credibility, and gives customers something to remember.',
        'Whether you’re launching a new business, growing an established company, or refreshing an outdated brand, our custom logo design services are built around your goals, your industry, and the people you want to reach.',
        'We believe your logo should be as practical as it is distinctive. From the side of a work truck to a business card, your brand should remain recognizable wherever it appears.',
      ],
    },

    services: {
      eyebrow: 'Built around your business',
      title: 'Our logo design services.',
      items: [
        { name: 'Custom Logo Design', text: 'Original logo concepts developed around your business, audience, and vision.' },
        { name: 'Logo Redesign & Modernization', text: 'Refresh an existing logo while preserving the recognizable elements of your brand.' },
        { name: 'Vector Logo Recreation', text: 'Transform low-resolution, outdated, or unusable artwork into scalable graphics suitable for professional production.' },
        { name: 'Logo Variations', text: 'Adapt your logo for different applications, including horizontal, stacked, full-color, and single-color versions, depending on your project’s needs.' },
        { name: 'Production-Ready Artwork', text: 'Prepare your approved logo for real-world applications, including signage, vehicle graphics, apparel, print materials, and digital platforms.', wide: true },
      ],
    },

    process: {
      eyebrow: 'From concept to creation',
      title: 'Our process.',
      steps: [
        { name: 'Understand.', text: 'Every project begins with a conversation. We learn about your business, your goals, your industry, and the direction you want your brand to take.' },
        { name: 'Explore.', text: 'We develop creative concepts that reflect your identity, exploring typography, color, composition, and visual direction.' },
        { name: 'Refine.', text: 'Through collaboration and feedback, we refine the selected concept to create a logo that feels right for your business.' },
        { name: 'Deliver.', text: 'Once approved, your final artwork is prepared in the agreed-upon formats, ready to represent your business wherever it goes.' },
      ],
    },

    applications: {
      // Stand-in photo until Nick picks one (shown above the section title)
      image: { src: printCover, alt: 'A logo carried across print and promotional products' },
      eyebrow: 'Designed with purpose',
      title: 'One identity. Endless applications.',
      body: [
        'Your logo shouldn’t be limited to a screen. It should work wherever your business does.',
        'Our experience across branding, signage, printing, vehicle graphics, and digital design allows us to consider how your logo will perform beyond the initial design.',
      ],
      list: [
        'Commercial vehicles and fleet graphics',
        'Storefronts and business signage',
        'Business cards and marketing materials',
        'Uniforms and branded apparel',
        'Websites and social media',
        'Promotional products and packaging',
      ],
      after: 'By considering these applications from the beginning, we help build a stronger and more consistent visual identity for your business.',
    },

    local: {
      // Stand-in photo until Nick picks one (shown under the paragraphs)
      image: { src: businessCover, alt: 'Branded storefront and business signage' },
      eyebrow: 'Local business. Lasting impact.',
      title: 'Professional logo design in Southwest Florida.',
      body: [
        'Osprey Visuals provides custom logo design and branding services for businesses throughout Sarasota, Venice, North Port, Bradenton, Lakewood Ranch, Nokomis, Englewood, Port Charlotte, and surrounding communities.',
        'We work with businesses across a variety of industries, including contractors, home services professionals, retail businesses, restaurants, property management companies, entrepreneurs, and emerging brands.',
        'Whether you’re building your business from the ground up or preparing for its next chapter, we’re here to help you create an identity worth standing behind.',
      ],
    },

    faq: {
      eyebrow: 'Good questions',
      title: 'Frequently asked questions.',
      items: [
        { q: 'How much does a professional logo design cost?', a: 'Logo design pricing depends on the complexity of the project, creative direction, and required deliverables. Contact us to discuss your needs and receive a personalized quote.' },
        { q: 'Can you redesign my existing business logo?', a: 'Absolutely. We can refine, modernize, or completely redesign your existing logo while taking into consideration the identity and recognition your business has already established.' },
        { q: 'What if I don’t have any ideas for my logo?', a: 'That’s perfectly fine. We’ll work with you to understand your business, explore creative directions, and develop a concept that reflects your vision.' },
        { q: 'Will my logo work for signs, vehicle wraps, and printing?', a: 'Yes. We consider real-world production requirements throughout the design process, helping ensure your logo is adaptable across physical and digital applications.' },
        { q: 'What file formats will I receive?', a: 'Final file formats depend on your project requirements and may include vector and raster formats such as SVG, EPS, PDF, PNG, and JPG.' },
        { q: 'Do you offer complete branding packages?', a: 'Yes. Beyond logo design, we can help develop a consistent visual identity through brand colors, typography, marketing materials, signage, vehicle graphics, websites, and more.' },
      ],
    },

    cta: {
      eyebrow: 'Let’s create something',
      title: 'Your business deserves to be recognized.',
      text: 'Whether you’re starting fresh or ready for something better, let’s create a visual identity that represents your business with confidence.',
    },

    // Names only for now; each becomes a link once its own page exists (see relatedLink in ServicePage)
    related: ['Brand Identity', 'Brand Refresh', 'Business Cards', 'Vehicle Wraps', 'Vehicle Graphics', 'Website Design'],
  },
  {
    slug: 'brand-identity',
    offering: 'Brand Identity',
    parent: 'branding',
    metaTitle: 'Brand Identity Design in Sarasota & Southwest Florida | Osprey Visuals',
    metaDescription:
      'Brand identity design for businesses in Sarasota, Manatee and Charlotte counties: logo, colors, typography and brand guidelines that work on vehicles, signs, print and the web.',
    breadcrumb: 'Brand Identity',
    title: 'Brand identity design.',
    accent: 'One look. Everywhere you show up.',
    intro: [
      'Customers should recognize your business before they read your name.',
      'We build complete brand identities, from your logo and colors to your fonts and graphic style, so every truck, sign, card and post looks like it came from the same company.',
    ],
    image: { src: brandingCover, alt: 'Brand identity materials designed by Osprey Visuals' },

    identity: {
      eyebrow: 'More than a logo',
      title: 'Your brand is the whole picture.',
      body: [
        'A logo is one piece. Your brand identity is the system around it: the colors people associate with you, the type on your invoices, the way your trucks and storefront look side by side.',
        'When those pieces match, a small business looks established. When they don’t, even good work can look improvised.',
        'We design identities that are clear, consistent and practical to use, whether you’re ordering business cards, wrapping a van or updating your website.',
      ],
    },

    services: {
      eyebrow: 'What’s included',
      title: 'Our brand identity services.',
      items: [
        { name: 'Logo & Mark Design', text: 'A primary logo plus simplified marks for small spaces like social icons, embroidery and stickers.' },
        { name: 'Color Palette', text: 'Brand colors chosen to print, paint and display consistently, with the matching values your vendors need.' },
        { name: 'Typography', text: 'Font pairings for headlines and body text that stay readable on signs, vehicles and screens.' },
        { name: 'Graphic Elements', text: 'Patterns, icons and supporting shapes that make your materials feel like yours, even without the logo.' },
        { name: 'Brand Guidelines', text: 'A simple reference showing how to use your logo, colors and fonts, so anyone producing your materials gets it right.', wide: true },
      ],
    },

    process: {
      eyebrow: 'From concept to creation',
      title: 'Our process.',
      steps: [
        { name: 'Discover.', text: 'We learn about your business, your customers, your competitors and what you want people to feel when they see your name.' },
        { name: 'Define.', text: 'We set a clear direction: personality, color, type and style, before any final design work begins.' },
        { name: 'Design.', text: 'We develop the identity and show how it looks on real things: a truck, a sign, a card, a web page.' },
        { name: 'Deliver.', text: 'You receive your final files and guidelines, organized and ready for printers, installers and web designers.' },
      ],
    },

    applications: {
      image: { src: printCover, alt: 'A brand identity carried across printed materials' },
      eyebrow: 'Built to be used',
      title: 'An identity that works in the real world.',
      body: [
        'Because we also produce signage, vehicle graphics and print, we design identities with production in mind.',
        'Colors are chosen to reproduce well. Logos are built to stay readable from across a parking lot. Every piece is tested against the places your brand will actually live.',
      ],
      list: [
        'Fleet vehicles and work trucks',
        'Storefronts, window graphics and signs',
        'Business cards, flyers and brochures',
        'Uniforms, hats and branded apparel',
        'Websites, social media and email',
        'Trade show displays and event materials',
      ],
      after: 'The result is a brand that looks the same whether customers see it on the road, in the mail or on their phone.',
    },

    local: {
      image: { src: businessCover, alt: 'Branded storefront and business materials' },
      eyebrow: 'Local business. Lasting impact.',
      title: 'Brand identity design in Southwest Florida.',
      body: [
        'Osprey Visuals creates brand identities for businesses throughout Sarasota, Venice, North Port, Bradenton, Lakewood Ranch, Nokomis, Englewood, Port Charlotte and surrounding communities.',
        'We work with contractors, home service companies, restaurants, retailers, real estate professionals and new businesses getting ready to launch.',
        'Whether you’re starting from scratch or pulling scattered materials into one look, we’ll help you build a brand that customers remember.',
      ],
    },

    faq: {
      eyebrow: 'Good questions',
      title: 'Frequently asked questions.',
      items: [
        { q: 'What’s the difference between a logo and a brand identity?', a: 'A logo is a single mark. A brand identity is the full visual system around it, including colors, fonts, graphic elements and guidelines, so everything your business puts out looks consistent.' },
        { q: 'How much does brand identity design cost?', a: 'It depends on how many pieces you need and how far the identity has to stretch. Contact us with your goals and we’ll put together a personalized quote.' },
        { q: 'Do I need brand guidelines if I’m a small business?', a: 'Yes, even a one-page version helps. Guidelines make sure your printer, sign installer and web designer all use your logo and colors the same way.' },
        { q: 'Can you build on the logo I already have?', a: 'Absolutely. If your logo is working, we can build the colors, fonts and supporting elements around it instead of starting over.' },
        { q: 'What files will I receive?', a: 'Typically vector logo files, color references, font information and a guidelines document, in formats suited to print, signage and digital use.' },
        { q: 'Can you apply my new brand to vehicles, signs and print?', a: 'Yes. We design and produce vehicle graphics, signage, print and promotional products, so your new identity can roll out across everything in one place.' },
      ],
    },

    cta: {
      eyebrow: 'Let’s create something',
      title: 'Build a brand people recognize.',
      text: 'Tell us about your business and where you want it to go. We’ll help you build an identity that looks professional everywhere it appears.',
    },

    related: ['Logo Design', 'Brand Refresh', 'Marketing Materials', 'Business Cards', 'Vehicle Wraps', 'Website Design'],
  },
  {
    slug: 'marketing-materials',
    offering: 'Marketing Materials',
    parent: 'branding',
    metaTitle: 'Marketing Materials Design in Sarasota & Southwest Florida | Osprey Visuals',
    metaDescription:
      'Flyers, brochures, rack cards, postcards, menus and sales sheets designed and printed for businesses in Sarasota, Manatee and Charlotte counties.',
    breadcrumb: 'Marketing Materials',
    title: 'Marketing materials.',
    accent: 'Designed to get a response.',
    intro: [
      'Good marketing materials do one job: get the right person to call, visit or buy.',
      'We design flyers, brochures, postcards, rack cards, menus and sales sheets that look sharp, match your brand and make your message easy to act on.',
    ],
    image: { src: printCover, alt: 'Printed marketing materials designed by Osprey Visuals' },

    identity: {
      eyebrow: 'Clear and on-brand',
      title: 'Materials that do the selling.',
      body: [
        'Your customers decide in seconds whether a flyer is worth reading. Clear headlines, strong photos and a simple call to action make the difference.',
        'We design each piece around what you want people to do next, whether that’s calling for a quote, scanning a code or stopping by.',
        'Everything stays consistent with your brand, so your materials feel like part of the same business as your trucks, signs and website.',
      ],
    },

    services: {
      eyebrow: 'What we design',
      title: 'Our marketing materials services.',
      items: [
        { name: 'Flyers & Postcards', text: 'Single-page pieces for mailers, door hangers, events and handouts.' },
        { name: 'Brochures & Rack Cards', text: 'Folded and slim formats that explain your services in more detail.' },
        { name: 'Menus & Price Sheets', text: 'Easy-to-read layouts for restaurants, salons and service businesses.' },
        { name: 'Sales Sheets & Leave-Behinds', text: 'Professional one-pagers for estimates, proposals and client meetings.' },
        { name: 'Design & Print Together', text: 'We can design your piece and handle printing, so it arrives ready to hand out.', wide: true },
      ],
    },

    process: {
      eyebrow: 'From concept to creation',
      title: 'Our process.',
      steps: [
        { name: 'Plan.', text: 'We talk through who the piece is for, where it will be used and what you want people to do after reading it.' },
        { name: 'Write & Layout.', text: 'We organize your message, choose images and lay out a design that’s easy to scan.' },
        { name: 'Proof.', text: 'You review a proof and request changes before anything is printed.' },
        { name: 'Print & Deliver.', text: 'Once approved, we prepare print-ready files or handle printing for you.' },
      ],
    },

    applications: {
      image: { src: brandingCover, alt: 'Branded print pieces laid out on a table' },
      eyebrow: 'Designed with purpose',
      title: 'The right piece for the job.',
      body: [
        'Different situations call for different formats. A postcard works for a neighborhood mailer; a brochure works for a customer who wants details before they commit.',
        'We’ll help you pick formats that fit how you actually find customers.',
      ],
      list: [
        'Direct mail and EDDM postcards',
        'Door hangers for home service routes',
        'Event and trade show handouts',
        'Restaurant menus and table tents',
        'Leave-behinds for estimates and bids',
        'Counter displays and rack cards',
      ],
      after: 'Every piece is designed to look consistent with the rest of your brand.',
    },

    local: {
      image: { src: businessCover, alt: 'Marketing materials for a local business' },
      eyebrow: 'Local business. Lasting impact.',
      title: 'Marketing materials in Southwest Florida.',
      body: [
        'Osprey Visuals designs marketing materials for businesses throughout Sarasota, Venice, North Port, Bradenton, Lakewood Ranch, Nokomis, Englewood, Port Charlotte and surrounding communities.',
        'We work with home service companies, contractors, restaurants, retailers, real estate professionals, nonprofits and event organizers.',
        'From a single flyer to a full set of sales materials, we’ll help your message reach the right people.',
      ],
    },

    faq: {
      eyebrow: 'Good questions',
      title: 'Frequently asked questions.',
      items: [
        { q: 'Do you design and print, or just design?', a: 'Both. We can design your materials and handle printing, or provide print-ready files if you prefer to use your own printer.' },
        { q: 'How much do flyers or brochures cost?', a: 'Pricing depends on the format, quantity, paper and finish. Contact us with what you need and we’ll send a personalized quote.' },
        { q: 'Can you write the text too?', a: 'Yes. We can help shape your headline and message so the piece is clear and easy to act on.' },
        { q: 'Can you match my existing brand?', a: 'Absolutely. We design within your logo, colors and fonts so every piece looks like it belongs to your business.' },
        { q: 'What if I don’t have good photos?', a: 'We can work with what you have, suggest simple ways to get better photos, or design around graphics and type instead.' },
        { q: 'Can you add a QR code?', a: 'Yes. QR codes can send people to your website, a booking page, a review page or a special offer.' },
      ],
    },

    cta: {
      eyebrow: 'Let’s create something',
      title: 'Put your message in their hands.',
      text: 'Tell us what you’re promoting and who you want to reach. We’ll design materials that look great and get a response.',
    },

    related: ['Brochures & Flyers', 'Business Cards', 'Brand Identity', 'Promotional Products', 'Banners & Table Tents', 'Social Media Graphics'],
  },
  {
    slug: 'custom-design',
    offering: 'Custom Design',
    parent: 'branding',
    metaTitle: 'Custom Graphic Design in Sarasota & Southwest Florida | Osprey Visuals',
    metaDescription:
      'Custom graphic design for one-off projects: illustrations, event graphics, apparel art, signage layouts and more for businesses in Sarasota, Manatee and Charlotte counties.',
    breadcrumb: 'Custom Design',
    title: 'Custom graphic design.',
    accent: 'Made for your project.',
    intro: [
      'Some projects don’t fit a template. That’s where custom design comes in.',
      'We create original artwork for whatever you’re working on, from shirt graphics and event signage to illustrations, labels and layouts for one-of-a-kind ideas.',
    ],
    image: { src: customCover, alt: 'Custom design work by Osprey Visuals' },

    identity: {
      eyebrow: 'Original work',
      title: 'Designed from scratch.',
      body: [
        'Custom design means starting with your idea, not a stock template. Every element is made for your purpose, your audience and the place it will be seen.',
        'Bring us a sketch, a photo, a reference or just a description, and we’ll turn it into finished artwork.',
        'Because we also print and produce, we design with the final product in mind, whether that’s a shirt, a sign, a sticker or a screen.',
      ],
    },

    services: {
      eyebrow: 'What we create',
      title: 'Our custom design services.',
      items: [
        { name: 'Apparel & Merch Graphics', text: 'Artwork for shirts, hats and merchandise, prepared for print or embroidery.' },
        { name: 'Event & Promotional Graphics', text: 'Designs for fundraisers, festivals, grand openings and seasonal promotions.' },
        { name: 'Illustrations & Artwork', text: 'Original illustrations, mascots and decorative art for your business.' },
        { name: 'Labels & Packaging', text: 'Product labels, stickers and packaging graphics that stand out on a shelf.' },
        { name: 'Signage & Layout Design', text: 'Custom layouts for signs, banners, wall graphics and displays, sized for production.', wide: true },
      ],
    },

    process: {
      eyebrow: 'From concept to creation',
      title: 'Our process.',
      steps: [
        { name: 'Listen.', text: 'You tell us the idea, where it will be used and anything you already have, like sketches, photos or examples.' },
        { name: 'Sketch.', text: 'We develop a first concept and share it early so the direction is right before details are added.' },
        { name: 'Refine.', text: 'We adjust the design with your feedback until it looks and works the way you want.' },
        { name: 'Prepare.', text: 'Final artwork is set up for its real use, whether print, embroidery, signage or digital.' },
      ],
    },

    applications: {
      image: { src: printCover, alt: 'Custom artwork produced on printed products' },
      eyebrow: 'Designed with purpose',
      title: 'Art that fits where it goes.',
      body: [
        'A design that looks great on screen can fall apart on a shirt or a sign. We plan for size, material and viewing distance from the start.',
        'That means fewer surprises and artwork that looks the way you expected when it’s produced.',
      ],
      list: [
        'T-shirts, hats and uniforms',
        'Stickers, decals and labels',
        'Event banners and backdrops',
        'Wall graphics and murals',
        'Packaging and product inserts',
        'Social media and digital ads',
      ],
      after: 'One-off or ongoing, we’ll make sure your artwork is ready for production.',
    },

    local: {
      image: { src: coastScene, alt: 'Coastal Southwest Florida scene' },
      eyebrow: 'Local business. Lasting impact.',
      title: 'Custom design in Southwest Florida.',
      body: [
        'Osprey Visuals provides custom graphic design for businesses, organizations and individuals throughout Sarasota, Venice, North Port, Bradenton, Lakewood Ranch, Nokomis, Englewood, Port Charlotte and surrounding communities.',
        'We work with small businesses, restaurants, nonprofits, schools, teams, event organizers and makers with an idea they want to bring to life.',
        'If you can describe it, we can help you design it.',
      ],
    },

    faq: {
      eyebrow: 'Good questions',
      title: 'Frequently asked questions.',
      items: [
        { q: 'What kinds of projects count as custom design?', a: 'Anything that needs original artwork: apparel graphics, illustrations, event materials, labels, packaging, sign layouts and one-off creative projects.' },
        { q: 'How much does custom design cost?', a: 'It depends on the size and complexity of the project. Tell us what you have in mind and we’ll send a personalized quote.' },
        { q: 'Can you work from my sketch or photo?', a: 'Yes. Rough sketches, photos and examples are a great starting point, and we’ll turn them into clean, finished artwork.' },
        { q: 'Will my design work for printing and embroidery?', a: 'Yes. We prepare artwork for its final use, including the right size, colors and file type for print, embroidery or signage.' },
        { q: 'Do I own the artwork?', a: 'Ownership and usage are covered in your quote and agreement. Ask us and we’ll explain exactly what you receive.' },
        { q: 'Can you also produce the final product?', a: 'Often, yes. We print apparel, stickers, signs, banners and promotional items, so your design can go straight to production.' },
      ],
    },

    cta: {
      eyebrow: 'Let’s create something',
      title: 'Have an idea? Let’s design it.',
      text: 'Send us your idea, sketch or reference. We’ll turn it into artwork that’s ready to use.',
    },

    related: ['Logo Design', 'Marketing Materials', 'Apparel (Shirts, Hats, etc.)', 'Custom Products', 'Social Media Graphics', 'Specialty Projects'],
  },
  {
    slug: 'brand-refresh',
    offering: 'Brand Refresh',
    parent: 'branding',
    metaTitle: 'Brand Refresh & Rebranding in Sarasota & Southwest Florida | Osprey Visuals',
    metaDescription:
      'Modernize your logo, colors and materials without losing the recognition you’ve built. Brand refresh services for businesses in Sarasota, Manatee and Charlotte counties.',
    breadcrumb: 'Brand Refresh',
    title: 'Brand refresh.',
    accent: 'Keep what works. Update the rest.',
    intro: [
      'Your business has grown. Your brand should look like it.',
      'A brand refresh modernizes your logo, colors and materials while keeping the recognition you’ve already earned, so customers see an upgrade, not a stranger.',
    ],
    image: { src: brandingCover, alt: 'Refreshed brand materials by Osprey Visuals' },

    identity: {
      eyebrow: 'Signs it’s time',
      title: 'When your brand falls behind.',
      body: [
        'Maybe your logo was made in a hurry when you started. Maybe your trucks, cards and website all look a little different. Maybe your brand just looks dated next to newer competitors.',
        'A refresh fixes that without throwing away the name, colors or symbols customers already know.',
        'We look at what’s working, what isn’t and what your business needs now, then update your brand to match where you’re headed.',
      ],
    },

    services: {
      eyebrow: 'What a refresh can include',
      title: 'Our brand refresh services.',
      items: [
        { name: 'Logo Modernization', text: 'Clean up and update your existing logo while keeping its recognizable shape and feel.' },
        { name: 'Updated Colors & Fonts', text: 'Refine your palette and type so your brand looks current and reads clearly.' },
        { name: 'Brand Audit', text: 'A look at your current materials to find inconsistencies and outdated pieces.' },
        { name: 'Material Updates', text: 'Refresh business cards, signs, vehicle graphics and templates to the new look.' },
        { name: 'Rollout Planning', text: 'A practical order for updating everything, so the change happens smoothly and on budget.', wide: true },
      ],
    },

    process: {
      eyebrow: 'From concept to creation',
      title: 'Our process.',
      steps: [
        { name: 'Review.', text: 'We gather your current logo and materials and talk about what’s changed in your business.' },
        { name: 'Preserve.', text: 'We identify the elements customers recognize and decide what to keep, refine or replace.' },
        { name: 'Refresh.', text: 'We update the design and show it on your real materials so you can see the difference.' },
        { name: 'Roll Out.', text: 'We deliver new files and help update your vehicles, signs, print and digital pieces.' },
      ],
    },

    applications: {
      image: { src: wrapsCover, alt: 'Refreshed branding on a wrapped vehicle' },
      eyebrow: 'Designed with purpose',
      title: 'Update everything, one step at a time.',
      body: [
        'A refresh doesn’t have to happen all at once. We help you prioritize the pieces customers see most, then update the rest as you go.',
        'Because we produce vehicle graphics, signage and print, we can handle the rollout too.',
      ],
      list: [
        'Vehicle and fleet graphics',
        'Storefront and business signage',
        'Business cards and stationery',
        'Uniforms and apparel',
        'Website and social media profiles',
        'Marketing materials and templates',
      ],
      after: 'The goal is a brand that looks consistent again, everywhere customers see it.',
    },

    local: {
      image: { src: businessCover, alt: 'Refreshed storefront branding' },
      eyebrow: 'Local business. Lasting impact.',
      title: 'Brand refresh in Southwest Florida.',
      body: [
        'Osprey Visuals helps established businesses throughout Sarasota, Venice, North Port, Bradenton, Lakewood Ranch, Nokomis, Englewood, Port Charlotte and surrounding communities update their brands.',
        'We work with contractors, family businesses, restaurants, retailers and service companies that have outgrown their original look.',
        'If your brand no longer matches the quality of your work, we’ll help you close the gap.',
      ],
    },

    faq: {
      eyebrow: 'Good questions',
      title: 'Frequently asked questions.',
      items: [
        { q: 'What’s the difference between a refresh and a rebrand?', a: 'A refresh updates your existing brand while keeping what customers recognize. A rebrand starts over with a new look and sometimes a new name. Most businesses need a refresh.' },
        { q: 'Will customers still recognize my business?', a: 'Yes. That’s the point of a refresh. We keep the familiar elements and modernize how they look.' },
        { q: 'How much does a brand refresh cost?', a: 'It depends on how much needs updating. Contact us with your current materials and goals for a personalized quote.' },
        { q: 'Do I have to replace everything at once?', a: 'No. We’ll help you plan a rollout that updates the most visible pieces first and the rest over time.' },
        { q: 'Can you recreate my old logo if I lost the files?', a: 'Yes. We can rebuild your logo as clean vector artwork from a photo, scan or low-resolution image.' },
        { q: 'Can you update my trucks and signs too?', a: 'Yes. We design and install vehicle graphics and signage, so your refreshed brand can go on everything.' },
      ],
    },

    cta: {
      eyebrow: 'Let’s create something',
      title: 'Ready for a fresh look?',
      text: 'Send us what you have now and tell us where your business is going. We’ll show you what a refresh could look like.',
    },

    related: ['Logo Design', 'Brand Identity', 'Vehicle Wraps', 'Storefront Graphics', 'Business Cards', 'Website Design'],
  },
];
