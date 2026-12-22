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
 if(m.k==='dress')m.key=true;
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
 if(v.conds.length&&!v.extracted){menu['[data-d]'][0].onclick();assert(v.clues.talk);let tr={minor:'dress',head:'stabilize',burn:'burn',fracture:'splint',bleeding:'pressure'}[v.conds[0]];menu['[data-t]'].find(b=>b.dataset.t===tr).onclick();mg()}
 if(t.s.menu)get('mX').onclick();assert(t.ready(v));frame()
 }
 function take(v){tap('c');assert(P().carry===v,'cannot carry '+v.name)}
 function deliver(v,i=0){let z=t.s.zones[i];go(z.x,z.y,22);tap('c');assert(v.extracted,'not extracted '+v.name);frame()}
 get('bHelp').onclick();tick(2);assert.equal(t.s.time,0);get('hideHelp').onclick();
 let s=t.s,[a,b,c,d,e]=s.vic;
 if(id==='m1f'){
 tick(17);assert(s.fires[2].on);tap('2');tap('f');frame();assert(s.D.cam.on);t.restart();s=t.s;[a,b]=s.vic;
 tick(2);assert(!s.arrival);go(620,285,8);act('Open door');assert(s.warned);t.nextDlg();
 go(367,689,10);act('Take tool');go(1000,602,8);while(t.check().e==='Spray')act('Spray');assert(!s.fires[0].on&&!s.fires[1].on);
 tap('x');for(let v of s.vic){go(v.x,v.y,17);treat(v);take(v);deliver(v)}
 }
 if(id==='m4a'){
 tick(75);assert(s.blaze[3].burst&&a.burned&&b.burned&&d.burned);frame();t.restart();s=t.s;[a,b,c,d]=s.vic;
 go(580,360,7);act('Shift table');go(727,349,10);act('Take tool');go(968,360,8);while(t.check().e==='Spray')act('Spray');assert(!s.blaze[0].on);
 tap('3');tap('f');go(970,400,6);act('Pull rail');go(972,550);if(t.check().e==='Spray')act('Spray');tap('x');
 tap('1');tap('f');go(620,570);tick(.4);assert(s.calm);act('Shift table');go(490,628,8);act('Move cabinet');
 for(let v of s.vic){go(v.x,v.y,17);treat(v);take(v);deliver(v)}
 }
 if(id==='m4b'){
 go(550,260);let start=P().x;tick(.5);assert(P().x<start-2);t.restart();s=t.s;[a,b,c,d]=s.vic;
 tap('3');tap('f');go(375,359,10);act('Take buoy');go(756,760,14);act('Fit buoy');take(c);go(344,174,10);tap('c');tick(.1);assert(s.ring);treat(c);take(c);deliver(c);
 for(let i=0;i<3;i++){if(!s.D.crab.on){tick(2);tap('f')}go(786,200,10);act('Pull debris');go(890,170,10);act('Deposit')}
 tick(15);assert(!s.left&&!s.level);
 for(let v of [a,b,d]){if(!s.D.crab.on)tap('f');go(v.x,v.y,18);if(t.check().e==='Fit buoy')act('Fit buoy');take(v);go(344,174,10);tap('c');tick(.1);treat(v);take(v);deliver(v)}
 }
 if(id==='m5'){
 // Shortest exit, alternate clearance methods and belt controls.
 go(110,670,9);act('Shortcut');tick(6);assert(s.staff.slice(0,4).every(n=>n.out&&n.via==='shortcut'));assert(!s.staff[4].out&&!s.staff[5].out);
 tap('3');tap('f');go(230,510,10);act('Shift load');assert(s.stack.gone);
 go(210,480,9);act('Reverse');assert.equal(s.dir,-1);
 go(520,660,9);act('Reverse');assert.equal(s.dir,1);
 go(530,550,6);let beltY=P().y;tick(.5);assert(Math.abs(P().y-beltY)<1);tap('f');tick(.4);assert(P().y<beltY-28);
 go(600,340,10);act('Take tool');act('Spray');tap('x');tick(.05);assert.equal(s.tools.length,2);
 t.restart();s=t.s;tap('4');go(237,510,5);t.walk(1,0);tick(.04);tap('f');tick(.25);t.walk(0,0);assert(s.stack.gone);
 // Deliberately stand under a press as it closes, then cross both on the next green.
 go(170,340,7);wait(()=>s.time%3.7<.06);go(170,282,5);tick(2.2);assert(s.M.hits>0);frame();wait(()=>s.time%3.7<.05);t.walk(0,-1);wait(()=>P().y<114,1.4);t.walk(0,0);assert.equal(s.M.hits,1);assert(!s.presses.some(q=>q.jam));
 go(480,50,8);act('Reverse');assert.equal(s.dir,-1);
 t.restart();s=t.s;[a,b,c,d,e]=s.vic;
 assert(s.entry.gone&&!s.exit.gone&&!s.shortcut.gone);
 go(230,510,9);act('Shift load');act('Shift load');act('Shift load');assert(s.stack.gone);
 go(a.x,a.y,15);treat(a);take(a);deliver(a);
 go(110,670,10);act('Shortcut');assert(s.shortcut.gone);assert(s.staff.slice(0,4).every(n=>n.out));
 go(160,420,8);act('Take box');go(170,340,7);act('Jam press');assert(s.presses[0].jam);
 go(160,420,12);go(340,640,10);act('Take box');go(170,250,8);act('Jam press');assert(s.presses[1].jam);
 go(390,50,7);treat(b);take(b);go(170,60,7);go(170,370);go(110,670);go(120,760,5);deliver(b);
 go(170,370);go(320,370,8);assert(s.below);go(490,370,10);assert(!s.staff[4].out);treat(c);take(c);go(170,370);go(110,670);go(120,760,5);deliver(c);
 go(930,350,12);treat(d);take(d);go(935,825,10);go(710,820,9);act('Generator');assert(s.exit.gone);deliver(d);
 go(e.x,e.y,12);treat(e);take(e);deliver(e);tick(3);assert(s.staff.every(n=>n.out));assert(s.staff[5].via==="exit");
 }
 assert(s.over&&get('end').innerHTML.includes('Mission complete'));assert(s.vic.every(v=>v.extracted));console.log(id,'completed',s.vic.length,'rescues in',s.time.toFixed(1),'movement seconds');get('again').onclick();assert(!t.s.over&&t.s.vic.every(v=>!v.extracted));frame()
}
for(let k of process.argv.slice(2).length?process.argv.slice(2):['m1f','m4a','m4b','m5'])try{run(k)}catch(e){console.error(k,e.stack);process.exitCode=1}
