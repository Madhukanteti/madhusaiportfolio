var b=document.getElementById('mb'),l=document.getElementById('nl');
b.addEventListener('click',function(){var o=l.classList.toggle('open');b.setAttribute('aria-expanded',o);b.textContent=o?'✕':'☰'});
l.addEventListener('click',function(e){if(e.target.tagName==='A'){l.classList.remove('open');b.setAttribute('aria-expanded',false);b.textContent='☰'}});
var A=[['Fixed project','P','Clear scope, set price','A written BRD, custom development, UAT with your team, training and go-live support.'],['By the hour','H','Flexible, as needs change','Good for work that is still taking shape: customizations, fixes and reports on your Odoo system.'],['Ongoing support','S','A steady partner after go-live','Enhancements, troubleshooting and quick answers for your users, month after month.']];
var g=document.getElementById('apps'),o=document.getElementById('appout');
function pick(i){[].forEach.call(g.children,function(c,j){c.setAttribute('aria-pressed',j===i)});o.firstElementChild.textContent=A[i][2];o.lastElementChild.textContent=A[i][3]}
A.forEach(function(a,i){var t=document.createElement('button');t.type='button';t.className='app';t.innerHTML='<span class="ic">'+a[1]+'</span>'+a[0];t.addEventListener('click',function(){pick(i)});g.appendChild(t)});
pick(0);
(function(){var r=document.documentElement;
addEventListener('pointermove',function(e){if(e.pointerType==='touch')return;r.style.setProperty('--mx',e.clientX+'px');r.style.setProperty('--my',e.clientY+'px')},{passive:true});
})();
