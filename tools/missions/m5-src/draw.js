function ground(){
 box(0,0,1080,900,"#273138");for(let x=0;x<1080;x+=55)stroke([[x,0],[x,900]],"#ffffff0e",1);
 for(let y=0;y<900;y+=55)stroke([[0,y],[1080,y]],"#ffffff0e",1);
 box(0,727,1080,173,"#3d4b4e",0);box(745,401,335,184,"#091119",0);for(let y of [400,585])stroke([[745,y],[1080,y]],"#edb947",7,[12,10]);
 for(let x of [858,944])stroke([[x,401],[x,585]],"#647684",4);
 let y=ferryY();box(840,y-47,122,94,"#c79521",5,"#ffe683");for(let x=852;x<956;x+=15)stroke([[x,y-36],[x,y+36]],"#977321",4);label(S.power?"↕ Ride":"Offline",901,y+4);
 box(60,451,158,121,"#29526b",24);stroke([[21,393],[47,434],[40,498],[98,511],[139,493]],"#07141b",10);stroke([[21,393],[47,434],[40,498],[98,511],[139,493]],"#a95338",4);
 glow(144,495,102,"#3eacff98");for(let i=0;i<7;i++){let a=i*.91+Math.floor(S.t*6)*.15;stroke([[141,493],[144+Math.cos(a)*22,495+Math.sin(a)*22],[142+Math.cos(a+.18)*35,494+Math.sin(a+.18)*35]],"#95e6ff",3)}
 label("Live wires",140,559,"#9de3ff");
 for(let [x,y] of [[27,56],[341,31],[699,312],[1029,27],[30,655],[1050,704]]){glow(x,y,174,"#ff34234f");circle(x,y,7,"#ff735f")}
}
function details(){
 for(let n of S.staff)person(n.x,n.y,n.calm,true);label("Workers · "+calmCount()+"/6",499,628,"#ffe69a");
 if(!S.hasKey){circle(79,302,10,"","#ffdf65",5);stroke([[79,312],[79,335],[90,335]],"#ffdf65",5);label("Key",79,357)}
 if(!S.lock.gone)label("E · Locked",205,276,"#ffd777");
 if(!S.crates.gone)label("Orb · Charge",920,236,"#ffe79a");
 if(!S.shelf.gone)label("E · Lift shelf",552,488);
 label("OFFICE",163,212);label("STORAGE",915,192);label("PRESS",375,419);
 let v=S.lever;box(v.x-18,v.y-19,36,38,"#d5a63c");stroke([[v.x,v.y],[v.x+13,v.y+(S.power?14:-18)]],"#252e3a",7);label(S.power?"Power on":"E · Lever",v.x,v.y+37);
 label("LOADING BAY",147,681)
}
function overlay(){if(S.started&&!active("cam")){let a=g.createRadialGradient(S.P.x,S.P.y,105,S.P.x,S.P.y,400);a.addColorStop(0,"#090c1400");a.addColorStop(1,"#080d185c");g.fillStyle=a;g.fillRect(0,0,1080,900)}}
