import { STAY_PLANS, STAY_EXTRAS } from '../data/stayRates';
import { getTranslator } from '../i18n/translations';
import type { SiteData } from '../cms/types';
import type { ManagedOffer } from '../cms/types';
import type { BookingDraft, RoomItem } from '../types';
import { SURF_ADDONS } from '../data/accommodations';
import { bookingQuote } from './booking';

export function reservationPayload(draft: BookingDraft, room: RoomItem, selectedOffer?: ManagedOffer, content: SiteData['content'] = {}) {
  const t = getTranslator('en', content);
  const plan = STAY_PLANS.find(item => item.id === draft.mealPlan);
  const planText = plan ? `${t(plan.label)} — ${t(plan.low)} low season / ${t(plan.high)} high surf season (Oct–Apr), per person/night; final quote to be confirmed` : 'None';
  const extras = STAY_EXTRAS.filter(extra => draft.extras?.includes(extra.id)).map(extra => `${t(extra.label)} — ${t(extra.price)} — ${t(extra.note)}`).join('; ') || 'None';
  const surfPack = draft.surfAddon === 'pack' ? `${t(STAY_EXTRAS[2].label)} — ${t(STAY_EXTRAS[2].price)} — ${t(STAY_EXTRAS[2].note)}` : SURF_ADDONS.find(addon => addon.id === draft.surfAddon)!.label;
  const quote = bookingQuote(draft, room, selectedOffer);
  const amount = (value: number | null) => value === null ? 'To be confirmed' : `${selectedOffer?.currency ?? room.currency} ${value}`;
  const offer = selectedOffer ? `${selectedOffer.title} — ${selectedOffer.nights} nights — ${selectedOffer.description} — ${selectedOffer.inclusions} — ${amount(selectedOffer.price)}` : draft.offerNights ? `${draft.offerNights} nights + optional surf — price and inclusions to be confirmed` : 'None';
  return {
    guest_name: `${draft.firstName} ${draft.lastName}`.trim(), guest_email: draft.email,
    guest_phone: draft.phone, country: draft.country, check_in: draft.checkIn, check_out: draft.checkOut,
    nights: quote.nights, adults: draft.adults, children: draft.children, rooms: draft.groupBooking ? 'Group allocation to be confirmed' : 1,
    room_id: room.id, room_name: room.name, room_total: amount(quote.accommodation),
    surf_package: surfPack, meal_plan: planText,
    surf_cost: amount(quote.surf), guest1_surf: 'Not assigned', guest2_surf: 'Not assigned',
    extras, extras_total: amount(draft.extras?.length ? null : 0), grand_total: amount(quote.total),
    deposit: 'To be confirmed', flight_eta: 'Not provided', offer,
    special_requests: `${draft.specialRequests || 'None'}\nStay offer: ${offer}\nPackage: ${planText}\nExtras: ${extras}\nSurf: ${surfPack}\nGroup booking: ${draft.groupBooking ? 'Yes — room allocation to be confirmed' : 'No'}`,
  };
}
