import { products } from '../../data/products.js';
import { stampConfig } from '../../data/loyalty.js';
export const STORAGE_KEY = 'jsw-desserts.mock.v1';
export const rupiah = value => 'Rp ' + new Intl.NumberFormat('id-ID').format(value);
export const formatDate = id => id ? new Intl.DateTimeFormat('id-ID', { dateStyle: 'full', timeZone: 'UTC' }).format(new Date(id + 'T12:00:00Z')) : 'Belum dipilih';
export function normalizePhone(value) {
  const raw = String(value ?? '').trim();
  if (raw.length > 24 || !/^[+\d\s()-]+$/.test(raw)) return '';
  let digits = raw.replace(/\D/g, '');
  if (digits.startsWith('0')) digits = '62' + digits.slice(1);
  else if (digits.startsWith('8')) digits = '62' + digits;
  return /^628\d{8,11}$/.test(digits) ? digits : '';
}
export function defaultData() { return { ledger: { ...stampConfig.seed }, orders: [], cart: [], schedule: { date: '', slot: '' }, customer: { name: '', phone: '' } }; }
export function loadData(storage) {
  try {
    const raw=JSON.parse(storage.getItem(STORAGE_KEY));
    if(!raw || typeof raw!=='object') return defaultData();
    const clean=defaultData();
    if(raw.ledger && typeof raw.ledger==='object') for(const [phone,count] of Object.entries(raw.ledger)) {
      if(/^628\d{8,11}$/.test(phone)&&Number.isSafeInteger(count)&&count>=0&&count<=1000000) clean.ledger[phone]=count;
    }
    const merged=new Map();
    for(const item of cartLines(raw.cart)) {
      const prior=merged.get(item.key);
      merged.set(item.key,{productId:item.productId,variantId:item.variantId,qty:Math.min(MAX_QTY,(prior?.qty||0)+item.qty)});
    }
    clean.cart=[...merged.values()];
    clean.orders=Array.isArray(raw.orders)?raw.orders.filter(o=>o&&typeof o.id==='string'&&/^#JSW-\d{4}-\d{3,9}$/.test(o.id)):[];
    if(typeof raw.schedule?.date==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(raw.schedule.date)) clean.schedule.date=raw.schedule.date;
    if(['morning','afternoon','evening'].includes(raw.schedule?.slot)) clean.schedule.slot=raw.schedule.slot;
    if(typeof raw.customer?.name==='string') clean.customer.name=raw.customer.name.slice(0,100);
    if(typeof raw.customer?.phone==='string') clean.customer.phone=raw.customer.phone.slice(0,24);
    return clean;
  } catch { /* Unavailable or malformed storage: reset safely. */ }
  return defaultData();
}
export function saveData(storage, data) { storage.setItem(STORAGE_KEY, JSON.stringify(data)); }
export function resolveItem(item) {
  if (!item || typeof item !== 'object') return null;
  const product = products.find(p => p.id === item.productId);
  const variant = product?.variants.find(v => v.id === item.variantId);
  return product && variant ? { ...item, key: `${product.id}:${variant.id}`, name: product.name, label: variant.label, price: variant.price, image: product.image } : null;
}
export function cartLines(cart) { return (Array.isArray(cart)?cart:[]).map(resolveItem).filter(Boolean).filter(x => Number.isSafeInteger(x.qty) && x.qty > 0 && x.qty <= MAX_QTY); }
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
  if (data.customer.name.trim().length < 2 || data.customer.name.length > 100) return 'Masukkan nama pemesan minimal 2 karakter.';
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

export const MAX_QTY = 99;
export function checkoutIssues(data, dates, rewardKey='', accepted=false) {
  const issues=[];
  const date=dates.find(d=>d.id===data.schedule.date&&d.status==='Open');
  if(!date?.slots.some(s=>s.id===data.schedule.slot&&s.status!=='Full')) issues.push({id:'checkout-pickup',message:'Select an available pickup date and time.'});
  if(!calculate(data.cart).count) issues.push({id:'checkout-items',message:'Your cart is empty.'});
  if(data.customer.name.trim().length<2||data.customer.name.length>100) issues.push({id:'name',message:'Name must be between 2 and 100 characters.'});
  const phone=normalizePhone(data.customer.phone);
  if(!phone) issues.push({id:'phone',message:'Enter a valid Indonesian WhatsApp number.'});
  if(rewardKey&&(!calculate(data.cart,rewardKey).rewardKey||(data.ledger[phone]||0)<stampConfig.target)) issues.push({id:'reward',message:'Loyalty reward is unavailable.'});
  if(!accepted) issues.push({id:'storage-accepted',message:'Read and acknowledge the product storage information.'});
  return issues;
}
