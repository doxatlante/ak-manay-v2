const fs=require('fs');
const p='D:/ak-manay-v2/index.html';
let s=fs.readFileSync(p,'utf8');
if(s.indexOf('burger-v1')===-1){
let css='/*burger-v1*/.burger{width:44px;height:44px;background:transparent;border:1px solid #495057;border-radius:12px;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;flex-shrink:0}.burger span{display:block;width:22px;height:2px;background:#fff;border-radius:2px}.burger:hover{background:#343a40}.bar{position:relative}.nav-menu{display:none;position:absolute;right:0;top:52px;background:#fff;border:1px solid #d8d8d8;border-radius:16px;box-shadow:0 16px 38px rgba(0,0,0,.18);min-width:230px;overflow:hidden;z-index:40}.nav-menu.open{display:block}.nav-menu a{display:block;padding:13px 18px;color:#212529;text-decoration:none;font-weight:700}.nav-menu a:hover{background:#ececec}.success{text-align:center;padding:10px 0}#fComment{width:100%;padding:12px;border:1px solid #d8d8d8;border-radius:10px;margin-bottom:12px;font-size:16px;font-family:inherit;resize:vertical}';
s=s.replace('</style>',css+'</style>');
}
if(s.indexOf('burgerBtn')===-1){
let marker='+7 978 516-72-78</a>';
let idx=s.indexOf(marker);
if(idx!==-1){let pos=idx+marker.length;let html='<button class=burger id=burgerBtn aria-label=Меню><span></span><span></span><span></span></button><nav class=nav-menu id=navMenu><a href=#catalog>Каталог</a><a href=#about>О нас</a><a href=#steps>Как проходит заказ</a><a href=#works>Наши работы</a><a href=#contacts>Контакты</a></nav>';s=s.slice(0,pos)+html+s.slice(pos);}
}
if(s.indexOf('contacts')===-1){s=s.replace('<footer>','<footer id=contacts>');}
if(s.indexOf('fComment')===-1){
let idx=s.indexOf('fPhone');
if(idx!==-1){let gt=s.indexOf('>',idx);if(gt!==-1){s=s.slice(0,gt+1)+'<textarea id=fComment rows=3></textarea>'+s.slice(gt+1);}}
}
if(s.indexOf('successMsg')===-1){
let idx=s.indexOf('id=ok');
if(idx===-1){idx=s.indexOf('ok');}
if(idx!==-1){let start=s.lastIndexOf('<p',idx);let end=s.indexOf('</p>',idx);if(start!==-1 && end!==-1){let div='<div id=successMsg class=success style=display:none><div style=font-size:52px;color:#2b8a3e;line-height:1>✓</div><p style=font-weight:700;color:#212529;margin-top:8px>Заявка принята! Мы скоро с вами свяжемся.</p></div>';s=s.slice(0,start)+div+s.slice(start);}}
}
if(s.indexOf('burger-menu-js')===-1){
let js="<script>/*burger-menu-js*/document.getElementById('burgerBtn').addEventListener('click',function(e){e.stopPropagation();document.getElementById('navMenu').classList.toggle('open')});document.querySelectorAll('#navMenu a').forEach(function(a){a.addEventListener('click',function(){document.getElementById('navMenu').classList.remove('open')})});document.addEventListener('click',function(e){var m=document.getElementById('navMenu');if(m&&!m.contains(e.target))m.classList.remove('open')});function openModal(p){document.getElementById('product').value=p||'';document.getElementById('modal').classList.add('open');var sm=document.getElementById('successMsg');if(sm)sm.style.display='none';var f=document.getElementById('leadForm');f.querySelectorAll('input,textarea').forEach(function(el){el.style.display=''});var sb=f.querySelector('button[type=submit]');if(sb)sb.style.display='';var c=document.getElementById('fComment');if(c)c.placeholder='Комментарий (необязательно)';}function closeModal(){document.getElementById('modal').classList.remove('open')}document.getElementById('leadForm').addEventListener('submit',function(){setTimeout(function(){var all=JSON.parse(localStorage.getItem('akmanay_requests')||'[]');if(all.length){var c=document.getElementById('fComment');all[all.length-1].comment=c?c.value:'';localStorage.setItem('akmanay_requests',JSON.stringify(all))}var sm=document.getElementById('successMsg');if(sm)sm.style.display='block';var f=document.getElementById('leadForm');f.querySelectorAll('input,textarea').forEach(function(el){el.style.display='none'});var sb=f.querySelector('button[type=submit]');if(sb)sb.style.display='none'},10)});</script>";
s=s.replace('</body>',js+'</body>');
}
fs.writeFileSync(p,s,'utf8');
console.log('burger:'+(s.indexOf('burgerBtn')!==-1));
console.log('comment:'+(s.indexOf('fComment')!==-1));
console.log('success:'+(s.indexOf('successMsg')!==-1));
console.log('contacts:'+(s.indexOf('contacts')!==-1));
console.log('len:'+s.length);
