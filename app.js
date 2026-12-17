
const homes=[{"id": "802874832175452285", "name": "Dohány", "place": "Près de la Grande Synagogue", "rooms": 5, "beds": 8, "baths": 2, "tag": [318, 383, 101], "images": ["assets/a23_3.jpg", "assets/a23_0.jpg", "assets/a23_2.jpg", "assets/a23_1.jpg", "assets/a23_4.jpg"], "rates": [[566, 669], [566, 669], [566, 669], [566, 669]], "lat": 47.496, "lon": 19.0658}, {"id": "48712555", "name": "Blaha Lujza", "place": "Près de Rákóczi tér", "rooms": 5, "beds": 8, "baths": 2, "tag": [457, 313, 126], "images": ["assets/a22_0.jpg", "assets/a22_3.jpg", "assets/a22_2.jpg", "assets/a22_4.jpg", "assets/a22_1.jpg"], "rates": [[521, 643], [521, 643], [521, 643], [541, 663]], "lat": 47.4969, "lon": 19.0709}, {"id": "45314461", "name": "Rózsák", "place": "VIIᵉ · Près du New York Café", "rooms": 6, "beds": 8, "baths": 3, "tag": [473, 178, 101], "images": ["assets/a4_3.jpg", "assets/p4.jpg", "assets/a4_2.jpg", "assets/a4_4.jpg", "assets/a4_1.jpg"], "rates": [[577, 689], [577, 689], [577, 689], [594, 706]], "lat": 47.5007, "lon": 19.0733}, {"id": "45595235", "name": "Corvin", "place": "Promenade Corvin", "rooms": 6, "beds": 9, "baths": 3, "tag": [448, 497, 91], "images": ["assets/p5.jpg", "assets/a5_3.jpg", "assets/a5_2.jpg", "assets/a5_4.jpg", "assets/a5_1.jpg"], "rates": [[586, 684], [586, 684], [586, 684], [607, 705]], "lat": 47.4877, "lon": 19.0707},{"id": "1481058560981053269", "name": "Király", "place": "Rue Király, près de l’Opéra", "rooms": 5, "beds": 9, "baths": 2, "tag": [318, 99, 94], "images": ["assets/kiraly-1.jpg", "assets/kiraly-2.jpg", "assets/kiraly-3.jpg", "assets/kiraly-4.jpg", "assets/kiraly-5.jpg"], "rates": [[1069, null], [1134, null], [1200, null], [1266, null]], "lat": 47.50293, "lon": 19.06357}],tickets=["assets/image1.png", "assets/image2.png"],mapImg='assets/city.png';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)], icon=s=>'<svg aria-hidden="true"><use href="#'+s+'"/></svg>';
const fare=[151,134];
const money=(euros,decimals=0)=>euros.toLocaleString('fr-FR',{useGrouping:'always',minimumFractionDigits:decimals,maximumFractionDigits:decimals})+' €';
function budget(h){
 const rent=h.rates[n-6][d], flights=n*fare[d], total=rent+flights;
 const cents=total*100, low=Math.floor(cents/n), extra=cents%n;
 const average=money(Math.round(cents/n)/100,2);
 const distribution=extra?(n-extra)+' × '+money(low/100,2)+' + '+extra+' × '+money((low+1)/100,2):n+' × '+average;
 return {rent,flights,total,average,extra,distribution}
}
const params=new URLSearchParams(location.search);
let n=[6,7,8,9].includes(Number(params.get('voyageurs')))?Number(params.get('voyageurs')):8;
let d=params.get('janvier')==='22'?1:0;
function selectionURL(){
 const dest=new URL(location.pathname,location.origin);
 dest.searchParams.set('voyageurs',n);dest.searchParams.set('janvier',15+d*7);
 return dest.href
}
let timer;
$('#share').onclick=async()=>{
 const dest=selectionURL();
 if(navigator.share && matchMedia('(pointer:coarse)').matches){
  try{await navigator.share({title:document.title,url:dest});return}catch(err){if(err.name==='AbortError')return}
 }
 try{await navigator.clipboard.writeText(dest); const notice=$('#notice');notice.textContent='Lien copié pour '+n+' voyageurs';notice.hidden=false;clearTimeout(timer);timer=setTimeout(()=>notice.hidden=true,2800)}
 catch{popup('Lien à partager','<div class="legal"><input aria-label="Lien de la sélection" id="copyLink" readonly></div>','credits');$('#copyLink').value=dest;$('#copyLink').select()}
};
const modal=$('#modal'),body=$('#body'),grid=$('#grid');
function url(h){return 'https://www.airbnb.fr/rooms/'+h.id+'?adults='+n+'&check_in=2027-01-'+(15+d*7)+'&check_out=2027-01-'+(18+d*7)}
function galleryBtns(){return '<button class="prev" aria-label="Photo précédente">'+icon('left')+'</button><button class="next" aria-label="Photo suivante">'+icon('right')+'</button>'}
function features(h){return [['bed',h.beds,'lits'],['room',h.rooms,'chambres'],['bath',h.baths,'salles de bain']].map(([ic,v,s])=>'<div class="feature"><div>'+icon(ic)+v+'</div><span>'+s+'</span></div>').join('')}
function touch(el,fn){let a;el.addEventListener('touchstart',ev=>{a=ev.touches[0]},{passive:true});el.addEventListener('touchend',ev=>{if(!a)return;const x=ev.changedTouches[0].clientX-a.clientX,y=ev.changedTouches[0].clientY-a.clientY;if(Math.abs(x)>45&&Math.abs(x)>Math.abs(y)*1.5)fn(x<0?1:-1);a=null},{passive:true})}
let activePhoto=null;
homes.forEach((h,i)=>{
 h.photo=0;
 const el=document.createElement('article');el.className='property';el.id='home'+i;
 el.innerHTML='<div class="gallery"><button class="expand" aria-label="Agrandir les photos de '+h.name+'"><img alt="'+h.name+'"></button>'+galleryBtns()+'<span class="counter"></span></div><h3><a target="_blank" rel="noopener">'+h.name+icon('arrow')+'</a></h3><button class="loc">'+icon('pin')+h.place+'</button><div class="features">'+features(h)+'</div><div class="pricearea"><div class="parts rent"></div><div class="parts air"></div><div class="totalline"></div><button class="cost" type="button" aria-haspopup="dialog"></button></div><p class="share hide">Un lit double à partager à neuf</p>';
 grid.append(el);h.el=el;const find=q=>el.querySelector(q);
 h.move=by=>{h.photo=(h.photo+by+h.images.length)%h.images.length;find('img').src=h.images[h.photo];find('.counter').textContent=(h.photo+1)+' / '+h.images.length;if(activePhoto===h){$('.big img').src=h.images[h.photo];$('#count').textContent=find('.counter').textContent}};
 find('.cost').onclick=()=>{
 const b=budget(h);
 popup(h.name+' · '+n+' voyageurs','<div class="bill"><div>Vols aller-retour <strong>'+n+' × '+money(fare[d])+' = '+money(b.flights)+'</strong></div><div>Logement entier, 3 nuits <strong>'+money(b.rent)+'</strong></div><div>Total du groupe <strong>'+money(b.total)+'</strong></div><p>Répartition au centime près</p><b>'+b.distribution+'</b></div>','credits')
};
 find('.prev').onclick=()=>h.move(-1);find('.next').onclick=()=>h.move(1);touch(find('.gallery'),h.move);find('.expand').onclick=()=>showPhotos(h);find('.loc').onclick=()=>showMap(i);h.move(0)
});
function options(){return homes.filter(h=>h.rates[n-6][d]!=null)}
function draw(){
 $$('[data-n]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.n===n));
 $$('[data-d]').forEach((b,k)=>{b.setAttribute('aria-pressed',k===d);b.querySelector('.total').textContent=money(fare[k]*n)+' pour '+n});
 $('#out').textContent='Ven. '+(15+7*d);$('#back').textContent='Lun. '+(18+7*d);
 $('#subtitle').textContent='Vol aller-retour + 3 nuits du '+(15+7*d)+' au '+(18+7*d)+' janvier';
 const rental=h=>h.rates[n-6][d];
 grid.replaceChildren();
 grid.classList.toggle('five',options().length===5);
 grid.setAttribute('aria-label',options().length+' appartements');
 options().sort((a,b)=>rental(a)-rental(b)).forEach(h=>{
  grid.append(h.el);const find=q=>h.el.querySelector(q);
  find('h3 a').href=url(h);find('h3 a').setAttribute('aria-label',h.name+' sur Airbnb pour '+n+' voyageurs');
  const b=budget(h);
  find('.rent').innerHTML='<span>Logement entier · 3 nuits</span><strong>'+money(b.rent)+'</strong>';
  find('.air').innerHTML='<span>Vols A/R · '+n+' × '+money(fare[d])+'</span><strong>'+money(b.flights)+'</strong>';
  find('.totalline').innerHTML='<span>Total pour '+n+'</span><strong>'+money(b.total)+'</strong>';
  find('.cost').innerHTML='<span>'+(b.extra?'≈ ':'')+b.average+'</span> <small>/ pers.</small><i aria-hidden="true">i</i>';
  find('.cost').setAttribute('aria-label',b.average+' par personne. Voir la répartition pour '+h.name);
  find('.share').classList.toggle('hide',h.beds>=n);
  const a=find('.pricearea');a.classList.remove('pricein');void a.offsetWidth;a.classList.add('pricein')
 });
 if(location.protocol.startsWith('http')&&(location.search||n!==8||d!==0))history.replaceState(null,'',selectionURL());
 $('#status').textContent=n+' voyageurs. '+$('#subtitle').textContent+'. '+options().map(h=>h.name+' '+budget(h).average+' par personne').join('. ')
}
$$('[data-n]').forEach(b=>b.onclick=()=>{n=+b.dataset.n;draw()});$$('[data-d]').forEach(b=>b.onclick=()=>{d=+b.dataset.d;draw()});
function popup(title,html,mode){$('#modalTitle').textContent=title;body.innerHTML=html;modal.className=mode;modal.showModal();modal.scrollTop=0}
$('.close').onclick=()=>modal.close();modal.onclose=()=>{activePhoto=null;body.replaceChildren()};modal.addEventListener('click',e=>{if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}});
function showPhotos(h){activePhoto=h;popup(h.name+(h.name==='Király'?' · 9 lits hors canapé':''),'<div class="big"><img alt="Appartement '+h.name+'">'+galleryBtns()+'</div><div class="photoend row spread"><b id="count"></b><a href="'+url(h)+'" target="_blank" rel="noopener">Voir sur Airbnb '+icon('arrow')+'</a></div>','photos');$('.big .next').onclick=()=>h.move(1);$('.big .prev').onclick=()=>h.move(-1);touch($('.big'),h.move);h.move(0)}
document.addEventListener('keydown',e=>{if(activePhoto&&['ArrowLeft','ArrowRight'].includes(e.key))activePhoto.move(e.key==='ArrowRight'?1:-1)});
$('#flights').onclick=()=>popup('Genève – Budapest · easyJet','<div class="shots legal">'+tickets.map((src,i)=>'<strong>'+(i?'22 – 25':'15 – 18')+' janvier · '+money(n*fare[i])+' à '+n+'</strong><img alt="Tarif individuel easyJet" src="'+src+'">').join('')+'<a href="https://www.easyjet.com/fr" target="_blank" rel="noopener">Voir les vols sur easyJet '+icon('arrow')+'</a></div>','flight');
function showMap(sel=-1,printMode=false){
 const dist=(h,lat,lon)=>Math.hypot((h.lat-lat)*111.2,(h.lon-lon)*75.15).toFixed(1).replace('.',',')+' km';
 const label=(x,y,u,v,s,col,w)=>'<path d="M'+x+' '+y+' L'+Math.max(u,Math.min(x,u+w))+' '+(v+15)+'" stroke="'+col+'" stroke-width="2"/><circle cx="'+x+'" cy="'+y+'" r="6" fill="'+col+'" stroke="white" stroke-width="2"/><rect x="'+u+'" y="'+v+'" rx="7" width="'+w+'" height="31" fill="'+col+'"/><text x="'+(u+w/2)+'" y="'+(v+21)+'" fill="white" text-anchor="middle" font-size="16" stroke="none" font-weight="800">'+s+'</text>';
 let content='<div class="mapbody"><svg viewBox="0 0 670 585" xmlns="http://www.w3.org/2000/svg" aria-label="Les appartements à Pest, le centre et les bars" style="stroke:none"><image href="'+mapImg+'" width="1420.8" height="1065.6" x="-637" y="-177"/><rect width="670" height="585" fill="#fffffe" opacity=".46"/><ellipse cx="253" cy="263" rx="66" ry="48" fill="#ff803b" opacity=".31"/><ellipse cx="230" cy="117" rx="58" ry="35" fill="#ff803b" opacity=".31"/>';
 const pos=(lat,lon)=>[((lon+180)/360*16384-9057)*355.2-637,((1-Math.asinh(Math.tan(lat*Math.PI/180))/Math.PI)*8192-5728)*355.2-177];
 const pin=(lat,lon,u,v,s,col,w)=>label(...pos(lat,lon),u,v,s,col,w);
 content+=pin(47.4979,19.0554,13,328,'Deák · Centre','#066d63',135)+pin(47.49693,19.06331,125,373,'Szimpla Kert','#bb3b0c',134)+pin(47.5051,19.0604,67,65,'Nagymező','#bb3b0c',116);
 for(const [j,h] of options().entries()){const [x,y,w]=h.tag;content+='<a href="'+url(h).replaceAll('&','&amp;')+'" target="_blank" rel="noopener">'+pin(h.lat,h.lon,x,y,h.name,j===sel?'#224fc8':'#132741',w)+'</a>'}
 content+='</svg></div><div class="distance"><b class="col">Appartement</b><b class="col">Centre · Deák</b><b class="col">Szimpla Kert</b>'+options().map((h,i)=>'<a class="'+(sel===i?'picked':'')+'" href="'+url(h)+'" target="_blank" rel="noopener">'+h.name+' '+icon('arrow')+'</a><span>'+dist(h,47.4979,19.0554)+'</span><span>'+dist(h,47.49693,19.06331)+'</span>').join('')+'</div><div class="mapfoot">Distances à vol d’oiseau. En orange, les bars du quartier juif et de Nagymező. Positions Airbnb approximatives. <a target="_blank" rel="noopener" href="https://www.openstreetmap.org/copyright">© OpenStreetMap</a></div>';
 if(printMode){$('#printedMap').innerHTML='<h2>Appartements et sorties</h2>'+content;return}
 popup('Appartements et sorties',content,'map');const m=$('.mapbody');m.scrollLeft=Math.max(0,(m.scrollWidth-m.clientWidth)/2)
}
window.addEventListener('beforeprint',()=>showMap(-1,true));
$('#openmap').onclick=()=>showMap();
$('#sources').onclick=()=>popup('Sources','<div class="legal"><p>Photos, capacités et prix des logements pour les trois nuits sur Airbnb, relevés le 17 décembre 2026.</p>'+options().map(h=>'<p><a target="_blank" rel="noopener" href="'+url(h)+'">'+h.name+' '+icon('arrow')+'</a></p>').join('')+'<p>Vols easyJet d’après les deux captures pour un passager. Même tarif supposé pour chaque voyageur.</p><p><a href="https://www.timeout.com/budapest/things-to-do/best-nightlife-in-budapest" target="_blank" rel="noopener">Time Out Budapest</a> · <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap contributors</a></p><p>Panorama recadré de Budapest · <a href="https://commons.wikimedia.org/wiki/File:Budapest_Parliament_Sunset_Danube_River_Panorama_2026.jpg" target="_blank" rel="noopener">Tolga Bakı</a> · <a target="_blank" rel="noopener" href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a></p></div>','credits');
draw()
