(function(){
'use strict';
var D=window.ACAMS_DATA;
var KEY='amllab.v1';
var SEC={};D.sections.forEach(function(s,i){SEC[s.id]=s;s.n=i+1;});
var PDFS={s1:'Section-1-Money-laundering-basics.pdf',s2:'Section-2-Laws-and-standards.pdf',s3:'Section-3-AML-program-and-risk.pdf',s4:'Section-4-KYC-and-CDD.pdf',s5:'Section-5-EDD-and-high-risk.pdf',s6:'Section-6-Monitoring-and-red-flags.pdf',s7:'Section-7-Reporting-and-records.pdf',s8:'Section-8-Sanctions-and-investigations.pdf'};
var BOX_DAYS=[0,1,2,4,8,16];

// ---------- state ----------
function blank(){return {q:{},cards:{},read:{},scen:{},exams:[]};}
function load(){try{var s=JSON.parse(localStorage.getItem(KEY));if(s&&s.q)return s;}catch(e){}return blank();}
var state=load();
function save(){try{localStorage.setItem(KEY,JSON.stringify(state));}catch(e){}}

// ---------- helpers ----------
function h(tag,attrs){
  var el=document.createElement(tag);
  if(attrs)for(var k in attrs){
    var v=attrs[k];
    if(v==null||v===false)continue;
    if(k==='class')el.className=v;
    else if(k==='text')el.textContent=v;
    else if(k.slice(0,2)==='on')el.addEventListener(k.slice(2),v);
    else if(k==='checked'||k==='disabled'||k==='selected'||k==='hidden')el[k]=!!v;
    else el.setAttribute(k,v===true?'':v);
  }
  for(var i=2;i<arguments.length;i++)add(el,arguments[i]);
  return el;
}
function add(el,c){
  if(c==null||c===false)return;
  if(Array.isArray(c)){c.forEach(function(x){add(el,x);});return;}
  el.appendChild(typeof c==='object'?c:document.createTextNode(String(c)));
}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;}return a;}
function pct(a,b){return b?Math.round(100*a/b):0;}
function today(){return Math.floor(Date.now()/86400000);}
var app=document.getElementById('app');
function mount(){app.textContent='';for(var i=0;i<arguments.length;i++)add(app,arguments[i]);window.scrollTo(0,0);}
function secName(id){return 'Section '+SEC[id].n+': '+SEC[id].title;}

// ---------- stats ----------
function qStats(){
  var seen=0,right=0,att=0,mastered=0;
  D.questions.forEach(function(q){var r=state.q[q.id];if(r){seen++;right+=r.r;att+=r.r+r.w;if(r.last===1)mastered++;}});
  return {seen:seen,right:right,att:att,last:mastered,total:D.questions.length};
}
function secAccuracy(id){
  var r=0,a=0;D.questions.forEach(function(q){if(q.s!==id)return;var x=state.q[q.id];if(x){r+=x.r;a+=x.r+x.w;}});
  return {pct:a?pct(r,a):null,a:a};
}
function readiness(){
  // average of the latest result per section, weighted by attempts present; null until data
  var tot=0,n=0;D.sections.forEach(function(s){var a=secAccuracy(s.id);if(a.pct!=null){tot+=a.pct;n++;}});
  return n?Math.round(tot/n):null;
}
function dueCards(){var t=today();return D.cards.filter(function(c){var s=state.cards[c.id];return !s||s.due<=t;});}

// ---------- nav ----------
var ROUTES=[['home','Home'],['guide','Guide'],['practice','Practice'],['cards','Flashcards'],['scenarios','Scenarios'],['plan','Plan'],['savings','Save money'],['progress','Progress']];
function drawNav(cur){
  var nav=document.getElementById('nav');nav.textContent='';
  ROUTES.forEach(function(r){nav.appendChild(h('a',{href:'#/'+r[0],text:r[1],'aria-current':cur===r[0]?'page':null}));});
  nav.appendChild(h('a',{href:'analyst.html',text:'Analyst track'}));
  nav.appendChild(h('a',{href:'gaplab.html',text:'Gap Lab'}));
}

