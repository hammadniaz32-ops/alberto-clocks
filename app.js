const money=n=>'PKR '+Number(n).toLocaleString('en-PK');
let catalogue=[];
const grid=document.getElementById('productGrid');
function renderProducts(category='All'){
 const items=catalogue.filter(p=>category==='All'||p.category===category);
 grid.innerHTML=items.map(p=>`<article class="product-card" data-id="${p.id}" tabindex="0" aria-label="View ${p.name}"><div class="product-photo"><img loading="lazy" src="${p.image}" alt="${p.name}"><span class="product-tag">${p.tag}</span><button class="quick-view" aria-label="Quick view ${p.name}">↗</button></div><div class="product-meta"><div><h3>${p.name}</h3><small>${p.brand} · ${p.type}</small></div><span class="product-price">${money(p.price)}</span></div></article>`).join('');
}
fetch('assets/products.json').then(r=>{if(!r.ok)throw Error('catalogue');return r.json()}).then(data=>{catalogue=data;renderProducts();renderPrices()}).catch(()=>{grid.innerHTML='<p>Could not load the catalogue. Please run this site using the included local server instructions.</p>'});
function showProduct(id){const p=catalogue.find(x=>x.id===Number(id));if(!p)return;document.getElementById('modalImage').src=p.image;document.getElementById('modalImage').alt=p.name;document.getElementById('modalCategory').textContent=p.category+' / '+p.type;document.getElementById('modalName').textContent=p.name;document.getElementById('modalDesc').textContent=p.desc;document.getElementById('modalPrice').textContent=money(p.price);const m=document.getElementById('productModal');m.classList.add('open');m.setAttribute('aria-hidden','false');document.body.style.overflow='hidden'}
grid.addEventListener('click',e=>{const card=e.target.closest('.product-card');if(card)showProduct(card.dataset.id)});
grid.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.classList.contains('product-card')){e.preventDefault();showProduct(e.target.dataset.id)}});
document.querySelectorAll('[data-close]').forEach(el=>el.addEventListener('click',closeModal));document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal()});
function closeModal(){const m=document.getElementById('productModal');m.classList.remove('open');m.setAttribute('aria-hidden','true');document.body.style.overflow=''}
document.getElementById('filters').addEventListener('click',e=>{const b=e.target.closest('.filter');if(!b)return;document.querySelectorAll('.filter').forEach(x=>x.classList.remove('active'));b.classList.add('active');renderProducts(b.dataset.category)});
function renderPrices(){document.getElementById('priceTable').innerHTML=catalogue.map((p,i)=>`<div class="price-row"><span>${String(i+1).padStart(2,'0')}</span><b>${p.name}</b><small>${p.category} · ${p.type}</small><strong>${money(p.price)}</strong></div>`).join('')}
const nav=document.getElementById('nav');document.getElementById('menuToggle').addEventListener('click',()=>nav.classList.toggle('open'));nav.addEventListener('click',e=>{if(e.target.matches('a')){nav.querySelectorAll('a').forEach(a=>a.classList.remove('active'));e.target.classList.add('active');nav.classList.remove('open')}});
const countKey='alberto_demo_visits';let visits=Number(localStorage.getItem(countKey)||0)+1;localStorage.setItem(countKey,visits);document.getElementById('visitorCount').textContent=visits.toLocaleString();
document.getElementById('year').textContent=new Date().getFullYear();
function tick(){const now=new Date();const date=now.toLocaleDateString(undefined,{weekday:'short',year:'numeric',month:'short',day:'numeric'});const time=now.toLocaleTimeString();const txt=`${date} · ${time} · `;document.getElementById('tickerText').textContent=`${txt} KARACHI, PAKISTAN　✦　ALBERTO WATCH COMPANY　✦　TIME IS YOURS　✦　${txt} KARACHI, PAKISTAN　✦　ALBERTO WATCH COMPANY　✦　`;}
tick();setInterval(tick,1000);
if('geolocation'in navigator){navigator.geolocation.getCurrentPosition(pos=>{const loc=`Location: ${pos.coords.latitude.toFixed(2)}°, ${pos.coords.longitude.toFixed(2)}°`;document.getElementById('tickerText').textContent+='　✦　'+loc+'　✦　';},()=>{}, {timeout:5000,maximumAge:60000})}
// Accessible contact form validation
const contactForm=document.getElementById('contactForm');
const validators={
 name:v=>v.trim().length>=2&&v.trim().length<=60? '':'Please enter your full name (2–60 characters).',
 email:v=>/^[A-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Z0-9](?:[A-Z0-9-]{0,61}[A-Z0-9])?(?:\.[A-Z0-9](?:[A-Z0-9-]{0,61}[A-Z0-9])?)+$/i.test(v.trim())? '':'Please enter a valid email, e.g. name@gmail.com.',
 phone:v=>/^(?:03\d{9}|\+923\d{9}|923\d{9})$/.test(v.replace(/[\s-]/g,''))? '':'Enter a valid Pakistan mobile number, e.g. 03XXXXXXXXX.',
 location:v=>v.trim().length>=2? '':'Please enter your city and country.',
 message:v=>v.trim().length>=5? '':'Please enter at least 5 characters.'
};
function validateField(field){
 const rule=validators[field.name]; if(!rule)return true;
 const message=rule(field.value); const error=document.getElementById(field.name+'Error');
 field.setCustomValidity(message); field.classList.toggle('invalid',Boolean(message));
 if(error)error.textContent=message;
 return !message;
}
Object.keys(validators).forEach(name=>{const field=contactForm.elements[name];field.addEventListener('input',()=>validateField(field));field.addEventListener('blur',()=>validateField(field));});
contactForm.addEventListener('submit',e=>{
 e.preventDefault();let valid=true;
 Object.keys(validators).forEach(name=>{const field=contactForm.elements[name];if(!validateField(field))valid=false;});
 if(!valid){contactForm.querySelector(':invalid')?.focus();document.getElementById('formNote').textContent='Please fix the highlighted fields and try again.';return;}
 const d=new FormData(contactForm);
 const subject=encodeURIComponent('Alberto Clocks enquiry — '+d.get('topic'));
 const body=encodeURIComponent(`Name: ${d.get('name')}\nEmail: ${d.get('email')}\nPhone: ${d.get('phone')}\nLocation: ${d.get('location')}\nTopic: ${d.get('topic')}\n\n${d.get('message')}`);
 document.getElementById('formNote').textContent='Opening your email app with the validated enquiry details…';
 window.location.href=`mailto:hammadniaz32@gmail.com?subject=${subject}&body=${body}`;
});
