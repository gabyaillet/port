/* Le plan d'ASOLTE : six lettres-architectures en cascade. Chaque lettre est décrite dans son repère
   (x à droite, y en haut, z vers la première vue) puis posée dans le monde à une échelle qui grandit,
   de sorte que, vues du point de départ, elles se rangent à plat et forment le mot. */
export const SOLEIL=[-.52,.74,.43];
export const LETTRES='ASOLTE',G=1.45,D0=61,PENCHE=32*Math.PI/180,PROF=2.6,RAYON=.36;
export const GLYPHES={
 A:{w:7.67,d:['M419 0L419-665L463-665Q643-665 678-543Q689-503 689-451L689 0L419 0','M59 0L59-451Q59-559 108-609Q163-665 285-665L329-665L329 0L59 0']},
 S:{w:7.67,d:['M686-330L385-665L686-665L686-330','M468 0L66-468L63-468Q63-569 118-617Q172-665 286-665L686-179Q686-83 634-41Q583 0 468 0','M64 0L64-336L354 0L64 0']},
 O:{w:7.67,d:['M414 0L414-665L452-665Q633-665 691-503Q715-437 715-350Q715-205 659-110Q592 0 452 0L414 0','M334 0L296 0Q116 0 58-183Q34-257 34-350Q34-540 139-618Q201-665 296-665L334-665L334 0']},
 L:{w:7.67,d:['M65 0L65-665L328-665L328 0L65 0','M412 0L412-47Q412-148 529-185Q574-198 645-198L684-198L684 0L412 0']},
 T:{w:9.37,d:['M643-597L643-665L861-665L861-389L807-389Q753-389 728-400Q702-412 688-426Q673-440 663-464Q643-512 643-597','M327 0L327-665L589-665L589 0L327 0','M53-389L53-665L272-665L272-597Q272-471 227-426Q189-389 108-389L53-389']},
 E:{w:7.67,d:['M413-632L413-665L684-665L684-480L633-480Q500-480 452-521Q413-556 413-632','M65 0L65-665L328-665L328-397L524-397L524-270L328-270L328 0L65 0','M412 0L412-47Q412-148 529-185Q574-198 645-198L684-198L684 0L412 0']}};
const TOT=[...LETTRES].reduce((a,c)=>a+GLYPHES[c].w,0);
export const C0=[0,D0*Math.sin(PENCHE)+3.32,D0*Math.cos(PENCHE)];
let cum=0;
export const REPERES=[...LETTRES].map((c,i)=>{const w=GLYPHES[c].w,s=Math.pow(G,i),x=cum+w/2-TOT/2;cum+=w;
 return{c,w,s,o:[x*s,C0[1]-D0*s*Math.sin(PENCHE)-3.32*s,C0[2]-D0*s*Math.cos(PENCHE)]}});
/* les panneaux derrière la lettre, un par portfolio */
export function panneaux(n,tel){const W=tel?4.1:6.4,H=tel?5.2:4,B=.42;
 const P=n==1?[[0,-15.4,0]]:n==2?[[-6,-14,.47],[6,-14.7,-.45]]:[[-6.6,-13.2,.52],[0,-17,0],[6.6,-13.6,-.5]];
 return P.map(([x,z,a])=>({x:tel&&n>1?x*.88:x,z,a,W,H,B}))}
/* combien de portfolios derrière chaque lettre */
export function repartit(n){const r=[2,2,1,2,2,2];let t=11;const ordre=[2,0,1,3,4,5];let k=0;while(t<n){r[ordre[k++%6]]++;t++}k=5;while(t>n){if(r[k]>1){r[k]--;t--}k=(k+5)%6}return r}
