import { products } from '../../data/products.js';
import { stampConfig } from '../../data/loyalty.js';
export const STORAGE_KEY = 'jsw-desserts.mock.v1';
export const rupiah = value => 'Rp ' + new Intl.NumberFormat('id-ID').format(value);
export const formatDate = id => id ? new Intl.DateTimeFormat('id-ID', { dateStyle: 'full', timeZone: 'UTC' }).format(new Date(id + 'T12:00:00Z')) : 'Belum dipilih';
export function normalizePhone(value) {
  const raw = String(value ?? '').trim();
  if (!/^[+\d\s()-]+$/.test(raw)) return '';
  let digits = raw.replace(/\D/g, '');
  if (digits.startsWith('0')) digits = '62' + digits.slice(1);
  else if (digits.startsWith('8')) digits = '62' + digits;
  return /^628\d{8,11}$/.test(digits) ? digits : '';
}
export function defaultData() { return { ledger: { ...stampConfig.seed }, orders: [], cart: [], schedule: { date: '', slot: '' }, customer: { name: '', phone: '' } }; }
export function loadData(storage) {
  try { const raw = JSON.parse(storage.getItem(STORAGE_KEY)); if (raw && Array.isArray(raw.orders) && Array.isArray(raw.cart) && raw.ledger && raw.schedule && raw.customer) return { ...defaultData(), ...raw }; } catch { /* Storage unavailable or corrupted: start with mock seeds. */ }
  return defaultData();
}
export function saveData(storage, data) { storage.setItem(STORAGE_KEY, JSON.stringify(data)); }
export function resolveItem(item) {
  const product = products.find(p => p.id === item.productId);
  const variant = product?.variants.find(v => v.id === item.variantId);
  return product && variant ? { ...item, key: `${product.id}:${variant.id}`, name: product.name, label: variant.label, price: variant.price, image: product.image } : null;
}
export function cartLines(cart) { return cart.map(resolveItem).filter(Boolean).filter(x => Number.isInteger(x.qty) && x.qty > 0); }
export function calculate(cart, rewardKey = '') {
  const lines = cartLines(cart);
  const subtotal = lines.reduce((n, l) => n + l.price * l.qty, 0);
  const reward = lines.find(l => l.key === rewardKey && stampConfig.redeemable.includes(l.key));
  const discount = reward ? reward.price : 0;
  const count = lines.reduce((n, l) => n + l.qty, 0);
  return { lines, subtotal, discount, total: subtotal - discount, count, earned: count - (reward ? 1 : 0), rewardKey: reward?.key || '' };
}
export function validateOrder(data, dates, rewardKey = '') {
  const phone = normalizePhone(data.customer.phone);
  if (data.customer.name.trim().length < 2) return 'Masukkan nama pemesan minimal 2 karakter.';
  if (!phone) return 'Masukkan nomor WhatsApp Indonesia yang valid.';
  const date = dates.find(d => d.id === data.schedule.date && d.status === 'Open');
  const slot = date?.slots.find(s => s.id === data.schedule.slot && s.status !== 'Full');
  if (!date || !slot) return 'Pilih tanggal dan jam pickup yang tersedia.';
  const totals = calculate(data.cart, rewardKey);
  if (!totals.count) return 'Keranjang masih kosong.';
  if (rewardKey && (!totals.rewardKey || (data.ledger[phone] || 0) < stampConfig.target)) return 'Hadiah tidak tersedia atau stamp belum cukup.';
  return '';
}
export function createOrder(data, dates, rewardKey = '', now = new Date()) {
  const error = validateOrder(data, dates, rewardKey); if (error) throw new Error(error);
  const phone = normalizePhone(data.customer.phone), totals = calculate(data.cart, rewardKey);
  const date = dates.find(d => d.id === data.schedule.date), slot = date.slots.find(s => s.id === data.schedule.slot);
  const year = new Intl.DateTimeFormat('en', { year: 'numeric', timeZone: 'Asia/Jakarta' }).format(now);
  const prefix = `#JSW-${year}-`;
  const next = Math.max(0, ...data.orders.filter(o => o.id.startsWith(prefix)).map(o => Number(o.id.slice(prefix.length)) || 0)) + 1;
  const before = data.ledger[phone] || 0, spent = totals.rewardKey ? stampConfig.target : 0;
  const order = { id: prefix + String(next).padStart(3, '0'), createdAt: now.toISOString(), customer: { name: data.customer.name.trim(), phone }, date: date.id, slot: slot.label, ...totals, stampsBefore: before, stampsSpent: spent, stampsAfter: before - spent + totals.earned };
  return { order, data: { ...data, cart: [], orders: [...data.orders, order], ledger: { ...data.ledger, [phone]: order.stampsAfter } } };
}
export function orderMessage(o) {
  return ['Halo JSW Desserts! Saya ingin konfirmasi order TEST MOCKUP (belum dibayar).', '', `Order ID: ${o.id}`, `Nama: ${o.customer.name}`, `WhatsApp: +${o.customer.phone}`, `Pickup: ${formatDate(o.date)}`, `Jam: ${o.slot}`, '', ...o.lines.map(l => `- ${l.name} | ${l.label} x${l.qty} = ${rupiah(l.price*l.qty)}`), ...(o.discount ? [`Hadiah loyalty: -${rupiah(o.discount)}`] : []), `Total: ${rupiah(o.total)}`, '', 'Mohon konfirmasi ketersediaan dan jadwal. Terima kasih!'].join('\n');
}
