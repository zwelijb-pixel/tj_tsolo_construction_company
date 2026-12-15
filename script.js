const TRADES=[
 {n:"Roofing",d:"Roofs that keep the weather out.",s:["Loft ventilation","Gutter installation","Gutter repairs","Roof installation","Roof repair","Roof repair for storm and wind damage","Skylight installation"]},
 {n:"Painting and decoration",d:"Clean finishes inside and out.",s:["Cabinet painting","Door painting","Drywall repair","Exterior painting","Interior painting","Water-damage repair","Wood staining"]},
 {n:"Welding",d:"Custom metalwork and repairs.",s:["Cutting","Fences","Gates","General repairs and modifications","Handrails","Racks","Railings","Window well covers"]},
 {n:"Plumbing",d:"Leaks, drains, taps and hot water.",s:["Drain cleaning","Tap installation","Tap repair","Waste disposal installation","Waste disposal repair","Outdoor plumbing system repair","Plumbing leak detection","Plumbing pipe repair","Sewer repair","Shower installation","Shower repair","Toilet installation","Toilet repair","Water heater installation","Water heater repair"]},
 {n:"Construction",d:"Building, fitting and remodelling.",s:["Drywall installation","Fan installation","Fan repair","Furniture assembly","Gutter cleaning","Floor fitting","Interior decorating","Plumbing fixture installation","Remodelling","Flooring repair","Water fixture repair","TV mounting","Tile work replacement"]},
 {n:"Electrical",d:"Safe wiring, lighting and power.",s:["Electrical socket and switch installation","Electrical socket and switch relocation","Electrical socket and switch repair","Electrical panel repair","Electrical panel replacement or upgrading","Electrical power restoration","Ground wire installation","Light fixture installation","Light fixture repair","Outdoor lighting installation","Security system installation"]},
 {n:"Appliance repair",d:"Get your kitchen working again.",s:["Microwave repair","Oven repair","Stove and oventop repair","Stove, oventop and oven repair"]},
 {n:"Electricity projects",d:"Large-scale and public lighting work.",s:["Project management","Repairing, installation and maintenance of day and night switches, security lights and sensors","Servicing street lights, perimeter lights and high mast lights"]}
];
const tabs=document.getElementById('tabs'),panel=document.getElementById('panel'),sel=document.getElementById('svcSelect');
function show(i){
  const t=TRADES[i];
  tabs.querySelectorAll('button').forEach((b,j)=>{b.setAttribute('aria-selected',j===i);b.tabIndex=j===i?0:-1});
  panel.innerHTML='<h3>'+t.n+'</h3><p class="sub">'+t.d+'</p><ul>'+t.s.map(x=>'<li>'+x+'</li>').join('')+'</ul><div class="cta"><a class="btn solid" href="contact.html" data-pick="'+i+'">Quote for '+t.n.toLowerCase()+'</a></div>';
}
TRADES.forEach((t,i)=>{
  const li=document.createElement('li');
  li.innerHTML='<button role="tab" aria-selected="false">'+t.n+'<small>'+t.s.length+'</small></button>';
  li.firstChild.onclick=()=>show(i);
  li.firstChild.onkeydown=e=>{
    let k=e.key==='ArrowDown'||e.key==='ArrowRight'?1:e.key==='ArrowUp'||e.key==='ArrowLeft'?-1:0;
    if(k){e.preventDefault();const n=(i+k+TRADES.length)%TRADES.length;show(n);tabs.querySelectorAll('button')[n].focus()}
  };
  tabs.appendChild(li);
  if(sel) sel.add(new Option(t.n,t.n));
});
if(sel) sel.add(new Option("Other / not sure","Other"));
panel.addEventListener('click',e=>{const a=e.target.closest('[data-pick]');if(a&&sel)sel.selectedIndex=+a.dataset.pick});
const requestedTrade = new URLSearchParams(location.search).get('trade');
const requestedTradeIndex = TRADES.findIndex(t => t.n.toLowerCase() === requestedTrade?.toLowerCase());
show(requestedTradeIndex >= 0 ? requestedTradeIndex : 0);

const menu=document.querySelector('.menu'),nav=document.getElementById('nav');
const mobileMenuQuery=window.matchMedia('(max-width: 860px)');
const setMenuOpen=isOpen=>{
  nav.classList.toggle('open',isOpen);
  menu.setAttribute('aria-expanded',isOpen);
  document.body.classList.toggle('menu-open',isOpen&&mobileMenuQuery.matches);
};
menu.onclick=()=>setMenuOpen(!nav.classList.contains('open'));
nav.onclick=e=>{if(e.target.closest('a'))setMenuOpen(false)};
mobileMenuQuery.addEventListener('change',event=>{if(!event.matches)setMenuOpen(false)});

const quoteForm=document.getElementById('quote');
if(quoteForm) quoteForm.onsubmit=e=>{
  e.preventDefault();
  const f=new FormData(e.target);
  const body='Name: '+f.get('name')+'\nPhone: '+f.get('phone')+'\nService: '+f.get('service')+'\n\n'+f.get('details');
  const params=new URLSearchParams({view:'cm',fs:'1',to:'tjtsolotrading@gmail.com',su:'Quote request: '+f.get('service'),body});
  location.href='https://mail.google.com/mail/?'+params.toString();
};
document.getElementById('yr').textContent=new Date().getFullYear();
