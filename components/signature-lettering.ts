// Centerline lettering: 16 source letters, 16 destination letters.
// Each stroke has the same number of samples so the actual path can interpolate.
type Point = [number, number];
type Glyph = { w: number; p: Point[] };
const glyph = (w: number, p: Point[]): Glyph => ({ w, p });
const G: Record<string, Glyph> = {
 M:glyph(28,[[0,38],[1,0],[13,24],[27,0],[28,38]]),
 W:glyph(28,[[0,0],[5,38],[14,14],[23,38],[28,0]]),
 F:glyph(24,[[0,38],[0,0],[24,0],[0,0],[0,16],[18,16]]),
 a:glyph(21,[[19,13],[13,8],[6,9],[1,17],[0,27],[5,35],[12,35],[20,25],[20,9],[20,34],[22,36]]),
 k:glyph(22,[[1,37],[1,0],[1,26],[19,10],[1,26],[21,37]]),
 e:glyph(21,[[1,24],[18,19],[18,12],[12,8],[5,10],[0,20],[2,31],[10,36],[21,32]]),
 w:glyph(28,[[0,9],[5,35],[14,16],[23,35],[28,9]]),
 o:glyph(22,[[12,8],[4,10],[0,20],[2,31],[10,36],[19,32],[22,21],[18,11],[12,8]]),
 r:glyph(17,[[0,36],[0,9],[0,21],[7,10],[15,9],[17,13]]),
 f:glyph(18,[[4,38],[4,9],[8,1],[16,0],[18,5],[16,8],[0,15],[16,15]]),
 u:glyph(22,[[0,9],[0,25],[4,34],[11,36],[20,27],[20,9],[20,36],[22,36]]),
 n:glyph(22,[[0,36],[0,9],[0,19],[8,10],[15,9],[21,15],[21,36]]),
 g:glyph(22,[[20,13],[13,8],[5,10],[0,20],[2,31],[11,36],[20,26],[20,9],[20,42],[17,50],[8,53],[1,49]]),
 i:glyph(8,[[4,9],[4,30],[5,36],[8,36]]),
 s:glyph(20,[[19,13],[13,8],[5,10],[1,16],[5,21],[15,25],[19,30],[15,35],[7,36],[0,32]]),
 h:glyph(22,[[0,37],[0,0],[0,23],[8,11],[16,10],[21,16],[21,37]]),
 l:glyph(9,[[2,0],[2,30],[4,36],[9,36]]),
 ä:glyph(21,[[19,13],[13,8],[6,9],[1,17],[0,27],[5,35],[12,35],[20,25],[20,9],[20,34],[22,36]]),
 d:glyph(22,[[20,13],[12,8],[4,11],[0,21],[2,31],[10,36],[20,26],[20,0],[20,35],[22,36]])
};
const source = 'Makeworkfunagain'.split('');
const target = 'MariusFahrländer'.split('');
// Keep M, f and a as the anchors of the idea; let the other letters redistribute.
const order = [0,2,3,4,1,5,8,11,6,7,9,10,12,13,14,15];
function samples(points: Point[], count = 32): Point[] {
 const lengths = [0];
 for (let i=1;i<points.length;i++) lengths.push(lengths[i-1]+Math.hypot(points[i][0]-points[i-1][0],points[i][1]-points[i-1][1]));
 const total=lengths[lengths.length-1];
 return Array.from({length:count},(_,i):Point=>{
  const at=total*i/(count-1);
  let j=1;while(j<lengths.length-1 && lengths[j]<at)j++;
  const f=(at-lengths[j-1])/(lengths[j]-lengths[j-1]||1);
  return [points[j-1][0]+(points[j][0]-points[j-1][0])*f,points[j-1][1]+(points[j][1]-points[j-1][1])*f];
 });
}
function soften(points:Point[], passes:number):Point[] {
 let result=points;
 for(let pass=0;pass<passes;pass++){
  const next:Point[]=[result[0]];
  for(let i=0;i<result.length-1;i++){
   const a=result[i],b=result[i+1];
   next.push([.75*a[0]+.25*b[0],.75*a[1]+.25*b[1]],[.25*a[0]+.75*b[0],.25*a[1]+.75*b[1]]);
  }
  next.push(result[result.length-1]);result=next;
 }
 return result;
}
function layout(letters: string[], y: number, scale: number, gap: number, wordGap: number, after: number, slant=0) {
 const width=letters.reduce((sum,c)=>sum+G[c].w*scale+gap,0)-gap+wordGap;
 let x=(640-width)/2;
 return letters.map((c,i)=>{
  const script = slant > 0;
  const raw:Point[]=script && c==='M' ? [[-12,44],[0,38],[1,0],[13,24],[27,0],[28,38],[34,35]] : script && c==='F' ? [[-5,43],[0,38],[0,3],[7,0],[27,1],[9,1],[0,15],[19,15]] : G[c].p;
  const rounds=script?2:('MWFk'.includes(c)?0:2);
  const pts=soften(raw,rounds).map(([px,py]):Point=>[x+(px+(38-py)*slant)*scale,y+py*scale]);
  x+=G[c].w*scale+gap+(i===after?wordGap:0);
  return pts;
 });
}
function d(points: Point[]) {return samples(points).map(([x,y],i)=>(i?'L':'M')+x.toFixed(2)+' '+y.toFixed(2)).join(' ');}
const opening=[...layout(source.slice(0,8),36,1.52,10,24,3),...layout(source.slice(8),119,1.52,10,24,2)];
const plain=layout(target,84,1.35,7,22,5);
const signed=layout(target,86,1.43,3.6,20,5,.30);
const fusion: Record<number,Point[]> = {
 0:[[184,103],[202,32],[229,76],[256,32],[274,103]],
 4:[[184,103],[202,174],[229,130],[256,174],[274,103]],
 8:[[300,103],[349,103],[349,52],[356,46],[380,46],[380,56],[349,56],[349,150]],
 11:[[424,97],[411,88],[393,92],[384,110],[388,130],[406,133],[424,115],[424,90],[424,135],[436,135]]
};
export const SIGNATURE_STROKES=source.map((_,i)=>{
 const dest=order.indexOf(i);
 const anchor=fusion[i];
 const point:Point=[i<8?275+(i%4)*12:335+(i%4)*12,103];
 const middle=anchor||[point,point];
 return { opening:d(opening[i]), fusion:d(middle), name:d(plain[dest]), signature:d(signed[dest]), anchor:!!anchor };
});
export const SIGNATURE_TIMES='0;0.17;0.39;0.50;0.72;0.80;0.94;1';

