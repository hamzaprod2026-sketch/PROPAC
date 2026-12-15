
document.addEventListener('DOMContentLoaded',()=>{
 const header=document.querySelector('.site-header'),toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('.nav-links'),top=document.querySelector('.back-top');
 const update=()=>{header?.classList.toggle('scrolled',window.scrollY>30);top?.classList.toggle('visible',window.scrollY>500)};
 window.addEventListener('scroll',update,{passive:true});update();
 toggle?.addEventListener('click',()=>{const open=nav.classList.toggle('open');document.body.classList.toggle('menu-open',open);toggle.setAttribute('aria-expanded',String(open));toggle.textContent=open?'×':'☰'});
 nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');document.body.classList.remove('menu-open');toggle?.setAttribute('aria-expanded','false');toggle.textContent='☰'}));
 document.querySelector('#year')?.replaceChildren(String(new Date().getFullYear()));
 const current=location.pathname.split('/').pop().replace('.html','')||'index';
 document.querySelectorAll('.nav-links a').forEach(a=>{const dest=a.getAttribute('href')||'';if(dest.endsWith(current+'.html')||(current==='index'&&dest.endsWith('index.html')))a.classList.add('active')});
 if(window.gsap&&window.ScrollTrigger&&!matchMedia('(prefers-reduced-motion: reduce)').matches){gsap.registerPlugin(ScrollTrigger);gsap.utils.toArray('.reveal').forEach(el=>gsap.fromTo(el,{autoAlpha:0,y:26},{autoAlpha:1,y:0,duration:.75,ease:'power2.out',scrollTrigger:{trigger:el,start:'top 88%',once:true}}));}
 if(window.Swiper&&document.querySelector('.swiper'))new Swiper('.swiper',{slidesPerView:1,spaceBetween:18,breakpoints:{700:{slidesPerView:2},1000:{slidesPerView:3}},navigation:{nextEl:'.swiper-next',prevEl:'.swiper-prev'}});
 document.querySelectorAll('[data-mail-form]').forEach(form=>form.addEventListener('submit',e=>{
   e.preventDefault();if(!form.reportValidity())return;
   const data=new FormData(form),kind=form.dataset.mailForm;
   const subject=kind==='careers'?'Candidature spontanée PROPAC — '+(data.get('role')||'Profil'): 'Demande de contact PROPAC — '+(data.get('subject')||'Information');
   let body='';
   for(const [key,value] of data.entries()){if(key==='cv'){if(value&&value.name)body+='CV à joindre manuellement : '+value.name+'\n';continue;}if(value)body+=key.toUpperCase()+': '+value+'\n';}
   const href='mailto:contact@propac.ma?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
   const status=form.querySelector('.form-status');status.textContent='Votre application de messagerie va s’ouvrir. '+(kind==='careers'?'Pensez à joindre votre CV.':'Vérifiez le message avant de l’envoyer.');
   window.location.href=href;
 }));
});
