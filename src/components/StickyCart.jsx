import React from 'react';
import {rupiah} from '../lib/order.js';
export default function StickyCart({count,total,onOpen}) {
 return <div className="mobile-cart"><a className="btn primary cart-cta" href="/checkout" onClick={onOpen}><span>View Cart{count>0?` (${count})`:''}</span><strong>{rupiah(total)}</strong></a></div>;
}
