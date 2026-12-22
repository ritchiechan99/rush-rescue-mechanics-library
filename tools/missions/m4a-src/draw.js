function ground(){
 box(0,0,277,900,"#443e48");box(298,0,596,383,"#354a4b");box(298,518,596,382,"#413f51");
 box(299,400,586,100,"#122126");box(913,248,166,405,"#41424b");
 stroke([[1042,252],[1042,653]],"#a9c3bd",5,[6,7]);
 for(let y of [290,570]){stroke([[947,y],[1047,y+45]],"#dfe6ec",2);for(let i=0;i<5;i++)box(951+i*18,y+6+i*8,14,26,i%2?"#65dbdf":"#85a7ff",2)}
 for(let y of [345,532])stroke([[20,y+10],[110,y+10]],"#e6695c",12,[14,9]);
 label("HDB 1",331,205);label("HDB 2",333,550);label("CORRIDOR",135,410);label("BALCONY",995,487);label("AC",1040,411);
 stroke([[1025,370],[995,308],[791,275],[635,165],[543,113],[505,287]],"#ff5e52",3,[12,8]);
 stroke([[1010,393],[990,567],[813,603],[770,698],[738,767],[869,797]],"#ff84d4",3,[10,9])
}
function details(){
 for(let n of S.crowd)if(!n.out)person(n.x,n.y);
 if(S.family.x>259)person(S.family.x,S.family.y,S.calm,true);
 for(let b of S.plants)if(!b.gone){circle(b.x,b.y,13,"#b47953");for(let j=-1;j<=1;j++)circle(b.x+11*j,b.y-13+5*j,9,"#82bc6c")}
 for(let b of S.tools){box(b.x-9,b.y-14,18,32,"#ef5446",4,"#fbe4c3");box(b.x-8,b.y-3,16,8,"white");label("EXT",b.x,b.y-21)}
 if(!S.rail.gone){stroke([[922,451],[1059,451]],"#f7b453",6,[12,8]);label("Burnt rail",989,437)}
 if(!S.cab.gone)label("Cabinet",494,685);for(let o of S.tables)if(!o.gone)label("Table",o.x+40,o.y+54);
 for(let f of S.blaze)if(f.on){glow(f.x,f.y,66,"#ff702083");fire(f.x,f.y,20);if(f.burst||active("cam"))label(f.n,f.x,f.y-29)}
 if(S.jet&&S.t-S.jet.t<.45)stroke([[S.P.x,S.P.y],[S.jet.x,S.jet.y]],"#bcf9ff",9,[7,3])
}
function overlay(){for(let f of S.blaze)if(f.on)glow(f.x-32,f.y-30,111,active("cam")?"#ddd5cd33":"#ddd5cd90")}