// ---------- views ----------
function viewHome(){
  var qs=qStats(),rd=readiness(),due=dueCards().length;
  var readCount=Object.keys(state.read).length;
  mount(
    h('h1',{text:'Prepare for AML and KYC certification, step by step'}),
    h('p',{class:'lead',text:'Original study notes, practice questions, flashcards and red-flag scenarios for entry-level AML and KYC roles and the ACAMS associate and CAMS exams. Free, works on your phone, and saves your progress in this browser.'}),
    h('div',{class:'grid g3',style:'margin:16px 0'},
      h('div',{class:'card'},h('div',{class:'muted',text:'Sections read'}),h('div',{class:'stat',text:readCount+' / '+D.sections.length}),h('div',{class:'bar'},h('i',{style:'width:'+pct(readCount,D.sections.length)+'%'}))),
      h('div',{class:'card'},h('div',{class:'muted',text:'Practice accuracy'}),h('div',{class:'stat',text:qs.att?pct(qs.right,qs.att)+'%':'No data yet'}),h('div',{class:'muted',text:qs.seen+' of '+qs.total+' questions tried'})),
      h('div',{class:'card'},h('div',{class:'muted',text:'Readiness (average of sections)'}),h('div',{class:'stat',text:rd==null?'Not started':rd+'%'}),h('div',{class:'muted',text:'Aim for about 80% in every section before booking an exam.'}))
    ),
    h('h2',{text:'Start here'}),
    h('div',{class:'grid g2'},
      linkCard('#/guide','1. Read the guide','Eight sections with key terms. Download them as PDFs to print or read offline.'),
      linkCard('#/practice','2. Practice questions',D.questions.length+' original questions with a reason for every answer. Practice mode or timed exam mode.'),
      linkCard('#/cards','3. Flashcards',due+' cards due now. Spaced repetition moves cards you know further apart.'),
      linkCard('#/scenarios','4. Red-flag scenarios','Spot what is suspicious in realistic cases, the way an analyst reads an alert.'),
      linkCard('#/plan','5. Follow the plan','A week-by-week schedule that fits around Security+ and a full-time MBA.'),
      linkCard('gaplab.html','Gap Lab (new)','Six hands-on practice labs on invented data: alert review, KYC files, sanctions hits, case notes, Excel and an interview story builder.'),
      linkCard('analyst.html','Analyst track (new)','25 invented cases, SAR narrative workshop, interview bank, CAMS domain map, study plan and a portfolio export.'),
      linkCard('#/savings','6. Save money','Verified ways to lower the cost of ACAMS exams and where the free material lives.')
    ),
    h('h2',{text:'About this site'}),
    h('p',{text:'ACAMS sells official study materials with each exam package, and its exams test content from those materials. This site does not copy ACAMS content. It teaches the underlying public concepts (FATF standards, U.S. Bank Secrecy Act rules, sanctions) so you walk into the official course already understanding them.'})
  );
  function linkCard(href,t,d){return h('a',{href:href,class:'card',style:'text-decoration:none;color:inherit;display:block'},h('b',{text:t}),h('div',{class:'muted',text:d}));}
  var qs=qStats();
}

function viewGuide(sel){
  if(sel&&SEC[sel])return viewSection(SEC[sel]);
  var list=h('div',{class:'grid g2'});
  D.sections.forEach(function(s){
    var done=!!state.read[s.id],a=secAccuracy(s.id);
    list.appendChild(h('div',{class:'card'},
      h('div',{class:'row'},h('span',{class:'pill',text:'Section '+s.n}),done&&h('span',{class:'pill ok',text:'Read'}),a.pct!=null&&h('span',{class:'pill '+(a.pct>=80?'ok':'warn'),text:a.pct+'% quiz'})),
      h('h3',{text:s.title,style:'margin-top:8px'}),
      h('p',{class:'muted',text:s.intro}),
      h('div',{class:'row'},h('a',{class:'btn primary small',href:'#/guide/'+s.id,text:'Read online'}),h('a',{class:'btn small',href:'pdf/'+PDFS[s.id],text:'PDF',download:''}))
    ));
  });
  mount(h('h1',{text:'Study guide'}),
    h('p',{class:'lead',text:'Eight sections of original notes. Each PDF includes key terms, review questions and an answer key.'}),
    h('div',{class:'row',style:'margin:12px 0 16px'},h('a',{class:'btn primary',href:'pdf/AML-KYC-Study-Guide-Complete.pdf',download:'',text:'Download the complete guide (PDF, 45 pages)'})),
    list);
}

