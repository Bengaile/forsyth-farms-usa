
const assert=require('node:assert/strict');
const order={version:1,mode:'test',kind:'order',id:'TEST-order-00000000-0000-4000-8000-000000000001',name:'Example Customer',email:'customer@example.com',contact:'customer@example.com',fulfillment:'Pickup',date:'2026-12-31',time:'10:00',address:'',notes:'Example only',items:[{id:'FF-001',qty:2,price:9},{id:'FF-005',qty:1,price:14}],subtotal:32,sampleTax:1.92,sampleTotal:33.92};
const clone=x=>JSON.parse(JSON.stringify(x));
const envelope=r=>'Hi\n\nAutomation Record:\n'+Buffer.from(JSON.stringify(r)).toString('base64')+'\n\nFooter';
const validated=ffEnvelope(envelope(order),s=>Buffer.from(s,'base64').toString('utf8'));
assert.equal(validated.items[0].lineTotal,18);assert.equal(validated.items[1].lineTotal,14);
assert.throws(()=>ffValidateRecord({...clone(order),items:[{id:'FF-029',qty:1,price:15}]}),/retired/);
assert.throws(()=>ffValidateRecord({...clone(order),items:[{id:'FF-001',qty:2,price:1}]}),/price mismatch/);
assert.throws(()=>ffValidateRecord({...clone(order),sampleTotal:0}),/Estimated total/);
assert.throws(()=>ffValidateRecord({...clone(order),mode:'live'}),/test records/);
assert.throws(()=>ffEnvelope(envelope(order)+'\n'+envelope(order),x=>Buffer.from(x,'base64').toString()),/ambiguous/);
assert.throws(()=>ffValidateRecord({...clone(order),fulfillment:'Delivery'}),/address required/);
const wk=ffValidateRecord({version:1,mode:'test',kind:'workshop',id:'TEST-workshop-00000000-0000-4000-8000-000000000002',name:'Example',email:'customer@example.com',phone:'',workshopType:'Small group',participants:4,date:'2026-12-31',time:'10:00',venue:'Example',notes:''});
assert.equal(wk.participants,4);
const base={reference:order.id,customerName:'<script>Example</script>',customerEmail:order.email,fulfillment:'Pickup',date:order.date,time:'10:00 AM',items:validated.items,subtotal:32,tax:1.92,total:33.92,testMode:true,reviewUrl:'https://docs.google.com/spreadsheets/d/example/edit#gid=1'};
for(const audience of ['owner','ack','confirmed']){
  const out=renderForsythOrderNotification({...base,audience,paymentInstructions:'Pay at pickup'});
  assert(out.html.includes('$33.92'));assert(out.html.includes('12/31/2026'));assert(out.html.includes('&lt;script&gt;'));assert(!out.html.includes('<script>'));
  assert.equal(out.html.includes('Review &amp; Confirm Order'),audience==='owner');
  assert.equal(out.html.includes('Your order is confirmed'),audience==='confirmed');
  assert.equal(out.html.includes('We received your order'),audience==='ack');
}
console.log('PASS: 2-item calculation, machine record, stale/retired price, invalid total, mode, duplicate envelope, delivery check, workshop, all three notification variants and escaping.');
