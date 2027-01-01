const $=s=>document.querySelector(s),
v=i=>($('#'+i)?.value||'').trim(),
E=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),
K='cyberverse1',
R=n=>'₹'+Math.round(n*100)/100;

const OWNER_AUTH_UID='f0d51a86-e17c-43fa-ad4d-827dae386799';

const seed=()=>({
rates:{hour:30,half:20,min:1,bw:3,col:10,dup:10},
users:[
{id:'rahul',name:'Rahul',pw:'demo123'},
{id:'ananya',name:'Ananya',pw:'demo123'}
],
pcs:Array.from({length:12},(_,i)=>({
id:'PC-'+String(i+1).padStart(2,'0'),
st:i==11?'MAINTENANCE':'AVAILABLE'
})),
sessions:[],
reqs:[],
prints:[],
printers:[
['PRINTER-01','Front Laser','Laser B&W',80],
['PRINTER-02','Colour Station','Inkjet colour',60],
['PRINTER-03','Backup Laser','Laser B&W',0]
].map(p=>({
id:p[0],name:p[1],type:p[2],paper:p[3],ink:75,
st:p[3]?'Available':'Out of Paper'
}))
});

let db,me=null,tab='over',mode='owner',open=null,view='home',signup=false;

function load(){
try{
db=JSON.parse(localStorage.getItem(K))||db||seed()
}catch(e){
db=db||seed()
}
}

function save(){
try{
localStorage.setItem(K,JSON.stringify(db))
}catch(e){}
}

load();

try{
const savedMe=JSON.parse(sessionStorage.getItem(K));
me=savedMe?.role==='customer'?savedMe:null;
}catch(e){}

const setMe=u=>{
me=u;
try{
sessionStorage.setItem(K,JSON.stringify(u))
}catch(e){}
};

const toast=(t,c='var(--c)')=>{
const d=document.createElement('div');
d.textContent=t;
d.style.borderColor=c;
$('#toast').append(d);
setTimeout(()=>d.remove(),6000)
};

function cost(m){
const r=db.rates,x=m%60;
return Math.floor(m/60)*r.hour+
(!x?0:x>=30?Math.min(r.half+(x-30)*r.min,r.hour):Math.min(x*r.min,r.half))
}

const active=id=>db.sessions.find(s=>s.pc==id&&s.st=='ACTIVE'),
pc=id=>db.pcs.find(p=>p.id==id);

const left=e=>{
let s=Math.max(0,Math.ceil((e-Date.now())/1000));
return[s/3600,s/60%60,s%60].map(n=>String(n|0).padStart(2,'0')).join(':')
};

const timer=s=>`<span class="mono" data-end="${s.end}">${left(s.end)}</span>`;

const btn=(a,l,arg='',c='')=>
`<button class="${c}" data-a="${a}" data-x="${arg}">${l}</button>`;

const opts=a=>a.map(x=>
`<option value="${x[0]}">${E(x[1])}</option>`
).join('');

const dur=()=>`
<select id="dur">
${opts([[30,'30 minutes'],[60,'1 hour'],[120,'2 hours'],[180,'3 hours'],[300,'5 hours'],[0,'Custom']])}
</select>
<input id="custom" type="number" min="1" placeholder="Custom minutes">
`;

const mins=()=>Math.floor(+v('dur')||+v('custom'));

function start(id,name,uid,m){
const p=pc(id);

if(!name||!(m>0))
return toast('Enter a customer name and duration','var(--d)');

if(!p||active(id)||p.st=='MAINTENANCE')
return toast(id+' is not free','var(--d)');

const n=Date.now();

db.sessions.unshift({
n,pc:id,name,uid,
start:n,end:n+m*6e4,
mins:m,amt:cost(m),
pay:'Pending',st:'ACTIVE',w:99
});

p.st='OCCUPIED';
return true;
}

function finish(s,early){
if(early){
s.mins=Math.max(1,Math.ceil((Date.now()-s.start)/6e4));
s.amt=cost(s.mins);
s.end=Date.now()
}
s.st='COMPLETED';
pc(s.pc).st='AVAILABLE'
}

function table(h,rows){
return rows.length?
`<div class="scroll">
<table>
<tr>${h.map(x=>`<th>${x}</th>`).join('')}</tr>
${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}
</table>
</div>`:
'<p class="m">Nothing here yet.</p>'
}

