# Mockup Studio (/design)

Customers put their own pictures and text on a **yard sign, sticker, Transit van or pickup**, see it in
3D, and send it to the team. It's in the admin under **Mockups**, and Nick gets an email.

## How it works

- **Editor** (`src/studio/`): each product has flat "sides" (driver side, back, roof…). Customers
  upload up to 10 pictures (PNG/JPG/WebP/SVG, 25 MB total), add text, stripes and circles, then move,
  resize, rotate, flip, fade, layer, lock, "remove white background", undo/redo and copy one side to
  the other.
- **3D** (`src/studio/engine/`): three.js. Each side is *projected* onto the model from its direction,
  like a print proof, so the same code works for the built-in models and for real `.glb` files. Parts
  marked as glass, wheels, lights or trim never get graphics. The editor's backdrop for each side is a
  straight-on render of the model, so customers see the windows and wheels they're working around.
- **Send** (`src/studio/ReviewPanel.jsx` → `src/services/mockups.js`): 3D full screen + a short form
  (name, email, phone, business, note). Uploads to `POST /api/mockups` (Turnstile + Origin check,
  every file checked by its contents), then emails Nick via Web3Forms with a link to
  `/admin#mockup=<id>`.
- **Admin → Mockups** (`src/admin/MockupsTab.jsx`): list, status (New → Looking at it → Needs changes →
  Approved → Done), the customer's note, team notes **pinned to spots on the 3D model** (or general),
  a job summary, the 3D snapshots, each side as a full-size PNG, and the customer's original files.
  Delete asks twice and is in the audit log.
- Storage: R2 `mockups/<day>/<id>/…`, D1 table `mockups` (see `db/schema.sql`).
- three.js only loads on /design and when an admin opens a mockup; the rest of the site is unchanged.

## Before it goes live

1. **D1 migration** (Cloudflare dashboard → D1 → ospreyvisuals → Console). Run the
   `CREATE TABLE IF NOT EXISTS mockups (…)` statement and then the `CREATE INDEX IF NOT EXISTS mockups_created …`
   statement from `db/schema.sql`, one at a time. Do this **before** pushing.
2. Nothing else is new: it uses the existing `MEDIA` bucket, `DB`, `TURNSTILE_SECRET`, the Turnstile site
   key and the Web3Forms key. Access already covers `/api/admin/*`.
3. Optional: an R2 lifecycle rule for `mockups/` (like the 180 days on `quotes/`). There's none yet, so
   mockups are kept until someone deletes them.
4. Link to it from the site. Not linked yet, because the nav and pages are signed off. Options: the Shop's
   "Custom" option (the roadmap's custom-design tool), a "Design your own" button on Services or
   Contact, or a nav item.

## Our own models (Blender)

`public/models/transit.glb` (1.3 MB) is made by `tools/models/transit.py`, a Blender script that builds the
van at real size: lofted body with the shoulder crease and roof tumblehome, high-roof cap, arches, glass,
swept headlights, grille, tail lights, seams, mirrors, bumpers, tyres and steel wheels. To rebuild it:
`pip install bpy scipy` (Python 3.13 for Blender 5.3) then `python tools/models/transit.py public/models/transit.glb`.
Change the numbers at the top (profile points, axles, widths) to reshape it.

## Swapping in a real 3D model

The built-in van and pickup are drawn in code (`src/studio/engine/models.js`). To use a real model:

1. Get a `.glb` with a licence that allows commercial use (CC0 is easiest). Keep it small: under ~3 MB.
   Compress it with `npx @gltf-transform/cli optimize in.glb out.glb --texture-compress webp` if it's big.
2. Put it in `public/models/`, e.g. `public/models/transit.glb`.
3. In `src/data/mockupProducts.js`, add to the product:
   ```js
   model: { url: '/models/transit.glb', rotateY: 0, length: 5.98 },
   ```
   - `rotateY`: degrees to turn it so the **front points +x** (try 90, -90 or 180 if it faces the wrong way).
   - `length`: real length in metres (Transit high-roof ≈ 5.98, F-150 crew cab ≈ 5.89).
   - Optional: `paintMaterial: 'Body'` (the material that takes the paint colour),
     `glass: 'window|glass'`, `noWrap: 'wheel|tire|light|chrome'` (regexes, matched against part and
     material names).
4. Check each side's template in the studio. If graphics land on the wrong parts, adjust `noWrap`/`glass`.
   If the file fails to load, the studio falls back to the built-in shape (and logs a warning).

## Adding a product

Add an entry to `MOCKUP_PRODUCTS` (views + either `model.url` or a new builder in `models.js`). Flat
products (signs, banners, magnets) face +z with views `front`/`back`; vehicles face +x with views
`left`/`right`/`back`/`front`/`top`.

## Later: yard signs straight to the supplier

The admin already has each side as a full-size PNG at the sign's real proportions (24" × 18"). Next steps
when ready: an "Approve & order" button on approved yard-sign mockups that sends those files (and
quantity) to the sign supplier's upload or API.

## Testing

- `npm run test:mockups` (fake R2 + an in-memory SQLite standing in for D1; needs Node 22.5+).
- `npm run dev` → http://localhost:5173/design (sending pretends to work without keys).
- `npm run dev:admin` → Mockups tab has a sample van mockup.