function renderBlocks(blocks){
  var out=[];
  blocks.forEach(function(b){
    if(b.t==='h')out.push(h('h2',{text:b.v}));
    else if(b.t==='p')out.push(h('p',{text:b.v}));
    else if(b.t==='ul')out.push(h('ul',null,b.v.map(function(x){return h('li',{text:x});})));
    else if(b.t==='ol')out.push(h('ol',null,b.v.map(function(x){return h('li',{text:x});})));
    else if(b.t==='tip')out.push(h('div',{class:'tip'},h('b',{text:'Exam tip. '}),b.v));
    else if(b.t==='kv'){var dl=h('dl',{class:'kv'});b.v.forEach(function(p){dl.appendChild(h('dt',{text:p[0]}));dl.appendChild(h('dd',{text:p[1]}));});out.push(dl);}
  });
  return out;
}

function viewSection(s){
  var terms=D.cards.filter(function(c){return c.s===s.id;});
  var prev=D.sections[s.n-2],next=D.sections[s.n];
  var readBtn=h('button',{class:'btn '+(state.read[s.id]?'':'primary'),text:state.read[s.id]?'Marked as read (tap to undo)':'Mark as read',onclick:function(){if(state.read[s.id])delete state.read[s.id];else state.read[s.id]=today();save();viewSection(s);}});
  mount(
    h('p',null,h('a',{href:'#/guide',text:'Back to guide'})),
    h('span',{class:'pill',text:'Section '+s.n}),
    h('h1',{text:s.title}),
    h('p',{class:'lead',text:s.intro}),
    h('div',{class:'reader'},renderBlocks(s.blocks)),
    h('h2',{text:'Key terms'}),
    (function(){var dl=h('dl',{class:'kv'});terms.forEach(function(c){dl.appendChild(h('dt',{text:c.term}));dl.appendChild(h('dd',{text:c.def}));});return dl;})(),
    h('div',{class:'row noprint',style:'margin-top:16px'},readBtn,
      h('a',{class:'btn primary',href:'#/practice/'+s.id,text:'Practice this section'}),
      h('a',{class:'btn',href:'pdf/'+PDFS[s.id],download:'',text:'Download PDF'})),
    h('div',{class:'row noprint',style:'margin-top:14px;justify-content:space-between'},
      prev?h('a',{href:'#/guide/'+prev.id,text:'← '+prev.title}):h('span'),
      next?h('a',{href:'#/guide/'+next.id,text:next.title+' →'}):h('span'))
  );
}