const history=(list,own)=>table(
['Date','Customer','PC','Minutes','Amount','Session','Payment'],
list.map(s=>[
new Date(s.start).toLocaleString('en-IN'),
E(s.name),s.pc,s.mins,R(s.amt),s.st,
own?
`<select data-pay="${s.n}">
${['Pending','Paid','Refunded','Cancelled'].map(x=>
`<option ${x==s.pay?'selected':''}>${x}</option>`
).join('')}
</select>`:s.pay
])
);

const printList=(l,own)=>table(
['Document','By','Details','Cost','Status'],
l.map(j=>[
E(j.doc),
E(j.name),
`${j.pages}p × ${j.copies}, ${j.colour?'colour':'B&W'}, ${j.double?'double':'single'}-sided${j.note?'<br>'+E(j.note):''}`,
R(j.amt),
j.st+(own&&j.st=='Requested'?' '+btn('okPrint','Approve',j.n)+btn('noPrint','Reject',j.n):own&&j.st=='Done'?' '+btn('paid',j.paid?'Paid':'Mark paid',j.n):'')
])
);

const printerCards=own=>`
<div class="grid">
${db.printers.map(p=>{
const j=db.prints.find(j=>j.pr==p.id&&j.st=='Printing');
return `
<div class="box">
<h3>🖨 ${p.id}</h3>
${p.name}, ${p.type}<br>
<b>${p.st}</b><br>
Paper: ${p.paper} sheets, ink ${p.ink}%<br>
Job: ${j?(own?E(j.doc):'In progress'):'None'}
${own?`
<div class="row">
${btn('refill','Refill paper',p.id)}
${btn('service',p.st=='Maintenance'?'Back in service':'Maintenance',p.id)}
</div>`:''}
</div>`
}).join('')}
</div>`;

function login(){
return `
<div class="login box">
${btn('home','Back to home')}
<h1>CYBERVERSE</h1>

<div class="row">
${btn('mode','Owner login','owner',mode=='owner'?'on':'')}
${btn('mode','Customer login','customer',mode!='owner'?'on':'')}
</div>

<p class="m">
${mode=='owner'?'Sign in with your CyberVerse owner account.':
(signup?'Create your account. Use a password of 6 or more characters.':'Demo: Rahul, rahul / demo123.')}
</p>

${mode=='owner'?'':'<input id="name" placeholder="Name">'}

<input id="user" placeholder="${mode=='owner'?'Email':'Email or username'}">
<input id="pw" type="password" placeholder="Password">

${btn('login',mode!='owner'&&signup?'Create account':'Log in','','p')}
</div>`;
}

const stat=(l,n,note)=>
`<div class="stat">${l}<b>${n}</b><small>${note}</small></div>`;

const busy=()=>db.pcs.filter(p=>p.st=='OCCUPIED').length,
today=t=>new Date(t).toDateString()==new Date().toDateString();

const sum=a=>a.reduce((t,x)=>t+x.amt,0);

function stations(){
const own=me.role=='owner';

return `<div class="cards">
${db.pcs.map(p=>{
const s=active(p.id),mine=s&&(own||s.uid==me.id);

return `
<button class="st ${p.st}" data-a="pc" data-x="${p.id}">
<b>${p.id}</b>
<span class="m">${p.st.toLowerCase()}</span>
${mine?`<span>${E(s.name)}</span>${timer(s)}`:
p.st=='AVAILABLE'?`<span>${own?'Ready to assign':'Ready to request'}</span>`:''}
</button>`;
}).join('')}
</div>`;
}

const floorView=()=>`
<div class="floor">
<div class="pcs">
${db.pcs.map(p=>{
const s=active(p.id);
return `
<button class="pc ${p.st}" data-a="pc" data-x="${p.id}">
<div class="screen">
${s?timer(s)+`<small>${E(s.name)}</small>`:`<small>${p.st}</small>`}
</div>
<div class="desk"></div>
<div class="chair"></div>
<b>${p.id}</b>
</button>`;
}).join('')}
</div>
<div>
<button class="zone" data-a="tab" data-x="print">Printer corner</button>
<div class="zone">Seating area</div>
<div class="zone">Reception</div>
<div class="zone">Entrance</div>
</div>
</div>`;

