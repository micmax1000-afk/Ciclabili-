const test=require('node:test'); const assert=require('node:assert'); const fs=require('fs');
const html=fs.readFileSync(__dirname+'/../index.html','utf8');
const a=html.indexOf('function filterFeatures'); const b=html.indexOf('function applyPathFilter'); assert.ok(a>0&&b>a,'filterFeatures presente'); const m=[html.slice(a,b)];
const filterFeatures=eval('('+m[0]+')');
const feats=[
 {properties:{name:'Pista del Naviglio',ref:'EV5',network:'ev',surface:'asphalt',layer:'eurovelo',length_km:8}},
 {properties:{name:'',ref:'',surface:'gravel',layer:'dedicated',length_km:2}},
 {properties:{name:'Ciclabile Lago',surface:'asphalt',layer:'track_lane',length_km:5}},
];
test('ricerca per nome',()=>assert.equal(filterFeatures(feats,{q:'naviglio'}).length,1));
test('ricerca per sigla',()=>assert.equal(filterFeatures(feats,{q:'ev5'}).length,1));
test('solo separate',()=>assert.equal(filterFeatures(feats,{type:'separate'}).length,2));
test('solo ufficiali',()=>assert.equal(filterFeatures(feats,{type:'ufficiali'}).length,1));
test('superficie reale',()=>assert.equal(filterFeatures(feats,{surface:'asphalt'}).length,2));
test('nessun risultato',()=>assert.equal(filterFeatures(feats,{q:'inesistente'}).length,0));
test('campi mancanti non inventati',()=>assert.equal(filterFeatures([{properties:{layer:'dedicated'}}],{q:'x'}).length,0));
