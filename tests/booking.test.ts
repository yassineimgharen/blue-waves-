import assert from 'node:assert/strict';
import test from 'node:test';
import { ACCOMMODATIONS, SURF_ADDONS } from '../src/data/accommodations';
import { emptyBooking, bookingQuote, bookingError, addNights, stayNights, roomPrice, selectExperience } from '../src/lib/booking';
import { reservationPayload } from '../src/lib/reservation';

const room = { ...ACCOMMODATIONS[0], pricePerNight: 120, maxGuests: 2 };
const draft = { ...emptyBooking, mealPlan: undefined, roomId: room.id, checkIn: '2027-03-27', checkOut: '2027-03-30' };

test('stay-only quote uses the shared room rate and adds no surf fee', () => {
  assert.deepEqual(bookingQuote(draft, room), { nights: 3, accommodation: 360, surf: 0, total: 360 });
  assert.equal(bookingError(draft, room, '2027-01-01'), null);
  assert.equal(roomPrice(room, 'fr'), '120 €');
});
test('unknown room, offer and surf prices stay unpriced rather than becoming zero', () => {
  assert.equal(bookingQuote(draft, { ...room, pricePerNight: null }).total, null);
  assert.equal(bookingQuote({ ...draft, offerNights: 3 }, room).total, null);
  for (const addon of SURF_ADDONS.filter(item => item.id !== 'none')) {
    const quote = bookingQuote({ ...draft, surfAddon: addon.id }, room);
    assert.equal(quote.surf, null);
    assert.equal(quote.total, null);
    assert.equal(quote.accommodation, 360);
  }
});
test('date math rejects invalid dates and remains correct across daylight-saving boundaries', () => {
  assert.equal(stayNights('2027-03-27', '2027-03-30'), 3);
  assert.equal(stayNights('2027-02-30', '2027-03-03'), 0);
  assert.equal(stayNights('2027-03-30', '2027-03-27'), 0);
  assert.equal(stayNights('', ''), 0);
  assert.equal(addNights('2027-12-30', 4), '2028-01-03');
});
test('guest capacity, room selection, past dates and offer duration are validated', () => {
  assert.ok(bookingError({ ...draft, adults: 3 }, room, '2027-01-01'));
  assert.ok(bookingError({ ...draft, adults: NaN }, room, '2027-01-01'));
  assert.ok(bookingError(draft, undefined, '2027-01-01'));
  assert.ok(bookingError(draft, room, '2027-04-01'));
  assert.ok(bookingError({ ...draft, offerNights: 7 }, room, '2027-01-01'));
});
test('reservation payload preserves selected room, guests, optional surf and unpriced offer', () => {
  const payload = reservationPayload({ ...draft, surfAddon: 'lesson', offerNights: 3, firstName: 'Guest' }, room);
  assert.equal(payload.room_id, room.id);
  assert.equal(payload.room_total, 'EUR 360');
  assert.equal(payload.surf_package, 'Surf Lesson');
  assert.equal(payload.grand_total, 'To be confirmed');
  assert.equal(payload.deposit, 'To be confirmed');
  assert.match(payload.special_requests, /3 nights/);
});

test('published CMS offers retain their actual prices, restrictions and identity', () => {
  const offer = { id: 'winter-offer', title: 'Winter escape', nights: 3, price: 300, currency: 'MAD', published: true, roomIds: [room.id], description: 'Three nights', inclusions: 'Accommodation only', image: '' };
  const selected = { ...draft, offerNights: 3, offerId: offer.id };
  assert.equal(bookingQuote(selected, room, offer).total, 300);
  assert.equal(bookingQuote({ ...selected, surfAddon: 'lesson' }, room, offer).total, null);
  assert.equal(bookingError(selected, room, '2027-01-01', offer), null);
  assert.ok(bookingError(selected, room, '2027-01-01'));
  assert.ok(bookingError(selected, room, '2027-01-01', { ...offer, published: false }));
  assert.ok(bookingError(selected, room, '2027-01-01', { ...offer, roomIds: ['other-room'] }));
  assert.ok(bookingError(selected, room, '2027-01-01', { ...offer, nights: 4 }));
  const payload = reservationPayload(selected, room, offer);
  assert.equal(payload.grand_total, 'MAD 300');
  assert.match(payload.offer, /Winter escape/);
  assert.equal(roomPrice({ ...room, pricePerNight: 125.5 }, 'en'), '€125.5');
});

test('seasonal per-person plans and extras require a confirmed quote, never the old room-night total', () => {
  const request = { ...draft, mealPlan: 'full-board' as const, surfAddon: 'pack' as const, extras: ['airport', 'meal'] };
  assert.equal(bookingQuote(request, room).accommodation, null);
  assert.equal(bookingQuote(request, room).total, null);
  const payload = reservationPayload(request, room);
  assert.match(payload.meal_plan, /510 MAD.*560 MAD/);
  assert.match(payload.surf_package, /400 MAD.*Duration/);
  assert.match(payload.extras, /600 MAD/);
  assert.equal(payload.extras_total, 'To be confirmed');
  assert.match(payload.special_requests, /Full Board/);
  assert.match(payload.special_requests, /Airport transfer/);
  assert.equal(reservationPayload(request, room, undefined, { '400 MAD / person': { en: '450 MAD / person', fr: '', ar: '' } }).surf_package.includes('450 MAD'), true);
});

test('group requests allow room allocation by the lodge; individual requests still enforce capacity', () => {
  const group = { ...draft, mealPlan: 'room-only' as const, adults: 12, groupBooking: true };
  assert.equal(bookingError(group, room, '2027-01-01'), null);
  assert.match(bookingError({ ...group, groupBooking: false }, room, '2027-01-01')!, /capacity/);
  assert.equal(bookingQuote(group, room).total, null);
  assert.equal(reservationPayload(group, room).rooms, 'Group allocation to be confirmed');
});

test('experience requests preserve stay choices, keep yoga optional and include it in the reservation payload', () => {
  const selected = { ...draft, extras: ['airport'], offerId: 'stay-surf-3', offerNights: 3 };
  assert.deepEqual(selectExperience(selected, 'surf'), { ...selected, surfAddon: 'pack' });
  const yoga = selectExperience(selected, 'yoga');
  assert.equal(yoga.surfAddon, 'none');
  assert.equal(yoga.checkIn, selected.checkIn);
  assert.equal(yoga.checkOut, selected.checkOut);
  assert.equal(yoga.roomId, selected.roomId);
  assert.equal(yoga.offerId, selected.offerId);
  assert.deepEqual(selectExperience(yoga, 'yoga').extras, ['airport', 'yoga']);
  assert.equal(bookingQuote(yoga, room).total, null);
  const payload = reservationPayload(yoga, room);
  assert.match(payload.extras, /Yoga session — Price on request/);
  assert.match(payload.special_requests, /Yoga session/);
  assert.equal(payload.grand_total, 'To be confirmed');
  assert.deepEqual(emptyBooking.extras, []);
});