const requests=()=>`
<div class="box">
<h2>Computer requests</h2>
${table(['Customer','PC','Duration',''],
db.reqs.map(r=>[
E(r.name),r.pc,r.mins+' min',
btn('ok','Approve',r.n)+btn('no','Reject',r.n)
]))}
</div>`;

const head=(a,b,sub,actions='')=>`
<div class="head">
<div>
<small class="m">${new Date().toLocaleDateString('en-IN',{weekday:'long',day:'numeric',month:'long',year:'numeric'})}</small>
<h1>${a}<br>${b}</h1>
<span class="m">${sub}</span>
</div>
<div class="row">${actions}</div>
</div>`;

function shell(nav,body,alerts){
const n=busy(),t=db.pcs.length,
label=nav.find(x=>x[0]==tab)?.[1]||'';

return `
<div class="shell">
<div class="side">
<h2>CYBERVERSE</h2>
<div class="live">
Café is live
<b>${n} <small class="m">of ${t} seats in use</small></b>
<div class="bar"><i style="width:${n/t*100}%"></i></div>
</div>
<nav>${nav.map(x=>btn('tab',x[1],x[0],tab==x[0]?'on':'')).join('')}</nav>
</div>

<div>
<div class="top">
<span>${label}</span>
<span class="m">Demo environment</span>
<span>Alerts: ${alerts}</span>
<span class="av">${E(me.role=='owner'?'O':me.name[0].toUpperCase())}</span>
<span>${me.role=='owner'?'Owner':E(me.name)}</span>
${btn('out','Log out')}
</div>
<div class="page">${body}</div>
</div>
</div>`;
}

function owner(){
const paid=db.sessions.filter(s=>s.pay=='Paid'),
pp=db.prints.filter(j=>j.paid),
due=db.sessions.filter(s=>s.pay=='Pending'),
queue=db.prints.filter(j=>j.st=='Requested'||j.st=='Printing');

let h='';

if(tab=='over')
h=head(
'The floor is <em>live.</em>',
'Every station has a story.',
'What is happening across your café, from first login to final print.',
btn('tab','Daily report','bill')+btn('fresh','+ New session','','p')
)+`
<div class="stats">
${stat('Revenue today',R(sum(paid.filter(s=>today(s.start)))+sum(pp.filter(j=>today(j.n)))),'From paid items')}
${stat('Active sessions',busy()+' / '+db.pcs.length,Math.round(busy()/db.pcs.length*100)+'% floor use')}
${stat('Print queue',queue.length+' jobs',queue.filter(j=>j.st=='Requested').length+' awaiting approval')}
${stat('Open balances',R(sum(due)),due.length+' sessions pending')}
</div>
<div id="ribbon"></div>
<div class="work">
<div class="box">
<h2>Computer status</h2>
${stations()}
</div>
<aside id="panel"></aside>
</div>
`+requests();

if(tab=='floor')
h=`<div class="work"><div>${floorView()}</div><aside id="panel"></aside></div>`;

if(tab=='comp')
h=`<div class="work">
<div class="box">
<h2>Computers</h2>
${stations()}
<p>${btn('addPc','Add a computer')}</p>
</div>
<aside id="panel"></aside>
</div>`;

if(tab=='print')
h=printerCards(true)+`
<div class="box">
<h2>Print requests</h2>
${printList(db.prints,true)}
</div>`;

if(tab=='members')
h=`<div class="box">
<h2>Members</h2>
${table(['Name','Username','Sessions'],
db.users.map(u=>[
E(u.name),E(u.id),
db.sessions.filter(s=>s.uid==u.id).length
]))}
</div>`;

if(tab=='bill')
h=`<div id="ribbon"></div>
<div class="box">
<h2>Overall revenue: ${R(sum(paid)+sum(pp))}</h2>
${history(db.sessions,true)}
</div>`;

if(tab=='set')
h=`<div class="box login">
<h2>Pricing</h2>
${[['hour','Per hour (₹)'],['half','Per 30 minutes (₹)'],['min','Per extra minute (₹)'],['bw','B&W per page (₹)'],['col','Colour per page (₹)'],['dup','Double-sided discount (%)']].map(f=>
`<label>${f[1]}<input id="r_${f[0]}" type="number" min="0" value="${db.rates[f[0]]}"></label>`
).join('')}
<div class="row">
${btn('rates','Save prices','','p')}
${btn('reset','Reset demo data')}
</div>
</div>`;

return shell([
['over','Overview'],
['floor','Live floor'],
['comp','Computers'],
['print','Printing'],
['members','Members'],
['bill','Reports'],
['set','Settings']
],h,db.reqs.length+queue.length);
}

