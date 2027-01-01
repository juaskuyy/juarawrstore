const data={
Streaming:{
"iQIYI":["Sharing 3u 1 bulan|5k","Private 1 bulan|8k"],
"Bstation":["Sharing 1 bulan|8k"],
"Loklok":["Basic sharing 1 bulan|10k"],
"Netflix":["Via link|5k","By code 1p1u 1 hari|3k","By code 1p2u 1 hari|2k","By code 1p1u 1 minggu|10k","By code 1p2u 1 minggu|8k","Empass 1p1u 1 bulan|28k","Empass 1p2u 1 bulan|20k","Semi private 1 bulan|45k"],
"Melolo":["Via web Gasflix sharing 1 bulan|6k"],
"Vidio Platinum":["Mobile sharing 1 bulan|16k","Mobile private 1 bulan|26k","All device sharing 2u 1 bulan|28k","All device private 1 bulan|38k"],
"Prime Video":["Private 1 bulan|8k"],
"Disney":["Sharing semi private 1 bulan|25k","Sharing 6u 1 bulan|20k"],
"Viu":["Lifetime|3k"],
"YouTube":["Famplan akun buyer 1 bulan|7k","Indplan akun seller 1 bulan|8k","Indplan akun buyer 1 bulan|7k","Head akun seller 1 bulan|30k","Head akun buyer 1 bulan|26k"],
"Spotify":["Indplan 1 bulan|16k","Indplan 14 hari|6k"],
"HBO":["Standar sharing 5u 1 bulan|17k"]},
Edit:{
"Canva":["Premium member 1 bulan|1k","Premium member 1 hari|100p","Premium head 1 bulan|10k","Premium lifetime|Tanya admin"],
"CapCut":["Private 7 hari|9k","Private 1 bulan|20k"],
"Meitu":["VIP+ private 7 hari|6k"],
"Wink":["VIP+ private 7 hari|6k"]}};
const $=i=>document.getElementById(i);
const esc=v=>String(v).replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";");
const device="1P1U: maks 1 device, all device\n1P2U: maks 1 device, tanpa TV\nSemi private: maks 2 device, all device";
let st={set:{nama:"JuaRawr Store",tagline:"Open reseller, no fee, no target",wa:"0895403807605",tg:"juarawr",ket:device,
lain:"Aplikasi lain yang tidak ada di daftar boleh ditanyakan lewat WhatsApp atau Telegram.",
snk:device+"\n\nS&K lengkap tiap aplikasi dikirim admin lewat chat. Baca dulu sebelum membayar."},produk:[]};
for(const [kat,apps] of Object.entries(data))for(const [app,items] of Object.entries(apps))for(const t of items){
let [nama,harga]=t.split("|");if(nama==="Premium lifetime")harga="5k";st.produk.push({kat,app,nama,harga})}
