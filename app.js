const topics=[
["🔬","Pengenalan Sel","Memahami sel sebagai unit struktural dan fungsional terkecil kehidupan.","Sel merupakan unit dasar penyusun makhluk hidup. Sel dapat menjalankan fungsi kehidupan seperti metabolisme, pertumbuhan, dan reproduksi. Organisme dapat tersusun atas satu sel atau banyak sel."],
["🛡️","Membran Sel","Pelajari pembatas sel dan transportasi zat.","Membran sel tersusun terutama atas fosfolipid dan protein. Membran bersifat selektif permeabel, sehingga mengatur keluar masuknya zat untuk menjaga kondisi internal sel."],
["🧠","Nukleus","Pusat pengendali aktivitas dan penyimpan informasi genetik.","Nukleus menyimpan sebagian besar DNA sel eukariotik. Informasi genetik di dalam DNA mengarahkan sintesis protein dan mengatur berbagai aktivitas sel."],
["⚡","Mitokondria","Kenali organel yang berperan dalam respirasi sel.","Mitokondria merupakan tempat utama respirasi aerob pada sel eukariotik. Proses ini menghasilkan ATP yang digunakan sebagai sumber energi untuk aktivitas sel."],
["🧩","Ribosom","Tempat berlangsungnya sintesis protein.","Ribosom tersusun atas RNA ribosom dan protein. Organel ini menerjemahkan informasi dari mRNA menjadi rantai polipeptida."],
["〰️","Retikulum Endoplasma","Jaringan membran untuk sintesis dan transportasi.","Retikulum endoplasma kasar memiliki ribosom dan berperan dalam sintesis protein. Retikulum endoplasma halus berperan dalam sintesis lipid dan proses detoksifikasi."],
["📦","Badan Golgi","Modifikasi, pengemasan, dan distribusi molekul.","Badan Golgi memodifikasi, memilah, dan mengemas protein maupun lipid ke dalam vesikel untuk dikirim ke tujuan yang sesuai."]
];
const cards=document.getElementById('cards');
topics.forEach((t,i)=>{const el=document.createElement('article');el.className='card';el.innerHTML=`<div>${t[0]}</div><h3>${t[1]}</h3><p>${t[2]}</p>`;el.onclick=()=>show(i);cards.appendChild(el)});
function show(i){document.getElementById('lessonTitle').textContent=topics[i][1];document.getElementById('lessonBody').textContent=topics[i][3];document.getElementById('lesson').hidden=false;document.getElementById('learning').hidden=true;document.querySelector('.hero').hidden=true;document.querySelector('.stats').hidden=true;document.querySelector('.premium').hidden=true;window.scrollTo(0,0)}
document.getElementById('back').onclick=()=>{document.getElementById('lesson').hidden=true;document.getElementById('learning').hidden=false;document.querySelector('.hero').hidden=false;document.querySelector('.stats').hidden=false;document.querySelector('.premium').hidden=false};
document.getElementById('start').onclick=()=>document.getElementById('learning').scrollIntoView({behavior:'smooth'});
document.getElementById('premium').onclick=()=>alert('Mode Premium saat ini masih DEMO. Pembayaran sungguhan perlu integrasi payment gateway.');
let deferredPrompt;const installBtn=document.getElementById('install');window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferredPrompt=e;installBtn.hidden=false});installBtn.onclick=async()=>{if(deferredPrompt){deferredPrompt.prompt();deferredPrompt=null}};
if('serviceWorker' in navigator){window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(console.error));}
