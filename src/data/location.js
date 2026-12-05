// Sri Padmavati Restaurant location
// Share link: https://maps.app.goo.gl/LUMn7Kbg3uw9etDM8
// Resolves to place 0x3bacc100efea1cff:0xbe22968845f52780 at 12.231158, 79.0797367
export const GOOGLE_MAPS_URL = 'https://maps.app.goo.gl/LUMn7Kbg3uw9etDM8';

export const RESTAURANT_LOCATION = {
  name: 'Sri Padmavati Restaurant',
  latitude: 12.231158,
  longitude: 79.0797367,
};

const coordinates = `${RESTAURANT_LOCATION.latitude},${RESTAURANT_LOCATION.longitude}`;

// Opens the exact Google Maps location for Sri Padmavati Restaurant.
export const MAP_DIRECTIONS_URL = GOOGLE_MAPS_URL;

// Shows the exact Sri Padmavati Restaurant Google Maps place pin & address in the embedded map
// (maps.app.goo.gl sets X-Frame-Options: SAMEORIGIN so the short link cannot be framed directly).
export const MAP_EMBED_URL =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3899.2526386667!2d79.0797367!3d12.231158!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bacc100efea1cff%3A0xbe22968845f52780!2sSri%20Padmavati%20Restaurant!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin';

// Google Maps place page — used for live Google reviews (read & write).
export const GOOGLE_PLACE_URL = GOOGLE_MAPS_URL;
