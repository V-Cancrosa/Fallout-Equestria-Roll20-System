// Run from the repository root after node tools/preview.mjs.
// A small DOM double for wiring checks. CSS and Roll20 are outside this test.
const assert=require('node:assert/strict'),fs=require('fs'),vm=require('vm');
const html=fs.readFileSync('preview.html','utf8');
const layout=html.split('<main>')[1].split('</main>')[0];
const elements=[...layout.matchAll(/<(input|textarea|button|select)\b[^>]*>/g)].map(([tag])=>{
 const attributes=Object.fromEntries([...tag.matchAll(/(\w+)="([^"]*)"/g)].map(([,k,v])=>[k,v]));
 return {value:'',...attributes,setAttribute(k,v){this[k]=v}};
});
const fields=elements.filter(e=>e.name.startsWith('attr_'));
const buttons=elements.filter(e=>e.type==='roll');
for(const [,name,opts] of layout.matchAll(/<select name="(attr_\w+)">([\s\S]*?)<\/select>/g))
 fields.find(e=>e.name===name).value=opts.match(/value="(\w+)" selected/)[1];
const field=k=>fields.find(e=>e.name==='attr_'+k);
const templateHtml=html.split('<template>')[1].split('</template>')[0];
const ui={
  '#sample':{}, '#clear':{}, '#reopen':{},
  main:{addEventListener(k,f){this[k]=f}},
  output:{replaceChildren(v){this.view=v}},
  template:{content:{
    cloneNode(){
      return {
        querySelector(s){
          assert.ok(templateHtml.includes('class="'+s.slice(1)+'"'));
          return this[s]={};
        }
      };
    }
  }}
};
const document={querySelector:s=>ui[s],querySelectorAll:s=>s.includes('attr_')?fields:buttons};
vm.runInNewContext(html.split('<script>')[1].split('</script>')[0],{document});
assert.equal(field('unarmed_tn').value,39);
ui['#sample'].onclick();assert.equal(field('unarmed_tn').value,61);
field('unarmed_tag').checked=false;ui.main.input({target:field('unarmed_tag')});assert.equal(field('unarmed_tn').value,46);
ui['#reopen'].onclick();assert.equal(field('sats').value,32);
assert.equal(buttons.length,24);
for(const btn of buttons){
 btn.onclick();let v=ui.output.view;
 assert.equal(v['.sheet-foe-roll-tn'].textContent,field(btn.name.slice(5)+'_tn').value);
 const result=v['.sheet-foe-roll-result'].textContent;
 assert.ok(result>=1&&result<=100);
}
ui['#clear'].onclick();assert.equal(ui.output.view,undefined);
console.log('Preview simulated DOM: sample, input, reopen, 24 roll handlers and clear OK');
assert.equal(field('foe_wounds').value,2);
assert.equal(field('foe_crippled').value,1);
assert.equal(field('foe_sats_bar').value,4);
assert.equal(field('foe_strain_bar').value,1);
assert.equal(field('foe_luck_cards_bar').value,6);
assert.equal(layout.trim(),fs.readFileSync('Fallout_Equestria/sheet.html','utf8').split('<rolltemplate')[0].trim());
console.log('Stage 2: original layout, three gauges and injury summary OK');
