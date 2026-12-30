// Custom Creations service pages. Drafted copy for Nick to review; stand-in photos from ./images.js.
// Material lists are kept general ("ask about your material") until Nick confirms what his equipment handles.
import { customCover, brandingCover, printCover, businessCover, heroScene, coastScene } from './images.js';
import { page, TOWNS } from './common.js';

export default [
  page({
    slug: '3d-printing',
    offering: '3D Printing',
    parent: 'custom',
    metaTitle: '3D Printing Services in Sarasota & Southwest Florida | Osprey Visuals',
    metaDescription:
      'Custom 3D printing for prototypes, replacement parts, signage elements, displays and one-of-a-kind items in Sarasota, Manatee and Charlotte counties.',
    title: '3D printing.',
    accent: 'From idea to object.',
    intro: [
      'Some ideas need to be held, not just seen.',
      'We offer custom 3D printing for prototypes, parts, displays, signage elements and one-of-a-kind creations, from a single piece to small production runs.',
    ],
    image: { src: customCover, alt: '3D printing by Osprey Visuals' },
    identity: {
      eyebrow: 'Made to order',
      title: 'If you can imagine it, we can print it.',
      body: [
        '3D printing turns a digital design into a physical object, layer by layer. It’s ideal for custom shapes, small quantities and ideas that don’t exist yet.',
        'Bring us a file, a sketch or a broken part. We can help design the model and print it.',
        'Because we also do branding and signage, we can create 3D pieces that match your brand, like dimensional logos and display elements.',
      ],
    },
    services: {
      eyebrow: 'What we offer',
      title: 'Our 3D printing services.',
      items: [
        { name: 'Prototypes', text: 'Test a product idea in your hands before investing in full production.' },
        { name: 'Replacement Parts', text: 'Recreate hard-to-find clips, knobs, brackets and small parts.' },
        { name: 'Dimensional Logos', text: '3D logos and lettering for desks, displays and walls.' },
        { name: 'Displays & Fixtures', text: 'Custom holders, stands and display pieces for retail and events.' },
        { name: '3D Modeling Help', text: 'No file? We can help turn your sketch, measurements or idea into a printable model.', wide: true },
      ],
    },
    process: {
      steps: [
        { name: 'Share.', text: 'Send us your file, sketch, photo or idea, plus any measurements.' },
        { name: 'Model.', text: 'We prepare or create the 3D model and confirm details with you.' },
        { name: 'Print.', text: 'Your piece is printed using a material suited to how it will be used.' },
        { name: 'Finish.', text: 'We clean up and finish your piece so it’s ready to use.' },
      ],
    },
    applications: {
      image: { src: printCover, alt: 'Custom printed objects' },
      title: 'What people print.',
      body: [
        '3D printing works for practical parts, creative projects and everything in between.',
        'Tell us what the piece needs to do and we’ll recommend the right approach.',
      ],
      list: [
        'Product prototypes and concepts',
        'Replacement parts and brackets',
        'Dimensional logos and signs',
        'Custom gifts and awards',
        'Display holders and fixtures',
        'Models, miniatures and props',
      ],
      after: 'One piece or a small batch, every print is made for your project.',
    },
    local: {
      image: { src: coastScene, alt: 'Southwest Florida' },
      title: '3D printing in Southwest Florida.',
      body: [
        `Osprey Visuals provides custom 3D printing for businesses and individuals throughout ${TOWNS}.`,
        'We work with inventors, small manufacturers, retailers, contractors, schools, hobbyists and businesses that need custom parts or displays.',
        'Have an idea that needs to become real? Let’s print it.',
      ],
    },
    faq: {
      items: [
        { q: 'How much does 3D printing cost?', a: 'It depends on the size, material, detail and quantity. Send us your file or idea for a quote.' },
        { q: 'Do I need a 3D file?', a: 'No. If you don’t have one, we can help create a model from a sketch, photo or measurements.' },
        { q: 'What file types do you accept?', a: 'Common 3D file types like STL and OBJ work well. If you have a different format, send it and we’ll check.' },
        { q: 'Can you replace a broken part?', a: 'Often, yes. Send photos and measurements of the part and we’ll let you know if it’s a good fit for 3D printing.' },
        { q: 'What materials can you print with?', a: 'It depends on what the piece needs to do. Tell us how it will be used and we’ll recommend a suitable material.' },
        { q: 'Can you print more than one?', a: 'Yes. We can print single pieces or small batches.' },
      ],
    },
    cta: {
      title: 'Bring your idea to life.',
      text: 'Send us your file, sketch or idea. We’ll help you turn it into something you can hold.',
    },
    related: ['Prototypes & Concepts', 'Laser Engraving', 'Custom Products', 'Specialty Projects', 'Custom Design', 'Promotional Products'],
  }),
  page({
    slug: 'laser-engraving',
    offering: 'Laser Engraving',
    parent: 'custom',
    metaTitle: 'Custom Laser Engraving in Sarasota & Southwest Florida | Osprey Visuals',
    metaDescription:
      'Custom laser engraving and cutting for signs, gifts, awards, promotional items and branded products in Sarasota, Manatee and Charlotte counties.',
    title: 'Laser engraving.',
    accent: 'Precision you can feel.',
    intro: [
      'Laser engraving adds a permanent, detailed mark that looks and feels high quality.',
      'We engrave and cut custom signs, gifts, awards, branded products and one-of-a-kind pieces for businesses and individuals.',
    ],
    image: { src: customCover, alt: 'Laser engraving by Osprey Visuals' },
    identity: {
      eyebrow: 'Permanent and precise',
      title: 'Details that last.',
      body: [
        'Unlike a printed label or sticker, an engraved mark is part of the material itself. It won’t peel, fade or rub off.',
        'Laser engraving captures fine detail, so logos, text and artwork come out crisp and clean.',
        'It’s a great way to add a premium touch to gifts, signs and branded products.',
      ],
    },
    services: {
      eyebrow: 'What we offer',
      title: 'Our laser engraving services.',
      items: [
        { name: 'Custom Signs & Plaques', text: 'Engraved signs, plaques and name plates.' },
        { name: 'Corporate Gifts', text: 'Branded gifts for clients, employees and partners.' },
        { name: 'Awards & Recognition', text: 'Personalized awards for teams, events and milestones.' },
        { name: 'Branded Products', text: 'Your logo engraved on items you sell or give away.' },
        { name: 'Laser Cutting', text: 'Custom cut shapes, letters and pieces for signs, décor and projects.', wide: true },
      ],
    },
    process: {
      steps: [
        { name: 'Choose.', text: 'Pick your item or material and tell us what you want engraved.' },
        { name: 'Design.', text: 'We prepare your artwork and send a proof.' },
        { name: 'Engrave.', text: 'Your design is engraved or cut with precision.' },
        { name: 'Finish.', text: 'We clean and check every piece before it goes to you.' },
      ],
    },
    applications: {
      image: { src: brandingCover, alt: 'Branded engraved products' },
      title: 'Engraving for every occasion.',
      body: [
        'Engraving works on many materials and items. Ask us about the material you have in mind.',
        'We can engrave a single personalized piece or a batch of branded items.',
      ],
      list: [
        'Signs, plaques and name plates',
        'Client and employee gifts',
        'Awards and trophies',
        'Drinkware and accessories',
        'Wedding and event keepsakes',
        'Retail products and merchandise',
      ],
      after: 'Every piece is engraved to look sharp and last.',
    },
    local: {
      image: { src: businessCover, alt: 'Local business gifts' },
      title: 'Laser engraving in Southwest Florida.',
      body: [
        `Osprey Visuals provides custom laser engraving for businesses and individuals throughout ${TOWNS}.`,
        'We work with businesses, real estate professionals, schools, sports teams, nonprofits, event planners and people looking for a personal gift.',
        'If you want something with a lasting, personal touch, we’ll engrave it.',
      ],
    },
    faq: {
      items: [
        { q: 'How much does laser engraving cost?', a: 'It depends on the item, size, detail and quantity. Contact us with your project for a quote.' },
        { q: 'What materials can you engrave?', a: 'Laser engraving works on many materials. Tell us what you have in mind and we’ll confirm whether it’s a good fit.' },
        { q: 'Can I bring my own item?', a: 'Often, yes. Contact us about the item first so we can confirm it can be engraved safely.' },
        { q: 'Can you engrave my logo?', a: 'Yes. We can engrave your logo on gifts, products, signs and more.' },
        { q: 'Is engraving permanent?', a: 'Yes. Engraving marks the material itself, so it won’t peel or rub off like a sticker or print.' },
        { q: 'Can you do bulk orders?', a: 'Yes. We can engrave single pieces or batches for gifts, events and products.' },
      ],
    },
    cta: {
      title: 'Make it permanent.',
      text: 'Tell us what you want engraved and on what. We’ll create something that lasts.',
    },
    related: ['Custom Products', '3D Printing', 'Promotional Products', 'Specialty Projects', 'Commercial Signage', 'Custom Design'],
  }),
  page({
    slug: 'custom-products',
    offering: 'Custom Products',
    parent: 'custom',
    metaTitle: 'Custom Branded Products in Sarasota & Southwest Florida | Osprey Visuals',
    metaDescription:
      'Custom branded products, gifts, merchandise and personalized items for businesses and individuals in Sarasota, Manatee and Charlotte counties.',
    title: 'Custom products.',
    accent: 'Made just for you.',
    intro: [
      'Sometimes the perfect product doesn’t exist yet. So we make it.',
      'We create custom products, from branded merchandise and personalized gifts to retail items, using design, printing, engraving and 3D printing.',
    ],
    image: { src: customCover, alt: 'Custom products by Osprey Visuals' },
    identity: {
      eyebrow: 'One of a kind',
      title: 'Products with your name on them.',
      body: [
        'Custom products let your brand show up in places a sign or ad can’t: on desks, in homes, in hands.',
        'Because we design and produce in several ways, we can choose the right method for each product instead of forcing everything into one process.',
        'The result is products that look good, feel personal and represent your brand well.',
      ],
    },
    services: {
      eyebrow: 'What we offer',
      title: 'Our custom product services.',
      items: [
        { name: 'Branded Merchandise', text: 'Products with your logo to sell or give away.' },
        { name: 'Personalized Gifts', text: 'Custom gifts for clients, employees, events and special occasions.' },
        { name: 'Retail Products', text: 'Custom items for shops, gift stores and online sellers.' },
        { name: 'Packaging & Labels', text: 'Branded labels, tags and packaging for your products.' },
        { name: 'Multiple Methods', text: 'Printing, engraving, 3D printing and more, so each product is made the right way.', wide: true },
      ],
    },
    process: {
      steps: [
        { name: 'Idea.', text: 'Tell us what you want to make, who it’s for and how many you need.' },
        { name: 'Design.', text: 'We design the product and show you a mockup.' },
        { name: 'Produce.', text: 'We make your product using the method that fits it best.' },
        { name: 'Deliver.', text: 'Your finished products are ready to sell, gift or use.' },
      ],
    },
    applications: {
      image: { src: printCover, alt: 'Custom branded merchandise' },
      title: 'Products for every purpose.',
      body: [
        'Custom products can promote your business, thank your customers or become something you sell.',
        'We’ll help you figure out what to make and how to make it.',
      ],
      list: [
        'Branded merch and giveaways',
        'Client and employee gifts',
        'Retail and gift shop items',
        'Event and wedding favors',
        'Product labels and packaging',
        'Personalized keepsakes',
      ],
      after: 'Every product is made to reflect your brand or your idea.',
    },
    local: {
      image: { src: heroScene, alt: 'Southwest Florida' },
      title: 'Custom products in Southwest Florida.',
      body: [
        `Osprey Visuals creates custom products for businesses and individuals throughout ${TOWNS}.`,
        'We work with small businesses, retailers, makers, real estate professionals, nonprofits, event planners and people looking for something unique.',
        'If you have an idea for a product, we’ll help you make it.',
      ],
    },
    faq: {
      items: [
        { q: 'What kinds of custom products do you make?', a: 'Branded merchandise, gifts, retail items, labels and packaging, using printing, engraving, 3D printing and other methods.' },
        { q: 'How much do custom products cost?', a: 'It depends on the product, method and quantity. Contact us with your idea for a quote.' },
        { q: 'Is there a minimum order?', a: 'It depends on the product. Many custom items can be made in small quantities.' },
        { q: 'Can you make products for me to sell?', a: 'Yes. We create custom products for retailers and makers.' },
        { q: 'Can you design the product?', a: 'Yes. We can design from scratch or work from your idea or artwork.' },
        { q: 'How long does it take?', a: 'It depends on the product and quantity. If you have a deadline, tell us up front so we can plan.' },
      ],
    },
    cta: {
      title: 'Let’s make something unique.',
      text: 'Tell us your idea. We’ll help you design and produce a product that’s all yours.',
    },
    related: ['Promotional Products', 'Laser Engraving', '3D Printing', 'Specialty Projects', 'Apparel (Shirts, Hats, etc.)', 'Custom Design'],
  }),
  page({
    slug: 'prototypes-concepts',
    offering: 'Prototypes & Concepts',
    parent: 'custom',
    metaTitle: 'Prototypes & Product Concepts in Sarasota | Osprey Visuals',
    metaDescription:
      'Product prototypes, concept models and design mockups for inventors and businesses in Sarasota, Manatee and Charlotte counties.',
    title: 'Prototypes & concepts.',
    accent: 'See it before you build it.',
    intro: [
      'Before you invest in a product, a sign or a display, it helps to see and hold it first.',
      'We create prototypes, concept models and visual mockups that help you test ideas, pitch them to others and make decisions with confidence.',
    ],
    image: { src: customCover, alt: 'Prototypes by Osprey Visuals' },
    identity: {
      eyebrow: 'Test your idea',
      title: 'Make mistakes on the prototype, not the product.',
      body: [
        'A prototype shows you what works and what doesn’t before you spend money on full production.',
        'Concept mockups help you, your partners or your customers picture the finished result, whether it’s a product, a package, a sign or a vehicle wrap.',
        'We combine design, 3D printing and production experience to bring ideas from sketch to sample.',
      ],
    },
    services: {
      eyebrow: 'What we offer',
      title: 'Our prototype & concept services.',
      items: [
        { name: 'Physical Prototypes', text: '3D-printed samples to test size, shape and fit.' },
        { name: 'Concept Mockups', text: 'Realistic visuals of products, packaging, signs and wraps before they’re made.' },
        { name: 'Packaging Concepts', text: 'Sample packaging and labels to test your product’s look.' },
        { name: 'Pitch & Presentation Visuals', text: 'Images and samples to show investors, partners or customers.' },
        { name: 'Design Iteration', text: 'Revise and refine your idea through rounds of samples and feedback.', wide: true },
      ],
    },
    process: {
      steps: [
        { name: 'Explore.', text: 'We talk through your idea, goals and what you need to learn.' },
        { name: 'Design.', text: 'We create a model or mockup of your concept.' },
        { name: 'Build.', text: 'We produce a physical prototype or visual sample.' },
        { name: 'Refine.', text: 'We adjust based on your feedback until it’s right.' },
      ],
    },
    applications: {
      image: { src: brandingCover, alt: 'Concept and packaging mockups' },
      title: 'Ideas worth testing.',
      body: [
        'Prototypes and concepts are useful any time you need to see an idea before committing to it.',
        'They’re also a powerful tool for getting buy-in from partners and customers.',
      ],
      list: [
        'New product inventions',
        'Product packaging and labels',
        'Signage and display concepts',
        'Vehicle wrap and fleet mockups',
        'Pitch decks and investor samples',
        'Custom parts and fixtures',
      ],
      after: 'Every prototype gets you one step closer to the finished product.',
    },
    local: {
      image: { src: coastScene, alt: 'Southwest Florida' },
      title: 'Prototypes & concepts in Southwest Florida.',
      body: [
        `Osprey Visuals creates prototypes and concept models for inventors and businesses throughout ${TOWNS}.`,
        'We work with entrepreneurs, inventors, small manufacturers, product sellers and businesses planning new signage, packaging or displays.',
        'If you have an idea you want to test, we’ll help you see it first.',
      ],
    },
    faq: {
      items: [
        { q: 'How much does a prototype cost?', a: 'It depends on the size, complexity and number of revisions. Contact us with your idea for a quote.' },
        { q: 'Do I need finished drawings?', a: 'No. A sketch, description or photo is enough to get started.' },
        { q: 'Will you keep my idea confidential?', a: 'We respect your ideas. If you need a written confidentiality agreement, let us know before sharing details.' },
        { q: 'Can you make a mockup of a sign or wrap?', a: 'Yes. We create realistic mockups so you can see signs and wraps before they’re produced.' },
        { q: 'Can you make more than one version?', a: 'Yes. Testing a few versions is often the best way to find what works.' },
        { q: 'Can you help with full production?', a: 'For many projects, yes. Ask us about producing your finished product after the prototype.' },
      ],
    },
    cta: {
      title: 'Test your idea.',
      text: 'Tell us what you’re working on. We’ll help you see it, hold it and improve it.',
    },
    related: ['3D Printing', 'Custom Products', 'Specialty Projects', 'Custom Design', 'Laser Engraving', 'Logo Design'],
  }),
  page({
    slug: 'specialty-projects',
    offering: 'Specialty Projects',
    parent: 'custom',
    metaTitle: 'Specialty & Custom Projects in Sarasota | Osprey Visuals',
    metaDescription:
      'One-of-a-kind specialty projects combining design, signage, printing, engraving and 3D printing for businesses in Sarasota, Manatee and Charlotte counties.',
    title: 'Specialty projects.',
    accent: 'For ideas that don’t fit a category.',
    intro: [
      'Some projects don’t fit neatly into a service list. Those are often our favorite.',
      'We take on specialty projects that combine design, signage, printing, engraving and 3D printing to create something truly one of a kind.',
    ],
    image: { src: customCover, alt: 'Specialty project by Osprey Visuals' },
    identity: {
      eyebrow: 'Creative problem solving',
      title: 'Bring us the unusual.',
      body: [
        'A custom display for a special event. A themed space. A one-off build for a client. If it needs design and production, we want to hear about it.',
        'Because we work across branding, signage, print and fabrication, we can combine methods to solve problems other shops can’t.',
        'We’ll be upfront about what’s possible and help you find the best way to make it happen.',
      ],
    },
    services: {
      eyebrow: 'What we offer',
      title: 'Our specialty project services.',
      items: [
        { name: 'Custom Displays', text: 'One-of-a-kind displays for events, retail and showrooms.' },
        { name: 'Themed Spaces', text: 'Graphics and elements that transform a room or venue.' },
        { name: 'Mixed-Media Builds', text: 'Projects that combine print, engraving, 3D printing and installation.' },
        { name: 'Event Installations', text: 'Photo walls, backdrops and statement pieces for special occasions.' },
        { name: 'Concept to Completion', text: 'We plan, design, produce and install, so one team handles your whole project.', wide: true },
      ],
    },
    process: {
      steps: [
        { name: 'Dream.', text: 'Tell us your idea, however rough it is.' },
        { name: 'Plan.', text: 'We figure out materials, methods, budget and timeline.' },
        { name: 'Create.', text: 'We design and build your project.' },
        { name: 'Deliver.', text: 'We install or deliver your finished piece.' },
      ],
    },
    applications: {
      image: { src: printCover, alt: 'Specialty build materials' },
      title: 'Projects we love.',
      body: [
        'Specialty projects come in every shape and size, from a single statement piece to a full themed space.',
        'If you’re not sure whether your idea is possible, ask. That’s what we’re here for.',
      ],
      list: [
        'Event backdrops and photo walls',
        'Themed rooms and venues',
        'Custom showroom displays',
        'Branded art and statement pieces',
        'Community and public projects',
        'One-off builds and gifts',
      ],
      after: 'Every specialty project is built around your vision.',
    },
    local: {
      image: { src: businessCover, alt: 'Local business project' },
      title: 'Specialty projects in Southwest Florida.',
      body: [
        `Osprey Visuals takes on specialty design and production projects for businesses and organizations throughout ${TOWNS}.`,
        'We work with businesses, event planners, venues, nonprofits, schools and creative people with big ideas.',
        'If you have something unusual in mind, let’s talk about how to make it real.',
      ],
    },
    faq: {
      items: [
        { q: 'What counts as a specialty project?', a: 'Any project that combines multiple design or production methods, or doesn’t fit into one of our standard services.' },
        { q: 'How much does a specialty project cost?', a: 'Every project is different. Tell us your idea and we’ll put together a personalized quote.' },
        { q: 'What if I’m not sure my idea is possible?', a: 'Ask us anyway. We’ll give you an honest answer and suggest alternatives if needed.' },
        { q: 'Do you install specialty projects?', a: 'Yes. We can install many of the projects we produce.' },
        { q: 'How far in advance should I contact you?', a: 'As early as you can, especially if there’s an event date. Specialty projects need time to plan.' },
        { q: 'Can you work with my designer or architect?', a: 'Yes. We’re happy to collaborate with your team.' },
      ],
    },
    cta: {
      title: 'Got a wild idea? Let’s talk.',
      text: 'Tell us what you’re imagining. We’ll help you figure out how to build it.',
    },
    related: ['Custom Products', 'Custom Design', '3D Printing', 'Laser Engraving', 'Trade Show Displays', 'Branded Storefronts'],
  }),
];