function customer(){
const mine=db.sessions.filter(s=>s.uid==me.id),
s=mine.find(s=>s.st=='ACTIVE'),
free=db.pcs.filter(p=>p.st=='AVAILABLE'),
jobs=db.prints.filter(j=>j.uid==me.id),
waiting=db.reqs.filter(r=>r.uid==me.id);

const ask=`
<aside id="panel">
<h3>${s?'Your session on '+s.pc:'Request a computer'}</h3>
${s?`
<div class="big">${timer(s)}</div>
<p>${new Date(s.start).toLocaleTimeString()} to ${new Date(s.end).toLocaleTimeString()}<br>
${s.mins} minutes, ${R(s.amt)}, ${s.pay}</p>
`:`
<select id="rpc">
${free.map(p=>`<option ${p.id==open?'selected':''}>${p.id}</option>`).join('')}
</select>
${dur()}
${btn('req','Send request','','p')}
`}
<p>${waiting.map(r=>r.pc+' is waiting for approval').join('<br>')}</p>
</aside>`;

let h='';

if(tab=='over')
h=head(
`Welcome back, <em>${E(me.name)}!</em>`,
'Your seat is a tap away.',
'Pick a free computer, send a print and keep an eye on your time.'
)+`
<div class="stats">
${stat('Time left',s?timer(s):'None',s?s.pc:'No active session')}
${stat('Free computers',free.length,'of '+db.pcs.length)}
${stat('My print jobs',jobs.filter(j=>j.st!='Done'&&j.st!='Rejected').length,'open')}
${stat('Amount due',R(sum(mine.filter(x=>x.pay=='Pending'))),'for sessions')}
</div>`;

if(tab=='over'||tab=='comp')
h+=`<div class="work">
<div class="box">
<h2>Computer status</h2>
${stations()}
</div>
${ask}
</div>`;

if(tab=='print')
h=`
<div class="box login">
<h3>Request a print</h3>
<input id="doc" placeholder="Document name">
<input id="pages" type="number" min="1" placeholder="Pages">
<input id="copies" type="number" min="1" value="1" aria-label="Copies">
<select id="colour">${opts([[0,'Black & white'],[1,'Colour']])}</select>
<select id="double">${opts([[0,'Single-sided'],[1,'Double-sided']])}</select>
<input id="note" placeholder="Special instructions">
${btn('print','Send request','','p')}
</div>
<div class="box">
<h3>My print jobs</h3>
${printList(jobs)}
</div>`;

if(tab=='bill')
h=`<div class="box">
<h2>Session history</h2>
${history(mine)}
</div>`;

return shell([
['over','Overview'],
['comp','Computers'],
['print','Printing'],
['bill','History']
],h,waiting.length);
}

let ribbon=null;

function revenue(){
if(ribbon){ribbon.unmount();ribbon=null}
const el=$('#ribbon');

if(!el||me?.role!='owner'||typeof ReactDOM=='undefined'||!window.ActivityRibbon)return;

const paid=[
...db.sessions.filter(s=>s.pay=='Paid').map(s=>[s.start,s.amt]),
...db.prints.filter(j=>j.paid).map(j=>[j.n,j.amt])
],
sample=[420,510,480,630,720,910,860,540,600,690,750,820,1010,940];

const data=sample.map((x,i)=>{
const d=new Date();
d.setDate(d.getDate()-13+i);
return{
label:d.toLocaleDateString('en-IN',{day:'numeric',month:'short'}),
value:paid.length?paid.reduce((t,p)=>new Date(p[0]).toDateString()==d.toDateString()?t+p[1]:t,0):x
}
});

ribbon=ReactDOM.createRoot(el);

const Rev=()=>{
const[i,set]=React.useState(data.length-1),
now=data[i].value,
was=data[i-1]?.value??now;

return React.createElement(window.ActivityRibbon,{
index:i,
onIndexChange:set,
data,
label:paid.length?'Daily revenue, last 14 days':'Daily revenue (sample data until a payment is marked paid)',
unit:'',
formatValue:R,
color:now>was?'#22C55E':now<was?'#EF4444':'var(--m)',
width:1300,
height:160
})
};

ribbon.render(React.createElement(Rev))
}

