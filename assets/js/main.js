(function(){
  document.documentElement.classList.remove('no-js');
  var b=document.querySelector('.burger'),m=document.getElementById('menu');
  if(b&&m){b.addEventListener('click',function(){var o=m.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');});}
  var rv=document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{rootMargin:'0px 0px -8% 0px'});rv.forEach(function(el){io.observe(el);});}
  else{rv.forEach(function(el){el.classList.add('in');});}
  var y=document.querySelectorAll('[data-year]');y.forEach(function(el){el.textContent=new Date().getFullYear();});
  var bar=document.querySelector('.buybar');
  if(bar){var onS=function(){bar.classList.toggle('show',window.scrollY>650);};window.addEventListener('scroll',onS,{passive:true});onS();}
  function store(k,v){try{if(v===undefined)return sessionStorage.getItem(k);sessionStorage.setItem(k,v);}catch(e){return null;}}
  var t=document.getElementById('toast');
  if(t&&window.innerWidth>900&&!store('lc_toast')){
    var msgs=[];try{msgs=JSON.parse(t.getAttribute('data-msgs')||'[]');}catch(e){}
    var i=0,tt=t.querySelector('.tt'),stop=false;
    t.querySelector('.tx').addEventListener('click',function(){t.classList.remove('show');stop=true;store('lc_toast','1');});
    function show(){if(stop||i>=Math.min(2,msgs.length))return;tt.innerHTML='<b>'+msgs[i].t+'</b>'+msgs[i].s;t.classList.add('show');i++;setTimeout(function(){t.classList.remove('show');setTimeout(show,9000);},6500);}
    setTimeout(show,9000);
  }
  var md=document.getElementById('promo');
  if(md&&window.innerWidth>900&&!store('lc_promo')){
    var shown=false;
    document.addEventListener('mouseout',function(e){if(shown||e.relatedTarget||e.clientY>8)return;shown=true;store('lc_promo','1');md.hidden=false;md.setAttribute('aria-hidden','false');});
    var close=function(){md.hidden=true;md.setAttribute('aria-hidden','true');};
    md.querySelector('.x').addEventListener('click',close);
    md.addEventListener('click',function(e){if(e.target===md)close();});
    document.addEventListener('keydown',function(e){if(e.key==='Escape')close();});
  }
})();
