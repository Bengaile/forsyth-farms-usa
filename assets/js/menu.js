(() => {
'use strict';
const data = window.FF_MENU || [];
const $ = sel => document.querySelector(sel);
const grid = $('#menu-grid'), search = $('#menu-search'), cat = $('#menu-category'), status = $('#menu-status');
const form = $('#request-form'), panel = $('#request-preview'), preview = $('#preview-button'), list = $('#request-items');
// Prototype-only calculation; do not use for actual tax collection until treatment and rates are verified.
const SAMPLE_TAX_RATE = 0.06;
const fulfillment = $('#fulfillment'), deliveryField = $('#delivery-address-field'), deliveryAddress = $('#delivery-address'), fulfillmentDate = $('#fulfillment-date'), fulfillmentTime = $('#fulfillment-time');
function todayLocal(){const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');}
function syncFulfillment(){const delivery=fulfillment.value==='Delivery';deliveryField.hidden=!delivery;deliveryAddress.disabled=!delivery;deliveryAddress.required=delivery;if(!delivery)deliveryAddress.value='';fulfillmentDate.min=todayLocal();fulfillmentDate.required=Boolean(fulfillmentTime.value);}
function formattedDate(value){if(!value)return 'To be arranged';const [y,m,d]=value.split('-').map(Number);return new Date(y,m-1,d).toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric'});}
function formattedTime(value){if(!value)return 'To be arranged';const [h,m]=value.split(':').map(Number);return (h%12||12)+':'+String(m).padStart(2,'0')+' '+(h>=12?'PM':'AM');}
fulfillment.addEventListener('change',syncFulfillment);fulfillmentTime.addEventListener('change',syncFulfillment);fulfillmentDate.addEventListener('focus',syncFulfillment);syncFulfillment();
const rabbitryLabels = {'silver-fox':'Silver Fox rabbits','new-zealand':'New Zealand rabbits','other':'Other rabbitry offerings'};
const rabbitryParams = new URLSearchParams(window.location.search);
const rabbitryKey = rabbitryParams.get('rabbitry');
const requestedQuantity = Number(rabbitryParams.get('rabbitry_quantity'));
let rabbitryInquiry = Object.hasOwn(rabbitryLabels,rabbitryKey) && Number.isInteger(requestedQuantity) && requestedQuantity>=1 && requestedQuantity<=12 ? {label:rabbitryLabels[rabbitryKey],qty:requestedQuantity} : null;
function forgetRabbitry(){rabbitryInquiry=null;const u=new URL(window.location.href);u.searchParams.delete('rabbitry');u.searchParams.delete('rabbitry_quantity');history.replaceState(null,'',u);}
const chosen = new Map(), money = n => new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'}).format(n);
const el = (tag, cls, text) => { const n=document.createElement(tag); if(cls)n.className=cls; if(text!==undefined)n.textContent=text; return n; };
function setQuantity(qty,value){qty.value=String(value);qty.minus.disabled=value<=Number(qty.min);qty.plus.disabled=value>=Number(qty.max);}
function quantityControl(value=0,min=0,context='item'){const qty=el('input','quantity-value');qty.type='number';qty.min=String(min);qty.max='12';qty.step='1';qty.readOnly=true;qty.setAttribute('aria-label','Quantity for '+context);const minus=el('button','quantity-button','−'),plus=el('button','quantity-button','+');minus.type=plus.type='button';minus.setAttribute('aria-label','Decrease quantity for '+context);plus.setAttribute('aria-label','Increase quantity for '+context);qty.minus=minus;qty.plus=plus;qty.stepper=el('div','quantity-stepper');qty.stepper.append(minus,qty,plus);for(const [button,delta] of [[minus,-1],[plus,1]])button.addEventListener('click',()=>{const n=Number(qty.value)+delta;if(n<min||n>12)return;setQuantity(qty,n);qty.dispatchEvent(new Event('change',{bubbles:true}));});setQuantity(qty,value);return qty;}
const groupTitle = r => r[0] !== 'More from the Kitchen' ? r[0] : r[1].startsWith('Chocolate Chip Cookie') ? 'Chocolate Chip Cookies' : r[1];
const products = new Map(), visiblePickers = [];
function syncPicker(i){for(const p of visiblePickers){if(Number(p.select.value)===i){setQuantity(p.qty,chosen.get(i)||0);}p.update();}}
data.forEach((r,i)=>{ const title=groupTitle(r); if(!products.has(title))products.set(title,[]);products.get(title).push({r,i}); });
const cats=[...new Set(data.map(r=>r[0]))];
cats.forEach(c=>{const opt=el('option','',c);opt.value=c;cat.append(opt)});
function optionLabel(r){return (r[0]==='More from the Kitchen'?r[3]:r[1]+' · '+r[3])+' — '+money(r[2]);}
function lineLabel(r){return r[0]==='More from the Kitchen'?r[1]:r[0]+' — '+r[1];}
function subtotal(){return [...chosen].reduce((sum,[i,q])=>sum+data[i][2]*q,0)}
function sampleTax(){return Math.round(Math.round(subtotal()*100)*SAMPLE_TAX_RATE)/100;}
function sampleTotal(){return subtotal()+sampleTax();}
function clearPreview(){panel.hidden=true;panel.textContent='';$('#place-order-controls').hidden=true;}
function syncTotals(){const units=[...chosen.values()].reduce((sum,q)=>sum+q,0);$('#order-bar-count').textContent=units===0?'No items added':units+' order unit'+(units===1?'':'s')+' selected';$('#order-bar-total').textContent='Subtotal (before applicable tax): '+money(subtotal());$('#request-total').textContent=money(subtotal());$('#request-tax').textContent=money(sampleTax());$('#request-grand-total').textContent=money(sampleTotal());$('#rabbitry-quote-notice').hidden=!rabbitryInquiry;$('#subtotal-label').textContent=rabbitryInquiry?'Bakery subtotal (rabbitry not priced)':'Merchandise subtotal';$('#total-label').textContent=rabbitryInquiry?'Illustrative bakery total only':'Illustrative order total';if(rabbitryInquiry){$('#order-bar-count').textContent=units+' bakery unit'+(units===1?'':'s')+' · Rabbitry inquiry';$('#order-bar-total').textContent='Bakery subtotal: '+money(subtotal())+' · Rabbitry pricing pending';}preview.disabled=chosen.size===0&&!rabbitryInquiry;}
function renderOrder(){list.replaceChildren();if(!chosen.size&&!rabbitryInquiry)list.append(el('p','empty-order muted','Choose an item above to begin your order.'));
for(const [i,q] of chosen){const r=data[i], row=el('div','selection-row'), name=el('div');name.append(el('span','selection-name',lineLabel(r)),el('small','selection-unit',r[3]+' · '+money(r[2])+' each'));
const field=el('div','field'), label=el('label','','Qty'), qty=quantityControl(q,1,lineLabel(r)+' '+r[3]);label.htmlFor='selection-qty-'+i;qty.id=label.htmlFor;qty.setAttribute('aria-label','Quantity for '+lineLabel(r)+' '+r[3]);field.append(label,qty.stepper);
const cost=el('span','selection-price',money(r[2]*q)), remove=el('button','remove-item','Remove');remove.type='button';remove.setAttribute('aria-label','Remove '+lineLabel(r)+' '+r[3]);qty.addEventListener('change',()=>{if(!qty.checkValidity()){setQuantity(qty,chosen.get(i));qty.reportValidity();return;}chosen.set(i,Number(qty.value));syncPicker(i);cost.textContent=money(r[2]*Number(qty.value));clearPreview();syncTotals();});remove.addEventListener('click',()=>{chosen.delete(i);syncPicker(i);clearPreview();renderOrder();$('#add-status').textContent='Removed '+lineLabel(r);});row.append(name,field,cost,remove);list.append(row);}
if(rabbitryInquiry){const row=el('div','selection-row'), name=el('div');name.append(el('span','selection-name','Rabbitry — '+rabbitryInquiry.label),el('small','selection-unit','Inquiry only · price and availability pending'));
const field=el('div','field'),label=el('label','','Qty'),qty=quantityControl(rabbitryInquiry.qty,1,'rabbitry inquiry');qty.id='rabbitry-review-qty';label.htmlFor=qty.id;field.append(label,qty.stepper);
qty.addEventListener('change',()=>{rabbitryInquiry.qty=Number(qty.value);clearPreview();syncTotals();});
const price=el('span','selection-price','Request quote'),remove=el('button','remove-item','Remove');remove.type='button';remove.setAttribute('aria-label','Remove rabbitry inquiry');remove.addEventListener('click',()=>{forgetRabbitry();clearPreview();renderOrder();$('#add-status').textContent='Rabbitry inquiry removed';});row.append(name,field,price,remove);list.append(row);}
syncTotals();}
function field(labelText,id,control){const wrap=el('div','field'), label=el('label','',labelText);label.htmlFor=id;control.id=id;wrap.append(label,control);return wrap;}
function render(){grid.replaceChildren();visiblePickers.length=0;const q=search.value.trim().toLowerCase();let count=0;
let k=0;for(const [title,variants] of products){const visible=variants.filter(({r})=>(!cat.value||cat.value===r[0])&&[title,r[0],r[1],r[3]].some(v=>v.toLowerCase().includes(q)));if(!visible.length)continue;count+=visible.length;k++;
const card=el('section','menu-group product-picker');card.append(el('h2','',title));
const single=visible.length===1;const select=el('select');for(const {r,i} of visible){const o=el('option','',optionLabel(r));o.value=String(i);select.append(o);}
const label=visible[0].r[0]==='More from the Kitchen'?'Package size':'Flavor';card.append(field(single?'Selection':label,'product-option-'+k,select));
const actions=el('div','product-actions'), qty=quantityControl(0,0,title);const quantityField=el('div','field'),quantityLabel=el('label','','Quantity');qty.id='product-qty-'+k;quantityLabel.htmlFor=qty.id;quantityField.append(quantityLabel,qty.stepper);actions.append(quantityField);card.append(actions);
const cost=el('div','product-price'), unit=el('span'), amount=el('strong');cost.append(unit,amount);card.append(cost);
const otherSelections=el('p','muted product-other-selections');otherSelections.hidden=true;card.append(otherSelections);
const update=()=>{const active=Number(select.value),r=data[active];unit.textContent=r[3]+' · '+money(r[2])+' each';amount.textContent=qty.checkValidity()?money(Number(qty.value)*r[2]):'—';const others=variants.filter(({i})=>i!==active&&chosen.has(i)).map(({r,i})=>chosen.get(i)+' × '+(r[0]==='More from the Kitchen'?r[3]:r[1]));otherSelections.hidden=!others.length;otherSelections.textContent=others.length?'Also selected: '+others.join(', '):'';};
visiblePickers.push({select,qty,update});
select.addEventListener('change',()=>{setQuantity(qty,chosen.get(Number(select.value))||0);update();});
qty.addEventListener('change',()=>{const i=Number(select.value),n=Number(qty.value);if(!Number.isInteger(n)||n<0||n>12){setQuantity(qty,chosen.get(i)||0);update();return;}if(n===0)chosen.delete(i);else chosen.set(i,n);update();clearPreview();renderOrder();$('#add-status').textContent=n===0?'Removed '+lineLabel(data[i]):'Selected '+n+' × '+lineLabel(data[i]);});
setQuantity(qty,chosen.get(Number(select.value))||0);update();
grid.append(card);
}status.textContent=count?count+' menu choices · For quantities over 12 per selection, contact Hannah.':'No matches. Try a different search.';}
search.addEventListener('input',render);cat.addEventListener('change',render);render();renderOrder();
form.addEventListener('input',clearPreview);
form.addEventListener('submit',e=>{e.preventDefault();syncFulfillment();if((!chosen.size&&!rabbitryInquiry)||!form.reportValidity())return;const d=new FormData(form);const lines=[...chosen].map(([i,q])=>{const r=data[i];return q+' × '+lineLabel(r)+' ('+r[3]+') — '+money(r[2]*q)});if(rabbitryInquiry)lines.push(rabbitryInquiry.qty+' × Rabbitry — '+rabbitryInquiry.label+' (inquiry only; price and availability to be confirmed)');panel.hidden=false;panel.textContent='Review your order — not placed.\n\nName: '+d.get('name')+'\nContact: '+d.get('contact')+'\n\nOrder items:\n'+lines.join('\n')+'\n\n'+(rabbitryInquiry?'Estimated bakery subtotal (rabbitry price pending): ':'Estimated subtotal: ')+money(subtotal())+'\nSample sales tax (6%): '+money(sampleTax())+'\n'+(rabbitryInquiry?'Illustrative bakery total only: ':'Illustrative total: ')+money(sampleTotal())+'\nActual tax and final total: To be confirmed\nFulfillment: '+d.get('fulfillment')+(d.get('fulfillment')==='Delivery'?'\nDelivery address: '+d.get('delivery_address')+'\nDelivery fee: To be confirmed (not included)':'')+'\nPreferred date: '+formattedDate(d.get('fulfillment_date'))+'\nPreferred time: '+formattedTime(d.get('fulfillment_time'))+'\nNotes: '+(d.get('notes')||'None')+'\n\nSample rate is for prototype testing only; actual tax treatment and local rates are not verified. Hannah will confirm applicable sales tax, final price, availability, pickup or delivery arrangements, and any delivery fee before payment.';$('#place-order-controls').hidden=false;panel.focus();});
form.addEventListener('reset',()=>{chosen.clear();forgetRabbitry();for(const p of visiblePickers){setQuantity(p.qty,0);p.update();}clearPreview();renderOrder();setTimeout(syncFulfillment,0);});
})();
