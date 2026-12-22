// Headless integration checks. Run with Node from the library root.
// Optional: set CANVAS_MODULE to @napi-rs/canvas for real canvas draw passes.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const graphics=process.env.CANVAS_MODULE?require(process.env.CANVAS_MODULE):null;
const noop=()=>{},blank=new Proxy({createRadialGradient:()=>({addColorStop:noop})},{get:(o,k)=>o[k]||noop});
class Element {
 constructor(){this.style={setProperty:noop};this.dataset={};this.listeners={};this.firstElementChild={style:{}};this.classList=new Set;this.classList.contains=this.classList.has;this.classList.remove=this.classList.delete;this.classList.toggle=(k,b)=>b?this.classList.add(k):this.classList.delete(k);this.innerHTML=''}
 setAttribute(){} focus(){} setPointerCapture(){}
 addEventListener(n,cb){this.listeners[n]=cb}
 getContext(){return this.ctx??=(graphics?graphics.createCanvas(this.id==='game'?1140:420,this.id==='game'?760:280).getContext('2d'):blank)}
 getBoundingClientRect(){return {width:420,height:280,x:0,y:0,left:0,top:0}}
 querySelectorAll(s){const re=new RegExp('data-'+s.slice(6,-1)+'="([^"]+)"','g');const a=[...this.innerHTML.matchAll(re)].map(m=>{let el=new Element;el.dataset[s.slice(6,-1)]=m[1];return el});this[s]=a;return a}
}
function run(id){
 let html=fs.readFileSync(id+'.html','utf8'),src=html.split('<script>')[1].split('</script>')[0];
 let els={},party=[...html.split('<script>')[0].matchAll(/<button type="button" data-d="(\w+)"/g)].map(m=>{let e=new Element;e.dataset.d=m[1];return e});
 assert.equal(party.length,id==='m1f'?2:4);
 const get=n=>{if(!els[n]){assert(html.includes('id="'+n+'"')||['again','mX'].includes(n),'missing '+n);els[n]=new Element;els[n].id=n}return els[n]};
 let events={},ctx={window:null,document:{addEventListener:noop,body:new Element,getElementById:get,querySelectorAll:n=>party},devicePixelRatio:1,innerWidth:1140,innerHeight:760,matchMedia:()=>({matches:false}),Image:graphics?graphics.Image:class{},performance,addEventListener:(n,fn)=>events[n]=fn,requestAnimationFrame:noop,console:{log:noop,warn:console.warn,error:msg=>{throw Error(msg)}}};ctx.window=ctx;
 const end=src.lastIndexOf('})();');
 src=src.slice(0,end)+'window.T={get s(){return S},act:interact,check:context,walk:(x,y)=>{stick={x,y}},update,draw,hud,carry,swap,ability,nextDlg,solidAt,passable,dropExt,restart,zoneAt,ready,closeMenu,nearVictim,objective};'+src.slice(end);
 vm.runInNewContext(src,ctx,{filename:id+'.html'});let t=ctx.T;
 let frame=()=>{t.draw();t.hud()};frame();get('bStart').onclick();frame();assert(t.s.started);
 function tick(time){for(let i=0;i<Math.round(time*50);i++)t.update(.02)}
 function tap(k){events.keydown({key:k,preventDefault:noop});events.keyup({key:k})}
 const P=()=>t.s.P,wait=(ok,max=8)=>{for(let i=0;i<max*50&&!ok();i++)tick(.02);assert(ok(),'timed out '+id+' at '+P().x+','+P().y)};
 function go(x,y,tol=10){
 const step=10,px=Math.round(P().x/10),py=Math.round(P().y/10),valid=(x,y)=>x>=2&&x<=106&&y>=2&&y<=88&&!t.solidAt(x*10,y*10,16)&&t.passable(x*10,y*10);
 let q=[[px,py]],prev=new Map([[px+py*110,null]]),last=null;
 for(let j=0;j<q.length;j++){
 const [i,k]=q[j];if(Math.hypot(i*10-x,k*10-y)<=tol){last=[i,k];break}
 for(let [dx,dy] of [[1,0],[-1,0],[0,-1],[0,1]]){let a=i+dx,b=k+dy,u=a+b*110;if(!prev.has(u)&&valid(a,b)){prev.set(u,[i,k]);q.push([a,b])}}
 }
 assert(last,'unreachable '+x+','+y+' from '+P().x+','+P().y);
 let path=[];for(let v=last;v;v=prev.get(v[0]+v[1]*110))path.unshift(v);
 for(let [i,j] of path.slice(1)){
 for(let n=0;n<125;n++){
 let dx=i*10-P().x,dy=j*10-P().y,d=Math.hypot(dx,dy);
 if(d<3.8)break;
 if(n===124||t.s.over)throw Error('blocked '+i*10+','+j*10+' at '+JSON.stringify(P())+' '+get('end').innerHTML.slice(0,180));
 t.walk(dx/d,dy/d);tick(.02)
 }}
 t.walk(0,0);wait(()=>!P().stun);frame()
 }
 function act(label){assert.equal(t.check().e,label,'Expected '+label+' near '+P().x+','+P().y+', got '+t.check().e);tap('e');frame()}
 function mg(){
 let m=t.s.mg;assert(m,'No minigame');
 for(let j=0;j<1100&&t.s.mg;j++){
 let u=m.t+.02;
 if(m.k==='cpr')m.key=u%1.3>.64&&u%1.3<.72;
 if(m.k==='burn')m.key=u%1.7>.78&&u%1.7<.9;
 if(m.k==='pressure')m.key=m.n<.63;
 if(m.k==='splint'){let it=m.items.find(it=>it.l===m.L);m.px=it.x+35;m.py=214;m.down=true}
 if(m.k==='calm'){m.down=true;m.px=210+85*Math.sin(u*Math.PI*2/4.5);m.py=135-85*Math.cos(u*Math.PI*2/4.5)}
 if(m.k==='stabilize'){m.down=j!==50;m.px=60+300*(j<50?m.ta:m.tb);m.py=j<50?222:254}
 tick(.02)
 }
 assert.equal(t.s.mg,null,'failed minigame '+m.k)
 }
 function treat(v){
 assert.equal(t.nearVictim()?.name,v.name);act('Check');assert.equal(t.s.menu.v,v);
 const menu=get('menu');if(v.state!=='normal'){menu['[data-mg]'][0].onclick();mg()}
 if(v.conds.length&&!v.extracted){menu['[data-d]'][0].onclick();assert(v.clues.talk);let tr={head:'stabilize',burn:'burn',fracture:'splint',bleeding:'pressure'}[v.conds[0]];menu['[data-t]'].find(b=>b.dataset.t===tr).onclick();mg()}
 if(t.s.menu)get('mX').onclick();assert(t.ready(v));frame()
 }
 function take(v){tap('c');assert(P().carry===v,'cannot carry '+v.name)}
 function deliver(v,i=0){let z=t.s.zones[i];go(z.x,z.y,22);tap('c');assert(v.extracted,'not extracted '+v.name);frame()}
 get('bHelp').onclick();tick(2);assert.equal(t.s.time,0);get('hideHelp').onclick();
 if(id==='m1f'){tick(15);assert(t.s.fires[2].on&&t.s.smoke>155);tap('2');tap('f');frame();assert(t.s.D.cam.on);t.restart()}
 if(id==='m4a'){go(539,545);let before=P().x;tick(.5);assert(P().x>before+10);t.restart()}
 if(id==='m5'){go(150,541);tick(1.3);assert(t.s.D.red.hp<100);t.restart()}
 let s=t.s,[a,b,c,d,e]=s.vic;
 if(id==='m1f'){
 go(360,372);act('Open door');assert(s.warned);t.nextDlg();
 go(119,568);act('Move box');go(122,505,7);act('Move box');go(74,508,8);if(t.check().e==='Move box')act('Move box');go(66,465,15);act('Take tool');
 go(745,109);act('Spray');assert(!s.fires[0].on);go(712,179);act('Spray');assert(!s.fires[1].on);
 tap('x');go(a.x,a.y,18);treat(a);take(a);deliver(a);
 go(b.x,b.y,20);treat(b);take(b);deliver(b)
 }
 if(id==='m4a'){
 tap('3');assert.equal(s.d,'crab');
 for(let v of s.vic){tap('f');go(v.x,v.y,20);take(v);go(530,694,10);tap('c');treat(v);
 if(v===a){go(425,681);act('Command');wait(()=>v.extracted,10)}
 else{take(v);deliver(v,v===d?1:0)}
 if(s.D.crab.on)tap('f')
 }assert.equal(s.sent,1)
 }
 if(id==='m4b'){
 tick(180.05);assert(s.fault);frame();tick(60.1);assert(s.over&&get('end').innerHTML.includes('Mission failed'));get('again').onclick();s=t.s;[a,b,c]=s.vic;
 go(991,92);act('Stop game');assert(s.lit);
 for(let v of s.vic){go(v.x,v.y,16);treat(v);take(v);deliver(v,v===b?1:0)}
 }
 if(id==='m5'){
 tap('f');go(428,698);tick(1.3);go(579,694);tick(1.3);assert(s.staff.every(q=>q.calm));
 tap('4');go(142,512);let hp=s.D.orb.hp;tick(1);assert.equal(s.D.orb.hp,hp);
 go(83,309);act('Take key');go(201,312);act('Unlock');go(a.x,a.y,21);treat(a);take(a);deliver(a);
 go(253,559);treat(c);take(c);deliver(c);
 go(550,570);act('Lift shelf');go(550,548);treat(d);take(d);deliver(d);
 go(797,637);act('Pull lever');
 function ferry(north){
 go(901,north?612:374,6);wait(()=>north?s.ferry&&Math.cos(s.ferry)>.97:Math.cos(s.ferry)<-.97);
 t.walk(0,north?-1:1);wait(()=>north?P().y<565:P().y>417);t.walk(0,0);
 wait(()=>north?P().y<445:P().y>540);
 t.walk(0,north?-1:1);wait(()=>north?P().y<391:P().y>593);t.walk(0,0);frame()}
 ferry(true);go(920,310,5);t.walk(0,-1);tick(.06);tap('f');tick(.25);t.walk(0,0);assert(s.crates.gone);
 go(b.x,b.y,16);treat(b);take(b);ferry(false);deliver(b,1);
 ferry(true);go(e.x,e.y,21);treat(e);take(e);ferry(false);deliver(e,1)
 }
 assert(s.over&&get('end').innerHTML.includes('Mission complete'));assert(s.vic.every(v=>v.extracted));console.log(id,'completed',s.vic.length,'rescues in',s.time.toFixed(1),'movement seconds');get('again').onclick();assert(!t.s.over&&t.s.vic.every(v=>!v.extracted));frame()
}
for(let k of process.argv.slice(2).length?process.argv.slice(2):['m1f','m4a','m4b','m5'])try{run(k)}catch(e){console.error(k,e.stack);process.exitCode=1}
