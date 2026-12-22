// The brief specifies minor wounds but no dedicated minigame.
COND.minor={n:"Minor wounds",talk:"“I scraped my arm on the crates.”",xray:"No fracture.",steth:"No unusual sounds.",tr:"dress",face:"😟"};
ORDER.push("minor");TR.dress="Cover minor wounds";
MG.dress={t:"Minor wounds · prototype",help:"Hold Space or press the pad until the dressing is secure.",
 init(m){m.progress=0},up(m,dt){if(m.down||m.key)m.progress+=dt;if(m.progress>=1.25)m.win()},
 dr(m,x){x.fillStyle="#d5e9db";x.fillRect(60,119,300,42);x.fillStyle="#42a47c";x.fillRect(60,119,300*m.progress/1.25,42);x.fillStyle="#194538";x.textAlign="center";x.font="bold 18px Arial";x.fillText("Hold to secure the dressing",210,96)}};
// Multi-source shortest paths on a 10 px grid. Route around solids, including closed shutters.
function walkways(){
 const next=new Int32Array(108*90).fill(-1),queue=[];
 for(let [x,y,gate] of [[120,760,S.shortcut],[440,760,S.entry],[600,810,S.exit]])if(gate.gone){
  let i=x/10+y/10*108;next[i]=i;queue.push(i)
 }
 for(let k=0;k<queue.length;k++){
  let i=queue[k];
  for(const step of [1,-1,108,-108]){
   let j=i+step,x=j%108,y=Math.floor(j/108);
   if(x<2||y<2||x>106||y>88||next[j]!==-1||y<33&&x<56||solidAt(x*10,y*10,13))continue;
   next[j]=i;queue.push(j)
  }
 }
 return next
}
function evacuate(n,dt){
 if(n.out)return;
 if(n.friend&&!ready(n.friend)){
  const v=n.friend;
  if(dist(n,v)>40){
   const d=dt*165/dist(n,v),x=n.x+(v.x-n.x)*d,y=n.y+(v.y-n.y)*d;
   if(!solidAt(x,n.y,10))n.x=x;
   if(!solidAt(n.x,y,10))n.y=y
  }
  return
 }
 if(n.wait>0&&!active("red")){n.wait-=dt;return}
 if(!S.routes)S.routes=walkways();
 const a=S.routes;
 if(n.map!==a){
  n.map=a;let best=Infinity;
  for(let i=0;i<a.length;i++)if(a[i]>=0){let d=(i%108*10-n.x)**2+(Math.floor(i/108)*10-n.y)**2;if(d<best){best=d;n.i=i}}
 }
 let step=dt*101;
 while(step>0&&!n.out){
  let x=n.i%108*10,y=Math.floor(n.i/108)*10,d=Math.hypot(x-n.x,y-n.y);
  if(d<=step){n.x=x;n.y=y;step-=d;if(a[n.i]===n.i){n.out=true;n.via=x===120?"shortcut":x===440?"entrance":"exit"}else n.i=a[n.i]}
  else{n.x+=(x-n.x)*step/d;n.y+=(y-n.y)*step/d;break}
 }
}
function tick(dt){
 const p=S.P;
 S.travel+=S.dir*85*dt;
 if(S.ext){S.tools.push(S.ext);S.ext=null}
 if(S.spray>0)S.spray-=dt;
 if(p.x<285||p.x>377)S.below=p.y>=low&&p.y<=402;
 if(p.y<low||p.y>402)S.below=false;
 if(S.stack.gone&&!S.cleared){S.cleared=true;S.routes=null}
 for(const q of S.presses){
  const hit=extended(q);
  if(hit&&!q.out&&p.x<556&&Math.abs(p.y-q.y)<23){
   p.y=q.y+(p.y>=q.y?24:-24);p.stun=.34;S.dash=0;hurt(16,"Press hit · cross on green.")
  }
  q.out=hit
 }
 for(const n of S.staff)evacuate(n,dt)
}