function render(){
const home=!me&&view=='home';

$('#home').hidden=!home;
$('#app').hidden=home;

const r=db.rates;

$('#price')&&($('#price').textContent='₹'+r.hour+'/h');

$('#prices')&&($('#prices').innerHTML=[
['Computer per hour',r.hour],
['B&W page',r.bw],
['Colour page',r.col]
].map(x=>`<span><b>₹${x[1]}</b>${x[0]}</span>`).join(''));

$('#app').innerHTML=!me?login():me.role=='owner'?owner():customer();

panel();
revenue()
}

function panel(){
const el=$('#panel');

if(!el||me?.role!='owner')return;

if(!open){
el.innerHTML='<h3>Station inspector</h3><p class="m">Select a computer to inspect it.</p>';
return
}

const p=pc(open),s=active(open);

el.innerHTML=`
${btn('close','Close')}
<h2>${p.id}</h2>
<p>
${p.st}<br>
<span class="m">
Core i5, 16 GB RAM, 512 GB SSD, 24″ display<br>
${R(db.rates.hour)} per hour
</span>
</p>
`+(s?`
<h3>${E(s.name)}</h3>
<div class="big">${timer(s)}</div>
<p>${s.mins} min, total ${R(s.amt)}</p>
<div class="row">
${btn('ext','+30 minutes',s.n,'p')}
${btn('end','End session',s.n)}
</div>
`:p.st=='MAINTENANCE'?
btn('status','Mark available','AVAILABLE'):
`
<h3>Assign customer</h3>
<select id="cust">
${opts([['','Walk-in customer'],...db.users.map(u=>[u.id,u.name])])}
</select>
<input id="walk" placeholder="Walk-in name">
${dur()}
<div class="row">
${btn('assign','Assign customer','','p')}
${p.st=='RESERVED'?
btn('status','Cancel reservation','AVAILABLE'):
btn('status','Reserve','RESERVED')+btn('status','Maintenance','MAINTENANCE')}
</div>
`)
}

const auth=up=>{
view='login';
mode='customer';
signup=up;
scrollTo(0,0)
};

const guest={
mode:x=>mode=x,
goin:()=>auth(false),
goup:()=>auth(true),
home:()=>{view='home'},

find(){
const d=v('q').replace(/\D/g,''),
p=d&&pc('PC-'+d.padStart(2,'0')),
free=db.pcs.filter(p=>p.st=='AVAILABLE');

$('#found').textContent=
!v('q')?free.length+' computers are free: '+free.map(p=>p.id).join(', '):
!p?'No computer with that number':
p.st=='AVAILABLE'?p.id+' is free. Sign up to request it.':
p.id+' is '+p.st.toLowerCase()+'. Try another number.'
},

async login(){
const u=v('user').toLowerCase(),
pw=v('pw');

if(mode=='owner'){

if(!u||!pw)
return toast('Enter your owner email and password','var(--d)');

if(!window.cyberverseSupabase)
return toast('Supabase is not connected. Refresh and try again.','var(--d)');

const {data,error}=await window.cyberverseSupabase.auth.signInWithPassword({
email:u,
password:pw
});

if(error)
return toast('Owner login failed: '+error.message,'var(--d)');

if(data.user?.id!==OWNER_AUTH_UID){
await window.cyberverseSupabase.auth.signOut();
return toast('This account is not the authorised CyberVerse owner account.','var(--d)')
}

setMe({
role:'owner',
id:data.user.id,
email:data.user.email
});

return
}

let c=db.users.find(c=>c.id==u);

if(signup&&mode!='owner'&&c)
return toast('That username is taken. Sign in instead','var(--d)');

if(!c){
if(!signup)
return toast('No account found. Use Sign up','var(--d)');

if(!u||!v('name')||pw.length<6)
return toast('Enter name, username and a 6+ character password','var(--d)');

db.users.push(c={id:u,name:v('name'),pw})
}

if(c.pw!=pw)
return toast('Wrong password','var(--d)');

setMe({role:'customer',id:u,name:c.name})
}
};

