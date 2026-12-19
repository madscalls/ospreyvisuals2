/*
  Products in the Mockup Studio (/design). Plain data, also read by the Cloudflare functions
  (functions/api/mockups.js) to check what a customer sends.

  Each product has "views": the flat panels the customer designs on. The 3D preview projects each
  panel onto the model from that direction (src/studio/engine/projection.js), so any model works,
  whether it's built in code or a .glb file.

  To use a real 3D model instead of the built-in one, put the .glb in public/models/ and set
  `model: { url: '/models/your-van.glb', rotateY: 0, length: 5.98 }` on the product (see
  docs/mockup-studio.md). Leave `model` out to use the built-in shape.

  `size` is the real size in inches (length or width × height), shown in the editor and the email.
*/

export const MOCKUP_PRODUCTS = [
  {
    id: 'yard-sign',
    label: 'Yard sign',
    blurb: '24" × 18" corrugated sign on an H-stake',
    builder: 'yardSign',
    size: { w: 24, h: 18 },
    views: [
      { id: 'front', label: 'Front' },
      { id: 'back', label: 'Back' },
    ],
    paint: false,
    defaultBackground: '#ffffff',
  },
  {
    id: 'sticker',
    label: 'Sticker',
    blurb: 'Vinyl sticker, pick a shape and size',
    builder: 'sticker',
    shapes: [
      { id: 'square', label: 'Square' },
      { id: 'rounded', label: 'Rounded' },
      { id: 'circle', label: 'Circle' },
      { id: 'oval', label: 'Oval' },
      { id: 'wide', label: 'Wide (bumper)' },
    ],
    sizes: [2, 3, 4, 5, 6, 8], // inches across the longest side
    views: [{ id: 'front', label: 'Sticker' }],
    paint: false,
    defaultBackground: '#ffffff',
  },
  {
    id: 'van',
    label: 'Transit van',
    blurb: 'High-roof cargo van (Ford Transit size)',
    builder: 'van', // fallback if the model file can't load
    // Made in Blender for Osprey Visuals (tools/models/transit.py): Transit high-roof, real size
    model: { url: '/models/transit.glb', rotateY: 0, length: 5.98 },
    size: { l: 235, h: 109 },
    views: [
      { id: 'left', label: 'Driver side' },
      { id: 'right', label: 'Passenger side' },
      { id: 'back', label: 'Back' },
      { id: 'front', label: 'Front' },
      { id: 'top', label: 'Roof & hood' },
    ],
    paint: true,
    defaultPaint: '#f2f2f0',
  },
  {
    id: 'pickup',
    label: 'Pickup truck',
    blurb: 'Full-size crew cab (F-150 size)',
    builder: 'pickup',
    size: { l: 232, h: 77 },
    views: [
      { id: 'left', label: 'Driver side' },
      { id: 'right', label: 'Passenger side' },
      { id: 'back', label: 'Tailgate' },
      { id: 'front', label: 'Front' },
      { id: 'top', label: 'Roof & hood' },
    ],
    paint: true,
    defaultPaint: '#1d2733',
  },
];

export const findMockupProduct = (id) => MOCKUP_PRODUCTS.find((p) => p.id === id) || null;

// Limits, shared by the editor and the server
export const MOCKUP_LIMITS = {
  maxImages: 10, // customer's own pictures
  maxImageBytes: 25 * 1024 * 1024, // all of them together
  maxNote: 2000,
  maxShots: 4, // 3D snapshots sent with the mockup
};
