import React from 'react';
import Icon from '../Icon.jsx';
import {normalizePhone} from '../../lib/order.js';
import {stampConfig} from '../../../data/loyalty.js';
export default function CustomerDetails({data,totals,reward,onCustomer,onReward}) {
 const phone=normalizePhone(data.customer.phone),stampCount=data.ledger[phone]||0,eligible=totals.lines.filter(l=>stampConfig.redeemable.includes(l.key));
 return <section className="checkout-section" id="checkout-details"><h2 className="checkout-label">Your details</h2><label htmlFor="name">Name</label><input id="name" autoComplete="name" maxLength={100} value={data.customer.name} placeholder="What should we call you?" onChange={e=>onCustomer('name',e.target.value)} required/><label htmlFor="phone">WhatsApp Number</label><input id="phone" type="tel" inputMode="tel" autoComplete="tel" maxLength={24} value={data.customer.phone} placeholder="08..." onChange={e=>onCustomer('phone',e.target.value)} required/>{phone&&<p className="field-hint">{stampCount} stamp tersedia · +{totals.earned} stamp untuk order ini</p>}{stampCount>=stampConfig.target&&<div className="redeem-box"><strong><Icon name="gift" size={18}/> Redeem 10 stamps</strong>{eligible.length?<><label htmlFor="reward">Pilih satu dessert gratis (opsional)</label><select id="reward" value={reward} onChange={e=>onReward(e.target.value)}><option value="">Simpan stamp untuk nanti</option>{eligible.map(l=><option key={l.key} value={l.key}>{l.name} – {l.label}</option>)}</select></>:<p>Tambahkan varian satuan untuk redeem.</p>}</div>}</section>;
}
