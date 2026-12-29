const FF_CATALOG = [
  {
    "id": "FF-001",
    "category": "Boulé",
    "name": "Plain",
    "price": 9,
    "size": "Loaf"
  },
  {
    "id": "FF-002",
    "category": "Boulé",
    "name": "Sautéed Onion and Herb",
    "price": 12,
    "size": "Loaf"
  },
  {
    "id": "FF-003",
    "category": "Boulé",
    "name": "Jalapeño & Cheddar",
    "price": 12,
    "size": "Loaf"
  },
  {
    "id": "FF-004",
    "category": "Boulé",
    "name": "Garlic & Rosemary",
    "price": 12,
    "size": "Loaf"
  },
  {
    "id": "FF-005",
    "category": "Specialty Cheese Breads",
    "name": "Asiago",
    "price": 14,
    "size": "Loaf"
  },
  {
    "id": "FF-006",
    "category": "Specialty Cheese Breads",
    "name": "Hot Honey Asiago",
    "price": 14,
    "size": "Loaf"
  },
  {
    "id": "FF-007",
    "category": "Specialty Cheese Breads",
    "name": "Smoked Applewood Gruyère",
    "price": 14,
    "size": "Loaf"
  },
  {
    "id": "FF-008",
    "category": "Specialty Cheese Breads",
    "name": "Goat Cheese and Herb",
    "price": 14,
    "size": "Loaf"
  },
  {
    "id": "FF-009",
    "category": "Specialty Cheese Breads",
    "name": "Smoked Gouda",
    "price": 14,
    "size": "Loaf"
  },
  {
    "id": "FF-010",
    "category": "Specialty Breads",
    "name": "Double Chocolate Chunk",
    "price": 15,
    "size": "Loaf"
  },
  {
    "id": "FF-011",
    "category": "Specialty Breads",
    "name": "Cranberry Orange",
    "price": 15,
    "size": "Loaf"
  },
  {
    "id": "FF-012",
    "category": "Specialty Breads",
    "name": "Raspberry and Lemon",
    "price": 15,
    "size": "Loaf"
  },
  {
    "id": "FF-013",
    "category": "Specialty Breads",
    "name": "Chocolate and Coffee",
    "price": 15,
    "size": "Loaf"
  },
  {
    "id": "FF-014",
    "category": "Brownies",
    "name": "Plain",
    "price": 10,
    "size": "8 × 8 pan"
  },
  {
    "id": "FF-015",
    "category": "Brownies",
    "name": "Pecan",
    "price": 12,
    "size": "8 × 8 pan"
  },
  {
    "id": "FF-016",
    "category": "Brownies",
    "name": "Turtle (caramel, sea salt, pecan)",
    "price": 12,
    "size": "8 × 8 pan"
  },
  {
    "id": "FF-017",
    "category": "Brownies",
    "name": "English Toffee",
    "price": 12,
    "size": "8 × 8 pan"
  },
  {
    "id": "FF-018",
    "category": "Jumbo Cinnamon Rolls",
    "name": "Plain",
    "price": 10,
    "size": "4 • 8 × 8 pan"
  },
  {
    "id": "FF-019",
    "category": "Jumbo Cinnamon Rolls",
    "name": "Pecan",
    "price": 14,
    "size": "4 • 8 × 8 pan"
  },
  {
    "id": "FF-020",
    "category": "Jumbo Cinnamon Rolls",
    "name": "Chocolate Coffee",
    "price": 14,
    "size": "4 • 8 × 8 pan"
  },
  {
    "id": "FF-021",
    "category": "Jumbo Cinnamon Rolls",
    "name": "Maple Pecan",
    "price": 14,
    "size": "4 • 8 × 8 pan"
  },
  {
    "id": "FF-022",
    "category": "Jumbo Cinnamon Rolls",
    "name": "Pistachio Cream",
    "price": 16,
    "size": "4 • 8 × 8 pan"
  },
  {
    "id": "FF-023",
    "category": "More from the Kitchen",
    "name": "Scones",
    "price": 15,
    "size": "8"
  },
  {
    "id": "FF-024",
    "category": "More from the Kitchen",
    "name": "Chocolate Chip Cookie",
    "price": 2,
    "size": "Individual"
  },
  {
    "id": "FF-025",
    "category": "More from the Kitchen",
    "name": "Chocolate Chip Cookies",
    "price": 10,
    "size": "½ dozen"
  },
  {
    "id": "FF-026",
    "category": "More from the Kitchen",
    "name": "Chocolate Chip Cookies",
    "price": 21,
    "size": "Baker's dozen"
  },
  {
    "id": "FF-027",
    "category": "More from the Kitchen",
    "name": "Focaccia Variety",
    "price": 12,
    "size": "8 × 8 pan"
  },
  {
    "id": "FF-028",
    "category": "More from the Kitchen",
    "name": "Rustic Sandwich Sliders",
    "price": 15,
    "size": "6"
  }
];
/**
 * GBI Digital Solutions | Forsyth Farms USA.
 * TEST ONLY by design. Never deploy into a live mailbox before go-live authorization.
 * Configure using setupGbiTest(), authorize Gmail/Sheets/Drive, run runGbiTestIntake().
 * No automatic triggers installed until installGbiTestTriggers() is explicitly run.
 */
