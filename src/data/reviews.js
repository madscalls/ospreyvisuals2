/*
  Google reviews badge (homepage trust row). It stays hidden until `rating` and `count` hold the real
  numbers from Osprey's Google Business Profile. Never put made-up numbers here.
  `url`: where the badge links (the reviews on Google). ospreyvisuals.com/review (public/_redirects) opens the
  "write a review" form instead; that's the address the invoice QR code uses.
*/
export const GOOGLE_REVIEWS = {
  // Checked on Google 2026-12-22. Update when new reviews come in.
  rating: 5.0,
  count: 5,
  // The listing's reviews on Google Maps (place ID of the 5-review "Osprey Visuals" profile)
  url: 'https://www.google.com/maps/place/?q=place_id:ChIJ43HJEjtdoaARSS1wwsqI1wo',
};

export const showGoogleReviews = (r = GOOGLE_REVIEWS) => Number(r.rating) > 0 && Number(r.count) > 0;
