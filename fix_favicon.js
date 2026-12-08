const fs=require('fs');
const p='D:/ak-manay-v2/index.html';
let s=fs.readFileSync(p,'utf8');
s=s.split('<img src="images/avatar.png" class="avatar" alt="Ак-Манай">').join('');
let a=s.indexOf('/*avatar-v1*/'); if(a!==-1){let b=s.indexOf('</style>',a); s=s.slice(0,a)+s.slice(b);}
if(s.indexOf('favicon.svg')===-1){s=s.replace('</title>', '</title><link rel="icon" href="favicon.svg">');}
fs.writeFileSync(p,s,'utf8');
try{fs.unlinkSync('D:/ak-manay-v2/images/avatar.png');}catch(e){}
let c=fs.readFileSync(p,'utf8');
console.log('avatar-gone:'+(c.indexOf('avatar.png')===-1));
console.log('favicon-link:'+(c.indexOf('favicon.svg')!==-1));
console.log('favicon-file:'+fs.existsSync('D:/ak-manay-v2/favicon.svg'));
console.log('len:'+c.length);
