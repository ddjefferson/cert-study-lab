/* Gap Lab: practice labs on invented data. No backend; progress saved in this browser only. */
(function(){
'use strict';
var KEY='amlgap.v1';
var S;try{S=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){S={}}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
S.done=S.done||{};S.notes=S.notes||{};

function h(tag,attrs){
  var el=document.createElement(tag);
  if(attrs)for(var k in attrs){var v=attrs[k];if(v==null||v===false)continue;
    if(k==='text')el.textContent=v;
    else if(k.slice(0,2)==='on')el.addEventListener(k.slice(2),v);
    else if(k==='checked'||k==='disabled'||k==='value')el[k]=v;
    else el.setAttribute(k,v===true?'':v);}
  for(var i=2;i<arguments.length;i++)add(el,arguments[i]);
  return el;
}
function add(el,c){
  if(c==null||c===false)return;
  if(Array.isArray(c)){c.forEach(function(x){add(el,x)});return}
  el.appendChild(typeof c==='string'?document.createTextNode(c):c);
}
function money(n){return '$'+n.toLocaleString('en-US')}

/* ---------- Lab data (all invented) ---------- */
var LABS=[
 {id:'alert',t:'Lab 1: Transaction alert review',skill:'Reviewing alerts from a monitoring system',mins:25},
 {id:'kyc',t:'Lab 2: KYC onboarding file review',skill:'Customer due diligence and onboarding files',mins:20},
 {id:'sanc',t:'Lab 3: Sanctions potential-match decisions',skill:'Screening and resolving name hits',mins:20},
 {id:'case',t:'Lab 4: Case notes that hold up',skill:'Documentation and narrative writing',mins:30},
 {id:'excel',t:'Lab 5: Excel on a transaction file',skill:'Sorting, filtering, pivoting and counting data',mins:30},
 {id:'story',t:'Lab 6: Interview story builder',skill:'Talking about practice honestly',mins:20}
];

var TXNS=[
 ['03/01','Cash deposit',9500,'',true,'Just under the $10,000 cash-reporting threshold. One deposit alone is not proof of anything, but see the pattern.'],
 ['03/02','Cash deposit',9400,'',true,'Second deposit just under the threshold the next day.'],
 ['03/03','Cash deposit',9600,'',true,'Third in a row just under the threshold. Repeated amounts just below a reporting line is a classic structuring pattern.'],
 ['03/04','Card settlement',2310,'Payment processor',false,'Normal for a bakery. Matches the business type.'],
 ['03/05','Incoming wire',47900,'Pinecrest Holdings',true,'Large wire from an unrelated company. A bakery would not normally receive this.'],
 ['03/06','Outgoing wire',48000,'Lumen Trade FZE (overseas, new payee)',true,'Almost the same amount leaves one day later to a new overseas payee. Money moving in and straight out with no business reason is a layering flag.'],
 ['03/07','Supplier ACH',1850,'Mill & Grain Supply',false,'Flour supplier. Fits the business.'],
 ['03/08','Payroll',4200,'Payroll processor',false,'Regular payroll. Fits the business.'],
 ['03/09','Cash deposit',9700,'',true,'Fourth deposit just under the threshold within nine days.'],
 ['03/10','Utilities',640,'Electric company',false,'Normal operating expense.']
];

var KYC=[
 ['Owners listed total only 85% (Maria Ortega 60%, Tom Baines 25%)',true,'Ownership does not add up. Ask who holds the missing 15%. Beneficial ownership must be identified and verified.'],
 ['Business address is a mail-drop box, not a physical location',true,'A mailbox address makes it hard to confirm where the business operates. Ask for a physical address and proof.'],
 ['Owner photo ID expired eight months ago',true,'Expired ID is not acceptable verification. Request a current document.'],
 ['Expected activity on the form: $20,000 a month. Owner says in the notes: wires of about $400,000 a month to six countries',true,'The stated purpose and the real expected activity do not match. This is a risk rating issue and needs review.'],
 ['Company registered last week, but the form says "ten years in business"',true,'A direct contradiction. Ask for an explanation and documents.'],
 ['Tax ID format is valid and matches the registration document',false,'Consistent. Not an issue on its own.'],
 ['Phone number answers and matches the business name',false,'Consistent. Not an issue on its own.']
];

var SANC=[
 {n:'Hit A',cust:'Ivan Petrovsky, born 1979-04-11, lives in Columbus, Ohio, US passport',list:'Ivan Petrovski, born 1962-07-30, last known address Moscow, Russian passport',a:'fp',why:'Spelling is close, but birth year, country and passport differ. This is a false positive. Document the identifiers you compared and why they differ, then clear it.'},
 {n:'Hit B',cust:'Hassan Al-Rami, born 1985-02-02, Passport P-4471 (invented)',list:'Hassan Al-Rami, born 1985-02-02, Passport P-4471 (invented)',a:'tm',why:'Name, birth date and passport number all match. Treat as a true match: stop the transaction or relationship as your procedure says and escalate immediately. Do not clear it yourself.'},
 {n:'Hit C',cust:'Global Sea Freight Ltd, a shipping agent, no owner details on file',list:'Global Sea Freight Co., shipping company, address in a port city',a:'more',why:'The names are similar and the business type matches, but you cannot tell without more facts. Request owner and address details, hold the item and escalate per procedure. Do not clear it on a guess.'}
];

/* ---------- Synthetic CSV for the Excel lab ---------- */
function makeRows(){
  var seed=1234;function rnd(){seed=(seed*1103515245+12345)%2147483648;return seed/2147483648}
  var names=['Alder Supply','Birch Dental','Cedar Cafe','Dunmore Tools','Elm Florist','Fernhill Gym'];
  var types=['Cash deposit','Wire in','Wire out','Card settlement'];
  var ctry=['US','US','US','MX','CA','AE','GB'];
  var rows=[];
  for(var i=0;i<40;i++){
    var type=types[Math.floor(rnd()*types.length)];
    var amt=Math.round((500+rnd()*14000)/10)*10;
    if(type==='Cash deposit'&&i%5===0)amt=9300+(i%4)*100;
    rows.push({id:'T'+(1000+i),date:'2027-03-'+('0'+(1+(i%28))).slice(-2),cust:names[Math.floor(rnd()*names.length)],type:type,amt:amt,country:ctry[Math.floor(rnd()*ctry.length)]});
  }
  return rows;
}
var ROWS=makeRows();
function csv(){
  return 'txn_id,date,customer,type,amount,country\n'+ROWS.map(function(r){return [r.id,r.date,r.cust,r.type,r.amt,r.country].join(',')}).join('\n')+'\n';
}
function excelAnswers(){
  var cashTotal=0,near=0,byC={};
  ROWS.forEach(function(r){
    if(r.type==='Cash deposit'){cashTotal+=r.amt;if(r.amt>=9000&&r.amt<10000)near++}
    byC[r.country]=(byC[r.country]||0)+r.amt;
  });
  var top=Object.keys(byC).sort(function(a,b){return byC[b]-byC[a]})[0];
  var foreign=0;ROWS.forEach(function(r){if(r.country!=='US')foreign++});
  return {cashTotal:cashTotal,near:near,top:top,topAmt:byC[top],foreign:foreign};
}

/* ---------- Router ---------- */
var app=document.getElementById('app'),nav=document.getElementById('nav');
function route(){return (location.hash||'#').slice(1)||'home'}
function drawNav(){
  nav.textContent='';var r=route();
  var items=[['home','Home']].concat(LABS.map(function(l,i){return [l.id,'Lab '+(i+1)]}));
  items.forEach(function(it){var a=h('a',{href:'#'+(it[0]==='home'?'':it[0]),text:it[1]});if(r===it[0])a.setAttribute('aria-current','page');nav.appendChild(a)});
  nav.appendChild(h('a',{href:'analyst.html',text:'Analyst track'}));
  nav.appendChild(h('a',{href:'index.html',text:'Prep Lab'}));
}
function markDone(id){S.done[id]=true;save()}
function head(l,intro){
  return [h('h1',{text:l.t}),h('p',{class:'lead',text:intro}),
    h('p',{class:'muted',text:'About '+l.mins+' minutes. Skill practiced: '+l.skill+'. All people, companies and numbers here are invented.'})];
}
function example(text){return h('div',{class:'tip'},h('b',{text:'EXAMPLE: '}),text)}
function backBtn(){return h('p',null,h('a',{class:'btn',href:'#',text:'Back to Gap Lab home'}))}

function home(){
  var n=Object.keys(S.done).length;
  var out=[h('h1',{text:'Gap Lab'}),
   h('p',{class:'lead',text:'Job postings often list experience you have not had yet. These labs give you honest practice on invented data so you can describe what you did, what you learned and what you would do next, without pretending to have had the job.'}),
   h('div',{class:'card'},h('div',{class:'stat',text:n+' of '+LABS.length+' labs finished'}),h('div',{class:'bar'},h('i',{style:'width:'+Math.round(n/LABS.length*100)+'%'}))),
   h('div',{class:'expl'},h('b',{text:'The honest rule. '}),'In an interview say "in my practice labs" or "on a practice case", never "at work". Hiring managers respect a candidate who practiced on purpose and can explain the reasoning. They do not respect a stretched story.')];
  var g=h('div',{class:'grid g2'});
  LABS.forEach(function(l){
    g.appendChild(h('a',{class:'card',href:'#'+l.id,style:'text-decoration:none;color:inherit'},
      h('b',{text:l.t}),h('div',{class:'muted',text:l.skill}),
      h('div',null,h('span',{class:'pill '+(S.done[l.id]?'ok':''),text:S.done[l.id]?'Finished':l.mins+' min'}))));
  });
  out.push(g);
  out.push(h('h2',{text:'Which job requirement does each lab cover?'}));
  out.push(h('table',{class:'t'},
    h('thead',null,h('tr',null,h('th',{text:'The posting says'}),h('th',{text:'Practice here'}))),
    h('tbody',null,
      row('Review alerts from a transaction monitoring system','Lab 1'),
      row('Perform KYC / CDD reviews and onboarding','Lab 2'),
      row('Sanctions and watchlist screening','Lab 3'),
      row('Document investigations, write clear narratives','Lab 4 and the SAR Workshop in the Analyst track'),
      row('Proficient in Excel / data analysis','Lab 5'),
      row('Tell me about a time when...','Lab 6'))));
  return out;
  function row(a,b){return h('tr',null,h('td',{text:a}),h('td',{text:b}))}
}

/* Lab 1 */
function labAlert(){
  var l=LABS[0],picks={};
  var out=head(l,'You are a first-line analyst. The system raised an alert on one customer. Read the activity, then tick every line you would call suspicious and explain why.');
  out.push(h('div',{class:'card'},
    h('p',null,h('b',{text:'Customer: '}),'Harbor Lane Bakery LLC (invented). Declared business: a small neighborhood bakery. Expected activity when the account was opened: about $18,000 a month, mostly card sales and small cash deposits, with payroll and supplier payments going out.')));
  out.push(h('h2',{text:'Activity, March 1 to 10'}));
  var box=h('div');
  TXNS.forEach(function(t,i){
    var lab=h('label',{class:'chk'},h('input',{type:'checkbox',onchange:function(e){picks[i]=e.target.checked}}),
      h('span',null,h('b',{text:t[0]+'  '+t[1]+'  '+money(t[2])}),t[3]?'  ('+t[3]+')':''));
    lab.id='tx'+i;box.appendChild(lab);
  });
  out.push(box);
  var res=h('div');
  out.push(h('div',{class:'row'},h('button',{class:'btn primary',text:'Check my picks',onclick:function(){
    var ok=0,total=TXNS.length;res.textContent='';
    TXNS.forEach(function(t,i){
      var el=document.getElementById('tx'+i);el.classList.remove('right','wrong');
      var chose=!!picks[i];if(chose===t[4]){ok++;if(t[4])el.classList.add('right')}else el.classList.add('wrong');
      res.appendChild(h('div',{class:'expl'},h('b',{text:t[0]+' '+t[1]+': '+(t[4]?'Flag. ':'Fine. ')}),t[5]));
    });
    res.insertBefore(h('p',{class:'lead',text:'You matched '+ok+' of '+total+' lines.'}),res.firstChild);
    markDone('alert');
  }})));
  out.push(res);
  out.push(h('h2',{text:'Now write your alert note'}));
  out.push(h('p',{text:'In 4 to 6 sentences, say what you saw, why it does not fit the customer, and what you recommend. Your text is saved in this browser only.'}));
  out.push(noteArea('alertnote','Write your note here'));
  out.push(example('"Four cash deposits of $9,400 to $9,700 on March 1, 2, 3 and 9 total $38,200, each just under $10,000, which is a possible structuring pattern. On March 5 the account received a $47,900 wire from an unrelated company, and on March 6 sent $48,000 to a new overseas payee. Neither fits a neighborhood bakery. The funds moved out almost as fast as they came in with no business reason shown. I recommend escalating for a full case review and requesting invoices or a contract supporting the wires."'));
  out.push(h('div',{class:'expl'},h('b',{text:'What to say in an interview: '}),'"In my practice labs I reviewed alerts on invented accounts. I look first at whether the activity fits what the customer told the bank, then at patterns like repeated amounts just under a reporting line or money that comes in and goes straight out. I write up the facts and recommend escalation instead of guessing at a conclusion."'));
  out.push(backBtn());
  return out;
}

/* Lab 2 */
function labKyc(){
  var l=LABS[1],picks={};
  var out=head(l,'A new business applied for an account. Tick every item that is a problem a reviewer should raise before the account is approved.');
  out.push(h('p',{class:'muted',text:'Customer: Delta Ridge Imports LLC (invented). KYC means "know your customer"; CDD means "customer due diligence".'}));
  var box=h('div');
  KYC.forEach(function(k,i){
    var lab=h('label',{class:'chk'},h('input',{type:'checkbox',onchange:function(e){picks[i]=e.target.checked}}),h('span',{text:k[0]}));
    lab.id='ky'+i;box.appendChild(lab);
  });
  out.push(box);
  var res=h('div');
  out.push(h('button',{class:'btn primary',text:'Check my picks',onclick:function(){
    res.textContent='';var ok=0;
    KYC.forEach(function(k,i){
      var el=document.getElementById('ky'+i);el.classList.remove('right','wrong');
      var chose=!!picks[i];if(chose===k[1]){ok++;if(k[1])el.classList.add('right')}else el.classList.add('wrong');
      res.appendChild(h('div',{class:'expl'},h('b',{text:(k[1]?'Issue. ':'Not an issue. ')}),k[2]));
    });
    res.insertBefore(h('p',{class:'lead',text:'You matched '+ok+' of '+KYC.length+'.'}),res.firstChild);
    markDone('kyc');
  }}));
  out.push(res);
  out.push(h('h2',{text:'Decide'}));
  out.push(h('p',{text:'Choose a recommendation and write two sentences explaining it.'}));
  out.push(noteArea('kycnote','Write your recommendation here'));
  out.push(example('"I recommend not approving the account yet and rating it high risk. Ownership is documented for only 85%, the address is a mailbox, the ID is expired, and the expected activity on the form does not match what the owner described. I would request the missing owner details, a physical address, a current ID and an explanation of the expected wires before deciding again."'));
  out.push(h('div',{class:'expl'},h('b',{text:'What to say in an interview: '}),'"In practice files I checked whether the documents agreed with each other, whether ownership was fully identified, and whether the expected activity made sense for the business. When something did not add up I listed exactly what I needed from the customer instead of approving with a note."'));
  out.push(backBtn());
  return out;
}

/* Lab 3 */
function labSanc(){
  var l=LABS[2];
  var out=head(l,'A screening system matched your customers to a sanctions list. For each hit, compare the identifiers and choose: false positive, true match, or need more information.');
  out.push(h('div',{class:'expl'},h('b',{text:'Reminder. '}),'A name alone is never enough to clear a hit or to confirm one. Compare birth date, country, ID numbers, addresses and, for companies, owners. Follow your procedure and escalate whenever you are not sure.'));
  SANC.forEach(function(s){
    var fb=h('div'),btns=[];
    var opts=[['fp','False positive'],['tm','True match'],['more','Need more information']];
    var card=h('div',{class:'card',style:'margin-bottom:12px'},
      h('h3',{text:s.n}),h('p',null,h('b',{text:'Our customer: '}),s.cust),h('p',null,h('b',{text:'List entry: '}),s.list));
    var row=h('div',{class:'row'});
    opts.forEach(function(o){
      var b=h('button',{class:'btn',text:o[1],onclick:function(){
        btns.forEach(function(x){x.disabled=true});
        b.classList.add(o[0]===s.a?'ok':'bad');
        fb.textContent='';fb.appendChild(h('div',{class:'expl'},h('b',{text:(o[0]===s.a?'Correct. ':'Not quite. ')}),s.why));
        S.notes['sanc_'+s.n]=o[0]===s.a;save();
        if(SANC.every(function(x){return S.notes['sanc_'+x.n]!==undefined}))markDone('sanc');
      }});
      btns.push(b);row.appendChild(b);
    });
    card.appendChild(row);card.appendChild(fb);out.push(card);
  });
  out.push(example('"Hit A cleared as a false positive. Customer born 1979 in the US with a US passport; list entry born 1962 with a Russian passport. Only the name is close. Compared: date of birth, country, ID. Documented and closed."'));
  out.push(h('div',{class:'expl'},h('b',{text:'What to say in an interview: '}),'"I practiced resolving screening hits by comparing identifiers, not names. I clear a hit only when the evidence clearly differs and I write down what I compared, and I escalate when I am unsure."'));
  out.push(backBtn());
  return out;
}

/* Lab 4 */
function labCase(){
  var l=LABS[3];
  var out=head(l,'Good case notes let a stranger understand what happened without asking you. Write a short case summary using the structure below.');
  out.push(h('div',{class:'card'},h('b',{text:'Use the Harbor Lane Bakery activity from Lab 1.'}),
    h('ul',null,h('li',{text:'Who: the customer and anyone involved'}),h('li',{text:'What: the activity, with amounts and dates'}),h('li',{text:'When and where: the period and the accounts or countries'}),
      h('li',{text:'Why it is unusual: compared with what the customer told us'}),h('li',{text:'What you did or checked'}),h('li',{text:'What you recommend and why'}))));
  var ck=['Facts only, no opinions presented as facts','Amounts and dates included','Explains why it is unusual for this customer','Does not accuse anyone of a crime','Clear recommendation','A stranger could follow it'];
  out.push(noteArea('casenote','Write your case summary here',8));
  out.push(h('h3',{text:'Self-check'}));
  ck.forEach(function(c,i){out.push(h('label',{class:'chk'},h('input',{type:'checkbox',checked:!!S.notes['ck'+i],onchange:function(e){S.notes['ck'+i]=e.target.checked;save();if(ck.every(function(_,j){return S.notes['ck'+j]}))markDone('case')}}),h('span',{text:c})))});
  out.push(example('"Harbor Lane Bakery LLC, a small bakery with expected monthly activity of about $18,000, had four cash deposits between $9,400 and $9,700 from March 1 to 9, totaling $38,200, and received a $47,900 wire from Pinecrest Holdings on March 5 that was followed by a $48,000 wire to Lumen Trade FZE, a new overseas payee, on March 6. This activity is unusual because the customer is a neighborhood bakery and the wires have no visible link to baking. I reviewed the account history and found no earlier wires of this size. I recommend escalation for full review and a request for documents supporting the wires."'));
  out.push(h('div',{class:'expl'},h('b',{text:'Tip. '}),'Practice more on the SAR Workshop in the Analyst track. It walks through the who, what, when, where and why structure used in official narrative guidance.'));
  out.push(backBtn());
  return out;
}

/* Lab 5 */
function labExcel(){
  var l=LABS[4];
  var out=head(l,'Download a practice spreadsheet of 40 invented transactions and answer three questions with Excel. Then compare with the answers.');
  out.push(h('div',{class:'card'},h('p',{class:'lead',text:'Step by step, if you have never done this:'}),
    h('ol',null,
     h('li',{text:'Click "Download practice file" below. It saves transactions.csv to your Downloads folder.'}),
     h('li',{text:'Open Microsoft Excel. Choose File, Open, and pick transactions.csv. You should see six columns: txn_id, date, customer, type, amount and country, and 40 rows.'}),
     h('li',{text:'Click any cell in the data, then choose Insert, then Table, and click OK. Tables let you sort and filter with the arrows in each header.'}),
     h('li',{text:'Question 1: What is the total of all "Cash deposit" amounts? Click the filter arrow on "type", tick only Cash deposit, then select the amount cells and read the Sum in the bottom bar. Or type =SUMIF(D:D,"Cash deposit",E:E) in an empty cell (column D is type, column E is amount).'}),
     h('li',{text:'Question 2: How many cash deposits are from $9,000 up to but not including $10,000? Try =COUNTIFS(D:D,"Cash deposit",E:E,">=9000",E:E,"<10000").'}),
     h('li',{text:'Question 3: Which country has the highest total amount? Choose Insert, then PivotTable, put country in Rows and amount in Values (Sum), then sort largest to smallest.'})),
    h('button',{class:'btn primary',text:'Download practice file',onclick:function(){
      var b=new Blob([csv()],{type:'text/csv'}),a=document.createElement('a');
      a.href=URL.createObjectURL(b);a.download='transactions.csv';document.body.appendChild(a);a.click();a.remove();
      setTimeout(function(){URL.revokeObjectURL(a.href)},2000);
    }})));
  var ans=excelAnswers(),shown=h('div');
  out.push(h('div',{class:'row',style:'margin-top:12px'},h('button',{class:'btn',text:'Show the answers',onclick:function(){
    shown.textContent='';
    shown.appendChild(h('div',{class:'expl'},h('p',null,h('b',{text:'Q1 cash deposits total: '}),money(ans.cashTotal)),
      h('p',null,h('b',{text:'Q2 cash deposits from $9,000 to $9,999: '}),String(ans.near)),
      h('p',null,h('b',{text:'Q3 country with the highest total: '}),ans.top+' ('+money(ans.topAmt)+')'),
      h('p',{class:'muted',text:'Bonus: '+ans.foreign+' of the 40 rows have a country other than US. Try COUNTIF(F:F,"<>US") and subtract 1 for the header.'})));
    markDone('excel');
  }})));
  out.push(shown);
  out.push(h('h2',{text:'Write what you found'}));
  out.push(noteArea('excelnote','One or two sentences on what stood out',4));
  out.push(example('"In the practice file, several cash deposits fell just under $10,000, so I counted them with COUNTIFS and then built a pivot table by country to see where the money came from. Nothing here proves wrongdoing, but the cluster of near-threshold deposits is worth a closer look."'));
  out.push(backBtn());
  return out;
}

/* Lab 6 */
var STEMS=[
 ['situation','The practice situation','I worked a practice case on an invented customer: '],
 ['task','What I had to figure out','My job was to decide whether '],
 ['action','What I did','I compared the activity with the customer profile, noticed '],
 ['result','What I concluded','I recommended '],
 ['learned','What I learned or would do next','Next time I would ']
];
function labStory(){
  var l=LABS[5];
  var out=head(l,'Fill in each box in plain words. The builder joins them into an answer you can say out loud. It always labels the experience as practice.');
  out.push(h('div',{class:'expl'},h('b',{text:'Guard rail. '}),'Do not describe practice as paid work. Say "practice case" or "my training lab". You can still show real skill: how you think, what you check, and how you write.'));
  var preview=h('div',{class:'card'});
  function render(){
    var parts=STEMS.map(function(s){return (S.notes['st_'+s[0]]||'').trim()}).filter(Boolean);
    preview.textContent='';
    preview.appendChild(h('b',{text:'Your answer so far'}));
    preview.appendChild(h('p',{text:parts.length?'In my AML practice labs, '+parts.join(' '):'Fill in the boxes above to see your answer.'}));
  }
  STEMS.forEach(function(s){
    out.push(h('label',{for:'st_'+s[0]},h('b',{text:s[1]})));
    out.push(h('p',{class:'muted',text:'Starts like: "'+s[2]+'..."'}));
    var ta=h('textarea',{id:'st_'+s[0],rows:'3',style:'width:100%;font:inherit;padding:10px;border:1px solid var(--line);border-radius:10px;background:var(--surface);color:var(--ink);margin-bottom:10px',
      oninput:function(e){S.notes['st_'+s[0]]=e.target.value;save();render()}});
    ta.value=S.notes['st_'+s[0]]||'';out.push(ta);
  });
  out.push(preview);render();
  out.push(h('div',{class:'row',style:'margin-top:10px'},
    h('button',{class:'btn primary',text:'Copy my answer',onclick:function(){
      var t=preview.querySelector('p').textContent;try{navigator.clipboard.writeText(t)}catch(e){}markDone('story');
    }}),
    h('button',{class:'btn',text:'Mark finished',onclick:function(){markDone('story');location.hash='#'}})));
  out.push(example('Situation: "I worked a practice case on an invented bakery whose account showed repeated cash deposits just under $10,000 and a large wire in and out." Task: "My job was to decide whether the activity fit the business." Action: "I compared it with the expected activity on file, noticed the pattern and the quick in-and-out wire, and wrote up the facts." Result: "I recommended escalation and asked for supporting invoices." Learned: "Next time I would also check the payee against the screening list before writing my recommendation."'));
  out.push(backBtn());
  return out;
}

function noteArea(key,ph,rows){
  var ta=h('textarea',{rows:String(rows||5),placeholder:ph,'aria-label':ph,style:'width:100%;font:inherit;padding:10px;border:1px solid var(--line);border-radius:10px;background:var(--surface);color:var(--ink);margin:6px 0 10px',
    oninput:function(e){S.notes[key]=e.target.value;save()}});
  ta.value=S.notes[key]||'';
  return ta;
}

function render(){
  drawNav();app.textContent='';
  var r=route(),fn={home:home,alert:labAlert,kyc:labKyc,sanc:labSanc,'case':labCase,excel:labExcel,story:labStory}[r]||home;
  add(app,fn());window.scrollTo(0,0);
}
window.addEventListener('hashchange',render);render();
window.__gap={ans:excelAnswers,rows:ROWS};
})();
