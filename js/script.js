(function(){
var C=["#ff8a3d","#3db8ff","#b48cff"],K=["Website dan desain","Jaringan dan data","Cara kerja"];
var S=[
["Pengembangan Website",0,"Membuat website berbasis desktop maupun mobile.","Website desktop dan mobile"],
["UI/UX Design",0,"Merancang tampilan dan alur penggunaan supaya website mudah dipahami.","Perancangan tampilan website"],
["Responsive Web",0,"Menyesuaikan tampilan agar nyaman di layar ponsel maupun komputer.","Website berbasis mobile dan desktop"],
["Jaringan Komputer",1,"Memeriksa komputer dan kabel jaringan, serta menata kabel berdasarkan port switch.","PKL di DJKI"],
["Cisco dan MikroTik",1,"Memahami dasar konfigurasi jaringan memakai perangkat Cisco dan MikroTik.","Konfigurasi dasar jaringan"],
["Troubleshooting Jaringan",1,"Mengecek konektivitas dan perangkat jaringan untuk menemukan sumber masalah.","PKL di DJKI"],
["Pengelolaan Data",1,"Memeriksa dan mengelola data karyawan memakai Excel.","PKL di Kementerian Hukum dan HAM"],
["Problem Solving",2,"Mengurai masalah teknis langkah demi langkah sampai ketemu penyebabnya.","Web dan jaringan"],
["Kerja Sama Tim",2,"Terbiasa membagi tugas dan menyelesaikan pekerjaan bersama.","Proyek kelompok"],
["Komunikasi",2,"Menjelaskan hal teknis dengan bahasa yang mudah dimengerti.","Kerja tim"]];
var box=document.getElementById('ports'),term=document.getElementById('detail'),rack=document.getElementById('panel'),els=[],timer;
var calm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e}
function show(i){
 clearInterval(timer);
 els.forEach(function(b,j){b.classList.toggle('on',i===j);b.setAttribute('aria-pressed',i===j)});
 var d=S[i];term.style.setProperty('--c',C[d[1]]);term.innerHTML='';
 var cmd=el('div'),pr=el('span','pr','nahdi@switch:~$ '),tx=el('span','k'),full='show skill gi0/'+(i+1);
 cmd.appendChild(pr);cmd.appendChild(tx);term.appendChild(cmd);
 var body=el('div');body.appendChild(el('span','t',d[0]));body.appendChild(el('span','d',d[2]));
 var l1=el('div');l1.appendChild(el('span','k','dipakai di : '));l1.appendChild(document.createTextNode(d[3]));
 var l2=el('div');l2.appendChild(el('span','k','kategori   : '));l2.appendChild(document.createTextNode(K[d[1]]));
 body.appendChild(l1);body.appendChild(l2);
 function done(){term.classList.remove('typing');tx.textContent=full;term.appendChild(body)}
 if(calm){done();return}
 var n=0;term.classList.add('typing');
 timer=setInterval(function(){n++;tx.textContent=full.slice(0,n);if(n>=full.length){clearInterval(timer);done()}},22);
}
S.forEach(function(d,i){
 var b=el('button','port');b.type='button';b.style.setProperty('--c',C[d[1]]);b.setAttribute('aria-pressed','false');
 var j=el('span','jack'),l=el('span','led');l.style.setProperty('--i',i);j.appendChild(l);
 b.appendChild(j);b.appendChild(el('span','',d[0]));b.appendChild(el('small','','Gi0/'+(i+1)));
 b.addEventListener('click',function(){show(i)});box.appendChild(b);els.push(b);
});
setTimeout(function(){rack.classList.remove('boot');show(0)},calm?0:1700);
})();

