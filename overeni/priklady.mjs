/* Node.js 22+ • bez npm a bez sítě • kontrola přímo nad distribuovaným HTML */
import fs from 'node:fs'
import vm from 'node:vm'
import assert from 'node:assert/strict'
import {TextEncoder} from 'node:util'
const source=fs.readFileSync(new URL('../Dochazka.html',import.meta.url),'utf8')
const script=source.split('<script>')[1].split('const el=id=>')[0]
const context=vm.createContext({ TextEncoder })
const run=code=>vm.runInContext(code,context,{timeout:1500})
run(script)
run('const init={verified:false,short:false,vac:false,sat:true}')
const model=(i,patch={})=>run('calculate('+i+',{...init,...'+JSON.stringify(patch)+'})')
const a=model(0),aa=model(0,{verified:true}),b=model(1),bb=model(1,{short:true}),c=model(2),cc=model(2,{vac:true}),d=model(3),dd=model(3,{sat:false})
assert.equal(a.days.length,31)
assert.equal(a.days.filter(day=>day.plan).length,19)
assert.equal(a.days.filter(day=>day.holiday).length,2)
assert.ok(a.days.filter(day=>day.weekend||day.holiday).every(day=>day.plan===0))
const calc=m=>[m.plan,m.work,m.leave,m.total,m.extra,m.other,m.missing,m.ready]
assert.deepEqual(calc(a),[114,110,6,116,0,0,0,false])
assert.deepEqual(calc(aa),[114,110,4,114,0,0,0,true])
assert.deepEqual(calc(b),[152,150,2,152,0,0,0,true])
assert.deepEqual(calc(bb),[152,149,3,152,0,0,0,true])
assert.deepEqual(calc(c),[76,74,0,74,0,0,2,false])
assert.deepEqual(calc(cc),[76,74,2,76,0,0,0,true])
assert.deepEqual(calc(d),[152,157,0,157,2,3,0,true])
assert.deepEqual(calc(dd),[152,154,0,154,2,0,0,true])
assert.equal(d.percent,103.3)
assert.equal(a.percent,101.8)
for(const example of [a,c]){
 context.example=example
 assert.throws(()=>run('xlsx(example)'),/ověřte/)
}
for(const example of [aa,b,bb,cc,d,dd]){
 context.example=example
 const [month,days]=run('sheets(example)')
 assert.equal(days.length,33)
 for(let col=2;col<=7;col++){
  const sum=days.slice(1,-1).reduce((s,r)=>s+r[col],0)
  assert.equal(sum,month[1][col])
  assert.equal(sum,days.at(-1)[col])
 }
 const bytes=run('xlsx(example)')
 assert.equal(bytes[0],80)
 assert.equal(bytes[1],75)
 if (process.argv.includes('--xlsx') && [aa,b,cc,d].includes(example)){
  fs.writeFileSync('Dochazka-'+example.c.id+'.xlsx',bytes,{flag:'wx'})
 }
}
context.example={...aa,work:112}
assert.throws(()=>run('sheets(example)'),/Neshoda/)
console.log('OK • 4 situace, 8 stavů, blokování neúplných dat a shoda obou listů.')
