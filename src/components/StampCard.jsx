import React from 'react';
import Brand from './Brand.jsx';
import Icon from './Icon.jsx';
export default function StampCard({count}){const visible=Math.min(count,10); return <div className="stamp-card"><div className="stamp-card-top"><Brand/><span>LOYALTY CARD</span></div><div className="stamp-count"><strong>{count}<small> / 10</small></strong><span>{count>=10?'Reward unlocked!':`${10-count} more to a sweet reward`}</span></div><div className="stamp-grid">{Array.from({length:10},(_,i)=><div key={i} className={'stamp '+(i<visible?'filled':'')} aria-label={`Stamp ${i+1} ${i<visible?'terisi':'kosong'}`}><Icon name={i===9?'gift':i<visible?'check':'heart'} size={23}/><small>{String(i+1).padStart(2,'0')}</small></div>)}</div></div>}