// ----- practice -----
var run=null,timerId=null;
function viewPracticeSetup(pre){
  var secSel=h('select',{id:'psec','aria-label':'Section'},h('option',{value:'all',text:'All sections (mixed)'}),h('option',{value:'weak',text:'My weak questions'}),D.sections.map(function(s){return h('option',{value:s.id,text:secName(s.id),selected:pre===s.id});}));
  var cnt=h('select',{id:'pcnt','aria-label':'Number of questions'},[10,20,40,D.questions.length].map(function(n,i){return h('option',{value:n,text:i===3?'All ('+n+')':n+' questions'});}));
  var mode=h('select',{id:'pmode','aria-label':'Mode'},h('option',{value:'practice',text:'Practice: answer shown after each question'}),h('option',{value:'exam',text:'Exam: timed, answers at the end'}));
  mount(h('h1',{text:'Practice questions'}),
    h('p',{class:'lead',text:D.questions.length+' original questions. Choices are shuffled every time, and every answer comes with a reason.'}),
    h('div',{class:'card grid',style:'max-width:560px'},
      h('label',null,h('div',{class:'muted',text:'Section'}),secSel),
      h('label',null,h('div',{class:'muted',text:'How many'}),cnt),
      h('label',null,h('div',{class:'muted',text:'Mode'}),mode),
      h('button',{class:'btn primary',text:'Start',onclick:function(){startRun(secSel.value,+cnt.value,mode.value);}}),
      h('p',{class:'muted',text:'Exam mode gives about 1 minute 30 seconds per question. The real exam is longer and different, so use this as a measure of your concepts, not a prediction.'})
    ));
}
function startRun(sec,n,mode){
  var pool=D.questions.filter(function(q){
    if(sec==='all')return true;
    if(sec==='weak'){var r=state.q[q.id];return r&&r.w>0&&r.last!==1;}
    return q.s===sec;
  });
  if(!pool.length){alert('No questions match yet. Try another section or answer some questions first.');return;}
  pool=shuffle(pool).slice(0,Math.min(n,pool.length));
  run={items:pool.map(function(q){var order=shuffle(q.c.map(function(_,i){return i;}));return {q:q,order:order,pick:null};}),i:0,mode:mode,sec:sec,start:Date.now(),limit:pool.length*90};
  if(timerId)clearInterval(timerId);
  if(mode==='exam')timerId=setInterval(tick,1000);
  viewQuestion();
}
function tick(){var el=document.getElementById('timer');if(!run||!el){return;}var left=run.limit-Math.floor((Date.now()-run.start)/1000);if(left<=0){finishRun();return;}el.textContent=Math.floor(left/60)+':'+String(left%60).padStart(2,'0');}
function record(q,ok){var r=state.q[q.id]||(state.q[q.id]={r:0,w:0,last:0});if(ok)r.r++;else r.w++;r.last=ok?1:0;save();}
function viewQuestion(){
  var it=run.items[run.i],q=it.q,exam=run.mode==='exam',answered=it.pick!=null&&!exam;
  var chs=it.order.map(function(ci,pos){
    var cls='choice',mark='';
    if(exam&&it.pick===ci)cls+=' sel';
    if(answered){if(ci===q.a)cls+=' right';else if(it.pick===ci)cls+=' wrong';}
    return h('button',{class:cls,disabled:answered,onclick:function(){choose(ci);}},h('span',{class:'k',text:'ABCD'[pos]}),h('span',{text:q.c[ci]}));
  });
  var last=run.i===run.items.length-1;
  mount(
    h('div',{class:'row',style:'justify-content:space-between'},h('span',{class:'pill',text:'Question '+(run.i+1)+' of '+run.items.length}),exam?h('span',{class:'timer',id:'timer'}):h('span',{class:'pill',text:SEC[q.s].title})),
    h('div',{class:'bar',style:'margin:10px 0 16px'},h('i',{style:'width:'+pct(run.i,run.items.length)+'%'})),
    h('div',{class:'card'},h('p',{style:'font-size:18px;font-weight:600',text:q.q}),chs,
      answered&&h('div',{class:'expl'},h('b',{text:it.pick===q.a?'Correct. ':'Not quite. '}),q.e)),
    h('div',{class:'row',style:'margin-top:14px;justify-content:space-between'},
      h('button',{class:'btn small',text:'Quit',onclick:function(){if(confirm('Leave this set? Answers so far are saved.')){stopTimer();location.hash='#/practice';viewPracticeSetup();}}}),
      h('div',{class:'row'},
        exam&&run.i>0&&h('button',{class:'btn',text:'Back',onclick:function(){run.i--;viewQuestion();}}),
        h('button',{class:'btn primary',text:last?'Finish':'Next',disabled:(!exam&&it.pick==null),onclick:function(){if(last)finishRun();else{run.i++;viewQuestion();}}})))
  );
  if(exam)tick();
}
function choose(ci){
  var it=run.items[run.i];
  if(run.mode==='exam'){it.pick=ci;viewQuestion();return;}
  if(it.pick!=null)return;
  it.pick=ci;record(it.q,ci===it.q.a);viewQuestion();
}
function stopTimer(){if(timerId){clearInterval(timerId);timerId=null;}}
function finishRun(){
  stopTimer();
  var exam=run.mode==='exam',right=0,bySec={};
  run.items.forEach(function(it){
    if(exam&&it.pick!=null)record(it.q,it.pick===it.q.a);
    var ok=it.pick===it.q.a;if(ok)right++;
    var b=bySec[it.q.s]||(bySec[it.q.s]={r:0,n:0});b.n++;if(ok)b.r++;
  });
  var tot=run.items.length,score=pct(right,tot);
  if(exam){state.exams.push({d:Date.now(),s:score,n:tot});state.exams=state.exams.slice(-30);save();}
  var wrong=run.items.filter(function(it){return it.pick!==it.q.a;});
  mount(h('h1',{text:'Results'}),
    h('div',{class:'card'},h('div',{class:'stat',text:score+'%'}),h('p',{text:right+' of '+tot+' correct. '+(score>=80?'That is at or above the 80% target.':'Below the 80% target, so review the sections below.')})),
    h('h2',{text:'By section'}),
    h('table',{class:'t'},Object.keys(bySec).map(function(id){var b=bySec[id];return h('tr',null,h('td',{text:secName(id)}),h('td',{text:b.r+' / '+b.n}),h('td',null,h('a',{href:'#/guide/'+id,text:'Review'})));})),
    wrong.length?h('h2',{text:'Missed questions'}):null,
    wrong.map(function(it){return h('div',{class:'card',style:'margin-bottom:10px'},h('p',{style:'font-weight:600',text:it.q.q}),
      h('p',null,h('span',{class:'pill ok',text:'Answer'}),' ',it.q.c[it.q.a]),
      it.pick!=null&&h('p',null,h('span',{class:'pill bad',text:'You chose'}),' ',it.q.c[it.pick]),
      h('div',{class:'expl',text:it.q.e}));}),
    h('div',{class:'row',style:'margin-top:16px'},h('button',{class:'btn primary',text:'New set',onclick:function(){location.hash='#/practice';viewPracticeSetup();}}),h('a',{class:'btn',href:'#/progress',text:'See progress'}))
  );
  run=null;
}

