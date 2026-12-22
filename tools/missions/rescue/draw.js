let W,H,dpr,scale,camera=pt(540,450);
function resize(){dpr=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;cv.width=W*dpr;cv.height=H*dpr;scale=Math.max(.7,Math.min(1.65,Math.min(W/780,H/610)))}
addEventListener("resize",resize);
const tau=Math.PI*2;
function box(x,y,w,h,color,r=5,edge=""){g.beginPath();g.roundRect(x,y,w,h,r);g.fillStyle=color;g.fill();if(edge){g.strokeStyle=edge;g.lineWidth=2;g.stroke()}}
function circle(x,y,r,c,edge="",width=2){g.beginPath();g.arc(x,y,r,0,tau);if(c){g.fillStyle=c;g.fill()}if(edge){g.strokeStyle=edge;g.lineWidth=width;g.stroke()}}
function stroke(pts,c,w=2,d=[]){g.beginPath();g.setLineDash(d);for(let [x,y] of pts)g.lineTo(x,y);g.strokeStyle=c;g.lineWidth=w;g.stroke();g.setLineDash([])}
function label(t,x,y,c="#f3f7ee",size=13){g.font="700 "+size+"px Arial, sans-serif";g.textAlign="center";g.lineJoin="round";g.strokeStyle="#122528";g.lineWidth=4;g.strokeText(t,x,y);g.fillStyle=c;g.fillText(t,x,y)}
function glow(x,y,r,c){let k=g.createRadialGradient(x,y,0,x,y,r);k.addColorStop(0,c);k.addColorStop(1,"transparent");g.fillStyle=k;g.fillRect(x-r,y-r,r*2,r*2)}
function person(x,y,calm=false,hat=false){circle(x,y+3,14,"#12202096");box(x-15,y-3,30,14,calm?"#75d6a1":"#e9ae30",7,"#302a22");circle(x,y-5,11,calm?"#b9f7b9":"#ffdf61","#302a22");if(hat)box(x-13,y-10,26,6,"#f09327");if(calm)label("✓",x,y-21,"#8fffc3")}
function obstacle(o){
 let {x,y,w,h,kind:k}=o;
 const palette={wall:"#637a7b",bed:"#688aa7",desk:"#a98161",crates:"#b08252",box:"#c4915e",door:"#b08055",sofa:"#49887c",machine:"#485c66",rack:"#616c7a",belt:"#455761",maze:"#314266",shelf:"#717a84",lock:"#966748",boat:"#ce4837",hedge:"#408373"};
 let c=palette[k]||"#65767b";
 box(x+2,y+5,w,h,"#06141d6b");box(x,y,w,h,c,Math.min(7,w/2,h/2),k==="maze"?"#76ccff":"#192d33");
 stroke([[x+4,y+3],[x+w-4,y+3]],"#ffffff44",2);
 if(k==="bed"){box(x+7,y+6,w-14,25,"#e9e1d4");box(x+4,y+39,w-8,9,"#93b8c9")}
 if(k==="desk"||k==="sofa"){for(let i=0;i<3;i++)box(x+5+i*(w-9)/3,y+7,(w-15)/3,h-14,k==="desk"?"#c49a70":"#6fada1")}
 if(k==="crates"||k==="box"){for(let j=0,n=Math.max(1,Math.round(w/49));j<n;j++){let a=x+j*w/n,b=a+w/n;stroke([[a+3,y+3],[b-3,y+h-3],[b-3,y+3],[a+3,y+h-3]],"#ebc28d",3)}}
 if(["shelf","belt","rack","machine"].includes(k)){for(let a=x+9;a<x+w-4;a+=16)stroke([[a,y+6],[a,y+h-6]],"#203440",7);stroke([[x+3,y+h-4],[x+w-3,y+h-4]],"#f5be52",4,[10,6]);if(k==="machine"){box(x+10,y+12,w-20,h-32,"#7a8f93");circle(x+w-23,y+25,5,"#ff6146")}}
 if(k==="boat"){box(x+5,y+5,w-10,h-10,"#65342f",10,"#ffbe52");for(let i=x+17;i<x+w-12;i+=25)stroke([[i,y+6],[i+5,y+h-6]],"#e8b15a",5);circle(x+w-4,y+h/2,13,"#f47432","#ffd76c");circle(x+w-2,y+h/2,3,"#212120")}
}
function draw(){
 g.setTransform(dpr,0,0,dpr,0,0);g.fillStyle="#15262a";g.fillRect(0,0,W,H);g.save();
 const overview=!S.started||S.over;let z=overview?Math.min(W/1140,H/966):scale;
 let p=S.P;camera=overview?pt(540,450):pt(Math.max(Math.min(474,W/z*.29),Math.min(1080-Math.min(474,W/z*.29),p.x)),Math.max(Math.min(365,H/z*.28),Math.min(900-Math.min(365,H/z*.30),p.y)));
 g.translate(W*.485,H*(W<600?.52:.5));g.scale(z,z);g.translate(-camera.x,-camera.y);g.lineCap="round";
 box(-6,-6,1092,912,"#273c40",11,"#6b898b");
 for(let x=0;x<=1080;x+=60)stroke([[x,0],[x,900]],"#ffffff0c",1);
 for(let y=0;y<=900;y+=60)stroke([[0,y],[1080,y]],"#ffffff0c",1);
 ground();for(let o of S.obs)if(!o.gone)obstacle(o);
 for(let z of S.zones){circle(z.x,z.y,z.r,"#32bc775c","#8ff9b1",3);stroke([[z.x-14,z.y],[z.x+14,z.y]],"#a2ffbf",9);stroke([[z.x,z.y-14],[z.x,z.y+14]],"#a2ffbf",9);label(z.n,z.x,z.y+33,"#bcffd4")}
 details();
 if(active("red"))circle(p.x,p.y,133,"#ef62562d","#ffa290",2);
 for(let v of S.vic)if(!v.extracted&&v!==p.carry&&!v.escort)drawPatient(v);
 overlay();
 if(active("cam"))for(let v of S.vic)if(!v.extracted&&!v.escort&&v!==p.carry)drawPatient(v);
 if(S.hurt>.65)circle(p.x,p.y,25,"#ff594d72","#ff9777");
 drawDroid();if(p.ext)box(p.x+13,p.y-10,9,22,"#f34937",3,"#fff");
 if(p.carry)label(p.carry.name,p.x,p.y-29,"#ffde95");
 if(p.stun>0)label("✦ ✦ ✦",p.x,p.y-24,"#ffdb63");
 g.restore();
 if(!overview&&W>=540)mini()
}
function drawPatient(v){
 let ok=ready(v),c=ok?"#8cf0a7":"#ff973d";
 circle(v.x,v.y,21,"#132531c4",near(v)? "#fff":c,near(v)?3:1.4);
 stroke([[v.x-4,v.y-3],[v.x+11,v.y+5]],c,9);circle(v.x-10,v.y-6,6,c);
 let t=v.name+(ok?" ✓":active("cam")||v.known?" · "+(v.state==="normal"?"injured":v.state):"");
 label(t,v.x,v.y-29,ok?"#abffbd":"#ffcd8a");
 if(v.settle&&v.state==="agitated"){g.strokeStyle="#ffda71";g.lineWidth=4;arc(g,v.x,v.y,25,0,tau*v.settle/C.settle)}
}
function mini(){
 g.save();let s=Math.min(.15,W*.178/1080,H*.216/900);g.translate(12,Math.min(113,H*.26));g.scale(s,s);box(0,0,1080,900,"#07161bee",40,"#a2c2b6");
 for(let o of S.obs)if(!o.gone)box(o.x,o.y,o.w,o.h,"#688087",3);
 for(let z of S.zones)circle(z.x,z.y,48,"#69eb9e");
 for(let v of S.vic)if(!v.extracted&&v!==S.P.carry&&(v.known||active("cam")||MAP.id==="m5"||MAP.id==="m4a"))circle(v.x,v.y,28,"#ff9d42");
 circle(S.P.x,S.P.y,38,"#ffffff","#3be5cb",10);g.restore()
}
