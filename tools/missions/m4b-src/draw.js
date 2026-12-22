function ground(){
 box(0,0,1080,900,"#344f3b");stroke([[0,482],[820,134]],"#16363c",187);
 for(let i=0;i<15;i++){let x=(i*61-S.t*45%61+837)%837;stroke([[x,riverY(x)-43],[x-36,riverY(x)-28]],"#65bdb5",3);chev(x-36,riverY(x)-28)}
 box(823,104,160,114,"#59634a",16,"#c4cea1");
 for(let i=0;i<7;i++)circle(840+20*i,127+53*(i%2),11,"#849080","#2a3833");
 label("STONE GARDEN",906,211);
 g.save();g.beginPath();g.rect(398,365,592,470);g.clip();
 for(let i=8;i>=0;i--)circle(962,832,140+i*61,i%2?"#867a60":"#b9ac81","#4c5145",3);
 if(S.level>0)circle(962,832,225+S.level*500,"#1b6d83bb","#72e6e6",4);g.restore();
 if(S.left)stroke([[642,216],[579,355],[698,563],[807,728]],"#64d9d651",105);
 for(let i=0;i<6;i++)box(861,360+24*i,106,22,"#594d40",2,"#cab993");
 label("STAIRS",915,349);label("AMPHITHEATRE",644,510);label("LOW STAGE",886,800);
 stroke([[122,314],[430,478]],"#9b7a57",157);stroke([[122,314],[430,478]],"#775943",148,[16,2]);
 for(let i=0;i<3;i++)stroke([[120+i*95,405+i*50],[198+i*95,445+i*50]],"#b7cbc8",6);
 label("BRIDGE",277,430);
 for(let i=0;i<6;i++)circle(30+36*i,501-14*i,13,"#da5257","#fff3c4",3)
}
function chev(x,y){stroke([[x+3,y-10],[x,y],[x+11,y+3]],"#65bdb5",3)}
function details(){
 // Raised tree line and ambulance bay, outside the walkable route.
 for(let i=0;i<14;i++){let x=30+71*i,y=869+9*Math.sin(i*2.7);circle(x,y,35,"#254c36");circle(x-6,y-8,28,"#538143");circle(x-12,y-14,18,"#749a45")}
 for(let i=0;i<8;i++){let x=1017+17*Math.cos(i*2),y=272+71*i;circle(x,y,34,"#203f32");circle(x-3,y-6,26,"#558246");circle(x-10,y-9,14,"#769953")}
 box(84,82,87,56,"#f7e6ad",12,"#213331");box(141,88,19,43,"#447175",5);box(97,106,31,9,"#cd493f",2);box(108,96,9,29,"#cd493f",2);
 for(let i=0;i<3-S.left;i++){let x=855+i*41;circle(x,154,19,"#576572","#a2b0ae",2);stroke([[x-9,148],[x+4,162]],"#91a5a2",3)}
 for(let d of S.debris)if(!bridge(d.x,d.y)){box(d.x-14,d.y-10,28,20,"#53717a",4,"#9fb7a7");stroke([[d.x-9,d.y-8],[d.x+9,d.y+7]],"#c3b277",3)}
 for(let o of S.obs)if(o.kind==="desk")for(let i=0;i<6;i++)box(o.x+i*o.w/6,o.y,o.w/6,28,i%2?"#fff2cf":"#e89841",2);
 if(S.left){for(let i=0;i<S.left;i++)circle(686+i*31,168+(i%2)*24,27,"#616e72","#b7b9a7",4);label("BLOCKAGE · "+S.left,711,112,"#ffd28b")}
 if(S.load)box(S.P.x+14,S.P.y-29,22,22,"#809790",4,"#e9dfc2");
 let b=S.float||(S.ring?S.P:S.buoy);
 circle(b.x,b.y,S.float?26:19,"","#fff1db",7);
 for(let a=0;a<tau;a+=Math.PI/2)circle(b.x+Math.cos(a)*(S.float?26:19),b.y+Math.sin(a)*(S.float?26:19),4,"#f65555");
 if(b===S.buoy)label("LIFE BUOY",b.x,b.y-30);
 for(let v of S.vic)if(!v.extracted&&v!==S.P.carry&&inHazard(v))circle(v.x,v.y,26+Math.sin(S.t*4)*3,"","#91e9ff",2)
}
function overlay(){if(active("cam"))for(let b of [S.garden,ctr(S.clog),S.buoy])circle(b.x,b.y,39,"","#90fff3",2)}