// ----- flashcards -----
var deck=null;
function viewCards(){
  var due=dueCards().length;
  var secSel=h('select',{'aria-label':'Section'},h('option',{value:'due',text:'Due now ('+due+')'}),h('option',{value:'all',text:'All cards ('+D.cards.length+')'}),h('option',{value:'weak',text:'Cards I missed'}),D.sections.map(function(s){return h('option',{value:s.id,text:secName(s.id)});}));
  mount(h('h1',{text:'Flashcards'}),
    h('p',{class:'lead',text:'Tap the card to flip it. Mark whether you knew it. Cards you know come back later, cards you miss come back tomorrow.'}),
    h('div',{class:'card grid',style:'max-width:520px'},h('label',null,h('div',{class:'muted',text:'Deck'}),secSel),
      h('button',{class:'btn primary',text:'Start',onclick:function(){startDeck(secSel.value);}})));
}
function startDeck(v){
  var t=today(),pool=D.cards.filter(function(c){
    var s=state.cards[c.id];
    if(v==='due')return !s||s.due<=t;
    if(v==='all')return true;
    if(v==='weak')return s&&s.box<=1&&s.seen>0&&s.miss>0;
    return c.s===v;
  });
  if(!pool.length){alert('Nothing to review in that deck right now.');return;}
  deck={list:shuffle(pool),i:0,flip:false,known:0};
  viewCard();
}
function viewCard(){
  if(deck.i>=deck.list.length){
    mount(h('h1',{text:'Deck finished'}),h('div',{class:'card'},h('p',{text:'You knew '+deck.known+' of '+deck.list.length+' cards.'}),h('div',{class:'row'},h('button',{class:'btn primary',text:'Back to decks',onclick:viewCards}),h('a',{class:'btn',href:'#/practice',text:'Practice questions'}))));
    return;
  }
  var c=deck.list[deck.i];
  var card=h('div',{class:'card flash',role:'button',tabindex:'0',onclick:flip,onkeydown:function(e){if(e.key===' '||e.key==='Enter'){e.preventDefault();flip();}}},
    deck.flip?h('div',null,h('div',{class:'muted',text:'Definition'}),h('p',{text:c.def})):h('div',null,h('div',{class:'muted',text:secName(c.s)}),h('div',{class:'t',text:c.term})));
  function flip(){deck.flip=!deck.flip;viewCard();}
  mount(h('div',{class:'row',style:'justify-content:space-between'},h('span',{class:'pill',text:(deck.i+1)+' of '+deck.list.length}),h('a',{href:'#/cards',text:'End'})),
    h('div',{class:'bar',style:'margin:10px 0 14px'},h('i',{style:'width:'+pct(deck.i,deck.list.length)+'%'})),
    card,
    deck.flip?h('div',{class:'row',style:'margin-top:14px;justify-content:center'},h('button',{class:'btn bad',text:'Missed it',onclick:function(){grade(false);}}),h('button',{class:'btn ok',text:'Knew it',onclick:function(){grade(true);}})):h('p',{class:'muted',style:'text-align:center',text:'Try to say the definition out loud before you flip.'}));
}
function grade(ok){
  var c=deck.list[deck.i],s=state.cards[c.id]||(state.cards[c.id]={box:0,due:0,seen:0,miss:0});
  s.seen++;if(ok){s.box=Math.min(5,s.box+1);deck.known++;}else{s.box=0;s.miss++;}
  s.due=today()+BOX_DAYS[s.box]+(ok?0:1);save();
  deck.i++;deck.flip=false;viewCard();
}

