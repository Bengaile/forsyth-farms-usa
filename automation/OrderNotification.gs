/**
 * Forsyth Farms USA — branded order notification renderer (Google Apps Script).
 * Pure template only: no auto-send, mailbox access, or triggers.
 * order = {reference,customerName,customerEmail,contact,fulfillment,date,time,address,
 *          items:[{description,quantity,lineTotal}],subtotal,tax,total,notes,testMode,
 *          deliveryFee,chargeStatus} with monetary amounts in dollars.
 * Pass logo content ID 'forsythLogo' with GmailApp.sendEmail inlineImages when sending.
 * All user-supplied content is HTML-escaped; callers must validate/reconcile amounts first.
 */
function renderForsythOrderNotification(order) {
  const esc = value => String(value == null ? '' : value).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
  const usd = value => {const n=Number(value); if(!Number.isFinite(n)||n<0)throw new Error('Invalid amount'); return '$'+n.toFixed(2);};
  const safeDate = value => {const s=String(value||'');const m=s.match(/^(\d{4})-(\d{2})-(\d{2})$/);return m?m[2]+'/'+m[3]+'/'+m[1]:s||'To be arranged';};
  const green='#34443A', muted='#68766A', cream='#F7F4EC', ink='#27362D', border='#DCDDD2';
  const reference=String(order.reference||'').trim();
  const shortRef=reference.slice(-8).toUpperCase();
  const customer=order.customerName||'Customer';
  const mode=order.fulfillment||'Pickup or delivery';
  const audience=order.audience||'owner'; const confirmed=audience==='confirmed'; const title=order.testMode?'TEST ORDER — NOT FOR FULFILLMENT':confirmed?'Order confirmed':'New customer order'; const heading=confirmed?'Your order is confirmed':audience==='ack'?'We received your order':'New order received'; const intro=confirmed?'Hannah has confirmed the details below. Please follow the payment and fulfillment instructions.':audience==='ack'?'Thank you for your order! Hannah will follow up to confirm availability, final total and fulfillment details. This is not a confirmed order.':'Review the order and confirm fulfillment and payment arrangements with the customer.';
  const itemRows=order.items.map(item=>{
    if(!Number.isInteger(Number(item.quantity))||Number(item.quantity)<1)throw new Error('Invalid item quantity');
    return '<tr><td style="padding:12px 8px 12px 0;border-bottom:1px solid '+border+';font-size:14px;line-height:1.5;color:'+ink+';">'+esc(item.description)+'</td><td width="40" align="center" style="padding:12px 4px;border-bottom:1px solid '+border+';font-size:14px;color:'+ink+';">'+esc(item.quantity)+'</td><td width="86" align="right" style="padding:12px 0 12px 5px;border-bottom:1px solid '+border+';white-space:nowrap;font-size:14px;font-weight:bold;color:'+ink+';">'+usd(item.lineTotal)+'</td></tr>';
  }).join('');
  const totalRow=(label,value)=>'<tr><td style="padding:5px 0;font-size:14px;color:'+muted+';">'+esc(label)+'</td><td align="right" style="padding:5px 0;font-size:14px;white-space:nowrap;color:'+ink+';">'+esc(value)+'</td></tr>';
  const html='<div style="margin:0;padding:0;background:'+cream+';font-family:Arial,Helvetica,sans-serif;color:'+ink+';">'+
  '<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:'+cream+';"><tr><td align="center" style="padding:16px 8px;">'+
  '<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:580px;background:#ffffff;border:1px solid '+border+';border-radius:12px;overflow:hidden;">'+
  '<tr><td align="center" style="background:'+green+';padding:18px 20px;color:#fff;">'+
  '<img src="cid:forsythLogo" alt="Forsyth Farms USA" width="112" style="width:112px;max-width:100%;height:auto;display:block;margin:0 auto 8px;">'+
  '<div style="font-family:Georgia,serif;font-size:24px;line-height:1.3;color:#fff;">Forsyth Farms USA</div>'+
  '<div style="font-size:12px;letter-spacing:1px;color:#D5E3D4;margin-top:5px;">FROM HANNAH’S KITCHEN</div></td></tr>'+
  '<tr><td style="padding:24px 20px 10px;">'+
  (order.testMode?'<div style="font-size:12px;color:#7D5017;background:#FFF4D6;padding:10px 12px;margin-bottom:16px;border-radius:6px;font-weight:bold;">'+title+'</div>':'')+
  '<div style="font-size:13px;color:'+muted+';font-weight:bold;letter-spacing:.5px;">ORDER #'+esc(shortRef)+'</div>'+
  '<div style="font-family:Georgia,serif;font-size:27px;line-height:1.25;margin:6px 0 8px;color:'+green+';">'+esc(heading)+'</div>'+
  '<p style="font-size:14px;line-height:1.55;margin:0;color:'+muted+';">'+esc(intro)+'</p></td></tr>'+
  '<tr><td style="padding:8px 20px;"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:'+cream+';border-radius:8px;"><tr><td style="padding:15px;">'+
  '<div style="font-size:11px;letter-spacing:.8px;color:'+muted+';font-weight:bold;">CUSTOMER</div><div style="font-size:17px;line-height:1.4;font-weight:bold;margin:4px 0;">'+esc(customer)+'</div>'+
  (order.customerEmail?'<div style="font-size:14px;line-height:1.55;word-break:break-word;">'+esc(order.customerEmail)+'</div>':'')+
  (order.contact&&String(order.contact).toLowerCase()!==String(order.customerEmail||'').toLowerCase()?'<div style="font-size:14px;line-height:1.55;">'+esc(order.contact)+'</div>':'')+
  '<div style="border-top:1px solid '+border+';margin-top:12px;padding-top:12px;font-size:11px;letter-spacing:.8px;color:'+muted+';font-weight:bold;">'+esc(mode.toUpperCase())+'</div>'+
  '<div style="font-size:17px;font-weight:bold;margin-top:4px;">'+esc(safeDate(order.date))+' · '+esc(order.time||'To be arranged')+'</div>'+
  (order.address?'<div style="font-size:14px;margin-top:5px;line-height:1.5;">'+esc(order.address)+'</div>':'')+
  '</td></tr></table></td></tr>'+
  '<tr><td style="padding:18px 20px 10px;"><div style="font-family:Georgia,serif;font-size:21px;color:'+green+';margin-bottom:10px;">Ordered items</div>'+
  '<table width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;table-layout:fixed;"><thead><tr><th align="left" style="font-size:12px;color:'+muted+';padding:0 8px 8px 0;border-bottom:2px solid '+green+';">Item description</th><th width="40" align="center" style="font-size:12px;color:'+muted+';padding:0 4px 8px;border-bottom:2px solid '+green+';">Qty</th><th width="86" align="right" style="font-size:12px;color:'+muted+';padding:0 0 8px 5px;border-bottom:2px solid '+green+';">Total</th></tr></thead><tbody>'+itemRows+'</tbody></table></td></tr>'+
  '<tr><td style="padding:8px 20px 12px;"><table role="presentation" width="100%" cellspacing="0" cellpadding="0">'+
  totalRow('Merchandise subtotal',usd(order.subtotal))+totalRow(confirmed?'Confirmed sales tax':order.testMode?'Sample sales tax (6%)':'Estimated sales tax',usd(order.tax))+
  (mode==='Delivery'?totalRow('Delivery fee',order.deliveryFee==null?'To be confirmed':usd(order.deliveryFee)):'')+
  '<tr><td colspan="2" style="padding:8px 0;"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:'+green+';border-radius:8px;"><tr><td style="font-size:15px;color:#fff;padding:14px 12px;font-weight:bold;">'+(confirmed?'Confirmed order total':'Estimated order total')+'</td><td align="right" style="font-size:24px;color:#fff;padding:14px 12px;font-weight:bold;white-space:nowrap;">'+usd(order.total)+'</td></tr></table></td></tr></table>'+
  '<div style="font-size:12px;color:'+muted+';line-height:1.5;">'+esc(order.chargeStatus||'Estimate only. Final tax, availability, delivery fee if applicable and payment arrangements must be confirmed. No payment has been collected.')+'</div></td></tr>'+
  (order.notes?'<tr><td style="padding:8px 20px 16px;"><div style="font-size:14px;font-weight:bold;margin-bottom:6px;color:'+green+';">Order notes</div><div style="padding:12px 14px;background:'+cream+';border-radius:7px;font-size:14px;line-height:1.5;">'+esc(order.notes).replace(/\n/g,'<br>')+'</div></td></tr>':'')+
  (audience==='owner'&&/^https:\/\/docs\.google\.com\/spreadsheets\/d\/[A-Za-z0-9_-]+\//.test(order.reviewUrl||'')?'<tr><td align="center" style="padding:12px 20px 18px;"><a href="'+esc(order.reviewUrl)+'" style="display:inline-block;background:'+green+';color:#fff;font-weight:bold;padding:14px 18px;border-radius:6px;text-decoration:none;">Review &amp; Confirm Order</a></td></tr>':'')+
  (confirmed&&order.paymentInstructions?'<tr><td style="padding:10px 20px 18px;"><div style="font-size:14px;font-weight:bold;margin-bottom:6px;color:'+green+';">Payment &amp; fulfillment instructions</div><div style="padding:12px 14px;background:'+cream+';border-radius:7px;font-size:14px;line-height:1.5;">'+esc(order.paymentInstructions).replace(/\n/g,'<br>')+'</div></td></tr>':'')+
  '<tr><td style="padding:10px 20px 20px;"><div style="font-size:11px;line-height:1.5;color:'+muted+';word-break:break-all;">Reference: '+esc(reference)+'</div><div style="border-top:1px solid '+border+';margin-top:16px;padding-top:14px;text-align:center;font-size:11px;line-height:1.5;color:'+muted+';">Website &amp; digital solutions by <a href="https://gbipartnersllc.com" style="color:'+muted+';text-decoration:underline;">GBI Digital Solutions</a></div></td></tr></table></td></tr></table></div>';
  const plain=[title,'Forsyth Farms USA','Order #'+shortRef,'Customer: '+customer,'Email: '+(order.customerEmail||'Not provided'),mode+': '+safeDate(order.date)+' · '+(order.time||'To be arranged'),order.address||'','Ordered items:',...order.items.map(i=>i.description+' — Qty: '+i.quantity+' — '+usd(i.lineTotal)),'Subtotal: '+usd(order.subtotal),'Estimated tax: '+usd(order.tax),mode==='Delivery'?'Delivery fee: '+(order.deliveryFee==null?'To be confirmed':usd(order.deliveryFee)):'',(confirmed?'Confirmed order total: ':'Estimated order total: ')+usd(order.total),order.chargeStatus||'Estimate only. No payment collected.','Order notes: '+(order.notes||'None'),confirmed?'Payment instructions: '+(order.paymentInstructions||'Contact Hannah'):'',audience==='owner'&&order.reviewUrl?'Review order: '+order.reviewUrl:'','Reference: '+reference,'Website & digital solutions by GBI Digital Solutions | https://gbipartnersllc.com'].filter(Boolean).join('\n');
  return {html,plain,subject:(order.testMode?'[TEST ONLY] ':'')+"Forsyth Farms USA — "+(confirmed?"Confirmed order #":audience==="ack"?"Order received #":"New order #")+shortRef+' — '+mode+' '+safeDate(order.date)};
}
