import React from 'react';
import Icon from '../Icon.jsx';
import {store} from '../../../data/store.js';
import {getPickupDates} from '../../../data/pickup.js';
import {formatDate} from '../../lib/order.js';
export default function PickupSummary({schedule,onChange}) {
 const date=getPickupDates().find(d=>d.id===schedule.date&&d.status==='Open');
 const slot=date?.slots.find(s=>s.id===schedule.slot&&s.status!=='Full');
 return <section className="checkout-section" id="checkout-pickup"><h2 className="checkout-label">Pickup</h2><div className="pickup-summary"><div className="summary-row"><Icon name="pin"/><div><strong>{store.name}</strong><p>{store.address}</p></div></div><div className="summary-row"><Icon name="calendar"/><span>{date?formatDate(date.id):'Pilih tanggal pickup'}</span></div><div className="summary-row"><Icon name="clock"/><span>{slot?.label||'Pilih jam pickup'}</span></div><button className="inline-link" type="button" onClick={onChange}>Change pickup</button></div></section>;
}
