import React from 'react';
import Icon from './Icon.jsx';
import PickupSchedule from './PickupSchedule.jsx';
import {store,mapsUrl} from '../../data/store.js';
export default function PickupCard({schedule,onDate,onSlot}) { return <section className="panel pickup" id="pickup"><h2>Select Pickup</h2><div className="section-label"><Icon name="pin" size={13}/><strong>LOCATION</strong></div><div className="outlet">{store.name}</div><p className="pickup-type">Self Pickup Only</p><p className="address">{store.address}</p><a className="map-link" href={mapsUrl} target="_blank" rel="noopener noreferrer">Open in Google Maps</a><PickupSchedule schedule={schedule} onDate={onDate} onSlot={onSlot}/></section>; }
