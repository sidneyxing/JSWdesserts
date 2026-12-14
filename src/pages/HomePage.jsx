import React from 'react';
import {products} from '../../data/products.js';
import {getPickupDates} from '../../data/pickup.js';
import PickupCard from '../components/PickupCard.jsx';
import ProductCard from '../components/ProductCard.jsx';
import LoyaltyBanner from '../components/LoyaltyBanner.jsx';
export default function HomePage({schedule,onDate,onSlot,onChoose,onNavigate}) {
 const date=getPickupDates().find(d=>d.id===schedule.date&&d.status==='Open');
 const ready=!!date?.slots.some(s=>s.id===schedule.slot&&s.status!=='Full');
 return <div className="home-page page-enter"><PickupCard schedule={schedule} onDate={onDate} onSlot={onSlot}/><section className="product-grid" id="menu" aria-label="Dessert menu">{products.map(p=><ProductCard key={p.id} p={p} ready={ready} dateSelected={!!date} onChoose={onChoose}/>)}</section><LoyaltyBanner onNavigate={onNavigate}/></div>;
}