// ----- scenarios -----
function viewScenarios(idx){
  if(idx==null){
    mount(h('h1',{text:'Red-flag scenarios'}),
      h('p',{class:'lead',text:'Read each case and select every detail that is a red flag or needs follow-up. Then check. These cases are fictional.'}),
      h('div',{class:'grid g2'},D.scenarios.map(function(s,i){var done=state.scen[i];return h('a',{class:'card',href:'#/scenarios/'+i,style:'text-decoration:none;color:inherit'},h('b',{text:s.title}),done!=null&&h('span',{class:'pill '+(done===100?'ok':'warn'),style:'margin-left:8px',text:'Best '+done+'%'}),h('p',{class:'muted',text:s.setup}));})));
    return;
  }
  var s=D.scenarios[idx];if(!s){location.hash='#/scenarios';return;}
  var checked=[],boxes=[],labels=[],result=h('div');
  var form=h('div',null,s.items.map(function(it,i){var cb=h('input',{type:'checkbox'});boxes.push(cb);var body=h('div',null,h('span',{text:it[0]}));var lb=h('label',{class:'chk'},cb,body);lb._b=body;labels.push(lb);return lb;}));
  var btn=h('button',{class:'btn primary',text:'Check my answers',onclick:function(){
    var correct=0;
    s.items.forEach(function(it,i){
      var picked=boxes[i].checked,ok=picked===it[1];if(ok)correct++;
      boxes[i].disabled=true;labels[i].className='chk '+(ok?'right':'wrong');
      labels[i]._b.appendChild(h('div',{class:'muted',style:'margin-top:4px'},h('b',{text:(it[1]?'Red flag. ':'Not a red flag. ')}),it[2]));
    });
    var sc=pct(correct,s.items.length);
    var prev=state.scen[idx];if(prev==null||sc>prev)state.scen[idx]=sc;save();
    btn.hidden=true;
    result.appendChild(h('div',{class:'card'},h('b',{text:'You got '+correct+' of '+s.items.length+' right.'}),h('div',{class:'row',style:'margin-top:10px'},h('a',{class:'btn primary',href:'#/scenarios',text:'More scenarios'}),h('button',{class:'btn',text:'Try again',onclick:function(){viewScenarios(idx);}}))));
  }});
  mount(h('p',null,h('a',{href:'#/scenarios',text:'Back'})),h('h1',{text:s.title}),h('p',{class:'lead',text:s.setup}),form,h('div',{style:'margin-top:12px'},btn),result);
}

