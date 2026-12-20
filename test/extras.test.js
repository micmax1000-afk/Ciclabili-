// Collaudo di profilo altimetrico e testo di emergenza (funzioni pure).
const test=require('node:test'); const assert=require('node:assert'); const fs=require('fs');
const html=fs.readFileSync(__dirname+'/../index.html','utf8');
const h0=html.indexOf('function haversine'), h1=html.indexOf('function fmtKm');
const r0=html.indexOf('/*ROUTE-HELPERS*/'), r1=html.indexOf('/*END-ROUTE-HELPERS*/');
const R=new Function('fmtKm', html.slice(h0,h1)+html.slice(r0,r1)+'; return {elevProfile,emergencyText};')(function(km){ return km+' km'; });
const mLon=1/(111320*Math.cos(45*Math.PI/180));
const line=n=>Array.from({length:n},(_,i)=>[45,9+i*10*mLon]);   // n punti, uno ogni 10 m verso est

test('profilo: salita costante va dal basso a sinistra in alto a destra',()=>{
  const c=line(101), e=c.map((_,i)=>100+i*0.5);            // 100 -> 150 m
  const p=R.elevProfile(c,e,300,56); assert.ok(p); assert.strictEqual(p.min,100); assert.strictEqual(p.max,150);
  const pts=[...p.line.matchAll(/[ML]([\d.]+) ([\d.]+)/g)].map(m=>[+m[1],+m[2]]);
  assert.ok(pts.length>=100&&pts.length<=120,'campionato a ≤120 punti ('+pts.length+')');
  assert.strictEqual(pts[0][0],0); assert.ok(Math.abs(pts[pts.length-1][0]-300)<0.2);
  assert.ok(pts[0][1]>pts[pts.length-1][1],'la fine è più in alto (y minore)'); assert.ok(pts.every(q=>q[1]>=0&&q[1]<=56),'dentro il riquadro');
  assert.ok(p.area.endsWith('Z'));
});
test('profilo: percorso piatto non si rompe e resta nel riquadro',()=>{ const c=line(50), p=R.elevProfile(c,c.map(()=>120),300,56); assert.ok(p); assert.strictEqual(p.min,120); assert.strictEqual(p.max,120); const ys=[...p.line.matchAll(/[ML][\d.]+ ([\d.]+)/g)].map(m=>+m[1]); assert.ok(ys.every(y=>y>0&&y<56)); });
test('profilo: dati mancanti o incoerenti -> nessun grafico',()=>{ assert.strictEqual(R.elevProfile(line(5),null,300,56),null); assert.strictEqual(R.elevProfile(line(5),[1,2],300,56),null); assert.strictEqual(R.elevProfile(line(5),[null,null,null,null,null],300,56),null); assert.strictEqual(R.elevProfile([[45,9],[45,9]],[1,2],300,56),null); });
test('profilo: buchi di quota riempiti con l\'ultimo valore noto',()=>{ const c=line(10), e=[100,null,null,110,null,120,120,120,120,120]; const p=R.elevProfile(c,e,300,56); assert.ok(p); assert.strictEqual(p.min,100); assert.strictEqual(p.max,120); });

test('testo di emergenza: coordinate, precisione, indirizzo e link',()=>{
  const t=R.emergencyText(45.46427,9.18998,8.4,'Via Roma, Milano'); const l=t.split('\n');
  assert.ok(l[0].includes('🆘')); assert.strictEqual(l[1],'Coordinate: 45.46427, 9.18998 (precisione circa 8 m)'); assert.strictEqual(l[2],'Vicino a: Via Roma, Milano');
  assert.strictEqual(l[3],'https://www.openstreetmap.org/?mlat=45.46427&mlon=9.18998#map=18/45.46427/9.18998'); });
test('testo di emergenza: senza precisione né indirizzo non inventa nulla',()=>{ const t=R.emergencyText(45,9,0,''); assert.ok(!t.includes('precisione')); assert.ok(!t.includes('Vicino a')); assert.ok(t.includes('Coordinate: 45.00000, 9.00000')); });
