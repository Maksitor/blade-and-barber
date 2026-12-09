import { getSlots, toTime, localDate } from './booking.js';
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
// Keep content readable if script initialization fails.
const menu = $('.menu-toggle'), nav = $('#nav');
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open navigation');}
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close navigation':'Open navigation');});
nav.addEventListener('click',e=>{if(e.target.closest('a'))closeMenu();});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){closeMenu();menu.focus();}});
document.addEventListener('click',e=>{if(nav.classList.contains('open')&&!nav.contains(e.target)&&!menu.contains(e.target))closeMenu();});
matchMedia('(min-width:901px)').addEventListener('change',e=>{if(e.matches)closeMenu();});
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const reveals=$$('.reveal');
if(!reduced&&'IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}}},{threshold:0.05});reveals.forEach(el=>observer.observe(el));}else reveals.forEach(el=>el.classList.add('visible'));
const navLinks=$$('#nav a:not(.button)');
const navSections=navLinks.map(a=>$(a.getAttribute('href')));
let pending=false;
function updateScroll(){pending=false;const max=document.documentElement.scrollHeight-innerHeight;$('.header-progress').style.transform=`scaleX(${max>0?Math.min(1,Math.max(0,scrollY/max)):0})`;let active=-1;navSections.forEach((s,i)=>{if(s.getBoundingClientRect().top<=140)active=i;});navLinks.forEach((a,i)=>{if(i===active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});const r=$('#booking').getBoundingClientRect();$('.mobile-book').classList.toggle('is-hidden',scrollY<180||(r.top<innerHeight*.65&&r.bottom>0));}
function onScroll(){if(!pending){pending=true;requestAnimationFrame(updateScroll);}}
addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',onScroll);updateScroll();
// Gallery filtering and modal navigation stay in sync.
const gallery=$$('.gallery-item'), dialog=$('#lightbox');let visible=[...gallery],current=0,trigger=null;
$$('[data-filter]').forEach(button=>button.addEventListener('click',()=>{const filter=button.dataset.filter;$$('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));visible=gallery.filter(item=>filter==='all'||item.dataset.category===filter);gallery.forEach(item=>item.hidden=!visible.includes(item));$('.gallery-grid').classList.toggle('filtered',filter!=='all');$('#gallery-count').textContent=`${visible.length} visuals`; }));
function showImage(i){current=(i+visible.length)%visible.length;const item=visible[current],img=item.querySelector('img');$('#lightbox-image').src=img.currentSrc||img.src;$('#lightbox-image').alt=img.alt;$('#lightbox-caption').textContent=item.dataset.caption;$('#lightbox-index').textContent=`${current+1} / ${visible.length}`;}
gallery.forEach(item=>item.addEventListener('click',()=>{trigger=item;showImage(visible.indexOf(item));if(typeof dialog.showModal==='function'){dialog.showModal();$('#close-lightbox').focus();}else{window.open(item.querySelector('img').src,'_blank','noopener');}}));
$('#close-lightbox').addEventListener('click',()=>dialog.close());$('#prev-image').addEventListener('click',()=>showImage(current-1));$('#next-image').addEventListener('click',()=>showImage(current+1));
dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
dialog.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){e.preventDefault();showImage(current-1);}if(e.key==='ArrowRight'){e.preventDefault();showImage(current+1);}});dialog.addEventListener('close',()=>trigger?.focus());
// Local-only booking demo. No personal data, persistence or network submission.
const form=$('#booking-form'),date=$('#date'),service=$('#service'),time=$('#time'),result=$('#form-result');
date.min=localDate();
function selection(){const option=service.selectedOptions[0];return {duration:Number(option?.dataset.duration)||0,price:Number(option?.dataset.price)||0};}
function summary(){const {duration,price}=selection();$('#summary-price').textContent=duration?`$${price}`:'—';$('#summary-duration').textContent=duration?`${duration} min`:'—';const [h,m]=time.value.split(':').map(Number);$('#summary-end').textContent=time.value&&duration?toTime(h*60+m+duration):'—';}
function updateTimes(){const old=time.value,{duration}=selection();date.min=localDate();const slots=getSlots(date.value,duration);time.replaceChildren(new Option(slots.length?'Select time':'No sample times',''));slots.forEach(value=>time.add(new Option(value,value)));time.disabled=!slots.length;if(slots.includes(old))time.value=old;$('#time-note').textContent=!date.value||!duration?'Select a service and date to see sample times.':date.value<date.min?'Choose today or a future date.':new Date(date.value+'T12:00:00').getDay()===0?'Closed on Sundays. Choose another day.':slots.length?'Sample times only — not live availability.':'No sample slots remain for this date and duration.';summary();}
form.addEventListener('input',()=>{result.textContent='';});service.addEventListener('change',updateTimes);date.addEventListener('change',updateTimes);time.addEventListener('change',summary);
$$('[data-service]').forEach(link=>link.addEventListener('click',()=>{service.value=link.dataset.service;result.textContent='';updateTimes();}));
form.addEventListener('submit',e=>{e.preventDefault();const {duration}=selection();const slots=getSlots(date.value,duration);if(!form.reportValidity()||!slots.includes(time.value)){result.textContent='Please choose a service, a valid date and one of the sample times.';updateTimes();return;}result.textContent=`Demo preview: ${service.selectedOptions[0].textContent}, ${date.value} at ${time.value}–${$('#summary-end').textContent}, ${$('#barber').value}. Nothing was sent or booked.`;});
updateTimes();form.querySelector('[type=submit]').disabled=false;
$('#year').textContent=new Date().getFullYear();
document.documentElement.classList.add('js');
if(import.meta.env?.BASE_URL!==undefined){import('./icons.js').catch(()=>{});}
