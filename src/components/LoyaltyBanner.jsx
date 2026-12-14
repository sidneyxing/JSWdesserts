import React from 'react';
import Icon from './Icon.jsx';
export default function LoyaltyBanner({onNavigate}) {return <section className="loyalty-banner"><div className="mini-stamps" aria-hidden="true">{Array.from({length:10},(_,i)=><span key={i}><Icon name={i===9?'gift':'heart'} size={12}/></span>)}</div><div className="loyalty-bottom"><div><h2>Collect 10 stamps, get a free Dessert!</h2><p>Beli 10 item, gratis 1 item pilihanmu.</p></div><a href="/stamps" onClick={e=>onNavigate('stamps',e)}>Check Stamps</a></div></section>; }
