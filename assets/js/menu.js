(() => {
'use strict';
const data = window.FF_MENU || [];
const $ = sel => document.querySelector(sel);
const grid = $('#menu-grid'), search = $('#menu-search'), cat = $('#menu-category'), status = $('#menu-status');
const form = $('#request-form'), panel = $('#request-preview'), preview = $('#preview-button'), list = $('#request-items');
// Prototype-only calculation; do not use for actual tax collection until treatment and rates are verified.
const SAMPLE_TAX_RATE = 0.06;
const chosen = new Map(), money = n => new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'}).format(n);
const el = (tag, cls, text) => { const n=document.createElement(tag); if(cls)n.className=cls; if(text!==undefined)n.textContent=text; return n; };
function quantitySelect(value=1){const select=el('select');for(let n=1;n<=12;n++){const opt=el('option','',String(n));opt.value=String(n);select.append(opt);}select.value=String(value);select.required=true;return select;}
const groupTitle = r => r[0] !== 'More from the Kitchen' ? r[0] : r[1].startsWith('Chocolate Chip Cookie') ? 'Chocolate Chip Cookies' : r[1];
const products = new Map(), visiblePickers = [];
function syncPicker(i){for(const p of visiblePickers){if(Number(p.select.value)===i){p.qty.value=String(chosen.get(i)||1);p.update();}}}
data.forEach((r,i)=>{ const title=groupTitle(r); if(!products.has(title))products.set(title,[]);products.get(title).push({r,i}); });
const cats=[...new Set(data.map(r=>r[0]))];
cats.forEach(c=>{const opt=el('option','',c);opt.value=c;cat.append(opt)});
function optionLabel(r){return (r[0]==='More from the Kitchen'?r[3]:r[1]+' · '+r[3])+' — '+money(r[2]);}
function lineLabel(r){return r[0]==='More from the Kitchen'?r[1]:r[0]+' — '+r[1];}
function subtotal(){return [...chosen].reduce((sum,[i,q])=>sum+data[i][2]*q,0)}
function sampleTax(){return Math.round(Math.round(subtotal()*100)*SAMPLE_TAX_RATE)/100;}
function sampleTotal(){return subtotal()+sampleTax();}
function clearPreview(){panel.hidden=true;panel.textContent='';}
function syncTotals(){const units=[...chosen.values()].reduce((sum,q)=>sum+q,0);$('#order-bar-count').textContent=units===0?'No items added':units+' order unit'+(units===1?'':'s')+' selected';$('#order-bar-total').textContent='Subtotal (before applicable tax): '+money(subtotal());$('#request-total').textContent=money(subtotal());$('#request-tax').textContent=money(sampleTax());$('#request-grand-total').textContent=money(sampleTotal());preview.disabled=chosen.size===0;}
function renderOrder(){list.replaceChildren();if(!chosen.size)list.append(el('p','empty-order muted','Choose an item above to begin your request.'));
for(const [i,q] of chosen){const r=data[i], row=el('div','selection-row'), name=el('div');name.append(el('span','selection-name',lineLabel(r)),el('small','selection-unit',r[3]+' · '+money(r[2])+' each'));
const field=el('div','field'), label=el('label','','Qty'), qty=quantitySelect(q);label.htmlFor='selection-qty-'+i;qty.id=label.htmlFor;qty.setAttribute('aria-label','Quantity for '+lineLabel(r)+' '+r[3]);field.append(label,qty);
const cost=el('span','selection-price',money(r[2]*q)), remove=el('button','remove-item','Remove');remove.type='button';remove.setAttribute('aria-label','Remove '+lineLabel(r)+' '+r[3]);qty.addEventListener('change',()=>{if(!qty.checkValidity()){qty.value=chosen.get(i);qty.reportValidity();return;}chosen.set(i,Number(qty.value));syncPicker(i);cost.textContent=money(r[2]*Number(qty.value));clearPreview();syncTotals();});remove.addEventListener('click',()=>{chosen.delete(i);syncPicker(i);clearPreview();renderOrder();$('#add-status').textContent='Removed '+lineLabel(r);});row.append(name,field,cost,remove);list.append(row);}
syncTotals();}
function field(labelText,id,control){const wrap=el('div','field'), label=el('label','',labelText);label.htmlFor=id;control.id=id;wrap.append(label,control);return wrap;}
function render(){grid.replaceChildren();visiblePickers.length=0;const q=search.value.trim().toLowerCase();let count=0;
let k=0;for(const [title,variants] of products){const visible=variants.filter(({r})=>(!cat.value||cat.value===r[0])&&[title,r[0],r[1],r[3]].some(v=>v.toLowerCase().includes(q)));if(!visible.length)continue;count+=visible.length;k++;
const card=el('section','menu-group product-picker');card.append(el('h2','',title));
const single=visible.length===1;const select=el('select');for(const {r,i} of visible){const o=el('option','',optionLabel(r));o.value=String(i);select.append(o);}
const label=visible[0].r[0]==='More from the Kitchen'?'Package size':'Flavor';card.append(field(single?'Selection':label,'product-option-'+k,select));
const actions=el('div','product-actions'), qty=quantitySelect();actions.append(field('Quantity','product-qty-'+k,qty));const add=el('button','btn','Update');add.type='button';actions.append(add);card.append(actions);
const cost=el('div','product-price'), unit=el('span'), amount=el('strong');cost.append(unit,amount);card.append(cost);
const update=()=>{const r=data[Number(select.value)];unit.textContent=r[3]+' · '+money(r[2])+' each';amount.textContent=qty.checkValidity()?money(Number(qty.value)*r[2]):'—';};
const feedback=el('p','muted');feedback.setAttribute('role','status');feedback.hidden=true;card.append(feedback);visiblePickers.push({select,qty,update});select.addEventListener('change',()=>{feedback.hidden=true;qty.value=String(chosen.get(Number(select.value))||1);update();});qty.addEventListener('change',()=>{feedback.hidden=true;update();});qty.value=String(chosen.get(Number(select.value))||1);update();
add.addEventListener('click',()=>{if(!qty.reportValidity())return;const i=Number(select.value), n=Number(qty.value), previous=chosen.get(i)||0;if(!Number.isInteger(n)||n<1||n>12){feedback.textContent='For more than 12 of a selection, contact Hannah or add a note to your request.';feedback.hidden=false;return;}feedback.hidden=true;chosen.set(i,n);clearPreview();renderOrder();$('#add-status').textContent=(previous?'Updated ':'Added ')+n+' × '+lineLabel(data[i]);add.textContent='Updated ✓';setTimeout(()=>{add.textContent='Update'},1100);});grid.append(card);
}status.textContent=count?count+' menu choices · For quantities over 12 per selection, contact Hannah.':'No matches. Try a different search.';}
search.addEventListener('input',render);cat.addEventListener('change',render);render();renderOrder();
form.addEventListener('input',clearPreview);
form.addEventListener('submit',e=>{e.preventDefault();if(!chosen.size)return;const d=new FormData(form);const lines=[...chosen].map(([i,q])=>{const r=data[i];return q+' × '+lineLabel(r)+' ('+r[3]+') — '+money(r[2]*q)});panel.hidden=false;panel.textContent='Preview only — not sent.\n\nName: '+d.get('name')+'\nContact: '+d.get('contact')+'\n\nRequested items:\n'+lines.join('\n')+'\n\nEstimated subtotal: '+money(subtotal())+'\nSample sales tax (6%): '+money(sampleTax())+'\nIllustrative total: '+money(sampleTotal())+'\nActual tax and final total: To be confirmed\nPreferred pickup: '+(d.get('pickup')||'To be arranged')+'\nNotes: '+(d.get('notes')||'None')+'\n\nSample rate is for prototype testing only; actual tax treatment and local rates are not verified. Hannah will confirm applicable sales tax, final price, availability and pickup arrangements before payment.';panel.focus();});
form.addEventListener('reset',()=>{chosen.clear();for(const p of visiblePickers){p.qty.value='1';p.update();}clearPreview();renderOrder();});
})();
