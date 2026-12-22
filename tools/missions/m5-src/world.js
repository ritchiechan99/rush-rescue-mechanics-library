// The drawn factory is unfolded into an orthographic play field. Y decreases uphill.
const lanes=[[115,235],[273,385],[423,535]], low=325, high=149;
function setup(s){
 s.zones=[{...zone(270,805,"Ambulance"),r:65}];
 s.vic=[victim("1 · Operator",370,507,"minor"),victim("2 · Technician",388,55,"bleeding"),
        victim("3 · Friend",485,371,"fracture","agitated"),victim("4 · Mixer",939,354,"head"),
        victim("5 · Engineer",892,820,null,"unconscious")];
 s.entry=rect(385,715,118,18,"shutter");s.shortcut=rect(71,715,102,18,"shutter");s.exit=rect(635,766,18,95,"shutter");
 s.stack=rect(268,463,36,88,"crates");s.work=0;s.dir=1;s.flips=0;s.travel=0;
 s.line=[[329,108],[1001,108],[1001,744],[685,744],[685,607],[524,607],[524,419],[329,419],[329,108]].map(([x,y])=>pt(x,y));
 s.lineLength=0;
 s.line.slice(1).forEach((b,i)=>{const a=s.line[i];a.length=dist(a,b);a.offset=s.lineLength;s.lineLength+=a.length});
 s.switches=[pt(219,465),pt(524,660),pt(482,55)];s.gen=pt(716,814);s.side=pt(111,670);
 s.presses=[{y:282,offset:0},{y:201,offset:.66}];s.boxes=[pt(162,425),pt(406,411),pt(338,635),pt(420,636)];
 s.tools=[pt(600,324),pt(693,545)];s.cargo=false;s.below=false;
 s.staff=[[77,495],[109,480],[140,500],[116,525]].map(([x,y],i)=>({x,y,wait:2.4+i*.62}));
 s.staff.push({x:424,y:368,friend:s.vic[2]},{x:977,y:385,friend:s.vic[3]});
 // The shortest pedestrian route is recomputed when a passage opens.
 s.obs=[rect(0,715,71,18),s.shortcut,rect(173,715,212,18),s.entry,rect(503,715,150,18),
  rect(635,733,18,33),s.exit,rect(635,861,18,39),
  rect(556,0,19,80),rect(556,80,19,56,"guard"),rect(556,136,19,194),rect(556,414,19,144),rect(556,654,19,61),
  rect(0,high,115,low-high,"bank"),rect(235,high,38,low-high,"bank"),rect(385,high,38,low-high,"bank"),rect(535,high,21,low-high,"bank"),
  rect(269,431,225,32,"table"),rect(465,458,29,158,"table"),rect(268,550,204,31,"table"),
  rect(180,425,76,32,"machine"),s.stack,rect(172,578,35,76,"table"),rect(208,593,75,23,"table"),
  rect(681,143,260,119,"vats"),rect(673,299,32,158,"rail"),rect(700,425,167,32,"rail"),rect(755,304,100,46,"rail"),
  rect(737,516,136,24,"table"),rect(737,603,136,24,"table"),rect(737,690,136,24,"table"),
  rect(674,766,78,27,"machine"),rect(49,786,96,90,"van")];
 // Keep the front door closed on the briefing board only.
 Object.defineProperty(s.entry,"gone",{get(){return s.started}});
 s.belts=[
  [296,83,66,265,0,-1],[362,83,664,50,1,0],
  [976,133,50,631,0,1],[660,725,316,39,-1,0],[660,632,50,93,0,-1],
  [500,583,210,49,-1,0],[500,436,49,147,0,-1],[296,402,253,34,-1,0],[296,348,66,54,0,-1]
 ];
}
function onLine(d){
 d=(d%S.lineLength+S.lineLength)%S.lineLength;
 for(let i=0;i<S.line.length-1;i++){
  const a=S.line[i],b=S.line[i+1];
  if(d<=a.offset+a.length){let r=(d-a.offset)/a.length;return pt(a.x+r*(b.x-a.x),a.y+r*(b.y-a.y))}
 }
 return S.line[0]
}
function heightAt(y){return Math.min(1,Math.max(0,(low-y)/(low-high)))}
function pressPhase(q){return (S.time+q.offset)%3.7}
function extended(q){return !q.jam&&pressPhase(q)>=2.1}
function passable(x,y){
 for(const q of S.presses)if(x<556&&extended(q)&&Math.abs(y-q.y)<23&&Math.abs(y-q.y)<Math.abs(S.P.y-q.y))return false;
 return true
}
const inHazard=()=>null;
function beltAt(x,y){
 if(y>=low&&y<=402&&x>272&&x<385&&S.below)return null;
 return S.belts.find(([a,b,w,h])=>x>=a&&x<a+w&&y>=b&&y<b+h)
}
function velocity(x,y){
 const p=S.P, b=beltAt(p.x,p.y);
 if(!b||active("crab"))return pt(x,y);
 // An idle rider follows the corners. Steering overrides centering.
 if(!x&&!y){
  let best=Infinity,along=0;
  for(let i=0;i<S.line.length-1;i++){
   const a=S.line[i],end=S.line[i+1],dx=(end.x-a.x)/a.length,dy=(end.y-a.y)/a.length;
   let d=Math.max(0,Math.min(a.length,(p.x-a.x)*dx+(p.y-a.y)*dy)),off=Math.hypot(p.x-a.x-dx*d,p.y-a.y-dy*d);
   if(off<best){best=off;along=a.offset+d}
  }
  const goal=onLine(along+S.dir*12),k=85/Math.max(1,dist(goal,p));
  return pt((goal.x-p.x)*k,(goal.y-p.y)*k)
 }
 const k=S.dir*85;
 return pt(x+b[4]*k,y+b[5]*k)
}
function openGate(gate){gate.gone=true;S.routes=null}
function jamTarget(){
 return S.presses.find(q=>!q.jam&&S.P.x>=110&&S.P.x<540&&Math.abs(S.P.y-q.y)<=69)
}
function floorName(){
 const {x,y}=S.P;
 if(x<556&&y<high)return "02  /  Upper deck";
 if(x<556&&y<low)return "Ramp · "+Math.round(heightAt(y)*100)+"%";
 if(S.below&&x>=283&&x<=376&&y>=low&&y<=402)return "Underpass";
 if(x>650)return y>470?"Packing line":"Chemical hall";
 return y>730?"Ambulance bay":"Assembly"
}
