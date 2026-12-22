function ground(){
 box(2,2,1076,896,S.lit?"#445566":"#15223b",5);
 box(1,613,381,285,"#495c61",4);box(863,2,215,277,"#2a4453",4);
 for(let x=0;x<1080;x+=30)stroke([[x,0],[x,900]],"#83ccec11",1);
 for(let y=0;y<900;y+=30)stroke([[0,y],[1080,y]],"#83ccec11",1)
}
function details(){
 label("Sniper tower",113,107);label("Entrance",106,671);
 for(let i=0;i<3;i++){person(76+i*57,723);circle(68+i*42,632+Math.sin(i+S.t)*5,11,["#ffb044","#ed7d96","#7dcbeb"][i])}
 let a=S.control;glow(a.x,a.y,87,S.lit?"#4cb786":"#ffc15a");box(a.x-16,a.y-16,32,32,"#d69238",6,"#ffe69d");stroke([[a.x,a.y],[a.x+10,a.y+(S.lit?15:-17)]],"#172d3f",7);
 label(S.lit?"Lights on":"E · Game switch",978,124,"#ffe89d");
 if(!S.lit)S.beams.forEach((l,i)=>{let [x,y,u,v]=l;let col=i%2?"#ff3d6f":"#3cff91";stroke([[x,y],[u,v]],col+(lasersOn()?"48":"0e"),11);stroke([[x,y],[u,v]],col+(lasersOn()?"ff":"36"),3)});
 if(!S.lit&&active("cam"))label("Switch ↗",S.P.x,S.P.y-51,"#ffeb91")
}
function overlay(){if(S.lit||!S.started||S.over)return;
 const p=S.P,r=active("cam")?274:164,pulse=S.fault?Math.sin(S.t*4)*24:0;
 const a=g.createRadialGradient(p.x,p.y,59,p.x,p.y,r+pulse);
 a.addColorStop(0,"#04091400");a.addColorStop(1,"#030718ec");g.fillStyle=a;g.fillRect(0,0,1080,900);
 g.save();g.globalAlpha=.65;glow(188,762,231,"#ffe7a560");glow(986,74,85,"#ffd35dce");g.restore()
}
