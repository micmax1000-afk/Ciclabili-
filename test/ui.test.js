// Controlli di base sull'interfaccia: evitano che un tasto resti senza elemento o che lo script non si carichi.
const test=require('node:test'); const assert=require('node:assert'); const fs=require('fs'); const vm=require('vm');
const html=fs.readFileSync(__dirname+'/../index.html','utf8');
const pkg=JSON.parse(fs.readFileSync(__dirname+'/../package.json','utf8'));
const body=html.slice(html.indexOf('<body>'),html.indexOf('<script src="capacitor.js"'));
const app=html.slice(html.lastIndexOf('<script>')+8,html.lastIndexOf('</script>'));

test('lo script dell\'app è sintatticamente valido',()=>{ assert.doesNotThrow(()=>new vm.Script(app)); });

test('ogni getElementById dello script ha il suo elemento nella pagina',()=>{
  const ids=new Set([...body.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]));
  const usati=[...new Set([...app.matchAll(/getElementById\('([^']+)'\)/g)].map(m=>m[1]))];
  const mancanti=usati.filter(id=>!ids.has(id));
  assert.deepStrictEqual(mancanti,[],'ID mancanti: '+mancanti.join(', '));
});

test('nessun id duplicato nella pagina',()=>{
  const tutti=[...body.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
  const dup=tutti.filter((x,i)=>tutti.indexOf(x)!==i);
  assert.deepStrictEqual(dup,[],'ID duplicati: '+dup.join(', '));
});

test('la versione in package.json coincide con quella mostrata nell\'app',()=>{
  assert.ok(html.includes('Versione installata '+pkg.version),'versione app diversa da package.json');
  assert.ok(html.includes("tag!=='"+pkg.version+"'"),'controllo aggiornamenti con versione diversa');
});

test('i gestori del menu sono collegati all\'avvio (non dentro altre funzioni)',()=>{
  const i=app.indexOf('function init(){'); assert.ok(i>0);
  assert.ok(app.slice(i).includes('setupMenuUi();'),'init() deve chiamare setupMenuUi()');
  const r=app.indexOf('function renderReports'); const f=app.indexOf('function',r+10);
  assert.ok(!app.slice(r,f).includes("getElementById('navHome')"),'gestori finiti dentro renderReports');
});
