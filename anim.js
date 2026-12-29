document.documentElement.classList.add('js');
var o=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;var el=e.target;el.classList.add('on');o.unobserve(el);var b=el.querySelector('b[data-n]');if(!b)return;var n=+b.dataset.n,d=+b.dataset.d,t0;requestAnimationFrame(function f(t){t0=t0||t;var p=Math.min((t-t0)/1200,1);b.textContent=(n*p).toLocaleString('id-ID',{minimumFractionDigits:d,maximumFractionDigits:d});if(p<1)requestAnimationFrame(f)})})},{threshold:.1});
document.querySelectorAll('.rv').forEach(function(e){o.observe(e)});
