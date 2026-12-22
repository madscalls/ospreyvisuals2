/*
  Google reviews badge (homepage trust row). It stays hidden until `rating` and `count` hold the real
  numbers from Osprey's Google Business Profile. Never put made-up numbers here.
  `url`: the profile's reviews link (or ospreyvisuals.com/review once that redirect exists). Optional.
*/
export const GOOGLE_REVIEWS = {
  rating: null, // e.g. 5.0
  count: null, // e.g. 12
  url: '',
};

export const showGoogleReviews = (r = GOOGLE_REVIEWS) => Number(r.rating) > 0 && Number(r.count) > 0;