const cust={
req(){
const m=mins();

if(!v('rpc')||!(m>0))
return toast('Pick a free computer and duration','var(--d)');

db.reqs.push({
n:Date.now(),
uid:me.id,
name:me.name,
pc:v('rpc'),
mins:m
});

toast('Request sent')
},

print(){
const pages=Math.floor(+v('pages')),
copies=Math.floor(+v('copies'));

if(!v('doc')||!(pages>0&&copies>0))
return toast('Add document name, pages and copies','var(--d)');

const r=db.rates,
colour=+v('colour'),
double=+v('double');

db.prints.unshift({
n:Date.now(),
uid:me.id,
name:me.name,
doc:v('doc'),
pages,
copies,
colour,
double,
note:v('note'),
amt:pages*copies*(colour?r.col:r.bw)*(double?1-r.dup/100:1),
st:'Requested'
});

toast('Print request sent')
}
};

const job=x=>db.prints.find(j=>j.n==x),
ses=x=>db.sessions.find(s=>s.n==x),
prn=x=>db.printers.find(p=>p.id==x);

cust.tab=x=>tab=x;
cust.pc=x=>open=x;

const own={

fresh(){
open=db.pcs.find(p=>p.st=='AVAILABLE')?.id||null;

if(!open)
toast('No free computer right now');

setTimeout(()=>$('#panel')?.scrollIntoView({block:'nearest'}))
},

tab:x=>tab=x,
pc:x=>open=x,
close:()=>open=null,

assign(){
const u=db.users.find(u=>u.id==v('cust'));
start(open,u?u.name:v('walk'),u?.id,mins())
},

// Update computer status in Supabase
async status(x){

const computer=pc(open);

if(!computer)return;

const dbStatus=x.toLowerCase();

const {error}=await window.cyberverseSupabase
.from('computers')
.update({status:dbStatus})
.eq('computer_number',computer.id);

if(error){
console.error('Computer status update failed:',error);
toast('Could not save computer status: '+error.message,'var(--d)');
return
}

computer.st=x;

toast(computer.id+' status saved to Supabase');
},

ext(x){
const s=ses(x);

if(s?.st!='ACTIVE')return;

s.end+=18e5;
s.mins+=30;
s.amt=cost(s.mins);
s.pay='Pending';
s.w=99
},

end:x=>ses(x)?.st=='ACTIVE'&&finish(ses(x),true),

ok(x){
const r=db.reqs.find(r=>r.n==x);

if(r&&start(r.pc,r.name,r.uid,r.mins))
db.reqs=db.reqs.filter(q=>q!=r)
},

no:x=>db.reqs=db.reqs.filter(r=>r.n!=x),

okPrint(x){
const j=job(x),
sheets=(j.double?Math.ceil(j.pages/2):j.pages)*j.copies,
p=db.printers.find(p=>p.st=='Available'&&p.paper>=sheets&&(!j.colour||p.type.includes('colour')));

if(!p)
return toast('No suitable printer has enough paper right now','var(--d)');

p.st='Printing';
p.paper-=sheets;

Object.assign(j,{
st:'Printing',
pr:p.id,
done:Date.now()+15000
})
},

noPrint:x=>job(x).st='Rejected',
paid:x=>job(x).paid=true,

refill(x){
const p=prn(x);
p.paper=100;
if(p.st=='Out of Paper')p.st='Available'
},

service(x){
const p=prn(x);
if(p.st!='Printing')
p.st=p.st!='Maintenance'?'Maintenance':p.paper?'Available':'Out of Paper'
},

rates(){
for(const k in db.rates){
const n=+v('r_'+k);
if(n>=0)db.rates[k]=n
}
toast('Prices saved')
},


async addPc(){
    const nextNumber = Math.max(
        0,
        ...db.pcs.map(pc => {
            const match = pc.id.match(/\d+$/);
            return match ? Number(match[0]) : 0;
        })
    ) + 1;

    const computerNumber = 'PC-' + String(nextNumber).padStart(2, '0');

    const { data, error } = await window.cyberverseSupabase
        .from('computers')
        .insert({
            computer_number: computerNumber,
            status: 'available'
        })
        .select('computer_number, status')
        .single();

    if (error) {
        console.error('Computer creation failed:', error);
        toast('Could not add computer: ' + error.message);
        return;
    }

    db.pcs.push({
        id: data.computer_number,
        st: data.status.toUpperCase()
    });

    save();
    toast(computerNumber + ' added successfully!');
},

// Main click handler
},