const dot = (p:Point[],x:number,y:number):Point => [p[0][0]+x,p[0][1]+y];
const period:Point=[Math.max(...opening[15].map(p=>p[0]))+10,119+36*1.52];
export const SIGNATURE_MARKS = [
 {opening:dot(opening[14],0,-10),name:dot(plain[3],0,-9),signature:dot(signed[3],4,-10),visibleOpening:true,visibleEnd:true},
 {opening:[320,103] as Point,name:dot(plain[11],-20,-13),signature:dot(signed[11],-16,-14),visibleOpening:false,visibleEnd:true},
 {opening:[320,103] as Point,name:dot(plain[11],-8,-13),signature:dot(signed[11],-4,-14),visibleOpening:false,visibleEnd:true},
 {opening:period,name:period,signature:period,visibleOpening:true,visibleEnd:false},
];

/** Fine joins are drawn only at the end, preserving the M/W study in the middle. */
export const SIGNATURE_CONNECTIONS = signed.slice(0,-1).flatMap((points,i)=>{
 if(i===5)return [];
 const from=points[points.length-1],to=signed[i+1][0];
 if(Math.hypot(to[0]-from[0],to[1]-from[1])>32)return [];
 return ['M'+from[0].toFixed(2)+' '+from[1].toFixed(2)+' Q'+((from[0]+to[0])/2).toFixed(2)+' '+(Math.max(from[1],to[1])+3).toFixed(2)+' '+to[0].toFixed(2)+' '+to[1].toFixed(2)];
});