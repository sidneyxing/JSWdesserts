import React from 'react';
import Icon from '../Icon.jsx';
import {rupiah,MAX_QTY} from '../../lib/order.js';
export default function OrderItems({totals,onQty,onClear}) {
 return <section className="checkout-section" id="checkout-items"><div className="checkout-section-head"><h2 className="checkout-label">Your order</h2><button type="button" className="inline-link clear-order" onClick={onClear}>Clear all</button></div>{totals.lines.map(l=><div className="checkout-item" key={l.key}><div><h3>{l.name}</h3><p>{l.label}</p><strong>{rupiah(l.price*l.qty)}</strong></div><div className="qty"><button type="button" onClick={()=>onQty(l.key,-1)} aria-label={`Kurangi ${l.name}`}><Icon name="minus" size={15}/></button><span aria-live="polite">{l.qty}</span><button type="button" disabled={l.qty>=MAX_QTY} onClick={()=>onQty(l.key,1)} aria-label={`Tambah ${l.name}`}><Icon name="plus" size={15}/></button></div></div>)}<div className="checkout-subtotal"><span>Subtotal</span><strong>{rupiah(totals.subtotal)}</strong></div></section>;
}
