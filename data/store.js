export const store = {
  name: 'JSW Desserts — Kemang Pratama 2',
  address: 'Perumahan Kemang Pratama 2, Jalan Kemang Melati IV Blok N18, Bojong Rawalumbu, KOTA BEKASI, RAWALUMBU, JAWA BARAT, ID, 17116',
  whatsapp: '6281284559993', whatsappDisplay: '+62 812-8455-9993', instagram: 'jswdesserts',
  notice: 'Pre-Order Self Pickup Open! Info & konfirmasi pesanan via WhatsApp resmi JSW Desserts: 0812-8455-9993 (Whitney).'
};
export const mapsUrl = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(store.address);
export const whatsappUrl = 'https://wa.me/' + store.whatsapp;
export const faq = [
  ['Bagaimana cara memesan?', 'Pilih tanggal dan jam pickup yang tersedia, tambahkan dessert ke keranjang, lalu isi nama dan nomor WhatsApp. Buat order simulasi dan buka pesan WhatsApp bila diperlukan.'],
  ['Apakah tersedia delivery?', 'Mockup ini hanya mendukung self pickup di Kemang Pratama 2. Tidak ada ongkos kirim.'],
  ['Bagaimana pembayaran?', 'Tidak ada pembayaran atau payment gateway di mockup ini. Untuk pesanan sungguhan, konfirmasi langsung kepada JSW.'],
  ['Apakah bisa mengubah jadwal?', 'Untuk pesanan sungguhan, hubungi WhatsApp JSW. Dalam mockup, kamu dapat mengganti jadwal sebelum membuat order.'],
  ['Bagaimana cara mendapat stamp?', 'Satu unit varian berbayar mendapatkan satu stamp simulasi. Sepuluh stamp dapat ditukar dengan satu dessert dari pilihan varian satuan yang memenuhi syarat.']
];
export const terms = [
  'Website ini adalah TEST MOCKUP. Tanggal, ketersediaan, harga, order dan loyalty bukan data operasional yang terkonfirmasi.',
  'Self pickup hanya di alamat outlet yang tercantum. Pilih tanggal dan slot yang tersedia sebelum membuat order.',
  'Datang sesuai slot yang dipilih untuk pesanan sungguhan; perubahan jadwal perlu konfirmasi melalui WhatsApp JSW.',
  'Setiap unit varian berbayar mendapatkan satu stamp simulasi, termasuk satu box sebagai satu unit. Item gratis tidak menghasilkan stamp.',
  'Penukaran 10 stamp berlaku untuk satu varian satuan (cookie 1 pc, puding 200ml, atau brownies personal slice), maksimal satu hadiah per order simulasi; sisa stamp tetap tersimpan.',
  'Data nama, nomor WhatsApp dan order disimpan hanya pada browser ini. Membuka WhatsApp tidak otomatis mengirim pesan. Tidak ada pembayaran, reservasi stok nyata, maupun konfirmasi pesanan otomatis.'
];
