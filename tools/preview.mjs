import {readFileSync,writeFileSync} from 'node:fs';
const read = ext => readFileSync('Fallout_Equestria/sheet.'+ext,'utf8');
const [layout,rest]=read('html').split('<rolltemplate');
const worker=rest.match(/<script type="text\/worker">([\s\S]*?)<\/script>/)[1];
const template=rest.split('</rolltemplate>')[0].split('>').slice(1).join('>');
writeFileSync(process.argv[2]||'preview.html',`<!doctype html>
<html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>FoE RPG · PipBuck · MFD 1</title>
<style>
:root{color-scheme:dark;background:#0b1410;color:#cbf7d8;font:14px system-ui}
body{max-width:1050px;margin:auto;padding:clamp(4px,2vw,24px)}
header{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px 4px;flex-wrap:wrap}
strong{font-size:18px} small{color:#98bfa4;display:block;margin-top:3px}
nav{display:flex;gap:6px;flex-wrap:wrap}
nav button{background:#142c1d;border:1px solid #477955;color:#ccffdd;padding:8px 12px;cursor:pointer;border-radius:4px}
output{position:sticky;bottom:0;display:block;box-shadow:0 -4px 12px #0006}
output:empty{display:none}
output .sheet-foe-roll{display:flex;gap:12px;flex-wrap:wrap;align-items:center}
output .sheet-foe-roll-hint{flex-basis:100%}
${read('css')}
</style>
<header><div><strong>PipBuck · Stage 2</strong><small>Offline · MFD 1 · Local rolls · Reload clears edits</small></div>
<nav><button id="sample">Apply sample stats</button><button id="reopen">Recalculate</button><button id="clear">Clear roll</button></nav></header>
<div id="warning" role="alert" hidden></div>
<main>${layout}</main>
<output class="sheet-rolltemplate-foe" aria-live="polite"></output>
<template>${template}</template>
<script>
const fields=Object.fromEntries([...document.querySelectorAll('[name^="attr_"]')].map(e=>[e.name.slice(5),e]));
const handlers=new Map();
function on(names,fn){for(const name of names.split(' '))handlers.set(name,fn)}
function getAttrs(keys,fn){
  fn(Object.fromEntries(keys.map(k=>{
    const e=fields[k];
    return [k,e.type==='checkbox'&&!e.checked?'0':e.value];
  })));
}
function setAttrs(out){for(const [key,value] of Object.entries(out))fields[key].value=value}
${worker}
const openSheet=()=>handlers.get('sheet:opened')();
document.querySelector('main').addEventListener('input',e=>{
  handlers.get('change:'+e.target.name.slice(5).toLowerCase())?.();
});
const output=document.querySelector('output');
document.querySelector('#clear').onclick=()=>output.replaceChildren();
document.querySelector('#reopen').onclick=openSheet;
document.querySelector('#sample').onclick=()=>{
  setAttrs({character_name:'Copper Leaf',race:'Unicorn',end:6,agi:7,int:8,luck:5,sats:32,level:3,flLeg_wounds:2,strain:3,strain_max:16,luck_cards:3,caps:72});
  fields.unarmed_tag.checked=true;
  fields.flLeg_crippled.checked=true;
  openSheet();
};
for(const button of document.querySelectorAll('button[type=roll]')){
  const name=button.value.match(/name=([^}]+)/)[1];
  button.setAttribute('aria-label','Roll '+name);
  button.onclick=()=>{
    const result=Math.floor(Math.random()*100)+1;
    const tn=fields[button.name.slice(5)+'_tn'].value;
    const view=document.querySelector('template').content.cloneNode(true);
    for(const [key,val] of Object.entries({name,result,tn}))view.querySelector('.sheet-foe-roll-'+key).textContent=val;
    output.replaceChildren(view);
  };
}
openSheet();
// On a real browser, verify the checked radio exposes exactly its own panel.
// Restore the initially selected view before paint and leave all character data alone.
if (typeof getComputedStyle === 'function') {
  const tabs=[...document.querySelectorAll('.sheet-foe-switch')];
  const panes=[...document.querySelectorAll('.sheet-foe-pane')];
  const initial=tabs.find(t=>t.checked) || tabs[0];
  const failures=[];
  for(const tab of tabs){
    tab.checked=true;
    const visible=panes.filter(p=>getComputedStyle(p).display!=='none');
    if(visible.length!==1 || !visible[0].classList.contains('sheet-foe-'+tab.value)) failures.push(tab.value);
  }
  initial.checked=true;
  if(failures.length){
    const warning=document.querySelector('#warning');
    warning.hidden=false;
    warning.textContent='Tab display check failed: '+failures.join(', ');
  }
}
</script></html>`);
