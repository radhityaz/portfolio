{
const $=i=>document.getElementById(i),$$=(s,e=document)=>[...e.querySelectorAll(s)],akar=document.documentElement;
const pelan=matchMedia('(prefers-reduced-motion:reduce)').matches;
const bahasa=()=>akar.dataset.l,pilih=(a,b)=>bahasa()==='id'?a:b;
const angka=(v,d=0)=>v.toLocaleString(pilih('id-ID','en-US'),{minimumFractionDigits:d,maximumFractionDigits:d});
const saatBahasa=[];

// bahasa dan grid
const pasangBahasa=l=>{akar.dataset.l=l;akar.lang=l;saatBahasa.forEach(f=>f())};
$('bahasa').onclick=()=>{const l=pilih('en','id');pasangBahasa(l);try{localStorage.setItem('bahasa',l)}catch{}};
$('grid').onclick=e=>{const k=$('kisi');k.hidden=!k.hidden;e.currentTarget.setAttribute('aria-pressed',!k.hidden)};

// kanvas tajam di layar apa pun
const kanvas=(c,gambar)=>{const x=c.getContext('2d'),s={w:0,h:0,x};
  const atur=()=>{const r=Math.min(devicePixelRatio||1,2);s.w=c.clientWidth;s.h=c.clientHeight;c.width=s.w*r;c.height=s.h*r;x.setTransform(r,0,0,r,0,0);gambar(s)};
  const ro=new ResizeObserver(atur);ro.observe(c);atur();return s};

// ---- antrean: M/M/c, 10 pekerjaan per jam, 15 menit per pekerjaan
const TUNGGU={3:21.07,4:3.2,5:.78},WARNA=['#fff','#111'];
let benih=20261;const acak=()=>{benih=benih*16807%2147483647;return benih/2147483647},eksp=m=>-Math.log(1-acak())*m;
const S={m:3,t:0,datang:0,antre:[],mesin:[1,2,3].map(()=>null),keluar:[]};
const maju=dt=>{const akhir=S.t+dt;
  for(;;){let k=S.datang,j=-1;S.mesin.forEach((q,i)=>{if(q&&q.selesai<k){k=q.selesai;j=i}});
    if(k>akhir)break;S.t=k;
    if(j<0){S.antre.push({x:null});S.datang=k+eksp(6)}else{S.keluar.push(S.mesin[j]);S.mesin[j]=null}
    isi()}
  S.t=akhir};
const isi=()=>{while(S.mesin.length>S.m&&!S.mesin[S.mesin.length-1])S.mesin.pop();
  for(let i=0;i<S.m;i++)if(!S.mesin[i]&&S.antre.length){const q=S.antre.shift();q.mulai=S.t;q.selesai=S.t+eksp(15);S.mesin[i]=q}};
const lukis=(s,dt=0)=>{const{x,w,h}=s;if(!w)return;x.clearRect(0,0,w,h);const u=h/5,tepi=parseFloat(getComputedStyle($('atas').querySelector('.bawah')).paddingLeft)||20,xm=w-tepi-u*.46,f=dt?1-Math.exp(-dt*5):1;
  const ke=(q,tx,ty,tr)=>{if(q.x===null){q.x=dt?-u:tx;q.y=ty;q.r=tr}q.x+=(tx-q.x)*f;q.y+=(ty-q.y)*f;q.r+=(tr-q.r)*f};
  const bulat=(a,b,r,k)=>{x.fillStyle=k;x.beginPath();x.arc(a,b,r,0,7);x.fill()};
  x.globalAlpha=.6;for(let a=xm-u*1.5;a>-u;a-=u)for(let b=0;b<5;b++)bulat(a,u*(b+.5),1.6,WARNA[0]);x.globalAlpha=1;
  S.antre.forEach((q,i)=>{ke(q,xm-u*(1.5+Math.floor(i/5)),u*(i%5+.5),u*.2);bulat(q.x,q.y,q.r,WARNA[0])});
  S.mesin.forEach((q,i)=>{const y=u*(i+.5);x.strokeStyle=WARNA[0];x.lineWidth=2;x.beginPath();x.arc(xm,y,u*.42,0,7);x.stroke();
    if(q){ke(q,xm,y,u*.42);bulat(q.x,q.y,q.r,WARNA[0]);const p=Math.min(1,(S.t-q.mulai)/(q.selesai-q.mulai));x.fillStyle=WARNA[1];x.beginPath();x.moveTo(q.x,q.y);x.arc(q.x,q.y,Math.max(0,q.r-3),-Math.PI/2,-Math.PI/2+p*Math.PI*2);x.fill()}});
  S.keluar=S.keluar.filter(q=>{if(!dt)return false;q.x+=dt*w*.35;q.r+=(u*.2-q.r)*f;bulat(q.x,q.y,q.r,WARNA[1]);return q.x<w+u})};
S.datang=eksp(6);maju(400);while(S.antre.length<9||S.antre.length>16)maju(3);
const cv=kanvas($('antre'),s=>lukis(s));

// ---- grafis abstrak: dua lingkaran yang saling menyilang di balik bilah (hiasan)
const bilah=(s,t,k)=>{const{x,w,h}=s;if(!w)return;x.clearRect(0,0,w,h);const n=k.n,g=k.g,j=[];let a=0;for(let i=0;i<n;i++)j.push(g**i);const m=(k.l?k.l(w,h):w)/j.reduce((p,q)=>p+q,0);
  const A=k.a(w,h,t),B=k.b(w,h,t),C=k.c(w,h,t);
  j.forEach((v,i)=>{const b=v*m;x.save();x.beginPath();x.rect(a,0,b*.5+.4,h);x.clip();x.fillStyle='#fff';x.beginPath();x.arc(A[0],A[1],A[2],0,7);x.fill();x.fillStyle='#e1001a';x.beginPath();x.arc(C[0],C[1],C[2],0,7);x.fill();x.restore();
    x.save();x.beginPath();x.rect(a+b*.5,0,b*.5+.4,h);x.clip();x.fillStyle='#111';x.beginPath();x.arc(B[0],B[1],B[2],0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(C[0],C[1],C[2],0,7);x.fill();x.restore();a+=b})};
// r = jari-jari lingkaran putih di belakang foto diri; lingkaran hitam bergerak di sampingnya
const H1={n:18,g:1.1,l:(w,h)=>3.06*h/2.33,a:(w,h,t)=>{const r=h/2.33;return[1.9*r,1.264*r,r]},b:(w,h,t)=>{const r=h/2.33;return[(1.15-.08*Math.sin(t*.35))*r,(1.12+.05*Math.cos(t*.5))*r,.85*r]},c:()=>[-9,-9,0]};
const H2={n:34,g:1.045,a:(w,h,t)=>[w*(.3+.12*Math.sin(t*.25)),h*.62,h*.95],b:(w,h,t)=>[w*(.62-.12*Math.sin(t*.25)),h*.5,h*1.05],c:(w,h,t)=>[w*(.47+.1*Math.cos(t*.3)),h*.55,h*.3]};
const raster=(s,t)=>{const{x,w,h}=s;if(!w)return;x.fillStyle='#e1001a';x.fillRect(0,0,w,h);const d=h/14;
  for(let r=0;r<14;r++)for(let c=0;c*d<w+d;c++){const a=c*d+(r%2)*d/2,b=(r+.5)*d,u=a/h,v=b/h,z=Math.sin(u*2.1+t*.4+Math.sin(v*3+t*.3)*1.1)*Math.cos(v*2.6-u*.9+t*.2);x.fillStyle=z>0?'#fff':'#111';x.beginPath();x.arc(a,b,Math.max(.6,Math.abs(z)*d*.56),0,7);x.fill()}};
const hias=[['hias',(s,t)=>bilah(s,t,H1)],['raster',raster],['hias2',(s,t)=>bilah(s,t,H2)]].map(([i,f],n)=>({e:$(i),f,s:null,on:n===0}));
hias.forEach(q=>q.s=kanvas(q.e,s=>q.f(s,2)));
if(!pelan){const io2=new IntersectionObserver(e=>e.forEach(a=>{hias.find(q=>q.e===a.target).on=a.isIntersecting}));hias.forEach(q=>io2.observe(q.e));
  const gambarHias=t=>{hias.forEach(q=>q.on&&q.f(q.s,2+t/1000));requestAnimationFrame(gambarHias)};requestAnimationFrame(gambarHias)}
const mesin=m=>{S.m=m;while(S.mesin.length<m)S.mesin.push(null);isi();[3,4,5].forEach(i=>$('m'+i).setAttribute('aria-pressed',i===m));tulis();if(pelan){maju(200);lukis(cv)}};
const tulis=()=>{$('mw').textContent=angka(TUNGGU[S.m],1)};saatBahasa.push(tulis);
[3,4,5].forEach(i=>$('m'+i).onclick=()=>mesin(i));
if(!pelan){let lalu=0,tampak=true;const io=new IntersectionObserver(e=>{tampak=e[0].isIntersecting});io.observe($('antre'));
  const jalan=t=>{const dt=Math.min(.05,(t-lalu)/1000);lalu=t;if(tampak){maju(dt*3);lukis(cv,dt)}requestAnimationFrame(jalan)};requestAnimationFrame(jalan)}

// nama bagian yang sedang dibaca
const bagian=$$('article.p,#proyek,#lapangan,#lain,#riwayat,#kontak');
const nama=()=>{let n='';for(const b of bagian)if(b.getBoundingClientRect().top<120)n=[...b.querySelector('h2,h3').childNodes].filter(e=>e.nodeType===3||e.className===bahasa()).map(e=>e.textContent).join('');$('kini').textContent=n};
addEventListener('scroll',nama,{passive:true});saatBahasa.push(nama);

// ---- 2.000 pelanggan
{const N=[582,358,559,273,228],T=[],lbl=$$('#seg span[data-n]');N.forEach((n,g)=>{for(let i=0;i<n;i++)T.push({g,i,a:acak()})});
  const urut=T.map((_,i)=>i).sort((a,b)=>T[a].a-T[b].a);urut.forEach((t,i)=>T[t].u=i);
  let f=1,arah=1,mulai=0,s;
  const letak=()=>{const{w,h}=s,sempit=w<560,br=sempit?[[0,1],[2,3],[4]]:[[0,1,2,3,4]],th=h/br.length,c=[];
    let k=1e9;br.forEach(r=>{const j=r.reduce((a,g)=>a+2*Math.sqrt(N[g]),0);k=Math.min(k,(w-r.length*16)/j,(th-56)/(2*Math.sqrt(Math.max(...r.map(g=>N[g])))))});
    br.forEach((r,b)=>{const j=r.reduce((a,g)=>a+2*k*Math.sqrt(N[g]),0),sela=(w-j)/r.length;let x=sela/2,mx=Math.max(...r.map(g=>k*Math.sqrt(N[g])));r.forEach(g=>{const q=k*Math.sqrt(N[g]);c[g]=[x+q,b*th+2*mx-q+4];x+=2*q+sela;lbl[g].style.left=c[g][0]+'px';lbl[g].style.top=b*th+2*mx+12+'px'})});
    const kol=Math.ceil(Math.sqrt(2000*w/h)),sel=w/kol;
    T.forEach(t=>{const r=k*Math.sqrt(t.i+.5),q=t.i*2.399963;t.x1=c[t.g][0]+r*Math.cos(q);t.y1=c[t.g][1]+r*Math.sin(q);t.x0=(t.u%kol+.5)*sel;t.y0=(Math.floor(t.u/kol)+.5)*sel});s.r=k*.56};
  const titik=()=>{const{x,w,h}=s;x.clearRect(0,0,w,h);for(const t of T){x.fillStyle=t.g%2?'#111':'#fff';let p=Math.max(0,Math.min(1,f*1.5-t.a*.5));p=p<.5?4*p*p*p:1-(-2*p+2)**3/2;x.beginPath();x.arc(t.x0+(t.x1-t.x0)*p,t.y0+(t.y1-t.y0)*p,s.r*(1+(.55-1.05*Math.sqrt(t.i/N[t.g]))*p),0,7);x.fill()}};
  s=kanvas(document.querySelector('#seg canvas'),q=>{s=q;letak();titik()});
  const tombol=()=>{$('segb').textContent=arah>0?pilih('Campur lagi 2.000 pelanggan','Mix the 2,000 customers'):pilih('Kelompokkan jadi lima','Sort them into five')};saatBahasa.push(tombol);
  const gerak=t=>{const d=(t-mulai)/1400;f=arah>0?Math.min(1,d):Math.max(0,1-d);titik();if(d<1)requestAnimationFrame(gerak);else if(arah>0)$('seg').classList.remove('campur')};
  $('segb').onclick=()=>{arah=-arah;tombol();if(arah<0||pelan)$('seg').classList.toggle('campur',arah<0);if(pelan){f=arah>0?1:0;titik();return}mulai=performance.now();requestAnimationFrame(gerak)}}

// ---- tebak sel surya: 0-3 cacat tetapi lolos, 4-7 baik tetapi ditolak
{const U=[4,0,1,6,2,5,3,7],d=$$('.deret i');let n=0,benar=0,jawab=null;
  const awal=['Sel ini cacat atau baik?','Is this cell defective or good?'],ket=['Program kami salah menebak delapan foto ini. Coba tebak sendiri.','Our program guessed all eight of these photos wrong. Try it yourself.'];
  const tulisSel=()=>{const c=$('selc'),b=$('selb'),t=(e,a)=>e.textContent=pilih(...a);b.hidden=jawab!==null||n>7;
    if(n>7){t($('selt'),[`Tebakan Anda benar ${benar} dari 8`,`You got ${benar} of 8 right`]);t($('selk'),['Program kami salah di delapan foto ini. Dari seluruh 394 foto uji, salahnya 32.','Our program got these eight wrong. Across all 394 test photos it got 32 wrong.']);t(c,['Ulangi','Start over']);return}
    $('selg').src=$('selg').src.replace(/sel\d(?=\.jpg)/,'sel'+U[n]);const cacat=U[n]<4;
    if(jawab===null){t($('selt'),awal);t($('selk'),ket);t(c,['Cacat','Defective']);t(b,['Baik','Good'])}
    else{t($('selt'),jawab===cacat?['Benar','Correct']:['Belum tepat','Not quite']);t($('selk'),cacat?['Sel ini cacat. Program kami mengira baik, jadi sel ini lolos.','This cell is defective. Our program thought it was good and let it pass.']:['Sel ini baik. Program kami mengira cacat, jadi sel ini ditolak.','This cell is good. Our program thought it was defective and rejected it.']);t(c,n<7?['Foto berikutnya','Next photo']:['Lihat hasil','See the result'])}};
  const tebak=v=>{if(n>7){n=benar=0;d.forEach(e=>e.className='')}else if(jawab===null){jawab=v;const ok=v===(U[n]<4);benar+=ok;d[n].className=ok?'ya':'tidak';tulisSel();return}else{n++;jawab=null}
    if(d[n])d[n].className='kini';tulisSel()};
  $('selc').onclick=()=>tebak(true);$('selb').onclick=()=>tebak(false);saatBahasa.push(tulisSel)}

// ---- EOQ: 12.000 unit per tahun, 500 sekali pesan, 8 simpan per unit
{const g=$('eoqs'),bt=$$('.kurva svg g'),hitung=()=>{const q=+g.value,c=12e3/q*500+q/2*8,min=Math.sqrt(2*12e3*500*8),l=((q-300)/2700*792.6+3.7)/8,y=100-c/240,naik=Math.round((c/min-1)*100);
    $('eoqm').style.cssText=`left:${l}%;top:${y}%`;$('eoqd').style.cssText=`left:${l}%;height:${100-y}%`;bt.forEach((e,i)=>e.classList.toggle('pilih1',i===Math.round((q-300)/25)));$('eoqq').textContent=angka(q);$('eoqc').textContent=angka(c);
    $('eoqt').textContent=naik?pilih(`${naik}% di atas biaya terendah`,`${naik}% above the lowest cost`):pilih('Ini biaya terendahnya','This is the lowest cost')};
  g.oninput=hitung;saatBahasa.push(hitung);hitung()}

// ---- peta
{const o=$('petan'),svg=document.querySelector('.peta svg'),B=svg.viewBox.baseVal;let l;
  const kena=e=>{const c=e.target.closest('.situs circle');if(l)l.classList.remove('kena');l=c;if(!c){o.hidden=true;return}c.classList.add('kena');o.textContent=c.dataset.n;const x=c.cx.baseVal.value/B.width*100;o.style.left=Math.min(88,Math.max(12,x))+'%';o.style.top=c.cy.baseVal.value/B.height*100+'%';o.hidden=false};
  svg.addEventListener('pointerover',kena);svg.addEventListener('click',kena);svg.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')kena({target:svg})});
  if(pelan)svg.pauseAnimations?.()}

// ---- salin email
$('salin').onclick=e=>{const b=e.currentTarget,a=b.innerHTML;navigator.clipboard.writeText('radhityaguntoroadhi@gmail.com').then(()=>{b.textContent=pilih('Tersalin','Copied')},()=>{b.textContent=pilih('Pilih teksnya lalu salin','Select the text to copy')}).then(()=>setTimeout(()=>{b.innerHTML=a},2500))};

let simpan;try{simpan=localStorage.getItem('bahasa')}catch{}
if(simpan==='en')pasangBahasa('en');nama();
}
