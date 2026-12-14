import React from 'react';
import Icon from '../Icon.jsx';
import {storageGuidance} from '../../../data/storage.js';
export default function StorageNotice({accepted,onAccept}) {
 return <section className="storage-notice" id="storage-notice"><h2><Icon name="info" size={18}/> Informasi Penyimpanan & Ketahanan Produk</h2><p>Setiap dessert memiliki kebutuhan penyimpanan yang berbeda.</p><p className="draft-note">Panduan sementara untuk mockup — durasi penyimpanan belum dikonfirmasi.</p>{storageGuidance.map(item=><div className="storage-row" key={item.title}><Icon name={item.icon} size={20}/><div><strong>{item.title}</strong><p>{item.description}</p></div></div>)}<label className="storage-ack" htmlFor="storage-accepted"><input id="storage-accepted" type="checkbox" checked={accepted} onChange={e=>onAccept(e.target.checked)}/><span>Saya telah membaca informasi penyimpanan produk.</span></label></section>;
}
