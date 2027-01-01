(function(){
'use strict';
var SC=window.ANALYST_SCENARIOS,C=window.ANALYST_CONTENT,DOM=C.DOMAINS;
var KEY='amlanalyst.v1';
var app=document.getElementById('app');
var SCI={};SC.forEach(function(s,i){SCI[s.id]=s;s.n=i+1;});

// ---------- state ----------
function blank(){return {sc:{},sar:{},plan:{},iv:{},gap:{}};}
function load(){try{var s=JSON.parse(localStorage.getItem(KEY));if(s&&s.sc)return s;}catch(e){}return blank();}
var state=load();
function save(){try{localStorage.setItem(KEY,JSON.stringify(state));}catch(e){}}

// ---------- tiny DOM helper (text only, never innerHTML) ----------
function h(tag,attrs){
  var el=document.createElement(tag);
  if(attrs)for(var k in attrs){var v=attrs[k];if(v==null||v===false)continue;
    if(k==='text')el.textContent=v;
    else if(k.slice(0,2)==='on')el.addEventListener(k.slice(2),v);
    else if(k==='checked'||k==='disabled'||k==='selected'||k==='value')el[k]=v;
    else el.setAttribute(k,v===true?'':v);}
  for(var i=2;i<arguments.length;i++)add(el,arguments[i]);
  return el;
}
function add(el,c){
  if(c==null||c===false)return;
  if(Array.isArray(c)){c.forEach(function(x){add(el,x);});return;}
  el.appendChild(typeof c==='object'?c:document.createTextNode(String(c)));
}
function mount(){app.textContent='';for(var i=0;i<arguments.length;i++)add(app,arguments[i]);window.scrollTo(0,0);}
function pct(a,b){return b?Math.round(100*a/b):0;}
function download(name,text,type){
  var b=new Blob([text],{type:type||'text/plain'});
  var a=h('a',{href:URL.createObjectURL(b),download:name});
  document.body.appendChild(a);a.click();a.remove();
}

// ---------- nav ----------
var ROUTES=[['home','Home'],['sim','Scenarios'],['sar','SAR workshop'],['domains','Exam domains'],['redflags','Red flags'],['glossary','Glossary'],['interview','Interview'],['bridge','Skills bridge'],['plan','Study plan'],['gap','Readiness'],['portfolio','Portfolio']];
function drawNav(cur){
  var nav=document.getElementById('nav');nav.textContent='';
  ROUTES.forEach(function(r){nav.appendChild(h('a',{href:'#/'+r[0],text:r[1],'aria-current':cur===r[0]?'page':null}));});
  nav.appendChild(h('a',{href:'index.html',text:'Prep Lab'}));
}

// ---------- progress helpers ----------
function done(id){var r=state.sc[id];return !!(r&&r.done);}
function doneCount(){return SC.filter(function(s){return done(s.id);}).length;}
function domStats(){
  var o={};Object.keys(DOM).forEach(function(k){o[k]={n:0,d:0};});
  SC.forEach(function(s){o[s.d].n++;if(done(s.id))o[s.d].d++;});return o;
}
function planKeys(){var k=['w:'+0];C.PLAN.warm.tasks.forEach(function(_,i){k.push('warm'+i);});C.PLAN.weeks.forEach(function(_,i){k.push('wk'+i);});return k.filter(function(x){return x!=='w:0';});}
function planDone(){return planKeys().filter(function(k){return state.plan[k];}).length;}
function currentWeek(){
  var now=new Date();var t=now.getFullYear()+'-'+String(now.getMonth()+1).padStart(2,'0')+'-'+String(now.getDate()).padStart(2,'0');
  var idx=-1;C.PLAN.weeks.forEach(function(w,i){if(t>=w[0])idx=i;});return idx;
}
function fmtDate(iso){var p=iso.split('-');var d=new Date(+p[0],+p[1]-1,+p[2]);return d.toLocaleDateString(undefined,{month:'short',day:'numeric'});}

// ---------- views ----------
function viewHome(){
  var dc=doneCount(),ds=domStats(),sarDone=C.SARCASES.filter(function(c){var r=state.sar[c.id];return r&&r.text&&r.text.trim().length>40;}).length;
  var cw=currentWeek();
  mount(
    h('h1',{text:'AML Analyst track'}),
    h('p',{class:'lead',text:'Practice the work of an entry-level AML analyst on invented cases: spot red flags, make a decision, write a SAR narrative, and build a portfolio you can show employers. Everything is synthetic. Progress saves in this browser only.'}),
    h('div',{class:'grid g3',style:'margin:16px 0'},
      stat('Scenarios completed',dc+' / '+SC.length,pct(dc,SC.length)),
      stat('SAR drafts written',sarDone+' / '+C.SARCASES.length,pct(sarDone,C.SARCASES.length)),
      stat('Study plan tasks',planDone()+' / '+planKeys().length,pct(planDone(),planKeys().length))),
    h('h2',{text:'Coverage by CAMS exam domain'}),
    h('div',{class:'card'},Object.keys(DOM).map(function(k){
      return h('div',{style:'margin-bottom:10px'},h('div',{class:'row',style:'justify-content:space-between'},h('b',{text:'Domain '+k+': '+DOM[k].t}),h('span',{class:'muted',text:'exam weight '+DOM[k].w+'% · '+ds[k].d+' of '+ds[k].n+' scenarios'})),h('div',{class:'bar'},h('i',{style:'width:'+pct(ds[k].d,ds[k].n)+'%'})));})),
    h('p',{class:'muted',text:'Domain names and weights are from the ACAMS CAMS Candidate Handbook (checked 2027-01-01). Confirm against the current handbook before you rely on them.'}),
    h('h2',{text:cw>=0?'This week: '+C.PLAN.weeks[cw][1]:'Right now: light start until the 12-week plan begins on Jan 11'}),
    h('div',{class:'card'},h('p',{text:cw>=0?C.PLAN.weeks[cw][2]:C.PLAN.warm.note}),h('a',{class:'btn primary',href:'#/plan',text:'Open the study plan'})),
    h('h2',{text:'Start here'}),
    h('div',{class:'grid g2'},
      lc('#/sim','1. Work a scenario',SC.length+' invented cases. Pick the red flags, choose the next step, read why.'),
      lc('#/sar','2. Write a SAR narrative','Four case files, a who-what-when-where-why-how guide and a checklist.'),
      lc('#/interview','3. Practice interview answers','16 questions with EXAMPLE answers built from your background. Edit them to be true for you.'),
      lc('#/portfolio','4. Export your portfolio','Download your completed work as a Markdown file or print it.')),
    h('h2',{text:'Important'}),
    h('p',{text:'This is an unofficial study aid, not affiliated with ACAMS. The cases are original and invented and are not real exam content. Rules, thresholds and deadlines change, so confirm them in official sources (FinCEN, the FFIEC BSA/AML Manual, ACAMS) before you rely on anything here.'})
  );
  function stat(l,v,p){return h('div',{class:'card'},h('div',{class:'muted',text:l}),h('div',{class:'stat',text:v}),h('div',{class:'bar'},h('i',{style:'width:'+p+'%'})));}
  function lc(href,t,d){return h('a',{href:href,class:'card',style:'text-decoration:none;color:inherit;display:block'},h('b',{text:t}),h('div',{class:'muted',text:d}));}
}

var domFilter='all';
function viewSim(){
  var list=SC.filter(function(s){return domFilter==='all'||s.d===domFilter;});
  var sel=h('select',{'aria-label':'Filter by domain',onchange:function(){domFilter=sel.value;viewSim();}},
    h('option',{value:'all',text:'All domains',selected:domFilter==='all'}),
    Object.keys(DOM).map(function(k){return h('option',{value:k,text:'Domain '+k+': '+DOM[k].t,selected:domFilter===k});}));
  mount(h('h1',{text:'Scenarios'}),
    h('p',{class:'lead',text:'Each case is invented. Select the red flags, then choose the best next step. Every scenario is tied to a CAMS exam domain.'}),
    h('div',{class:'row',style:'margin:12px 0'},sel,h('span',{class:'muted',text:doneCount()+' of '+SC.length+' completed'})),
    h('div',{class:'grid g2'},list.map(function(s){
      var r=state.sc[s.id];
      return h('a',{href:'#/sc/'+s.id,class:'card',style:'text-decoration:none;color:inherit;display:block'},
        h('div',{class:'row'},h('span',{class:'pill',text:'Domain '+s.d}),r&&r.done?h('span',{class:'pill '+(r.dec===s.a?'ok':'warn'),text:'Done · flags '+r.score+'%'}):h('span',{class:'pill warn',text:'Not done'})),
        h('b',{style:'display:block;margin-top:6px',text:s.n+'. '+s.t}),
        h('div',{class:'muted',text:s.setup.slice(0,110)+'...'}));})));
}

function viewScenario(id){
  var s=SCI[id];if(!s){location.hash='#/sim';return;}
  var rec=state.sc[id]||(state.sc[id]={flags:[],dec:null,score:0,notes:'',done:false});
  var submitted=rec.done;
  var picks=rec.flags.slice();
  var boxes=s.f.map(function(it,i){
    var right=it[1]===1,sel=picks.indexOf(i)>=0;
    var cls='chk'+(submitted?((right&&sel)||(!right&&!sel)?' right':' wrong'):'');
    var cb=h('input',{type:'checkbox',checked:sel,disabled:submitted,onchange:function(){var p=picks.indexOf(i);if(cb.checked&&p<0)picks.push(i);else if(!cb.checked&&p>=0)picks.splice(p,1);rec.flags=picks.slice();save();}});
    return h('label',{class:cls},cb,h('span',null,it[0],submitted?h('div',{class:'muted',style:'margin-top:4px',text:(right?'Red flag. ':'Not a red flag. ')+it[2]}):null));
  });
  var decBtns=s.o.map(function(t,i){
    var cls='choice';if(submitted){if(i===s.a)cls+=' right';else if(i===rec.dec)cls+=' wrong';}else if(rec.dec===i)cls+=' sel';
    return h('button',{class:cls,disabled:submitted,onclick:function(){rec.dec=i;save();viewScenario(id);}},h('span',{class:'k',text:'ABCD'[i]}),h('span',{text:t}));
  });
  var notes=h('textarea',{rows:'3',placeholder:'Your notes: what would you write in the case file? (optional, saved for your portfolio)',style:'width:100%;font:inherit;padding:10px;border:1px solid var(--line);border-radius:10px;background:var(--surface);color:var(--ink)'});
  notes.value=rec.notes||'';
  notes.addEventListener('input',function(){rec.notes=notes.value;save();});
  var idx=SC.indexOf(s),next=SC[idx+1];
  mount(
    h('div',{class:'row'},h('a',{href:'#/sim',text:'← All scenarios'}),h('span',{class:'pill',text:'Domain '+s.d+': '+DOM[s.d].t}),h('a',{class:'pill',href:'index.html#/guide/'+s.s,text:'Prep Lab section '+s.s.slice(1)})),
    h('h1',{text:s.n+'. '+s.t}),
    h('div',{class:'card'},h('p',{text:s.setup})),
    h('h2',{text:'Step 1: select every red flag'}),boxes,
    h('h2',{text:'Step 2: '+s.q}),decBtns,
    !submitted?h('button',{class:'btn primary',text:'Check my answers',onclick:function(){
      if(rec.dec==null){alert('Choose a next step first.');return;}
      var tp=0,fp=0,tot=0;s.f.forEach(function(it,i){var sel=picks.indexOf(i)>=0;if(it[1]===1){tot++;if(sel)tp++;}else if(sel)fp++;});
      rec.flags=picks;rec.score=tot?Math.max(0,Math.round(100*(tp-fp)/tot)):0;rec.done=true;save();viewScenario(id);}}):null,
    submitted?h('div',null,
      h('div',{class:'expl'},h('b',{text:rec.dec===s.a?'Good decision. ':'Not the best choice. '}),s.w),
      h('p',{class:'muted',text:'Red-flag score: '+rec.score+'% (correct flags found minus wrong picks).'}),
      h('h2',{text:'Your notes'}),notes,
      h('div',{class:'row',style:'margin-top:14px'},
        h('button',{class:'btn small',text:'Try again',onclick:function(){state.sc[id]={flags:[],dec:null,score:0,notes:rec.notes||'',done:false};save();viewScenario(id);}}),
        next?h('a',{class:'btn primary',href:'#/sc/'+next.id,text:'Next scenario'}):h('a',{class:'btn primary',href:'#/portfolio',text:'See my portfolio'}))):null);
}

function viewSarList(){
  mount(h('h1',{text:'SAR narrative workshop'}),
    h('p',{class:'lead',text:'Writing the narrative is one of the most valuable entry-level skills. Each case below is fully invented. FinCEN\'s own guidance says a complete narrative covers who, what, when, where and why, and the FFIEC manual adds how.'}),
    h('p',{class:'muted',text:'Sources: FinCEN SAR narrative guidance and the FFIEC BSA/AML Manual, checked 2027-01-01. Read them free at fincen.gov and bsaaml.ffiec.gov.'}),
    h('div',{class:'grid g2'},C.SARCASES.map(function(c){var r=state.sar[c.id];var n=r&&r.text?r.text.trim().length:0;
      return h('a',{href:'#/sar/'+c.id,class:'card',style:'text-decoration:none;color:inherit;display:block'},h('b',{text:c.t}),h('div',{class:'muted',text:n>40?'Draft saved · '+n+' characters':'Not started'}));})));
}

function viewSar(id){
  var c=null;C.SARCASES.forEach(function(x){if(x.id===id)c=x;});if(!c){location.hash='#/sar';return;}
  var r=state.sar[id]||(state.sar[id]={text:'',guide:{},chk:{}});
  var fields=[['who','Who','Subjects, their roles and relationships'],['what','What','The suspicious activity in plain factual terms'],['when','When','Dates and the time span, in order'],['where','Where','Accounts, branches, institutions, countries'],['why','Why','Why it is suspicious compared with the expected profile'],['how','How','Instruments, channels and steps used']];
  var inputs=fields.map(function(f){
    var ta=h('textarea',{rows:'2',placeholder:f[2],style:'width:100%;font:inherit;padding:8px;border:1px solid var(--line);border-radius:10px;background:var(--surface);color:var(--ink)'});
    ta.value=r.guide[f[0]]||'';ta.addEventListener('input',function(){r.guide[f[0]]=ta.value;save();});
    return h('div',{style:'margin-bottom:10px'},h('label',{style:'font-weight:700;display:block',text:f[1]}),ta);});
  var full=h('textarea',{rows:'14',placeholder:'Write the final narrative here in clear paragraphs.',style:'width:100%;font:inherit;padding:10px;border:1px solid var(--line);border-radius:10px;background:var(--surface);color:var(--ink)'});
  full.value=r.text||'';full.addEventListener('input',function(){r.text=full.value;save();});
  var ex=h('pre',{style:'white-space:pre-wrap;font:inherit;display:none',class:'expl'});ex.textContent=C.SAREXAMPLE;
  mount(h('a',{href:'#/sar',text:'← All cases'}),h('h1',{text:c.t}),
    h('div',{class:'card'},h('b',{text:'Case file (invented)'}),h('ul',null,c.facts.map(function(f){return h('li',{text:f});}))),
    h('h2',{text:'Step 1: organize the facts'}),h('div',null,inputs),
    h('h2',{text:'Step 2: write the narrative'}),full,
    h('h2',{text:'Step 3: check it'}),
    C.SARCHECK.map(function(t,i){var cb=h('input',{type:'checkbox',checked:!!r.chk[i],onchange:function(){r.chk[i]=cb.checked;save();}});return h('label',{class:'chk'},cb,h('span',{text:t}));}),
    h('h2',{text:'Compare with an example'}),
    h('p',{class:'muted',text:'Try your own first. The example below is for the Acme case only and is clearly labeled EXAMPLE.'}),
    h('button',{class:'btn',text:'Show or hide the EXAMPLE narrative',onclick:function(){ex.style.display=ex.style.display==='none'?'block':'none';}}),ex,
    h('p',{class:'muted',style:'margin-top:14px',text:'Never include real names or real account details here. This tool is for synthetic practice only.'}));
}

function viewDomains(){
  mount(h('h1',{text:'CAMS exam domains and how this site maps to them'}),
    h('p',{class:'lead',text:'The CAMS exam has 120 multiple-choice and multiple-select questions in 3.5 hours, organized into four domains. Weights are from the ACAMS Candidate Handbook (checked 2027-01-01).'}),
    h('table',{class:'t'},h('tr',null,h('th',{text:'Domain'}),h('th',{text:'Exam weight'}),h('th',{text:'Scenarios here'})),
      Object.keys(DOM).map(function(k){var n=SC.filter(function(s){return s.d===k;}).length;return h('tr',null,h('td',{text:k+'. '+DOM[k].t}),h('td',{text:DOM[k].w+'%'}),h('td',{text:n}));})),
    h('h2',{text:'Where each Prep Lab section fits'}),
    h('p',{class:'muted',text:'This mapping is my own organization of public concepts. The ACAMS study guide is the authority on what is tested. Compare it with your official materials once you have them.'}),
    h('table',{class:'t'},h('tr',null,h('th',{text:'Prep Lab section'}),h('th',{text:'Domain'}),h('th',{text:'Why'})),
      C.MAP.map(function(m){return h('tr',null,h('td',null,h('a',{href:'index.html#/guide/'+m[0],text:m[1]})),h('td',{text:m[2]}),h('td',{text:m[3]}));})),
    h('div',{class:'tip'},h('b',{text:'Honest note: '}),'The Prep Lab was first written for the ACAMS associate certificates, so it does not cover everything in a full CAMS outline (for example, the tools and technologies domain). Use it as a foundation, and rely on the official ACAMS study guide and simulator for the exam itself.'));
}

function viewRedFlags(){
  mount(h('h1',{text:'Red-flag cheat sheet'}),
    h('p',{class:'lead',text:'A red flag is a reason to look closer, not proof of a crime. Compare each flag with what you know about the customer.'}),
    h('button',{class:'btn small noprint',text:'Print this page',onclick:function(){window.print();}}),
    h('div',{class:'grid g2',style:'margin-top:12px'},C.REDFLAGS.map(function(g){return h('div',{class:'card'},h('h3',{style:'margin-top:0',text:g[0]}),h('ul',null,g[1].map(function(t){return h('li',{text:t});})));})));
}

function viewGlossary(){
  var list=h('div');
  var q=h('input',{type:'text',placeholder:'Search terms',style:'width:100%',oninput:draw,'aria-label':'Search the glossary'});
  function draw(){
    var t=q.value.trim().toLowerCase();list.textContent='';
    var dl=h('dl',{class:'kv'});var n=0;
    C.GLOSSARY.forEach(function(g){if(t&&g[0].toLowerCase().indexOf(t)<0&&g[1].toLowerCase().indexOf(t)<0)return;n++;dl.appendChild(h('dt',{text:g[0]}));dl.appendChild(h('dd',{text:g[1]}));});
    list.appendChild(n?dl:h('p',{class:'muted',text:'No matching terms.'}));
  }
  mount(h('h1',{text:'Glossary'}),h('p',{class:'muted',text:C.GLOSSARY.length+' terms. Confirm rules and thresholds in official sources.'}),q,h('div',{style:'margin-top:12px'},list));draw();
}

function viewInterview(){
  mount(h('h1',{text:'Interview bank'}),
    h('p',{class:'lead',text:'Sixteen questions with EXAMPLE answers built from the background you have shared. They are starting points. Change every detail so it is true for you, and never claim AML experience you do not have.'}),
    C.INTERVIEW.map(function(q,i){
      var ta=h('textarea',{rows:'4',placeholder:'Write your own version here (saved in this browser).',style:'width:100%;font:inherit;padding:8px;border:1px solid var(--line);border-radius:10px;background:var(--surface);color:var(--ink)'});
      ta.value=state.iv[i]||'';ta.addEventListener('input',function(){state.iv[i]=ta.value;save();});
      var ans=h('div',{class:'expl',style:'display:none'},h('p',{text:q[1]}));
      return h('div',{class:'card',style:'margin-bottom:12px'},h('b',{text:(i+1)+'. '+q[0]}),
        h('div',{style:'margin:10px 0'},ta),
        h('button',{class:'btn small',text:'Show or hide the EXAMPLE answer',onclick:function(){ans.style.display=ans.style.display==='none'?'block':'none';}}),ans);}));
}

function viewBridge(){
  mount(h('h1',{text:'Skills bridge'}),
    h('p',{class:'lead',text:'How your existing experience connects to AML work, and what each item does not prove. Use it to tell an honest, confident story.'}),
    h('div',{class:'grid'},C.BRIDGE.map(function(b){return h('div',{class:'card'},h('b',{text:b[0]}),
      h('p',{style:'margin:6px 0 0'},h('span',{class:'pill',text:'What you did'}),' '+b[1]),
      h('p',{style:'margin:6px 0 0'},h('span',{class:'pill ok',text:'AML link'}),' '+b[2]),
      h('p',{style:'margin:6px 0 0'},h('span',{class:'pill warn',text:'Be careful'}),' '+b[3]));})));
}

function viewPlan(){
  var cw=currentWeek();
  function item(key,label,sub,hi){var cb=h('input',{type:'checkbox',checked:!!state.plan[key],onchange:function(){state.plan[key]=cb.checked;save();}});
    return h('label',{class:'chk',style:hi?'border-color:var(--brand-2);background:var(--brand-tint)':null},cb,h('span',null,h('b',{text:label}),sub?h('div',{class:'muted',text:sub}):null));}
  mount(h('h1',{text:'Study plan'}),
    h('p',{class:'lead',text:'A light start now, then 12 weeks at about 10 hours a week, built around your Security+ exam on Jan 9. Weeks run Monday to Sunday.'}),
    h('p',{class:'muted',text:'Exam booking rule: the CAMS exam must be taken within 6 months of application approval (ACAMS help center, checked 2027-01-01). Book only when you are scoring well and the funding and eligibility questions are settled. Adjust the plan around MBA deadlines.'}),
    h('h2',{text:C.PLAN.warm.t}),h('p',{class:'muted',text:C.PLAN.warm.note}),
    C.PLAN.warm.tasks.map(function(t,i){return item('warm'+i,t);}),
    h('h2',{text:'The 12 weeks'}),
    C.PLAN.weeks.map(function(w,i){return item('wk'+i,'Week '+(i+1)+' · from '+fmtDate(w[0])+' · '+w[1],w[2],i===cw);}),
    h('p',{class:'muted',text:'Tip: at the end of each week do 10 flashcards and re-do one scenario you missed.'}));
}

function viewGap(){
  function cl(key,label){var cb=h('input',{type:'checkbox',checked:!!state.gap[key],onchange:function(){state.gap[key]=cb.checked;save();}});return h('label',{class:'chk'},cb,h('span',{text:label}));}
  var G=C.GAP;
  mount(h('h1',{text:'Readiness check and 90-day plan'}),
    h('p',{class:'lead',text:'An honest look at where you stand for entry-level AML and financial-crimes roles, with a plan for the next 90 days.'}),
    h('h2',{text:'Strengths to lead with'}),h('div',{class:'card'},h('ul',null,G.strengths.map(function(t){return h('li',{text:t});}))),
    h('h2',{text:'Gaps and how to close them'}),
    h('table',{class:'t'},h('tr',null,h('th',{text:'Gap'}),h('th',{text:'Plan'})),G.gaps.map(function(g){return h('tr',null,h('td',{text:g[0]}),h('td',{text:g[1]}));})),
    h('h2',{text:'Ten target job titles'}),
    h('table',{class:'t'},h('tr',null,h('th',{text:'Title'}),h('th',{text:'Note'})),G.titles.map(function(t){return h('tr',null,h('td',{text:t[0]}),h('td',{text:t[1]}));})),
    h('p',{class:'muted',text:'"Seen in postings" means it appeared in search results on 2027-01-01 and is not confirmed current or open. Never apply to Globe Life or AFLAC roles, per your own rule.'}),
    h('h2',{text:'Resume keywords'}),h('div',{class:'row'},G.keywords.map(function(k){return h('span',{class:'pill',text:k});})),
    h('p',{class:'muted',style:'margin-top:8px',text:G.keywordNote}),
    h('h2',{text:'90-day plan'}),
    G.plan90.map(function(p,i){return h('div',{class:'card',style:'margin-bottom:10px'},h('b',{text:p[0]}),p[1].map(function(t,j){return cl('p'+i+'_'+j,t);}));}));
}

function portfolioMd(){
  var L=[];var now=new Date().toISOString().slice(0,10);
  L.push('# AML Analyst Practice Portfolio','','Generated '+now+'. All cases are synthetic practice material (invented people, companies and numbers). Not real customer data. Unofficial study work, not affiliated with ACAMS.','');
  L.push('## Summary','','- Scenarios completed: '+doneCount()+' of '+SC.length);
  var ds=domStats();Object.keys(DOM).forEach(function(k){L.push('- Domain '+k+' ('+DOM[k].t+'): '+ds[k].d+' of '+ds[k].n);});
  L.push('');
  var ss=SC.filter(function(s){return done(s.id);});
  if(ss.length){L.push('## Scenarios','');ss.forEach(function(s){var r=state.sc[s.id];L.push('### '+s.n+'. '+s.t+' (Domain '+s.d+')','','- Red flags identified: score '+r.score+'%','- Next step chosen: '+s.o[r.dec]+' ('+(r.dec===s.a?'best answer':'not the best answer')+')');if(r.notes&&r.notes.trim())L.push('- My notes: '+r.notes.trim());L.push('');});}
  var sd=C.SARCASES.filter(function(c){var r=state.sar[c.id];return r&&r.text&&r.text.trim();});
  if(sd.length){L.push('## SAR narrative drafts','');sd.forEach(function(c){L.push('### '+c.t,'',state.sar[c.id].text.trim(),'');});}
  L.push('---','Unofficial and for practice. Confirm rules with FinCEN, the FFIEC BSA/AML Manual and ACAMS.');
  return L.join('\n');
}
function viewPortfolio(){
  var md=portfolioMd();var pre=h('pre',{style:'white-space:pre-wrap;font:14px/1.5 var(--sans)'});pre.textContent=md;
  var file=h('input',{type:'file',accept:'.json',hidden:true,onchange:function(){var f=file.files[0];if(!f)return;var rd=new FileReader();rd.onload=function(){try{var o=JSON.parse(rd.result);if(o&&o.sc){state=o;save();viewPortfolio();}else alert('That file does not look like a saved backup.');}catch(e){alert('Could not read that file.');}};rd.readAsText(f);}});
  mount(h('h1',{text:'Portfolio'}),
    h('p',{class:'lead',text:'Your completed scenarios and SAR drafts in one document. Download it, print it, or paste it into a GitHub repository README to show employers.'}),
    h('div',{class:'row noprint'},
      h('button',{class:'btn primary',text:'Download Markdown',onclick:function(){download('aml-analyst-portfolio.md',md,'text/markdown');}}),
      h('button',{class:'btn',text:'Print or save as PDF',onclick:function(){window.print();}}),
      h('button',{class:'btn',text:'Back up progress (JSON)',onclick:function(){download('aml-analyst-progress.json',JSON.stringify(state),'application/json');}}),
      h('button',{class:'btn',text:'Restore backup',onclick:function(){file.click();}}),file,
      h('button',{class:'btn bad',text:'Reset everything',onclick:function(){if(confirm('Delete all progress in this browser?')){state=blank();save();viewPortfolio();}}})),
    h('h2',{text:'Preview'}),h('div',{class:'card'},pre));
}

// ---------- router ----------
function route(){
  var parts=(location.hash||'#/home').replace(/^#\/?/,'').split('/');
  var r=parts[0]||'home',arg=parts[1];
  drawNav(r==='sc'?'sim':r);
  if(r==='home')viewHome();
  else if(r==='sim')viewSim();
  else if(r==='sc')viewScenario(arg);
  else if(r==='sar'){if(arg)viewSar(arg);else viewSarList();}
  else if(r==='domains')viewDomains();
  else if(r==='redflags')viewRedFlags();
  else if(r==='glossary')viewGlossary();
  else if(r==='interview')viewInterview();
  else if(r==='bridge')viewBridge();
  else if(r==='plan')viewPlan();
  else if(r==='gap')viewGap();
  else if(r==='portfolio')viewPortfolio();
  else viewHome();
}
window.addEventListener('hashchange',route);
route();
if('serviceWorker' in navigator&&location.protocol.indexOf('http')===0){navigator.serviceWorker.register('sw.js').catch(function(){});}
})();
