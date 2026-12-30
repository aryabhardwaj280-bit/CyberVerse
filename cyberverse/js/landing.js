(()=>{
const words={en:['Sign in','Sign up','Request a computer and keep an eye on your time','Book your computer today','for only'],hi:['साइन इन','साइन अप','कंप्यूटर के लिए अनुरोध करें और अपने समय पर नज़र रखें','आज ही अपना कंप्यूटर बुक करें','सिर्फ'],mr:['साइन इन','साइन अप','कॉम्प्युटरसाठी विनंती करा आणि तुमच्या वेळेवर लक्ष ठेवा','आजच तुमचा कॉम्प्युटर बुक करा','फक्त'],es:['Entrar','Registrarse','Pide un ordenador y controla tu tiempo','Reserva tu ordenador hoy','por solo']};
const $=i=>document.getElementById(i),sel=$('lang');
function setLang(l){['in','up','tag','h1a','h1b'].forEach((k,i)=>$(k).textContent=words[l][i]);sel.value=l;document.documentElement.lang=l;try{localStorage.setItem('cvlang',l)}catch(e){}}
sel.onchange=()=>setLang(sel.value);try{const l=localStorage.getItem('cvlang');if(words[l])setLang(l)}catch(e){}
let mx=0,my=0;const still=matchMedia('(prefers-reduced-motion:reduce)').matches,layers=document.querySelectorAll('.name,.ghost');
addEventListener('pointermove',e=>{if(still)return;mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5;layers.forEach((n,i)=>n.style.transform=`translate(${-mx*(i?30:12)}px,${-my*(i?20:8)}px)`)});
const moving=document.querySelectorAll('[data-speed]');
function par(){if(still)return;const y=scrollY;
moving.forEach(n=>{const b=n.parentElement.getBoundingClientRect();n.style.translate=`0 ${(b.top+b.height/2-innerHeight/2)*-n.dataset.speed}px`})}
addEventListener('scroll',par,{passive:true});addEventListener('resize',par);par();
try{
const T=THREE,cv=$('logo'),r=new T.WebGLRenderer({canvas:cv,alpha:true,antialias:true});
r.setPixelRatio(Math.min(devicePixelRatio,2));r.toneMapping=T.ACESFilmicToneMapping;
const scene=new T.Scene(),cam=new T.PerspectiveCamera(32,1,.1,100),g=new T.Group();cam.position.z=9.5;scene.add(g);
const shape=p=>new T.Shape(p.map(a=>new T.Vector2(a[0],a[1])));
const hex=(rad,d)=>[rad*Math.cos(d*Math.PI/180),rad*Math.sin(d*Math.PI/180)],angles=[30,90,150,210,270,330];
const mats=[];const mesh=(pts,color,depth,z)=>{const geo=new T.ExtrudeGeometry(shape(pts),{depth,bevelEnabled:true,bevelSize:.09,bevelThickness:.12,bevelSegments:5});const m=new T.Mesh(geo,new T.MeshStandardMaterial({color,metalness:.65,roughness:.24,emissive:color,emissiveIntensity:.12}));mats.push(m.material);m.position.z=z;g.add(m)};
mesh([...angles.map(d=>hex(2.2,d)),...[...angles].reverse().map(d=>hex(1.45,d))],0x7dd3fc,.7,-.35);
mesh([[-.85,.7],[-.35,.7],[0,-.15],[.35,.7],[.85,.7],[.22,-.8],[-.22,-.8]],0xff9f1c,.6,.05);
const paint=()=>{const cs=getComputedStyle(document.documentElement);['--c','--a'].forEach((k,i)=>{const col=cs.getPropertyValue(k).trim();mats[i].color.set(col);mats[i].emissive.set(col)})};addEventListener('look',paint);paint();
const light=(c,i,x,y,z)=>{const l=new T.PointLight(c,i,40);l.position.set(x,y,z);scene.add(l);return l};
scene.add(new T.AmbientLight(0x2a5568,.6));light(0xffffff,1.1,3,4,7);const l1=light(0x7dd3fc,2.4,-6,1,2),l2=light(0xff9f1c,1.6,6,-2,1);addEventListener('look',()=>{const v=document.documentElement.dataset.look=='violet';l1.color.set(v?0xffffff:0x7dd3fc);l2.color.set(v?0xa855f7:0xff9f1c)});const sweep=light(0xffffff,.9,0,0,4);
function size(){const w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;r.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();g.scale.setScalar(Math.min(1,w/h*1.25))}
addEventListener('resize',size);size();
(function loop(t=0){const s=still?0:t/1000;g.rotation.y=-.28+Math.sin(s*.6)*.18+mx*.7;g.rotation.x=.08+my*.4;g.position.y=Math.sin(s*1.2)*.1;sweep.position.x=Math.sin(s*.8)*6;if(!$('home').hidden){if(cv.clientWidth&&cv.width!==Math.floor(cv.clientWidth*r.getPixelRatio()))size();r.render(scene,cam)}requestAnimationFrame(loop)})();
$('fallback').style.display='none';
}catch(e){$('logo').style.display='none'}
})();
