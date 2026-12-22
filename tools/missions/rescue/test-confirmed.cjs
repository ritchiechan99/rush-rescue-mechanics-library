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
 let els={},party=[...html.split('<script>')[0].matchAll(/<button type="button" (?:id="pcrab" )?data-d="(\w+)"/g)].map(m=>{let e=new Element;e.dataset.d=m[1];return e});
 assert.equal(party.length,id==='m1'?2:3);
 const get=n=>{if(!els[n]){assert(html.includes('id="'+n+'"')||['again','mX'].includes(n),'missing '+n);els[n]=new Element;els[n].id=n}return els[n]};
 let events={},ctx={window:null,document:{addEventListener:noop,body:new Element,getElementById:get,querySelectorAll:n=>party},devicePixelRatio:1,innerWidth:1140,innerHeight:760,matchMedia:()=>({matches:false}),Image:graphics?graphics.Image:class{},performance,addEventListener:(n,fn)=>events[n]=fn,requestAnimationFrame:noop,console:{log:noop,warn:console.warn,error:msg=>{throw Error(msg)}}};ctx.window=ctx;

 const end=src.lastIndexOf('})();');
 src=src.slice(0,end)+'window.T={get s(){return S},update,draw,hud,ready,nearVictim};'+src.slice(end);
 vm.runInNewContext(src,ctx,{filename:id+'.html'});let t=ctx.T,api=ctx['__'+id];
 function frame(){t.draw();t.hud()}
 function dismiss(){for(let i=0;i<18&&t.s.dlg.length;i++)api.next()}
 function tick(time){for(let i=0;i<Math.round(time*50);i++){dismiss();api.update(.02)}}
 frame();get('bStart').onclick();dismiss();tick(.12);frame();
 let s=t.s;
 if(id==='m1'){assert(!s.nuis.length);assert(!s.obs.some(o=>o.id==='cooler'))}
 else{assert.equal(s.crowd.length,5);assert.equal(s.debris.length,3);api.startTilt();tick(.3);assert(s.F.tilt);frame()}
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
 assert.equal(t.nearVictim()?.name,v.name);api.openMenu(v);assert.equal(t.s.menu.v,v);
 const menu=get('menu');if(v.state!=='normal'){menu['[data-mg]'][0].onclick();mg()}
 if(v.conds.length&&!v.extracted){menu['[data-d]'][0].onclick();assert(v.clues.talk);let tr={minor:'dress',head:'stabilize',burn:'burn',fracture:'splint',bleeding:'pressure'}[v.conds[0]];menu['[data-t]'].find(b=>b.dataset.t===tr).onclick();mg()}
 if(t.s.menu)get('mX').onclick();assert(t.ready(v),v.name+' not ready');frame()
 }

 for(let v of s.vic){
  dismiss();api.set(v.x,v.y);treat(v);dismiss();api.carry();assert(s.P.carry===v);
  if(id==='m1')assert(s.F.front&&!s.F.locked);
  const z=s.zones[id==='m1'&&!v.conds.includes('bleeding')?1:0];api.set(z.x,z.y);api.carry();assert(v.extracted);frame();
 }
 tick(2);assert(s.over);assert(s.vic.every(v=>v.extracted));if(id==='m1')assert(!s.M.wrongZone);
 get('again').onclick();dismiss();tick(.1);assert(t.s.vic.every(v=>!v.extracted));frame();
 console.log(id,'passed waypoint tests and restart',s.vic.length,'rescues')
}
for(let id of ['m1','m2'])try{run(id)}catch(e){console.error(id,e.stack);process.exitCode=1}
