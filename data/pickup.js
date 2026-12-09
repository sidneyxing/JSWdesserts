export const pickupConfig = { days: 8, closedOffsets: [2, 5], slots: [
  { id: 'morning', label: '10:00 - 12:00 WIB', status: 'Available' },
  { id: 'afternoon', label: '13:00 - 15:00 WIB', status: 'Available' },
  { id: 'evening', label: '16:00 - 18:00 WIB', status: 'Limited' }
], fullEveningOffsets: [1, 4, 7] };
export function jakartaDate(now = new Date()) {
  const parts = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Jakarta', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(now);
  const get = type => parts.find(part => part.type === type).value;
  return `${get('year')}-${get('month')}-${get('day')}`;
}
export function getPickupDates(now = new Date()) {
  const start = new Date(jakartaDate(now) + 'T12:00:00Z');
  return Array.from({ length: pickupConfig.days }, (_, offset) => {
    const date = new Date(start); date.setUTCDate(start.getUTCDate() + offset);
    const closed = pickupConfig.closedOffsets.includes(offset);
    return { id: date.toISOString().slice(0, 10), day: new Intl.DateTimeFormat('id-ID', { weekday: 'short', timeZone: 'UTC' }).format(date), number: date.getUTCDate(), month: new Intl.DateTimeFormat('id-ID', { month: 'short', timeZone: 'UTC' }).format(date), status: closed ? 'Closed' : 'Open', slots: closed ? [] : pickupConfig.slots.map(s => ({ ...s, status: s.id === 'evening' && pickupConfig.fullEveningOffsets.includes(offset) ? 'Full' : s.status })) };
  });
}
