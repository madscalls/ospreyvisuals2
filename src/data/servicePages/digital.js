// Digital Solutions service pages. Drafted copy for Nick to review; stand-in photos from ./images.js.
import { digitalCover, brandingCover, businessCover, printCover, heroScene, coastScene } from './images.js';
import { page, TOWNS } from './common.js';

export default [
  page({
    slug: 'website-design',
    offering: 'Website Design',
    parent: 'digital',
    metaTitle: 'Website Design in Sarasota & Southwest Florida | Osprey Visuals',
    metaDescription:
      'Custom website design for small businesses in Sarasota, Manatee and Charlotte counties. Mobile-friendly, fast and built to turn visitors into customers.',
    title: 'Website design.',
    accent: 'Built to bring in business.',
    intro: [
      'For most customers, your website is where they decide whether to call you.',
      'We design clean, fast, mobile-friendly websites that look like your brand, explain what you do and make it easy for people to get in touch.',
    ],
    image: { src: digitalCover, alt: 'Website design by Osprey Visuals' },
    identity: {
      eyebrow: 'Your online storefront',
      title: 'A website that works as hard as you do.',
      body: [
        'A slow, outdated or confusing website sends customers to your competitors. A clear, professional one earns their trust before you ever speak.',
        'We focus on what matters: showing your work, explaining your services and making the next step, a call, a quote or a visit, obvious.',
        'Your website will match the rest of your brand, from your trucks and signs to your business cards.',
      ],
    },
    services: {
      eyebrow: 'What we offer',
      title: 'Our website design services.',
      items: [
        { name: 'Custom Design', text: 'A website designed around your brand and your customers, not a generic template.' },
        { name: 'Mobile-Friendly', text: 'Pages that look great and work smoothly on phones, tablets and computers.' },
        { name: 'Quote & Contact Forms', text: 'Simple ways for customers to reach you or request a quote.' },
        { name: 'Search-Ready Pages', text: 'Clear structure, page titles and local information that help customers find you.' },
        { name: 'Portfolio & Galleries', text: 'Show off your best work with photo galleries that load quickly.', wide: true },
      ],
    },
    process: {
      steps: [
        { name: 'Plan.', text: 'We learn about your business, your customers and what your website needs to do.' },
        { name: 'Design.', text: 'We design your pages and share them for feedback.' },
        { name: 'Build.', text: 'We build your website and test it on phones and computers.' },
        { name: 'Launch.', text: 'Your website goes live, and we make sure everything works.' },
      ],
    },
    applications: {
      image: { src: brandingCover, alt: 'Brand materials carried onto a website' },
      title: 'Websites for local businesses.',
      body: [
        'Most small businesses don’t need a complicated website. They need one that’s clear, fast and trustworthy.',
        'We build websites sized to your business, with room to grow.',
      ],
      list: [
        'Service business websites',
        'Contractor and trade websites',
        'Restaurant and retail websites',
        'Portfolio and gallery websites',
        'Landing pages for promotions',
        'Website redesigns and refreshes',
      ],
      after: 'Every website is built to look professional and make it easy for customers to reach you.',
    },
    local: {
      image: { src: coastScene, alt: 'Southwest Florida coastline' },
      title: 'Website design in Southwest Florida.',
      body: [
        `Osprey Visuals designs websites for businesses throughout ${TOWNS}.`,
        'We work with contractors, home service companies, restaurants, retailers, salons, professional services and new businesses.',
        'If your website isn’t bringing in customers, we’ll help you build one that does.',
      ],
    },
    faq: {
      items: [
        { q: 'How much does a website cost?', a: 'It depends on how many pages you need and what features it includes. Contact us with your goals for a personalized quote.' },
        { q: 'Will my website work on phones?', a: 'Yes. Every website we design is built to work well on phones, tablets and computers.' },
        { q: 'Can you redesign my current website?', a: 'Yes. We can refresh or rebuild your existing website to look and work better.' },
        { q: 'Will my website show up on Google?', a: 'We build pages with clear structure, titles and local information that help search engines understand your business. Rankings also depend on factors like reviews, competition and time.' },
        { q: 'Can customers request a quote on my website?', a: 'Yes. We can add contact and quote request forms so leads come straight to you.' },
        { q: 'Can you help after launch?', a: 'Yes. We offer ongoing support for updates and changes after your website goes live.' },
      ],
    },
    cta: {
      title: 'Let’s build your website.',
      text: 'Tell us about your business and what you need your website to do. We’ll design one that brings in customers.',
    },
    related: ['Digital Branding', 'Social Media Graphics', 'Online Assets', 'Ongoing Support', 'Logo Design', 'Brand Identity'],
  }),
  page({
    slug: 'digital-branding',
    offering: 'Digital Branding',
    parent: 'digital',
    metaTitle: 'Digital Branding in Sarasota & Southwest Florida | Osprey Visuals',
    metaDescription:
      'Digital branding for small businesses in Sarasota, Manatee and Charlotte counties: consistent profiles, graphics and online presence that match your brand.',
    title: 'Digital branding.',
    accent: 'Look the same everywhere online.',
    intro: [
      'Customers find you on Google, social media, review sites and your website, often all in the same day.',
      'We make sure your brand looks consistent and professional everywhere it shows up online.',
    ],
    image: { src: digitalCover, alt: 'Digital branding by Osprey Visuals' },
    identity: {
      eyebrow: 'Online first impressions',
      title: 'Your brand, wherever they find you.',
      body: [
        'Mismatched logos, old photos and outdated profiles make a business look neglected online, even when the work is great.',
        'Digital branding brings everything into line: profile images, cover graphics, colors and messaging that match across every platform.',
        'When your online presence matches your trucks, signs and storefront, customers trust you faster.',
      ],
    },
    services: {
      eyebrow: 'What we offer',
      title: 'Our digital branding services.',
      items: [
        { name: 'Profile & Cover Graphics', text: 'Profile images and banners sized for each platform.' },
        { name: 'Social Media Templates', text: 'Branded templates that keep your posts consistent.' },
        { name: 'Email Signatures', text: 'Professional email signatures for you and your team.' },
        { name: 'Digital Brand Kit', text: 'Logos, colors and graphics prepared for screens and online use.' },
        { name: 'Profile Cleanup', text: 'Help updating outdated graphics across your online profiles so everything matches.', wide: true },
      ],
    },
    process: {
      steps: [
        { name: 'Review.', text: 'We look at where your business shows up online today.' },
        { name: 'Plan.', text: 'We identify what’s outdated, inconsistent or missing.' },
        { name: 'Design.', text: 'We create graphics and templates sized for each platform.' },
        { name: 'Deliver.', text: 'You receive organized files, ready to upload and use.' },
      ],
    },
    applications: {
      image: { src: brandingCover, alt: 'A brand applied across digital and print' },
      title: 'Everywhere your brand lives online.',
      body: [
        'Every platform has its own image sizes and quirks. We prepare graphics that fit each one properly.',
        'The result is a polished, consistent presence that looks the same wherever customers find you.',
      ],
      list: [
        'Google Business Profile',
        'Facebook and Instagram',
        'LinkedIn and TikTok',
        'Website and online directories',
        'Email signatures and newsletters',
        'Online ads and promotions',
      ],
      after: 'A consistent online brand helps customers recognize and trust your business.',
    },
    local: {
      image: { src: businessCover, alt: 'Local business branding' },
      title: 'Digital branding in Southwest Florida.',
      body: [
        `Osprey Visuals provides digital branding for businesses throughout ${TOWNS}.`,
        'We work with contractors, restaurants, retailers, salons, real estate professionals and new businesses building their online presence.',
        'If your online presence doesn’t match the quality of your work, we’ll help fix that.',
      ],
    },
    faq: {
      items: [
        { q: 'What is digital branding?', a: 'Digital branding is how your business looks online: profile images, cover graphics, social posts, email signatures and website visuals, all consistent with your brand.' },
        { q: 'How much does digital branding cost?', a: 'It depends on how many platforms and pieces you need. Contact us for a personalized quote.' },
        { q: 'Do I need a new logo first?', a: 'Not necessarily. We can work with your existing logo, or help you refresh it first.' },
        { q: 'Can you set up social media templates?', a: 'Yes. We create branded templates so your posts look consistent.' },
        { q: 'Will you post on my social media?', a: 'We focus on the design side. Ask us about ongoing support if you need regular graphics.' },
        { q: 'Can you match my trucks and signs?', a: 'Yes. Your digital branding will match the rest of your brand.' },
      ],
    },
    cta: {
      title: 'Look your best online.',
      text: 'Tell us where your business shows up online. We’ll make sure your brand looks consistent everywhere.',
    },
    related: ['Social Media Graphics', 'Website Design', 'Online Assets', 'Brand Identity', 'Brand Refresh', 'Logo Design'],
  }),
  page({
    slug: 'social-media-graphics',
    offering: 'Social Media Graphics',
    parent: 'digital',
    metaTitle: 'Social Media Graphics in Sarasota & Southwest Florida | Osprey Visuals',
    metaDescription:
      'Custom social media graphics, post templates, stories and ads for businesses in Sarasota, Manatee and Charlotte counties.',
    title: 'Social media graphics.',
    accent: 'Stop the scroll.',
    intro: [
      'On social media, you have about a second to catch someone’s attention.',
      'We design branded social media graphics, from posts and stories to ads and templates, that look professional and make people stop scrolling.',
    ],
    image: { src: digitalCover, alt: 'Social media graphics by Osprey Visuals' },
    identity: {
      eyebrow: 'Consistent and on-brand',
      title: 'Posts that look like you.',
      body: [
        'Random fonts, stretched photos and mismatched colors make a business look disorganized online.',
        'Branded graphics make your feed look intentional, so customers recognize your posts before they read your name.',
        'We design graphics and templates that are easy to reuse, so staying consistent doesn’t take extra work.',
      ],
    },
    services: {
      eyebrow: 'What we offer',
      title: 'Our social media graphics services.',
      items: [
        { name: 'Post Graphics', text: 'Custom graphics for announcements, promotions, tips and project highlights.' },
        { name: 'Stories & Reels Covers', text: 'Vertical graphics and covers sized for stories and short video.' },
        { name: 'Ad Graphics', text: 'Eye-catching graphics designed for paid social ads.' },
        { name: 'Reusable Templates', text: 'Branded templates you can update yourself.' },
        { name: 'Profile & Highlight Covers', text: 'Profile images, banners and highlight icons that tie your page together.', wide: true },
      ],
    },
    process: {
      steps: [
        { name: 'Discuss.', text: 'We talk about your platforms, your audience and what you post.' },
        { name: 'Design.', text: 'We create graphics and templates in your brand style.' },
        { name: 'Review.', text: 'You review and request any changes.' },
        { name: 'Deliver.', text: 'You get files sized for each platform, ready to post.' },
      ],
    },
    applications: {
      image: { src: printCover, alt: 'Graphics for social and print' },
      title: 'Graphics for every post.',
      body: [
        'Different posts call for different designs. We create a set of graphics that cover what you post most often.',
        'Everything is sized correctly for each platform, so nothing gets cropped or stretched.',
      ],
      list: [
        'Before-and-after project posts',
        'Promotions, sales and specials',
        'Event and grand opening announcements',
        'Hiring posts',
        'Customer reviews and testimonials',
        'Holiday and seasonal posts',
      ],
      after: 'Consistent graphics make your page look professional and easy to recognize.',
    },
    local: {
      image: { src: heroScene, alt: 'Southwest Florida scene' },
      title: 'Social media graphics in Southwest Florida.',
      body: [
        `Osprey Visuals designs social media graphics for businesses throughout ${TOWNS}.`,
        'We work with restaurants, retailers, salons, contractors, real estate professionals, nonprofits and event organizers.',
        'If your social media doesn’t match your brand, we’ll help it look the part.',
      ],
    },
    faq: {
      items: [
        { q: 'How much do social media graphics cost?', a: 'It depends on how many graphics or templates you need. Contact us for a personalized quote.' },
        { q: 'Which platforms do you design for?', a: 'We design for the major platforms, including Facebook, Instagram, LinkedIn and TikTok, sized correctly for each.' },
        { q: 'Can I edit the templates myself?', a: 'Yes. We can create templates you can update with new photos and text.' },
        { q: 'Do you design graphics for ads?', a: 'Yes. We design graphics for paid social ads.' },
        { q: 'Do you post for me?', a: 'We focus on design. Ask us about ongoing support if you need graphics on a regular schedule.' },
        { q: 'Can you use my own photos?', a: 'Yes. Your real project photos often make the best posts, and we can design around them.' },
      ],
    },
    cta: {
      title: 'Make your feed stand out.',
      text: 'Tell us where you post and what you share. We’ll design graphics that look great and get noticed.',
    },
    related: ['Digital Branding', 'Online Assets', 'Website Design', 'Ongoing Support', 'Marketing Materials', 'Brand Identity'],
  }),
  page({
    slug: 'online-assets',
    offering: 'Online Assets',
    parent: 'digital',
    metaTitle: 'Online Graphics & Digital Assets in Sarasota | Osprey Visuals',
    metaDescription:
      'Web banners, email graphics, digital ads, icons and online brand assets for businesses in Sarasota, Manatee and Charlotte counties.',
    title: 'Online assets.',
    accent: 'Everything your brand needs on screen.',
    intro: [
      'Your business needs more online graphics than most people realize.',
      'We create the digital assets that keep your brand looking sharp online: web banners, email graphics, digital ads, icons and properly prepared logo files.',
    ],
    image: { src: digitalCover, alt: 'Online assets by Osprey Visuals' },
    identity: {
      eyebrow: 'Ready to use',
      title: 'The right file for every place.',
      body: [
        'Blurry logos and badly sized images make a business look careless online. The fix is simple: the right graphic, in the right size and format.',
        'We prepare online assets that are sharp on every screen and ready to drop into your website, emails, ads and listings.',
        'Everything stays consistent with your brand, so it all looks like it came from the same company.',
      ],
    },
    services: {
      eyebrow: 'What we offer',
      title: 'Our online asset services.',
      items: [
        { name: 'Web Banners & Headers', text: 'Graphics for your website’s pages, promotions and announcements.' },
        { name: 'Digital Ads', text: 'Ad graphics sized for online advertising platforms.' },
        { name: 'Email Graphics', text: 'Headers, signatures and newsletter graphics.' },
        { name: 'Icons & Illustrations', text: 'Custom icons and small graphics that match your brand.' },
        { name: 'Logo Files for Screens', text: 'Your logo prepared in the sizes and formats online platforms need.', wide: true },
      ],
    },
    process: {
      steps: [
        { name: 'List.', text: 'We figure out which graphics you need and where they’ll be used.' },
        { name: 'Design.', text: 'We create each asset in your brand style.' },
        { name: 'Size.', text: 'Every graphic is exported in the right size and format.' },
        { name: 'Deliver.', text: 'You receive organized files, clearly named and ready to use.' },
      ],
    },
    applications: {
      image: { src: brandingCover, alt: 'Brand assets for digital use' },
      title: 'Assets for every screen.',
      body: [
        'From your website to your email inbox, every screen your customers see is a chance to reinforce your brand.',
        'We create a library of graphics you can use again and again.',
      ],
      list: [
        'Website banners and page headers',
        'Online directory and listing images',
        'Email newsletters and signatures',
        'Display and social ads',
        'Favicons and app icons',
        'Presentation and document graphics',
      ],
      after: 'Organized, ready-to-use files save you time every time you need a graphic.',
    },
    local: {
      image: { src: businessCover, alt: 'Local business' },
      title: 'Online assets in Southwest Florida.',
      body: [
        `Osprey Visuals creates online graphics and digital assets for businesses throughout ${TOWNS}.`,
        'We work with service businesses, retailers, restaurants, real estate professionals, nonprofits and growing companies.',
        'Whatever you need on screen, we’ll make sure it looks professional.',
      ],
    },
    faq: {
      items: [
        { q: 'What are online assets?', a: 'Online assets are the digital graphics your business uses: web banners, ads, email graphics, icons, social images and logo files prepared for screens.' },
        { q: 'How much do online assets cost?', a: 'It depends on how many assets you need. Contact us for a personalized quote.' },
        { q: 'What file formats will I get?', a: 'We provide the formats each use needs, typically including PNG, JPG and SVG where appropriate.' },
        { q: 'My logo looks blurry online. Can you fix it?', a: 'Yes. We can prepare sharp versions of your logo, or rebuild it as clean vector artwork if needed.' },
        { q: 'Can you design ads for Google or Facebook?', a: 'Yes. We design ad graphics sized for those platforms.' },
        { q: 'Can I get a full set at once?', a: 'Yes. We can create a complete library of online assets in one project.' },
      ],
    },
    cta: {
      title: 'Get the graphics you need.',
      text: 'Tell us where your brand shows up online. We’ll create the assets to make it look sharp everywhere.',
    },
    related: ['Digital Branding', 'Social Media Graphics', 'Website Design', 'Ongoing Support', 'Logo Design', 'Custom Design'],
  }),
  page({
    slug: 'ongoing-support',
    offering: 'Ongoing Support',
    parent: 'digital',
    metaTitle: 'Ongoing Design & Website Support in Sarasota | Osprey Visuals',
    metaDescription:
      'Ongoing design support, website updates and regular graphics for businesses in Sarasota, Manatee and Charlotte counties.',
    title: 'Ongoing support.',
    accent: 'A design partner when you need one.',
    intro: [
      'Your brand doesn’t stop needing attention after launch.',
      'We provide ongoing design and website support, so you have someone to call for updates, new graphics and changes as your business grows.',
    ],
    image: { src: digitalCover, alt: 'Ongoing design support by Osprey Visuals' },
    identity: {
      eyebrow: 'Here after launch',
      title: 'One less thing to manage.',
      body: [
        'New promotions, updated hours, a new service, a new hire: small changes come up all the time, and they’re easy to put off.',
        'Ongoing support means you have a reliable partner who already knows your brand and can handle those changes quickly.',
        'Everything stays consistent, because the same team is working on it.',
      ],
    },
    services: {
      eyebrow: 'What we offer',
      title: 'Our ongoing support services.',
      items: [
        { name: 'Website Updates', text: 'Text, photo, page and contact updates to keep your website current.' },
        { name: 'Regular Graphics', text: 'Social, email and promotional graphics when you need them.' },
        { name: 'Seasonal Campaigns', text: 'Graphics and materials for holidays, sales and events.' },
        { name: 'Print Reorders & Updates', text: 'Updates to business cards, flyers and signs as details change.' },
        { name: 'Brand Consistency', text: 'One team that knows your brand and keeps everything looking the same.', wide: true },
      ],
    },
    process: {
      steps: [
        { name: 'Connect.', text: 'We talk about what kind of support you need and how often.' },
        { name: 'Plan.', text: 'We set up a simple way for you to send requests.' },
        { name: 'Update.', text: 'We handle your updates and new graphics as they come up.' },
        { name: 'Review.', text: 'We check in to keep your brand and website on track.' },
      ],
    },
    applications: {
      image: { src: printCover, alt: 'Ongoing print and digital updates' },
      title: 'Support for everything you use.',
      body: [
        'Ongoing support can cover your website, your social media graphics, your print materials or all of them.',
        'You get help when you need it without hiring a full-time designer.',
      ],
      list: [
        'Website text and photo updates',
        'New pages and promotions',
        'Monthly or seasonal social graphics',
        'Updated flyers, menus and cards',
        'Event and campaign materials',
        'Quick design fixes and changes',
      ],
      after: 'Your brand stays fresh and consistent without taking up your time.',
    },
    local: {
      image: { src: coastScene, alt: 'Southwest Florida coast' },
      title: 'Ongoing design support in Southwest Florida.',
      body: [
        `Osprey Visuals provides ongoing design and website support for businesses throughout ${TOWNS}.`,
        'We work with service businesses, restaurants, retailers, real estate professionals and nonprofits who want a reliable design partner.',
        'When something needs to change, you’ll know who to call.',
      ],
    },
    faq: {
      items: [
        { q: 'What does ongoing support include?', a: 'It can include website updates, regular graphics, print updates and seasonal campaigns, depending on what your business needs.' },
        { q: 'How much does ongoing support cost?', a: 'It depends on how much help you need and how often. Contact us to talk through options.' },
        { q: 'Do I have to sign a long contract?', a: 'Terms are discussed up front so you know exactly what to expect. Ask us about options that fit your needs.' },
        { q: 'Can you update a website you didn’t build?', a: 'Often, yes. It depends on how the website was built. Tell us about it and we’ll let you know.' },
        { q: 'How fast are updates done?', a: 'Turnaround depends on the size of the request. We’ll set clear expectations when we start working together.' },
        { q: 'Can I just call when I need something?', a: 'Yes. Support can be as-needed or on a regular schedule.' },
      ],
    },
    cta: {
      title: 'Have a design partner on call.',
      text: 'Tell us what you need help with. We’ll set up support that keeps your brand current without the hassle.',
    },
    related: ['Website Design', 'Social Media Graphics', 'Digital Branding', 'Online Assets', 'Marketing Materials', 'Custom Business Packages'],
  }),
];
