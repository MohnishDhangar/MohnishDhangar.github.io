const mobile = matchMedia('(max-width:740px)');
const menu=document.querySelector('.menu'),nav=document.getElementById('nav');
function menuState(open) {
  nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',String(open));menu.textContent=open?'Close':'Menu';
}
menu.addEventListener('click',()=>menuState(!nav.classList.contains('open')));
nav.addEventListener('click',()=>menuState(false));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){menuState(false);menu.focus();}});
mobile.addEventListener('change',()=>menuState(false));
const links=[...nav.querySelectorAll('a')];
function activeSection() {
  let active=links.filter(a=>document.querySelector(a.hash).getBoundingClientRect().top<=125).at(-1);
  if (window.scrollY+window.innerHeight>=document.documentElement.scrollHeight-2) active=links.at(-1);
  for(const a of links){if(a===active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');}
}
window.addEventListener('scroll',activeSection,{passive:true});activeSection();
const copy=document.getElementById('copy');
copy.addEventListener('click',async()=>{
  const email='mohnishdhangar@gmail.com';
  try{await navigator.clipboard.writeText(email);copy.textContent='Copied';document.getElementById('copy-status').textContent='Email address copied.';}
  catch{window.prompt('Copy the email address',email);}
});