(function(){
var CERTS=[
{file:"assets/sertifikat/edukarya-strategi-tools-ai.png",title:"Webinar Nasional: Strategi Pemanfaatan Tools AI untuk Meningkatkan Produktivitas Sehari-hari",issuer:"Edukarya & Guru Karta",year:"2026"},
{file:"assets/sertifikat/linux-foundation-lfd126-ai-vulnerabilities.png",title:"Finding and Fixing Vulnerabilities Using AI (LFD126)",issuer:"The Linux Foundation Education",year:"2026"},
{file:"assets/sertifikat/unp-kediri-from-ideas-to-impact.png",title:"From Ideas to Impact: Transforming Critical Thinking into Innovative and Impactful Essays",issuer:"UKM Penalaran dan Penelitian Nusantara, UNP Kediri",year:"2026"},
{file:"assets/sertifikat/isoc-online-trust-and-safety.png",title:"Introduction to Online Trust and Safety",issuer:"Internet Society Learning",year:"2026"},
{file:"assets/sertifikat/isoc-internet-governance.png",title:"Internet Governance",issuer:"Internet Society Learning",year:"2026"},
{file:"assets/sertifikat/isoc-what-internet-needs-to-exist.png",title:"What the Internet Needs to Exist",issuer:"Internet Society Learning",year:"2026"},
{file:"assets/sertifikat/isoc-what-internet-needs-to-thrive.png",title:"What the Internet Needs to Thrive",issuer:"Internet Society Learning",year:"2026"},
{file:"assets/sertifikat/hp-life-ai-untuk-pemula.png",title:"Kecerdasan Buatan (AI) untuk Pemula",issuer:"HP LIFE / HP Foundation",year:"2026"},
{file:"assets/sertifikat/hp-life-berpikir-kritis-ai.png",title:"Berpikir Kritis di Era Kecerdasan Buatan",issuer:"HP LIFE / HP Foundation",year:"2026"},
{file:"assets/sertifikat/hp-life-keamanan-siber.png",title:"Pengantar untuk Pemahaman Keamanan Siber",issuer:"HP LIFE / HP Foundation",year:"2026"},
{file:"assets/sertifikat/hp-life-kepemimpinan-efektif.png",title:"Kepemimpinan yang Efektif",issuer:"HP LIFE / HP Foundation",year:"2026"},
{file:"assets/sertifikat/scientropic-ai-zero-to-builder.png",title:"Artificial Intelligence: From Zero to Builder",issuer:"Scientropic Academy",year:"2026"},
{file:"assets/sertifikat/scientropic-cybersecurity-zero-to-defender.png",title:"Cybersecurity: From Zero to Defender",issuer:"Scientropic Academy",year:"2026"},
{file:"assets/sertifikat/nusantara-muda-strategi-lomba.png",title:"Raih Prestasi Tanpa Batas: Tips Menulis Esai, Strategi Memenangkan Lomba, dan Akses Pendanaan Kampus",issuer:"Lembaga Setara Prisma Nusantara (Nusantara Muda)",year:"2026"},
{file:"assets/sertifikat/mauas-langkah-praktis-rups.png",title:"Langkah Praktis RUPS Tahunan dan Laporan Tahunan PT",issuer:"MAUAS Kenotariatan",year:"2026"},
{file:"assets/sertifikat/ibm-web-development-fundamentals.png",title:"Web Development Fundamentals",issuer:"IBM SkillsBuild",year:"2026"},
{file:"assets/sertifikat/cisco-networking-basics.png",title:"Networking Basics",issuer:"Cisco Networking Academy",year:"2026"},
{file:"assets/sertifikat/cisco-packet-tracer.png",title:"Getting Started with Cisco Packet Tracer",issuer:"Cisco Networking Academy",year:"2026"},
{file:"assets/sertifikat/cisco-computer-hardware-basics.png",title:"Computer Hardware Basics",issuer:"Cisco Networking Academy",year:"2026"},
{file:"assets/sertifikat/cisco-operating-systems-basics.png",title:"Operating Systems Basics",issuer:"Cisco Networking Academy",year:"2026"},
{file:"assets/sertifikat/cisco-linux-essentials.png",title:"Linux Essentials",issuer:"Cisco Networking Academy",year:"2026"},
{file:"assets/sertifikat/cisco-introduction-to-cybersecurity.png",title:"Introduction to Cybersecurity",issuer:"Cisco Networking Academy",year:"2026"},
{file:"assets/sertifikat/cisco-introduction-to-iot.png",title:"Introduction to IoT and Digital Transformation",issuer:"Cisco Networking Academy",year:"2026"},
{file:"assets/sertifikat/cisco-javascript-essentials-1.png",title:"JavaScript Essentials 1",issuer:"Cisco Networking Academy",year:"2026"},
{file:"assets/sertifikat/cisco-python-essentials-1.png",title:"Python Essentials 1",issuer:"Cisco Networking Academy",year:"2026"},
{file:"assets/sertifikat/cisco-data-analytics-essentials.png",title:"Data Analytics Essentials",issuer:"Cisco Networking Academy",year:"2026"},
{file:"assets/sertifikat/cisco-data-science-essentials-python.png",title:"Data Science Essentials with Python",issuer:"Cisco Networking Academy",year:"2026"},
{file:"assets/sertifikat/simplilearn-introduction-to-ai.png",title:"Introduction to Artificial Intelligence",issuer:"Simplilearn SkillUp",year:"2026"},
{file:"assets/sertifikat/motivacenter-public-speaking-batch-352.png",title:"Webinar Public Speaking Master Your Voice Batch 352",issuer:"Motiva Center - PT. Duta Neuro Akselerasi",year:"2026"},
{file:"assets/sertifikat/unis-strategi-bisnis-produk-digital.png",title:"Bedah Strategi Bisnis Produk Digital ala Gen Z",issuer:"Digital Business UNIS Tangerang",year:"2026"}
];
var grid=document.getElementById('cert-grid');
var lb=document.getElementById('lightbox');
var lbImg=document.getElementById('lightbox-img');
var lbTitle=document.getElementById('lightbox-title');
var lbMeta=document.getElementById('lightbox-meta');
var lbClose=document.getElementById('lightbox-close');
if(!grid||!lb)return;
function openLb(c){
 lbImg.src=c.file;
 lbImg.alt='Sertifikat '+c.title+' oleh '+c.issuer;
 lbTitle.textContent=c.title;
 lbMeta.textContent=c.issuer+' · '+c.year;
 lb.hidden=false;
 document.body.style.overflow='hidden';
 lbClose.focus();
}
function closeLb(){
 lb.hidden=true;
 lbImg.src='';
 document.body.style.overflow='';
}
CERTS.forEach(function(c){
 var card=document.createElement('article');card.className='cert-card';
 var btn=document.createElement('button');btn.type='button';btn.className='cert-thumb';btn.setAttribute('aria-label','Perbesar sertifikat '+c.title);
 var img=document.createElement('img');img.src=c.file;img.alt='Sertifikat '+c.title+' - '+c.issuer;img.loading='lazy';
 btn.appendChild(img);
 btn.addEventListener('click',function(){openLb(c)});
 var info=document.createElement('div');info.className='cert-info';
 var h3=document.createElement('h3');h3.textContent=c.title;
 var p=document.createElement('p');p.textContent=c.issuer+' · '+c.year;
 info.appendChild(h3);info.appendChild(p);
 card.appendChild(btn);card.appendChild(info);
 grid.appendChild(card);
});
lbClose.addEventListener('click',closeLb);
lb.addEventListener('click',function(e){if(e.target===lb)closeLb()});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!lb.hidden)closeLb()});
})();
