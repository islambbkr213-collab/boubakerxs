(function(){
  var b=document.createElement('div');b.className='pblur';b.setAttribute('aria-hidden','true');document.body.appendChild(b);
  function s(){b.classList.toggle('on',(window.scrollY||0)>24)}
  addEventListener('scroll',s,{passive:true});s();
  var jr=[].slice.call(document.querySelectorAll('.jr'));
  if('IntersectionObserver' in window){
    var o=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');o.unobserve(e.target)}})},{threshold:.4});
    jr.forEach(function(n){o.observe(n)});
  }else jr.forEach(function(n){n.classList.add('in')});
  var d=new Date(),a=d.getFullYear()-2002-(d.getMonth()<7?1:0);
  [].forEach.call(document.querySelectorAll('[data-age]'),function(n){n.textContent=a});
})();
