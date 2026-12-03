import pathlib
p=pathlib.Path('D:/ak-manay-v2/index.html')
s=p.read_text(encoding='utf-8')
fonts="<link rel='preconnect' href='https://fonts.googleapis.com'><link href='https://fonts.googleapis.com/css2?family=Cormorant:wght@600;700&family=Onest:wght@400;500;700;800;900&display=swap' rel='stylesheet'>
s=s.replace('</title>','</title>'+fonts,1)
s=s.replace('font-family:Arial,sans-serif',"font-family:'Onest',system-ui,sans-serif")
extra="h2{font-weight:800;letter-spacing:-.01em}section{padding:clamp(28px,3vw,48px) 0}.card{transition:transform .15s,box-shadow .15s}.card:hover{transform:translateY(-4px);box-shadow:0 16px 38px rgba(33,37,41,.14)}.media{overflow:hidden}.media img{transition:transform .4s ease}.card:hover .media img{transform:scale(1.05)}.btn{transition:all .15s;border-radius:999px}.btn:hover{background:#b5985a;color:#212529;transform:translateY(-2px)}.arrow{transition:all .15s}.arrow:hover{background:#b5985a;transform:translateY(-2px)}.price{font-family:'Cormorant',serif;font-size:22px}.stepnum{font-family:'Cormorant',serif;font-size:20px}.reveal{opacity:0;transform:translateY(24px);transition:opacity .6s,transform .6s}.reveal.in{opacity:1;transform:none}header{box-shadow:0 4px 18px rgba(0,0,0,.14)}"
s=s.replace('</style>',extra+'</style>',1)
js="<script>document.querySelectorAll('section,.card').forEach(function(e){e.classList.add('reveal')});var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.1});document.querySelectorAll('.reveal').forEach(function(e){io.observe(e)});</script>"
s=s.replace('</body>',js+'</body>',1)
p.write_text(s,encoding='utf-8')
print('styled',len(s))
