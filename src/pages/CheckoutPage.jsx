import React from 'react';
import Icon from '../components/Icon.jsx';
import PickupSummary from '../components/checkout/PickupSummary.jsx';
import OrderItems from '../components/checkout/OrderItems.jsx';
import CustomerDetails from '../components/checkout/CustomerDetails.jsx';
import StorageNotice from '../components/checkout/StorageNotice.jsx';
import {calculate,rupiah,checkoutIssues} from '../lib/order.js';
import {getPickupDates} from '../../data/pickup.js';
export default function CheckoutPage({data,reward,error,accepted,onNavigate,onChangePickup,onQty,onClear,onCustomer,onReward,onAccept,onSubmit}) {
 const totals=calculate(data.cart,reward),issues=checkoutIssues(data,getPickupDates(),reward,accepted);
 return <div className="checkout-page page-enter"><div className="checkout-top"><a href="/" onClick={e=>onNavigate('home',e)} className="back-link">← Back to menu</a><h1>Checkout</h1><p>Just one step closer to something sweet.</p></div>{totals.count?<form onSubmit={onSubmit} noValidate><PickupSummary schedule={data.schedule} onChange={onChangePickup}/><OrderItems totals={totals} onQty={onQty} onClear={onClear}/><CustomerDetails data={data} totals={totals} reward={reward} onCustomer={onCustomer} onReward={onReward}/><StorageNotice accepted={accepted} onAccept={onAccept}/>{issues.length>0&&<div className="checkout-validation" aria-live="polite"><strong>To continue checkout:</strong><ul>{issues.map(issue=><li key={issue.id}><a href={'#'+issue.id}>{issue.message}</a></li>)}</ul></div>}<div className="checkout-totals">{totals.discount>0&&<div className="discount"><span>Loyalty reward</span><strong>− {rupiah(totals.discount)}</strong></div>}<div className="grand"><span>Total (mock)</span><strong>{rupiah(totals.total)}</strong></div></div><p className="test-note"><Icon name="info" size={17}/> Test mockup · Tidak ada pembayaran atau reservasi nyata.</p>{error&&<p role="alert" className="error">{error}</p>}<button type="submit" className="btn primary full-btn checkout-submit" disabled={issues.length>0}>Order via WhatsApp (Mock) · {rupiah(totals.total)}</button></form>:<div className="panel empty-cart"><Icon name="bag" size={44}/><h3>Your cart is empty</h3><p>Select a dessert from the menu.</p><a href="/" className="btn primary" onClick={e=>onNavigate('home',e)}>Explore menu <Icon name="arrow"/></a></div>}</div>;
}