reset(){
    db = seed();
}

};

// Main click handler
document.addEventListener('click',async e=>{

const b=e.target.closest('[data-a]');

if(!b)return;

const a=b.dataset.a,
x=b.dataset.x;

if(a=='out'){

if(me?.role==='owner'&&window.cyberverseSupabase)
await window.cyberverseSupabase.auth.signOut();

setMe(null);
open=null;
tab='over';
view='home';

save();
render();

return
}

load();

const f=!me?guest[a]:(me.role=='owner'?own:cust)[a];

if(!f)return;

try{
await f(x)
}catch(err){
console.error(err);
toast('Something went wrong: '+err.message,'var(--d)')
}

save();
render()

});

document.addEventListener('keydown',e=>{
if(e.key=='Enter'&&e.target.id=='q')
$('[data-a=find]').click()
});

document.addEventListener('change',e=>{
const n=e.target.dataset.pay;

if(n&&me?.role=='owner'){
load();
ses(n).pay=e.target.value;
save();
render()
}
});

addEventListener('storage',()=>{
load();
render()
});

function tick(){

let dirty=false;

for(const s of db.sessions.filter(s=>s.st=='ACTIVE')){

const l=(s.end-Date.now())/6e4;

if(l<=0){
finish(s);
dirty=true;

if(me&&(me.role=='owner'||s.uid==me.id))
toast(s.pc+': session expired','var(--d)');

continue
}

const w=l<=1?1:l<=5?5:l<=15?15:99;

if(w<s.w){
s.w=w;
dirty='soft';

if(me&&(me.role=='owner'||s.uid==me.id))
toast(`${s.pc}: under ${w} minute${w>1?'s':''} left`,w==1?'var(--d)':w==5?'var(--w)':'var(--t)')
}
}

for(const j of db.prints)
if(j.st=='Printing'&&j.done<=Date.now()){
j.st='Done';

const p=prn(j.pr);

p.st=p.paper?'Available':'Out of Paper';
p.ink=Math.max(0,p.ink-1);

dirty=true
}

if(dirty){
save();
if(dirty===true)render()
}

document.querySelectorAll('[data-end]').forEach(e=>
e.textContent=left(+e.dataset.end))
}

// Start app
render();
tick();
setInterval(tick,1000);

// Restore authenticated owner session
(async()=>{

if(!window.cyberverseSupabase)return;

const {data,error}=await window.cyberverseSupabase.auth.getSession();

if(error){
console.error('Could not restore Supabase session:',error);
return
}

const user=data.session?.user;

if(user?.id===OWNER_AUTH_UID){

setMe({
role:'owner',
id:user.id,
email:user.email
});

render()

}else if(user){

await window.cyberverseSupabase.auth.signOut()

}

})();

// Load computer data from Supabase
async function syncComputersFromSupabase(){

console.log('Loading computers from Supabase...');

const {data,error}=await window.cyberverseSupabase
.from('computers')
.select('computer_number, status')
.order('id',{ascending:true});

if(error){
console.error('Could not load computers:',error.message);
return
}

db.pcs=data.map(computer=>({
id:computer.computer_number,
st:String(computer.status).toUpperCase()
}));

save();

console.log('Computers successfully loaded from Supabase!');
console.log('Live computer data:',db.pcs);

render()
}

syncComputersFromSupabase();
window.cyberverseSupabase
  .channel('computers-live-updates')
  .on(
    'postgres_changes',
    {
      event: '*',
      schema: 'public',
      table: 'computers'
    },
    async (payload) => {
      console.log('Live computer update received:', payload);

      await syncComputersFromSupabase();
    }
  )
  .subscribe((status) => {
    console.log('Computer Realtime status:', status);
  });
