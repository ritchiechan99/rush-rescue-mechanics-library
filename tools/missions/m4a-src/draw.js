function ground(){
 box(0,105,1080,514,"#1e626d",0);box(0,618,1080,282,"#46595a",0);
 for(let i=0;i<110;i++){let x=(i*337+S.t*34)%1030,y=123+i*79%475;stroke([[x,y],[x+13,y+2],[x+29,y-1]],"#87ced460",2)}
 for(let x=80;x<1030;x+=200)for(let y of [157,554]){stroke([[x,y],[x+40,y],[x+31,y-7],[x+40,y],[x+31,y+7]],"#a2dfe7",3)}
 box(450,571,180,97,"#73918b",3);for(let y=581;y<665;y+=11)stroke([[458,y],[623,y]],"#a2bdb4",3);
 label("RIVER SLOPE",540,650);
 for(let z of S.posts){circle(z.x,z.y,23,"#63554d","#f3cb82",5);label("E · Anchor",z.x,z.y-31)}
 let {x,y}=S.spill;for(let j=0;j<9;j++)circle(x+Math.sin(j*2.7)*33,y+Math.cos(j*2.7)*33,36,"#ab5cc4a1","#b5ce5582");label("Spill",x,y+4,"#efff8d")
}
function details(){
 for(let x=10;x<1080;x+=36){let y=78+Math.sin(x*.018)*9;stroke([[x,y],[x+11,y+14],[x+22,y]],x%8<4?"#fb815c":"#f6d95d",6)}
 label("Dragon Boat Festival",530,54,"#ffe58f",18);
 for(let n of S.helpers){person(n.x,n.y,!!n.job);if(n.loaded)label("→ Triage",n.x,n.y-25)}
 label("E · Ask for help",331,627,"#ffd772");label("E · Ask for help",747,627,"#ffd772");
 if(S.anchor)stroke([[S.anchor.x,S.anchor.y],[S.P.x,S.P.y]],"#e9dfb6",3,[7,4]);
 label("FOOD STALL",124,698);label("FIRST AID",984,683);
 if(!S.vic[0].extracted&&inHazard(S.vic[0])&&!S.P.carry)label("Drowning!",S.vic[0].x,S.vic[0].y+39,"#ffb574")
}
function overlay(){}