// ----- plan -----
function viewPlan(){
  mount(h('h1',{text:'Study plan'}),
    h('p',{class:'lead',text:'Nine weeks starting Monday, January 11, 2027, right after the January 9 Security+ exam. About 5 hours a week. Treat the dates as a guide and move them if a week goes badly.'}),
    h('div',{class:'card',style:'overflow-x:auto'},h('table',{class:'t'},h('tr',null,h('th',{text:'Week'}),h('th',{text:'Focus'}),h('th',{text:'What to do'})),D.plan.map(function(p){return h('tr',null,h('td',{text:p[0]}),h('td',{text:p[1]}),h('td',{text:p[2]}));}))),
    h('h2',{text:'Rules of thumb'}),
    h('ul',null,
      h('li',{text:'If a week goes badly, drop to 2 hours and still do the Sunday review. If you log under 3 hours two weeks in a row, move the exam back two weeks.'}),
      h('li',{text:'Book the paid exam only when your practice scores are about 80% or better across every section. A retake costs extra.'}),
      h('li',{text:'Do not run this alongside a Security+ retake. If Security+ slips, finish it first.'}),
      h('li',{text:'Keep a wrong-answer log. After each practice set, write one line on why you missed each question.'})),
    h('p',{class:'muted',text:'The full plan, budget and risks are in your ACAMS study plan document.'}));
}

// ----- savings -----
var PRICES=[['CKYCA package (exam, study guide, flashcards)',1045,true],['CTMA package (optional)',1045,false],['CAMS package (later)',2095,false],['CAMS Virtual Classroom (optional)',595,false]];
function viewSavings(){
  var memb=295,totalEl=h('b',{class:'stat',text:''});
  var boxes=PRICES.map(function(p){return h('input',{type:'checkbox',checked:p[2],onchange:recalc});});
  var membBox=h('input',{type:'checkbox',checked:true,onchange:recalc});
  function recalc(){var t=membBox.checked?memb:0;PRICES.forEach(function(p,i){if(boxes[i].checked)t+=p[1];});totalEl.textContent='$'+t.toLocaleString();}
  mount(h('h1',{text:'Ways to lower the cost'}),
    h('p',{class:'lead',text:'ACAMS exam packages are expensive, so cut what you can before you pay. These are the options I found, with the checks you need to do yourself.'}),
    h('div',{class:'grid g2'},D.savings.map(function(s){return h('div',{class:'card'},h('span',{class:'pill',text:s.tag}),h('h3',{text:s.title,style:'margin-top:8px'}),h('p',{text:s.detail}),h('a',{href:s.link,target:'_blank',rel:'noopener',text:'Open source page'}));})),
    h('h2',{text:'Cost calculator'}),
    h('div',{class:'card'},
      h('label',{class:'chk'},membBox,h('span',{text:'ACAMS membership, about $295 a year (third-party figure, unverified: confirm on acams.org)'})),
      PRICES.map(function(p,i){return h('label',{class:'chk'},boxes[i],h('span',{text:p[0]+': $'+p[1].toLocaleString()}));}),
      h('div',{class:'row',style:'margin-top:8px'},h('span',{text:'Estimated total: '}),totalEl),
      h('p',{class:'muted',text:'Package prices come from ACAMS pages (CKYCA, CTMA) and a third-party summary (CAMS, September 2026). Taxes, retakes ($199 associate, $299 CAMS) and exam extensions are extra. Always check the price at checkout.'})),
    h('h2',{text:'Free material to start with'}),
    h('ul',null,
      h('li',null,h('a',{href:'https://bsaaml.ffiec.gov/manual',target:'_blank',rel:'noopener',text:'FFIEC BSA/AML Examination Manual'}),' (U.S. rules, free)'),
      h('li',null,h('a',{href:'https://www.fatf-gafi.org/en/topics/fatf-recommendations.html',target:'_blank',rel:'noopener',text:'FATF Recommendations'}),' (global standards, free)'),
      h('li',null,h('a',{href:'https://www.fincen.gov/resources/sar/sar-filing-guide/',target:'_blank',rel:'noopener',text:'FinCEN SAR filing guide'}),' and ',h('a',{href:'https://www.fincen.gov/system/files/2025-10/SAR-FAQs-October-2025.pdf',target:'_blank',rel:'noopener',text:'October 2025 SAR FAQs'})),
      h('li',null,h('a',{href:'https://ofac.treasury.gov',target:'_blank',rel:'noopener',text:'OFAC'}),' (sanctions programs and guidance, free)')),
    h('p',{class:'muted',text:'I could not confirm that ACAMS exams qualify for VA funding. Ask your VR&E counselor and check the GI Bill Comparison Tool before assuming it does.'}));
  recalc();
}

