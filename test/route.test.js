// Collaudo delle funzioni di calcolo del percorso (riepilogo, dislivello, svolte) con dati simulati.
const test=require('node:test'); const assert=require('node:assert'); const fs=require('fs');
const html=fs.readFileSync(__dirname+'/../index.html','utf8');
const h0=html.indexOf('function haversine'), h1=html.indexOf('function fmtKm');
const r0=html.indexOf('/*ROUTE-HELPERS*/'), r1=html.indexOf('/*END-ROUTE-HELPERS*/');
assert.ok(h0>0&&h1>h0&&r0>0&&r1>r0,'blocchi di codice presenti');
const fmtKm=null;
const R=new Function('fmtKm', html.slice(h0,h1)+html.slice(r0,r1)+
 '; return {haversine,distM,bearingDeg,angDiff,fmtTime,elevGainLoss,bikePctFromMessages,stepsFromCoords,parseBrouter,routeSummaryText};')(function(km){ return km.toFixed(1).replace('.',',')+' km'; });

const LAT0=45, LON0=9, mLat=1/110574, mLon=1/(111320*Math.cos(LAT0*Math.PI/180));
function path(legs){ let lat=LAT0, lon=LON0; const pts=[[lat,lon]]; legs.forEach(([dir,len])=>{ for(let m=5;m<=len;m+=5){ if(dir==='E') lon+=5*mLon; if(dir==='S') lat-=5*mLat; if(dir==='N') lat+=5*mLat; if(dir==='W') lon-=5*mLon; pts.push([lat,lon]); } }); return pts; }

test('direzioni: destra e sinistra',()=>{ assert.strictEqual(Math.round(R.angDiff(90,180)),90); assert.strictEqual(Math.round(R.angDiff(90,0)),-90); assert.strictEqual(Math.round(R.angDiff(350,10)),20); });

test('rettilineo: solo partenza e arrivo',()=>{ const s=R.stepsFromCoords(path([['E',500]])); assert.deepStrictEqual(s.map(x=>x.type),['depart','arrive']); assert.ok(Math.abs(s[0].dist-500)<10); });

test('est, destra verso sud, sinistra verso est: riconosce le due svolte',()=>{
  const c=path([['E',200],['S',200],['E',200]]); const s=R.stepsFromCoords(c);
  assert.deepStrictEqual(s.map(x=>x.type+':'+x.mod),['depart:','turn:right','turn:left','arrive:']);
  const d=R.distM(c[0],[s[1].lat,s[1].lon]); assert.ok(Math.abs(d-200)<15,'svolta vicino a 200 m ('+d+')');
  assert.ok(Math.abs(s[0].dist-200)<15&&Math.abs(s[1].dist-200)<15,'distanze tra le svolte');
  assert.ok(s.every(x=>x.name===''),'senza nomi di strada');
});

test('curva dolce: svolta leggera, non una svolta secca',()=>{ const pts=[[LAT0,LON0]]; let lat=LAT0,lon=LON0,b=90; for(let i=0;i<60;i++){ b-=1.2; lat+=5*mLat*Math.cos(b*Math.PI/180); lon+=5*mLon*Math.sin(b*Math.PI/180); pts.push([lat,lon]); } const s=R.stepsFromCoords(pts); assert.ok(s.length<=4,'poche istruzioni su una curva ('+s.length+')'); });

test('dislivello ignora il rumore sotto 3 m',()=>{ assert.deepStrictEqual(R.elevGainLoss([100,101,100,102,101,100]),{up:0,down:0}); assert.deepStrictEqual(R.elevGainLoss([100,110,120,115,100]),{up:20,down:20}); assert.deepStrictEqual(R.elevGainLoss([null,100,null,110]),{up:10,down:0}); });

test('percentuale su ciclabile dai dati BRouter',()=>{ const m=[['Longitude','Latitude','Elevation','Distance','CostPerKm','ElevCost','TurnCost','NodeCost','InitialCost','WayTags','NodeTags','Time','Energy'],
  ['9000000','45000000','100','300','0','0','0','0','0','highway=cycleway surface=asphalt','','10','0'],
  ['9001000','45000000','100','100','0','0','0','0','0','highway=residential','','10','0'],
  ['9002000','45000000','100','100','0','0','0','0','0','highway=tertiary cycleway=lane','','10','0'],
  ['9003000','45000000','100','500','0','0','0','0','0','highway=primary','','10','0']];
  assert.strictEqual(R.bikePctFromMessages(m),Math.round(100*400/1000)); assert.strictEqual(R.bikePctFromMessages([]),null); assert.strictEqual(R.bikePctFromMessages([['a'],['1']]),null); });

test('risposta BRouter completa: km, tempo, dislivello, % ciclabile, svolte',()=>{
  const c=path([['E',200],['S',200]]).map((p,i)=>[p[1],p[0],100+(i<4?i*5:20)]);  // lon,lat,ele
  const data={type:'FeatureCollection',features:[{type:'Feature',properties:{'track-length':'400','total-time':'1500',messages:[['Distance','WayTags'],['250','highway=cycleway'],['150','highway=residential']]},geometry:{type:'LineString',coordinates:c}}]};
  const s=R.parseBrouter(data);
  assert.strictEqual(s.source,'brouter'); assert.ok(Math.abs(s.km-0.4)<1e-9); assert.strictEqual(s.secs,1500);
  assert.strictEqual(s.up,20); assert.strictEqual(s.down,0); assert.strictEqual(s.pctBike,63);
  assert.ok(s.steps.some(x=>x.mod==='right')); assert.ok(s.coords[0][0]>44&&s.coords[0][0]<46,'coordinate in ordine [lat,lon]');
  assert.strictEqual(R.routeSummaryText(s,'safe'),'🛡️ Più sicuro: 0,4 km · 25 min · ↑20 m ↓0 m · 🚲 63% su ciclabile');
});

test('risposta senza quota né dettagli: nessun dato inventato',()=>{ const data={features:[{properties:{},geometry:{coordinates:[[9,45],[9.01,45]]}}]}; const s=R.parseBrouter(data); assert.strictEqual(s.up,null); assert.strictEqual(s.pctBike,null); assert.ok(!R.routeSummaryText(s,'fast').includes('↑')); assert.throws(()=>R.parseBrouter({features:[]})); });

test('formato tempo',()=>{ assert.strictEqual(R.fmtTime(20),'1 min'); assert.strictEqual(R.fmtTime(52*60),'52 min'); assert.strictEqual(R.fmtTime(3600),'1 h'); assert.strictEqual(R.fmtTime(3600+5*60),'1 h 05 min'); });
