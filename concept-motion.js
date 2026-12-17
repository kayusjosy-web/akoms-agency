(()=>{
 const toggle=document.querySelector('.menu'),navigation=document.querySelector('.nav');
 if(toggle&&navigation){navigation.addEventListener('click',event=>{if(event.target.closest('a')){navigation.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.textContent='Menu'}});document.addEventListener('keydown',event=>{if(event.key==='Escape'&&navigation.classList.contains('open')){navigation.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.textContent='Menu';toggle.focus()}})}
 if(!('IntersectionObserver'in window)||!window.matchMedia||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(!entry.isIntersecting)return;const element=entry.target;if(typeof element.animate==='function')element.animate([{opacity:.65,transform:'translateY(14px)'},{opacity:1,transform:'translateY(0)'}],{duration:650,easing:'cubic-bezier(.22,1,.36,1)'});observer.unobserve(element)}),{threshold:.08});
 document.querySelectorAll('main section,.card,.gallery img').forEach(element=>observer.observe(element));
})();
