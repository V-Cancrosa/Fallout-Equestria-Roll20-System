import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
const html = readFileSync(process.env.SHEET || 'Fallout_Equestria/sheet.html','utf8');
const worker = html.match(/<script type="text\/worker">([\s\S]*?)<\/script>/)[1];
const fields = [...html.matchAll(/<(?:input|select|textarea)\b[^>]*name="attr_([^"]+)"[^>]*>/g)];
const editable = new Set(fields.filter(([tag])=>!tag.includes('readonly')).map(([,name])=>name));
const defaults = Object.fromEntries(fields.map(([tag,key])=>[key,tag.includes('checkbox')?'0':tag.match(/value="([^"]*)"/)?.[1]??'']));
for(const [,key,options] of html.matchAll(/<select name="attr_(\w+)">([\s\S]*?)<\/select>/g))
  defaults[key] = options.match(/value="(\w+)" selected/)[1];
function sheet(saved={}, lower=false){
  const values={...defaults,...saved}, events=new Map();
  runInNewContext(worker,{
    on(names,fn){for(const name of names.split(/\s+/))events.set(name,fn)},
    getAttrs(keys,fn){
      fn(Object.fromEntries(keys.map(k=>[lower?k.toLowerCase():k,values[k]])));
    },
    setAttrs(out){
      for(const [key,value] of Object.entries(out)){
        assert.ok(key in defaults,key);
        assert.ok(!editable.has(key),'overwrite '+key);
        assert.ok(Number.isFinite(value),key);
        values[key]=String(value);
      }
    }
  });
  const open=()=>events.get('sheet:opened')();
  open();
  return {values,open,change(k,v){
    values[k]=String(v);
    const event='change:'+k.toLowerCase();
    assert.ok(events.has(event),event);
    events.get(event)({sourceAttribute:k.toLowerCase(),sourceType:'player'});
  }};
}
test('194 unique attributes, 24 named rolls with valid TN references',()=>{
  assert.equal(fields.length,194);
  assert.equal(Object.keys(defaults).length,194);
  const buttons=[...html.matchAll(/<button type="roll" name="roll_(\w+)"[^>]*?tn=@\{(\w+)\}/g)];
  assert.equal(new Set(buttons.map(b=>b[1])).size,24);
  for(const [,name,tn] of buttons){assert.equal(tn,name+'_tn');assert.ok(tn in defaults)}
});
test('all 25 checkboxes have a stored value',()=>{
  assert.equal(fields.filter(([t])=>t.includes('type="checkbox"')&&/value="[^"]+"/.test(t)).length,25);
});
test('fresh sheet defaults agree with worker output',()=>{
  const {values}=sheet();
  for(const [key,value] of Object.entries(defaults))assert.equal(values[key],value,key);
});
test('Core I example, END 6 Luck 5, then live change',()=>{
  const {values:v,change}=sheet({end:'6'});
  assert.equal(v.unarmed_rank,'16');assert.equal(v.unarmed_tn,'46');
  change('end',5);assert.equal(v.unarmed_rank,'14');assert.equal(v.unarmed_tn,'39');
});
test('string flags and legacy on, false, missing',()=>{
  for(const tag of ['1','on','true',true,1])assert.equal(sheet({dig_tag:tag}).values.dig_rank,'29');
  for(const tag of ['0','off','false',false,undefined,''])assert.equal(sheet({dig_tag:tag}).values.dig_rank,'14');
});
test('all 17 tags toggle without accumulating bonuses',()=>{
  const {change,values:v}=sheet();
  const tags=Object.keys(v).filter(k=>k.endsWith('_tag'));assert.equal(tags.length,17);
  for(const k of tags){
    change(k,1);assert.equal(v[k.replace('_tag','_tn')],'54');
    change(k,0);assert.equal(v[k.replace('_tag','_tn')],'39');
  }
});
test('mixed-case stored names survive lower-case events and result keys',()=>{
  for(const lower of [false,true]){
    const {change,values:v}=sheet({bigGuns_points:'3',smallGuns_mod:'-2'},lower);
    assert.equal(v.bigGuns_rank,'17');assert.equal(v.smallGuns_tn,'37');
    change('bigGuns_points',7);assert.equal(v.bigGuns_tn,'46');
    change('smallGuns_tag',1);assert.equal(v.smallGuns_tn,'52');
  }
});
test('rank limits, penalty before tag, TN modifier after rank',()=>{
  const v=sheet({dig_bonus:'-50',dig_tag:'1',dig_points:'2',dig_mod:'-5',melee_points:'110'}).values;
  assert.equal(v.dig_rank,'22');assert.equal(v.dig_tn,'42');assert.equal(v.melee_rank,'100');assert.equal(v.melee_tn,'125');
});
test('Magic switches attribute and updates after permanent modifier',()=>{
  const {values:v,change}=sheet({cha:'8'});
  change('magic_attr','cha');assert.equal(v.magic_tn,'60');
  change('cha_mod',-1);assert.equal(v.magic_tn,'53');
});
test('movement, initiative, luck rounding, carry and wounds',()=>{
  const {values:v,change}=sheet({agi:'7',luck:'1',level:'3',race:'Brahmin'});
  assert.deepEqual([v.speed,v.sneak,v.init_agi,v.sats_max,v.luck_max,v.carry,v.dmg_per_wound],['15','5','17','75','3','300','11']);
  change('level',33);change('wound_bonus',2);assert.equal(v.dmg_per_wound,'22');
  change('race','Zebra');assert.equal(v.carry,'150');
});
test('reopening preserves all editable data, including spent resources and wounds',()=>{
  const saved={sats:'11',luck_cards:'0',strain:'3',strain_max:'12',flLeg_crippled:'on',frLeg_wounds:'2',notes:'Zażółć 🐾',smallGuns_points:'5',bigGuns_tag:'1'};
  const {values,open}=sheet(saved);const before={...values};open();open();
  assert.deepEqual(values,before);
  for(const k of editable)assert.equal(values[k],({...defaults,...saved})[k],k);
});