// ----- progress -----
function viewProgress(){
  var qs=qStats();
  var rows=D.sections.map(function(s){var a=secAccuracy(s.id);var qn=D.questions.filter(function(q){return q.s===s.id;}).length;
    return h('tr',null,h('td',null,h('a',{href:'#/guide/'+s.id,text:secName(s.id)})),h('td',{text:a.pct==null?'No attempts':a.pct+'%'}),h('td',{text:a.a+' attempts / '+qn+' questions'}),h('td',null,a.pct==null?'':h('span',{class:'pill '+(a.pct>=80?'ok':'warn'),text:a.pct>=80?'On target':'Review'})));});
  var file=h('input',{type:'file',accept:'application/json',hidden:true,onchange:function(e){var f=e.target.files[0];if(!f)return;var r=new FileReader();r.onload=function(){try{var d=JSON.parse(r.result);if(!d||!d.q||!d.cards)throw 0;state=d;save();viewProgress();}catch(x){alert('That file is not a valid progress export.');}};r.readAsText(f);}});
  mount(h('h1',{text:'Progress'}),
    h('div',{class:'grid g3'},
      h('div',{class:'card'},h('div',{class:'muted',text:'Overall accuracy'}),h('div',{class:'stat',text:qs.att?pct(qs.right,qs.att)+'%':'None yet'})),
      h('div',{class:'card'},h('div',{class:'muted',text:'Questions mastered (last answer right)'}),h('div',{class:'stat',text:qs.last+' / '+qs.total})),
      h('div',{class:'card'},h('div',{class:'muted',text:'Timed exams taken'}),h('div',{class:'stat',text:String(state.exams.length)}),state.exams.length>0&&h('div',{class:'muted',text:'Latest: '+state.exams[state.exams.length-1].s+'%'}))),
    h('h2',{text:'By section'}),
    h('div',{class:'card',style:'overflow-x:auto'},h('table',{class:'t'},h('tr',null,h('th',{text:'Section'}),h('th',{text:'Accuracy'}),h('th',{text:'Coverage'}),h('th',{text:'Status'})),rows)),
    h('h2',{text:'Save or move your progress'}),
    h('p',{class:'muted',text:'Progress lives only in this browser. Export it to back it up or move it to another device.'}),
    h('div',{class:'row'},
      h('button',{class:'btn',text:'Export progress',onclick:function(){var b=new Blob([JSON.stringify(state)],{type:'application/json'});var a=h('a',{href:URL.createObjectURL(b),download:'aml-prep-progress.json'});document.body.appendChild(a);a.click();a.remove();}}),
      h('button',{class:'btn',text:'Import progress',onclick:function(){file.click();}}),file,
      h('button',{class:'btn bad',text:'Reset everything',onclick:function(){if(confirm('Delete all progress in this browser?')){state=blank();save();viewProgress();}}})));
}

// ---------- router ----------
function route(){
  stopTimer();
  var parts=(location.hash||'#/home').replace(/^#\/?/,'').split('/');
  var r=parts[0]||'home',arg=parts[1];
  drawNav(r);
  if(r==='home')viewHome();
  else if(r==='guide')viewGuide(arg);
  else if(r==='practice'){if(arg&&SEC[arg])viewPracticeSetup(arg);else viewPracticeSetup();}
  else if(r==='cards')viewCards();
  else if(r==='scenarios')viewScenarios(arg==null?null:+arg);
  else if(r==='plan')viewPlan();
  else if(r==='savings')viewSavings();
  else if(r==='progress')viewProgress();
  else viewHome();
}
window.addEventListener('hashchange',route);
route();
if('serviceWorker' in navigator&&location.protocol.indexOf('http')===0){navigator.serviceWorker.register('sw.js').catch(function(){});}
})();
