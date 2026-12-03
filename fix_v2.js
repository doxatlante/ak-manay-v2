const fs=require("fs");
const p="D:/ak-manay-v2/index.html";
let s=fs.readFileSync(p,"utf8");
if(s.indexOf("fix-v2")===-1){let css="/*fix-v2*/.bar{align-items:center}.burger{align-self:center}.nav-menu{left:auto;right:0;top:calc(100% + 6px)}#fComment{display:block;width:100%;padding:12px;border:1px solid #d8d8d8;border-radius:10px;margin-bottom:12px;font-size:16px;font-family:inherit;resize:vertical;box-sizing:border-box}@media(max-width:767px){.nav-menu{right:0;left:auto;width:min(260px,calc(100vw - 24px))}.box{width:100%}}@media(max-width:480px){.nav-menu{width:calc(100vw - 24px)}}";s=s.replace("</style>",css+"</style>");}
let bi=s.indexOf("type=submit");
if(bi!==-1){let bs=s.lastIndexOf("<button",bi);s=s.slice(0,bs)+"<textarea id=fComment rows=3></textarea>"+s.slice(bs);}
if(s.indexOf("fix-v2-js")===-1){let js=`<script>/*fix-v2-js*/var fc=document.getElementById("fComment");if(fc)fc.placeholder="Комментарий (необязательно)";var lf=document.getElementById("leadForm");lf.addEventListener("submit",function(e){e.preventDefault();e.stopImmediatePropagation();var b=lf.querySelector("button[type=submit]");var all=JSON.parse(localStorage.getItem("akmanay_requests")||"[]");all.push({name:document.getElementById("fName").value,phone:document.getElementById("fPhone").value,comment:fc?fc.value:"",product:document.getElementById("product").value});localStorage.setItem("akmanay_requests",JSON.stringify(all));if(b){b.textContent="Заявка отправлена";b.disabled=true}var sm=document.getElementById("successMsg");if(sm)sm.style.display="block";},true);function openModal(p){document.getElementById("product").value=p||"";document.getElementById("modal").classList.add("open");var b2=lf.querySelector("button[type=submit]");if(b2){b2.textContent="Оставить заявку";b2.disabled=false}var sm2=document.getElementById("successMsg");if(sm2)sm2.style.display="none";}</script>`;s=s.replace("</body>",js+"</body>");}
fs.writeFileSync(p,s,"utf8");
console.log("fix-v2:"+(s.indexOf("fix-v2")!==-1));
console.log("comment fields:"+(s.split("fComment").length-1));
console.log("sent text:"+(s.indexOf("Заявка отправлена")!==-1));
console.log("menu right:"+(s.indexOf("left:auto;right:0")!==-1));
console.log("responsive preserved:"+(s.indexOf("responsive-v1")!==-1));
console.log("len:"+s.length);
