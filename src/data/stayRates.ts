// Displayed rates are per person, not per room. Unconfirmed extras are requests.
export const STAY_PLANS = [
  { id: 'room-only', label: 'Room Only', low: '210 MAD', high: '260 MAD', includes: 'Accommodation only' },
  { id: 'breakfast', label: 'Bed & Breakfast', low: '250 MAD', high: '300 MAD', includes: 'Accommodation + Breakfast' },
  { id: 'full-board', label: 'Full Board', low: '510 MAD', high: '560 MAD', includes: 'Accommodation + Breakfast + Lunch + Dinner with dessert' },
] as const;
export const STAY_EXTRAS = [
  { id: 'breakfast', label: 'Extra breakfast', price: '+40 MAD / person / day', note: 'For Room Only bookings.' },
  { id: 'meal', label: 'Restaurant meal', price: '130 MAD / person / meal', note: 'Lunch or dinner with dessert.' },
  { id: 'surf-pack', label: 'Surf Pack & Local Spots Transport', price: '400 MAD / person', note: 'Board, wetsuit, coach and transport included. Duration and number of sessions to be confirmed.' },
  { id: 'airport', label: 'Airport transfer', price: '600 MAD / round trip', note: 'Arrival and departure. Airport, vehicle capacity and pricing basis to be confirmed.' },
  { id: 'yoga', label: 'Yoga session', price: 'Price on request', note: 'Session format, duration, equipment and availability to be confirmed.' },
] as const;
export const ACCOMMODATION_OVERVIEW = [
  '5 Standard Rooms: 2 twin beds or 1 double bed — up to 2 guests.',
  '4 Balcony Rooms: 1 double bed and a private balcony — up to 2 guests.',
  '1 Apartment: 2 bedrooms, 2 living rooms, 1 double bed and 2 twin beds — up to 4 guests.',
];
export const RATE_NOTICE = 'Indicative rates per person per night. Room-category supplements, single occupancy, child rates, taxes and booking conditions will be confirmed by the lodge.';
