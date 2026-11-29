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