const FF_LOGO_URL='https://bengaile.github.io/forsyth-farms-usa/assets/images/logo-homestead-preview.webp';
const FF_ORDERS={id:2,received:3,name:4,contact:5,fulfillment:6,date:7,time:8,address:9,notes:10,status:11,confirmedDate:12,confirmedTime:13,completed:14,subtotal:15,itemTax:16,deliveryFee:17,deliveryTaxRate:18,tax:19,total:20,paid:21,review:24,email:25,notice:26,ack:27,confirmation:28,state:29,msgId:30,payment:31,error:32,mode:33};
const FF_WORKSHOPS={id:2,received:3,name:4,email:5,phone:6,type:7,participants:8,date:9,time:10,venue:11,notes:12,status:13,confirmedDate:14,confirmedTime:15,rate:16,total:17,completed:18,followup:19,notice:20,ack:21,confirmation:22,state:23,msgId:24,error:25,mode:26};
const FF_STATUS=['New','Confirmed','In progress','Ready','Complete','Cancelled'];
function ffAssert(ok,msg){if(!ok)throw new Error(msg);}
function ffText(x,max=500){ffAssert(typeof x==='string'&&x.length<=max,'Invalid text field');return x.trim();}
function ffEmail(x){let s=ffText(x,254);ffAssert(/^[^@\s,;<>]+@[^@\s,;<>]+\.[^@\s,;<>]+$/.test(s),'Invalid customer email');return s;}
function ffCents(x){ffAssert(typeof x==='number'&&Number.isFinite(x)&&x>=0&&Math.abs(x*100-Math.round(x*100))<0.000001,'Invalid money amount');return Math.round(x*100);}
function ffDate(x){if(!x)return '';let s=ffText(x,10);ffAssert(/^\d{4}-\d{2}-\d{2}$/.test(s),'Invalid date');let d=new Date(s+'T00:00:00Z');ffAssert(!isNaN(+d)&&d.toISOString().slice(0,10)===s,'Invalid calendar date');return s;}
function ffTime(x){if(!x)return '';let s=ffText(x,5);ffAssert(/^([01]\d|2[0-3]):[0-5]\d$/.test(s),'Invalid time');return s;}
function ffSafe(x){return typeof x==='string'&&/^[=+@-]/.test(x)?"'"+x:x;} // spreadsheet formula-injection guard
function ffUSD(n){return '$'+Number(n).toFixed(2);}
function ffDesc(r){return (r.category==='More from the Kitchen'?r.name:r.category+' — '+r.name)+' ('+r.size+')';}
function ffDateDisplay(s){return s?s.slice(5,7)+'/'+s.slice(8,10)+'/'+s.slice(0,4):'To be arranged';}
function ffTimeDisplay(s){if(!s)return 'To be arranged';let [h,m]=s.split(':').map(Number);return (h%12||12)+':'+String(m).padStart(2,'0')+' '+(h>=12?'PM':'AM');}
function ffValidateRecord(r){
  ffAssert(r&&r.version===1&&r.mode==='test','Only version 1 GBI test records accepted');
  ffAssert(r.kind==='order'||r.kind==='workshop','Unknown record type');
  ffAssert(new RegExp('^TEST-'+r.kind+'-[0-9a-f-]{36}$','i').test(r.id),'Invalid test reference');
  r.name=ffText(r.name,120);ffAssert(r.name,'Customer name required');
  r.email=ffEmail(r.email);r.date=ffDate(r.date);r.time=ffTime(r.time);ffAssert(!r.time||r.date,'Time requires date');r.notes=ffText(r.notes||'',2000);
  if(r.kind==='workshop'){
    r.phone=ffText(r.phone||'',80);r.venue=ffText(r.venue||'',500);
    ffAssert(['One-on-one','Small group','Larger group'].includes(r.workshopType),'Invalid workshop');
    ffAssert(Number.isInteger(r.participants)&&r.participants>=1&&r.participants<=12,'Invalid participants');
    ffAssert((r.workshopType==='One-on-one'&&r.participants===1)||(r.workshopType==='Small group'&&r.participants>=3&&r.participants<=7)||(r.workshopType==='Larger group'&&r.participants>=7),'Participant count incompatible with workshop type');
    return r;
  }
  r.contact=ffText(r.contact,254);ffAssert(r.contact,'Contact required');
  ffAssert(['Pickup','Delivery'].includes(r.fulfillment),'Invalid fulfillment');
  r.address=ffText(r.address||'',500);ffAssert(r.fulfillment!=='Delivery'||r.address,'Delivery address required');
  ffAssert(Array.isArray(r.items)&&r.items.length>0&&r.items.length<=FF_CATALOG.length,'Invalid item count');
  let seen=new Set();
  r.items=r.items.map(i=>{
    let p=FF_CATALOG.find(c=>c.id===i.id);ffAssert(p&&!seen.has(i.id),'Unknown, retired or duplicate item');seen.add(i.id);
    ffAssert(Number.isInteger(i.qty)&&i.qty>=1&&i.qty<=12,'Invalid item quantity');
    ffAssert(ffCents(i.price)===ffCents(p.price),'Menu price mismatch — manual review required');
    return {...p,quantity:i.qty,lineTotal:Math.round(p.price*100)*i.qty/100,description:ffDesc(p)};
  });
  let subtotal=r.items.reduce((n,i)=>n+ffCents(i.lineTotal),0);
  ffAssert(ffCents(r.subtotal)===subtotal,'Subtotal mismatch');
  let sampleTax=Math.round(subtotal*.06);
  ffAssert(ffCents(r.sampleTax)===sampleTax&&ffCents(r.sampleTotal)===subtotal+sampleTax,'Estimated total mismatch');
  return r;
}
function ffEnvelope(body,decode){
  let matches=[...String(body).matchAll(/(?:^|\n)Automation Record:[ \t]*\r?\n([A-Za-z0-9+/=]+)\s*(?=\r?\n|$)/g)];
  ffAssert(matches.length===1&&matches[0][1].length<=40000,'Missing or ambiguous automation record');
  return ffValidateRecord(JSON.parse(decode(matches[0][1])));
}
function ffReadMessage(message){
  ffAssert(/(?:^|<)noreply@formspree\.io(?:>|$)/i.test(message.getFrom().trim()),'Unexpected sender');
  let order=ffEnvelope(message.getPlainBody(),s=>Utilities.newBlob(Utilities.base64Decode(s)).getDataAsString('UTF-8'));
  let subject=message.getSubject();
  ffAssert(subject.startsWith('[TEST ONLY] Forsyth Farms USA')&&subject.includes(order.id.slice(-8)),'Reference or subject mismatch');
  return order;
}
function ffConfig(){let p=PropertiesService.getScriptProperties(),id=p.getProperty('FF_TEST_TRACKER_ID'),recipient=p.getProperty('FF_TEST_RECIPIENT');ffAssert(p.getProperty('FF_MODE')==='test'&&id&&recipient,'Set FF_TEST_TRACKER_ID and FF_TEST_RECIPIENT, then run setupGbiTest');ffAssert(ffEmail(recipient).toLowerCase()===Session.getEffectiveUser().getEmail().toLowerCase(),'Test recipient must be the signed-in script owner');return {id,recipient};}
function ffSheet(){let s=SpreadsheetApp.openById(ffConfig().id);ffAssert(s.getName().includes('GBI TEST'),'Only a GBI TEST named tracker can be accessed');return s;}
function ffCell(s,row,col,value){s.getRange(row,col).setValue(ffSafe(value));}
function ffFind(s,id,max){let vals=s.getRange(7,2,max,1).getDisplayValues().map(a=>a[0]);let indices=vals.map((v,i)=>v===id?i+7:0).filter(Boolean);return indices;}
function ffFree(s,max,n){let vals=s.getRange(7,2,max,1).getDisplayValues().map(a=>a[0]);let indices=vals.map((v,i)=>!v?i+7:0).filter(Boolean);ffAssert(indices.length>=n,'Tracker capacity reached — manual review');return indices.slice(0,n);}
function ffWrite(s,row,col,values){s.getRange(row,col,1,values.length).setValues([values.map(ffSafe)]);}
function ffReviewUrl(ss,s,row){return ss.getUrl()+'#gid='+s.getSheetId()+'&range=B'+row+':X'+row;}
function ffLogo(){let p=PropertiesService.getScriptProperties(),id=p.getProperty('FF_LOGO_FILE_ID');if(id)return DriveApp.getFileById(id).getBlob().setName('forsyth-logo.png');let resp=UrlFetchApp.fetch(FF_LOGO_URL,{muteHttpExceptions:true});ffAssert(resp.getResponseCode()===200,'Logo fetch failed');return resp.getBlob().setName('forsyth-logo.webp');}
function ffSendRendered(render){let options={name:'Forsyth Farms USA (GBI Test)',htmlBody:render.html,inlineImages:{forsythLogo:ffLogo()},replyTo:ffConfig().recipient};GmailApp.sendEmail(ffConfig().recipient,render.subject,render.plain,options);}
function ffSendOnce(s,row,col,render){
  let marker=s.getRange(row,col).getDisplayValue();
  if(marker.startsWith('Sent '))return;
  ffAssert(!marker,'Uncertain prior email attempt; review Gmail Sent before retry');
  ffCell(s,row,col,'Sending — manual review if interrupted');SpreadsheetApp.flush();
  ffSendRendered(render);ffCell(s,row,col,'Sent '+new Date().toISOString());
}
function ffOrderRender(r,ss,s,row,audience){
  return renderForsythOrderNotification({reference:r.id,customerName:r.name,customerEmail:r.email,contact:r.contact,fulfillment:r.fulfillment,date:r.date,time:ffTimeDisplay(r.time),address:r.address,items:r.items,subtotal:r.subtotal,tax:r.sampleTax,total:r.sampleTotal,notes:r.notes,testMode:true,audience,reviewUrl:audience==='owner'?ffReviewUrl(ss,s,row):'',chargeStatus:'Sample tax shown for test only. Final tax, fulfillment, payment and delivery fee (if any) must be confirmed. No payment collected.'});
}
function ffImportOrder(ss,r,messageId,received){
  const s=ss.getSheetByName('Orders'),items=ss.getSheetByName('Order Items'),c=FF_ORDERS;
  let matches=ffFind(s,r.id,100);ffAssert(matches.length<=1,'Duplicate order IDs in tracker');
  let row=matches[0];
  if(!row){
    const itemRows=ffFree(items,500,r.items.length);row=ffFree(s,100,1)[0];
    ffCell(s,row,c.state,'Importing');ffCell(s,row,c.id,r.id);SpreadsheetApp.flush();
    ffWrite(s,row,3,[received,r.name,r.contact,r.fulfillment,ffDateDisplay(r.date),ffTimeDisplay(r.time),r.address,r.notes,'New']);
    ffCell(s,row,c.email,r.email);ffCell(s,row,c.msgId,messageId);ffCell(s,row,c.mode,'TEST');
    r.items.forEach((i,k)=>ffWrite(items,itemRows[k],2,[r.id,i.id,i.category,i.name,i.size,i.quantity,i.price]));
    SpreadsheetApp.flush();ffCell(s,row,c.state,'Imported');
  }
  ffAssert(s.getRange(row,c.msgId).getDisplayValue()===messageId,'Duplicate reference from different message');ffAssert(s.getRange(row,c.state).getDisplayValue()!=='Importing','Partial import — inspect rows before retry');
  ffAssert(ffFind(items,r.id,500).length===r.items.length,'Line count mismatch');
  ffSendOnce(s,row,c.notice,ffOrderRender(r,ss,s,row,'owner'));
  ffSendOnce(s,row,c.ack,ffOrderRender(r,ss,s,row,'ack'));
  ffCell(s,row,c.state,'Processed');ffCell(s,row,c.error,'');return row;
}
function ffWorkshopRender(r,ss,s,row,audience,confirmed){
  const esc=x=>String(x||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
  let fields=[['Organizer',r.name],['Email',r.email],['Workshop',r.workshopType],['Participants',r.participants],['Date',confirmed?r.confirmedDate:ffDateDisplay(r.date)],['Time',confirmed?r.confirmedTime:ffTimeDisplay(r.time)],['Venue',r.venue],['Notes',r.notes]];
  if(confirmed)fields.push(['Agreed rate per person',ffUSD(r.rate)],['Confirmed total',ffUSD(r.total)]);
  let title=confirmed?'Workshop confirmed':audience==='owner'?'New workshop inquiry':'We received your workshop inquiry';
  let intro=confirmed?'Hannah has confirmed the arrangement below.':'Availability and workshop details are not confirmed until Hannah follows up.';
  let button=audience==='owner'?'<p><a style="color:#34443A;font-weight:bold" href="'+esc(ffReviewUrl(ss,s,row))+'">Review workshop inquiry</a></p>':'';
  let html='<div style="font-family:Arial,sans-serif;background:#f7f4ec;padding:14px;"><table role="presentation" width="100%" style="max-width:560px;margin:auto;background:#fff;border:1px solid #ddd" cellspacing="0"><tr><td align="center" style="background:#34443A;color:white;padding:20px;"><img src="cid:forsythLogo" width="100" alt="Forsyth Farms USA"><h2>Forsyth Farms USA</h2></td></tr><tr><td style="padding:20px;color:#34443A;"><p style="background:#fff4d6;padding:10px;font-weight:bold">TEST ONLY — NOT A BOOKING</p><h2>'+esc(title)+'</h2><p>'+esc(intro)+'</p>'+fields.filter(x=>x[1]!==''&&x[1]!=null).map(x=>'<p><strong>'+esc(x[0])+':</strong> '+esc(x[1])+'</p>').join('')+button+'<p style="font-size:11px;">Reference: '+esc(r.id)+'</p><p style="font-size:11px;color:#68766A;text-align:center;border-top:1px solid #ddd;padding-top:12px;">Website &amp; digital solutions by <a href="https://gbipartnersllc.com" style="color:#68766A;">GBI Digital Solutions</a></p></td></tr></table></div>';
  return {html,plain:'TEST ONLY — '+title+'\n'+intro+'\n'+fields.map(x=>x.join(': ')).join('\n')+'\nReference: '+r.id,subject:'[TEST ONLY] Forsyth Farms USA — '+title+' #'+r.id.slice(-8).toUpperCase()};
}
function ffImportWorkshop(ss,r,messageId,received){
  const s=ss.getSheetByName('Workshop Requests'),c=FF_WORKSHOPS;let matches=ffFind(s,r.id,100);ffAssert(matches.length<=1,'Duplicate workshop reference');
  let row=matches[0];
  if(!row){row=ffFree(s,100,1)[0];ffCell(s,row,c.state,'Importing');ffCell(s,row,c.id,r.id);SpreadsheetApp.flush();
    ffWrite(s,row,3,[received,r.name,r.email,r.phone,r.workshopType,r.participants,ffDateDisplay(r.date),ffTimeDisplay(r.time),r.venue,r.notes,'New']);
    ffCell(s,row,c.msgId,messageId);ffCell(s,row,c.mode,'TEST');ffCell(s,row,c.state,'Imported');
  }
  ffAssert(s.getRange(row,c.msgId).getDisplayValue()===messageId,'Duplicate workshop reference from different message');ffAssert(s.getRange(row,c.state).getDisplayValue()!=='Importing','Partial workshop import — inspect rows');
  ffSendOnce(s,row,c.notice,ffWorkshopRender(r,ss,s,row,'owner',false));ffSendOnce(s,row,c.ack,ffWorkshopRender(r,ss,s,row,'ack',false));ffCell(s,row,c.state,'Processed');ffCell(s,row,c.error,'');
  return row;
}
function setupGbiTest(){
  const p=PropertiesService.getScriptProperties();p.setProperty('FF_MODE','test');if(!p.getProperty('FF_START_AFTER'))p.setProperty('FF_START_AFTER',new Date().toISOString());
  let s=ffSheet();ffAssert(s.getName().includes('GBI TEST'),'Incorrect tracker');console.log('Configured test only. All notifications go to GBI. Existing emails before now excluded.');
}
function runGbiTestIntake(){
  let lock=LockService.getScriptLock();if(!lock.tryLock(15000))return;
  try{
    let ss=ffSheet(),p=PropertiesService.getScriptProperties(),since=new Date(p.getProperty('FF_START_AFTER'));ffAssert(!isNaN(+since),'Missing start date');
    const ok=GmailApp.getUserLabelByName('FF-Test/Processed')||GmailApp.createLabel('FF-Test/Processed'),err=GmailApp.getUserLabelByName('FF-Test/Review')||GmailApp.createLabel('FF-Test/Review');
    let threads=GmailApp.search('from:noreply@formspree.io subject:"[TEST ONLY] Forsyth Farms USA" newer_than:14d -label:FF-Test/Processed -label:FF-Test/Review',0,30);
    for(const th of threads){
      let messages=th.getMessages().filter(m=>m.getDate()>=since);if(!messages.length)continue;
      // Unique subjects required, never archive a thread with more than one inbound message.
      if(messages.length!==1){th.addLabel(err);continue;}
      let m=messages[0];try{
        let r=ffReadMessage(m);
        if(r.kind==='order')ffImportOrder(ss,r,m.getId(),m.getDate());else ffImportWorkshop(ss,r,m.getId(),m.getDate());
        th.addLabel(ok);th.moveToArchive();
      }catch(e){th.addLabel(err);console.error('Message '+m.getId()+': '+e.message);}
    }
  }finally{lock.releaseLock();}
}
function ffFormatSheetDate(v,ss){if(v instanceof Date)return Utilities.formatDate(v,ss.getSpreadsheetTimeZone(),'MM/dd/yyyy');let s=String(v||'').trim();ffAssert(/^\d{2}\/\d{2}\/\d{4}$/.test(s),'Confirmed date required (MM/DD/YYYY)');ffDate(s.slice(6)+'-'+s.slice(0,2)+'-'+s.slice(3,5));return s;}
function ffFormatSheetTime(v,ss){if(v instanceof Date)return Utilities.formatDate(v,ss.getSpreadsheetTimeZone(),'h:mm a');let s=String(v||'').trim();ffAssert(/^(?:[1-9]|1[0-2]):[0-5]\d (?:AM|PM)$/i.test(s),'Confirmed time required (h:mm AM/PM)');return s;}
function ffConfirmOrder(ss,s,row){
  let c=FF_ORDERS,vals=s.getRange(row,1,1,33).getValues()[0],v=k=>vals[c[k]-1];
  ffAssert(v('state')==='Processed'&&v('mode')==='TEST','Only processed test rows may be confirmed');
  if(v('confirmation')){ffAssert(String(v('confirmation')).startsWith('Sent '),'Uncertain confirmation send; reconcile Gmail Sent before retry');return;}
  ffAssert(v('review')==='Ready'&&typeof v('subtotal')==='number'&&typeof v('tax')==='number'&&typeof v('total')==='number','Verify item tax and final total first (all zero rates must be explicit)');
  let date=ffFormatSheetDate(v('confirmedDate'),ss),time=ffFormatSheetTime(v('confirmedTime'),ss),payment=ffText(v('payment')||'',1000);ffAssert(payment,'Payment instructions required');
  ffAssert(v('fulfillment')!=='Delivery'||(typeof v('deliveryFee')==='number'&&typeof v('deliveryTaxRate')==='number'&&v('address')),'Confirm delivery fee, tax and address');
  let is=ss.getSheetByName('Order Items'),rows=ffFind(is,v('id'),500);
  ffAssert(rows.length>0,'No items');let lines=rows.map(i=>{let a=is.getRange(i,2,1,12).getValues()[0];ffAssert(a[11]==='Ready'&&typeof a[8]==='number','Verify line taxes');return {description:(a[2]==='More from the Kitchen'?a[3]:a[2]+' — '+a[3])+' ('+a[4]+')',quantity:a[5],lineTotal:a[7]};});
  ffAssert(lines.reduce((n,i)=>n+ffCents(i.lineTotal),0)===ffCents(v('subtotal')),'Subtotal mismatch');
  let render=renderForsythOrderNotification({reference:v('id'),customerName:v('name'),customerEmail:ffEmail(v('email')),contact:v('contact'),fulfillment:v('fulfillment'),date,time,address:v('address'),items:lines,subtotal:v('subtotal'),tax:v('tax'),total:v('total'),deliveryFee:v('deliveryFee'),notes:v('notes'),testMode:true,audience:'confirmed',paymentInstructions:payment,chargeStatus:'Test confirmed total only. Payment is not collected.'});
  ffSendOnce(s,row,c.confirmation,render);
}
function ffConfirmWorkshop(ss,s,row){
  let c=FF_WORKSHOPS,a=s.getRange(row,1,1,26).getValues()[0],v=k=>a[c[k]-1];ffAssert(v('state')==='Processed'&&v('mode')==='TEST','Only processed test rows');
  if(v('confirmation')){ffAssert(String(v('confirmation')).startsWith('Sent '),'Uncertain confirmation send; reconcile Gmail Sent before retry');return;} ffAssert(Number.isFinite(v('rate'))&&v('rate')>=0&&Number.isFinite(v('total')),'Enter agreed rate and quote');
  let r={id:v('id'),name:v('name'),email:ffEmail(v('email')),workshopType:v('type'),participants:v('participants'),venue:v('venue'),notes:v('notes'),confirmedDate:ffFormatSheetDate(v('confirmedDate'),ss),confirmedTime:ffFormatSheetTime(v('confirmedTime'),ss),rate:v('rate'),total:v('total')};
  ffSendOnce(s,row,c.confirmation,ffWorkshopRender(r,ss,s,row,'confirmed',true));
}
function onGbiTestEdit(e){
  if(!e||!e.range||e.source.getId()!==ffConfig().id||e.range.getNumRows()!==1||e.range.getNumColumns()!==1)return;
  let s=e.range.getSheet(),row=e.range.getRow();if(row<7||row>106)return;let order=s.getName()==='Orders',workshop=s.getName()==='Workshop Requests';if(!order&&!workshop)return;
  let c=order?FF_ORDERS:FF_WORKSHOPS;if(e.range.getColumn()!==c.status)return;
  let lock=LockService.getScriptLock();if(!lock.tryLock(15000))return;
  try{
    ffSheet();if(e.value==='Confirmed'){try{if(order)ffConfirmOrder(e.source,s,row);else ffConfirmWorkshop(e.source,s,row);ffCell(s,row,c.error,'');}catch(err){ffCell(s,row,c.error,err.message);ffCell(s,row,c.status,e.oldValue||'New');}}
    if(e.value==='Complete'&&s.getRange(row,c.id).getValue()&&!s.getRange(row,c.completed).getValue())ffCell(s,row,c.completed,new Date());
  }finally{lock.releaseLock();}
}
function installGbiTestTriggers(){
  ffSheet();let existing=ScriptApp.getProjectTriggers().map(t=>t.getHandlerFunction());
  if(!existing.includes('runGbiTestIntake'))ScriptApp.newTrigger('runGbiTestIntake').timeBased().everyMinutes(5).create();
  if(!existing.includes('onGbiTestEdit'))ScriptApp.newTrigger('onGbiTestEdit').forSpreadsheet(ffConfig().id).onEdit().create();
  console.log('GBI ONLY: intake every five minutes and tracker status edits.');
}
function stopGbiTestTriggers(){ScriptApp.getProjectTriggers().filter(t=>['runGbiTestIntake','onGbiTestEdit'].includes(t.getHandlerFunction())).forEach(t=>ScriptApp.deleteTrigger(t));}
