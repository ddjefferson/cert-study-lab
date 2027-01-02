(function(){
'use strict';
var S=window.SN,Q=window.SN_QUESTIONS,KEY='sncsa.v1';
var DOM={};S.domains.forEach(function(d){DOM[d.id]=d;});
function blank(){return {ans:{},mocks:[],chk:{},notes:{}};}
function load(){try{var s=JSON.parse(localStorage.getItem(KEY));if(s&&s.ans)return s;}catch(e){}return blank();}
var st=load();
function save(){try{localStorage.setItem(KEY,JSON.stringify(st));}catch(e){}}
function h(tag,a){var el=document.createElement(tag);if(a)for(var k in a){var v=a[k];if(v==null||v===false)continue;if(k==='class')el.className=v;else if(k==='text')el.textContent=v;else if(k.slice(0,2)==='on')el.addEventListener(k.slice(2),v);else if(k==='checked'||k==='disabled'||k==='hidden')el[k]=!!v;else if(k==='value')el.value=v;else el.setAttribute(k,v===true?'':v);}
 for(var i=2;i<arguments.length;i++)add(el,arguments[i]);return el;}
function add(el,c){if(c==null||c===false)return;if(Array.isArray(c)){c.forEach(function(x){add(el,x);});return;}el.appendChild(typeof c==='object'?c:document.createTextNode(String(c)));}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;}return a;}
var app=document.getElementById('app');
function mount(){app.textContent='';for(var i=0;i<arguments.length;i++)add(app,arguments[i]);window.scrollTo(0,0);}
var LET='ABCD';
var tmr=null;function stopTimer(){if(tmr){clearInterval(tmr);tmr=null;}}

// ---- stats ----
function domStats(){var r={};S.domains.forEach(function(d){r[d.id]={n:0,ok:0,total:0};});
 Q.forEach(function(q){r[q.d].total++;var a=st.ans[q.id];if(a!==undefined){r[q.d].n++;if(a)r[q.d].ok++;}});return r;}
function readiness(){var ds=domStats(),mix=S.mockMix,tw=0,sum=0,enough=true;
 S.domains.forEach(function(d){var w=mix[d.id];tw+=w;var x=ds[d.id];var acc=x.n?x.ok/x.n:0;if(x.n<4)enough=false;sum+=w*acc;});
 return {score:Math.round(100*sum/tw),enough:enough};}

// ---- nav ----
var ROUTES=[['#/','Home'],['#/exam','Exam facts'],['#/guide','Study guide'],['#/practice','Practice'],['#/mock','Mock exam'],['#/labs','Labs'],['#/scen','Scenarios'],['#/interview','Interview'],['#/portfolio','Portfolio'],['#/plan','Plans'],['#/reminders','Reminders']];
function nav(){var cur=location.hash||'#/';var n=document.getElementById('nav');n.textContent='';
 ROUTES.forEach(function(r){var on=(r[0]==='#/'?cur==='#/'||cur==='':cur.indexOf(r[0])===0);n.appendChild(h('a',{href:r[0],text:r[1],class:on?'on':null}));});}

// ---- views ----
function home(){var ds=domStats(),rd=readiness();
 var answered=0;Q.forEach(function(q){if(st.ans[q.id]!==undefined)answered++;});
 mount(h('h1',{text:'ServiceNow CSA Prep Lab'}),
  h('p',{class:'lead',text:'Study for the ServiceNow Certified System Administrator exam with a guide, '+Q.length+' original practice questions, timed mock exams and hands-on labs on your own free Personal Developer Instance.'}),
  h('div',{class:'card'},h('div',{class:'row'},h('div',null,h('div',{class:'stat',text:rd.enough?rd.score+'%':(answered?'Keep going':'Not started')}),h('div',{class:'muted',text:rd.enough?'Readiness score (a study aid, not a prediction)':'Answer at least 4 questions in every domain to see a score'})),h('a',{class:'btn primary',href:'#/practice',text:'Start practicing'}))),
  h('h2',{text:'Your domains'}),
  h('div',{class:'grid g2'},S.domains.map(function(d){var x=ds[d.id];var p=x.n?Math.round(100*x.ok/x.n):0;
   return h('a',{class:'card',href:'#/drill/'+d.id,style:'text-decoration:none;color:inherit'},h('b',{text:d.name}),h('div',{class:'muted',text:'Weight '+d.w+' (verify on the official blueprint)'}),h('div',{class:'bar',style:'margin:8px 0'},h('i',{style:'width:'+p+'%'})),h('div',{class:'muted',text:x.n+' of '+x.total+' answered, '+p+'% correct'}));})),
  h('h2',{text:'Jump to'}),
  h('div',{class:'grid g3'},[['#/labs','10 hands-on labs'],['#/scen','20 junior admin scenarios'],['#/interview','15 interview questions'],['#/portfolio','Portfolio and resume bullets'],['#/plan','30-day and 90-day plans'],['#/reminders','Reminders']].map(function(x){return h('a',{class:'card',href:x[0],text:x[1],style:'text-decoration:none;color:inherit;font-weight:600'});})),
  h('div',{class:'expl'},h('b',{text:'Honest note. '}),'This is an unofficial study aid. The questions are original practice questions, not real exam questions. ServiceNow publishes the official exam blueprint, so check it for the current release and topic weights before you book. All data in the labs is invented.'));}

function exam(){mount(h('h1',{text:'Exam facts'}),h('p',{class:'lead',text:'Checked on 2027-01-02. Anything marked UNVERIFIED could not be confirmed on an official page. Check the booking page before you pay.'}),
 h('dl',{class:'kv'},S.facts.map(function(f){return [h('dt',{text:f.k}),h('dd',null,f.v+' ',h('span',{class:'pill '+(f.st==='checked'?'ok':'warn'),text:f.st==='checked'?'Checked':'UNVERIFIED'}),h('div',{class:'note'},'Source: ',f.url?h('a',{href:f.url,target:'_blank',rel:'noopener',text:f.src}):f.src,' - checked 2027-01-02'))];})),
 h('h2',{text:'Domains in this site'}),h('table',{class:'t'},h('thead',null,h('tr',null,h('th',{text:'Domain'}),h('th',{text:'Approximate weight'}))),h('tbody',null,S.domains.map(function(d){return h('tr',null,h('td',{text:d.name}),h('td',{text:d.w}));}))),
 h('p',{class:'note',text:'Weights come from third-party and community summaries and differ between sources and releases. Confirm them on the official blueprint.'}));}

function guideIdx(){mount(h('h1',{text:'Study guide'}),h('p',{class:'lead',text:'One page per domain. Read a page, then drill that domain.'}),
 h('div',{class:'grid g2'},S.domains.map(function(d){return h('a',{class:'card',href:'#/guide/'+d.id,style:'text-decoration:none;color:inherit'},h('b',{text:d.name}),h('div',{class:'muted',text:'Weight '+d.w}));})),
 h('p',{class:'note',text:'Menu names and paths change between releases. When you practice, confirm the exact paths in the official documentation for your instance release.'}));}
function guide(id){var d=DOM[id],g=S.guide[id];if(!d)return guideIdx();
 mount(h('a',{href:'#/guide',text:'< All domains'}),h('h1',{text:d.name}),h('p',{class:'lead',text:g.intro}),
  h('dl',{class:'kv'},g.pts.map(function(p){return [h('dt',{text:p[0]}),h('dd',{text:p[1]})];})),
  h('div',{class:'row'},h('a',{class:'btn primary',href:'#/drill/'+id,text:'Drill this domain'}),h('a',{class:'btn',href:'#/labs',text:'Go to labs'})));}

function practiceIdx(){var ds=domStats();
 mount(h('h1',{text:'Practice'}),h('p',{class:'lead',text:'Pick a domain for a drill of 10 questions, or mix everything.'}),
  h('div',{class:'grid g2'},S.domains.map(function(d){var x=ds[d.id];return h('a',{class:'card',href:'#/drill/'+d.id,style:'text-decoration:none;color:inherit'},h('b',{text:d.name}),h('div',{class:'muted',text:x.total+' questions, '+x.n+' answered, '+(x.n?Math.round(100*x.ok/x.n):0)+'% correct'}));})),
  h('div',{class:'row',style:'margin-top:14px'},h('a',{class:'btn',href:'#/drill/all',text:'Mixed drill (10)'}),h('a',{class:'btn',href:'#/drill/weak',text:'Weakest-first drill (10)'}),h('button',{class:'btn',onclick:function(){if(confirm('Clear all your practice answers, mock history and notes from this browser?')){st=blank();save();practiceIdx();}},text:'Reset my progress'})));}

function prep(q){var opts=shuffle([{t:q.a,c:true}].concat(q.w.map(function(x){return {t:x,c:false};})));return {q:q,opts:opts};}
function drill(id){stopTimer();var pool;
 if(id==='all')pool=Q.slice();else if(id==='weak'){var ds=domStats(),order=S.domains.slice().sort(function(a,b){var x=ds[a.id],y=ds[b.id];return (x.n?x.ok/x.n:0)-(y.n?y.ok/y.n:0);});var w=order[0].id;pool=Q.filter(function(q){return q.d===w||st.ans[q.id]===false;});}
 else if(DOM[id])pool=Q.filter(function(q){return q.d===id;});else return practiceIdx();
 var fresh=shuffle(pool.filter(function(q){return st.ans[q.id]===undefined||st.ans[q.id]===false;}));var rest=shuffle(pool.filter(function(q){return fresh.indexOf(q)<0;}));
 var set=fresh.concat(rest).slice(0,10).map(prep),i=0,ok=0;
 function show(){var it=set[i],q=it.q,done=false;
  var box=h('div',{class:'card'});
  box.appendChild(h('div',{class:'row'},h('span',{class:'pill',text:'Question '+(i+1)+' of '+set.length}),h('span',{class:'muted',text:DOM[q.d].name})));
  box.appendChild(h('h2',{text:q.q,style:'margin-top:12px'}));
  var fb=h('div');
  it.opts.forEach(function(o,k){var b=h('button',{class:'choice',onclick:function(){if(done)return;done=true;var good=o.c;st.ans[q.id]=good;if(good)ok++;save();
    Array.prototype.forEach.call(box.querySelectorAll('.choice'),function(bb,kk){bb.disabled=true;if(it.opts[kk].c)bb.classList.add('right');});if(!good)b.classList.add('wrong');
    fb.appendChild(h('div',{class:'expl'},h('b',{text:good?'Correct. ':'Not quite. '}),q.e));
    fb.appendChild(h('button',{class:'btn primary',text:i+1<set.length?'Next':'Finish',onclick:function(){i++;if(i<set.length)show();else fin();}}));}},h('span',{class:'k',text:LET[k]}),h('span',{text:o.t}));box.appendChild(b);});
  box.appendChild(fb);mount(box);}
 function fin(){mount(h('h1',{text:'Drill finished'}),h('div',{class:'card'},h('div',{class:'stat',text:ok+' of '+set.length}),h('p',{class:'muted',text:'Questions you miss come back first next time.'}),h('div',{class:'row'},h('a',{class:'btn primary',href:'#/drill/'+id,text:'Another drill'}),h('a',{class:'btn',href:'#/',text:'Home'}))));}
 show();}

function mock(){stopTimer();var hist=st.mocks;
 mount(h('h1',{text:'Timed mock exam'}),h('p',{class:'lead',text:'60 questions in 90 minutes, no feedback until the end. Those are the numbers the official blueprint lists, so this is good practice for pacing. The question mix follows the approximate domain weights.'}),
  h('div',{class:'card'},h('button',{class:'btn primary',text:'Start the mock',onclick:startMock})),
  hist.length?h('div',null,h('h2',{text:'Your past mocks'}),h('table',{class:'t'},h('thead',null,h('tr',null,h('th',{text:'Date'}),h('th',{text:'Score'}),h('th',{text:'Time used'}))),h('tbody',null,hist.slice().reverse().map(function(m){return h('tr',null,h('td',{text:m.date}),h('td',{text:m.ok+' / '+m.n+' ('+Math.round(100*m.ok/m.n)+'%)'}),h('td',{text:m.mins+' min'}));})))):null);}
function startMock(){var set=[];S.domains.forEach(function(d){set=set.concat(shuffle(Q.filter(function(q){return q.d===d.id;})).slice(0,S.mockMix[d.id]));});
 set=shuffle(set).map(prep);var ans=new Array(set.length),i=0,left=90*60,t0=Date.now();
 function render(){var it=set[i];var box=h('div',{class:'card'});
  box.appendChild(h('div',{class:'row'},h('span',{class:'pill',text:'Question '+(i+1)+' of '+set.length}),h('span',{class:'pill warn',id:'clock',text:clock()}),h('span',{class:'muted',text:ans.filter(function(x){return x!==undefined;}).length+' answered'})));
  box.appendChild(h('h2',{text:it.q.q,style:'margin-top:12px'}));
  it.opts.forEach(function(o,k){box.appendChild(h('button',{class:'choice'+(ans[i]===k?' sel':''),onclick:function(){ans[i]=k;render();}},h('span',{class:'k',text:LET[k]}),h('span',{text:o.t})));});
  box.appendChild(h('div',{class:'row'},h('button',{class:'btn',disabled:i===0,onclick:function(){i--;render();},text:'Previous'}),h('button',{class:'btn',disabled:i===set.length-1,onclick:function(){i++;render();},text:'Next'}),h('button',{class:'btn primary',text:'Finish and score',onclick:function(){if(confirm('Finish now? Unanswered questions count as wrong.'))finish();}})));
  mount(box);}
 function clock(){var m=Math.floor(left/60),s=left%60;return m+':'+(s<10?'0':'')+s+' left';}
 tmr=setInterval(function(){left--;var c=document.getElementById('clock');if(c)c.textContent=clock();if(left<=0){finish();}},1000);
 function finish(){stopTimer();var ok=0,per={};S.domains.forEach(function(d){per[d.id]={n:0,ok:0};});
  set.forEach(function(it,k){var good=ans[k]!==undefined&&it.opts[ans[k]].c;per[it.q.d].n++;if(good){ok++;per[it.q.d].ok++;}st.ans[it.q.id]=good;});
  var mins=Math.max(1,Math.round((Date.now()-t0)/60000));st.mocks.push({date:new Date().toISOString().slice(0,10),ok:ok,n:set.length,mins:mins});save();
  mount(h('h1',{text:'Mock results'}),h('div',{class:'card'},h('div',{class:'stat',text:ok+' / '+set.length+' ('+Math.round(100*ok/set.length)+'%)'}),h('p',{class:'muted',text:'ServiceNow does not publish a passing score, so aim for steady results in every domain. Use this as a practice signal.'})),
   h('h2',{text:'By domain'}),h('table',{class:'t'},h('tbody',null,S.domains.map(function(d){var x=per[d.id];return h('tr',null,h('td',{text:d.name}),h('td',{text:x.ok+' / '+x.n}));}))),
   h('h2',{text:'Review your misses'}),
   set.map(function(it,k){var good=ans[k]!==undefined&&it.opts[ans[k]].c;if(good)return null;return h('div',{class:'card',style:'margin-bottom:10px'},h('b',{text:it.q.q}),h('p',null,'Your answer: '+(ans[k]===undefined?'(none)':it.opts[ans[k]].t)),h('p',null,'Correct: '+it.opts.filter(function(o){return o.c;})[0].t),h('div',{class:'expl',text:it.q.e}));}),
   h('a',{class:'btn primary',href:'#/mock',text:'Back'}));}
 render();}

function labs(){var ck=st.chk;mount(h('h1',{text:'Hands-on labs'}),h('p',{class:'lead',text:'These run on your own free Personal Developer Instance. Everything uses invented data. Each lab tells you what you should see and shows an EXAMPLE of a note to keep for your portfolio.'}),
 h('div',{class:'expl'},h('b',{text:'First time? '}),'Make your instance at developer.servicenow.com (free). If it says instances are unavailable, try again later. You do not need to install anything for Labs 1-9. Lab 10 uses Terminal commands in iTerm2.'),
 S.labs.map(function(l,i){var key='lab'+i;return h('div',{class:'card',style:'margin-bottom:12px'},
  h('div',{class:'row'},h('b',{text:l.t}),h('span',{class:'pill',text:l.time}),h('span',{class:'pill ok',text:l.skill})),
  h('h3',{text:'Steps'}),h('ol',{class:'steps'},l.steps.map(function(s){var isCmd=/^curl /.test(s);return h('li',null,isCmd?h('pre',{text:s}):s);})),
  h('div',{class:'expl'},h('b',{text:'What you should see: '}),l.see),h('p',{class:'muted',text:'Why it matters: '+l.why}),
  h('div',{class:'ex'},l.ex),
  h('label',{class:'chk'},h('input',{type:'checkbox',checked:!!ck[key],onchange:function(e){ck[key]=e.target.checked;save();}}),h('span',{text:'I finished this lab'})));}));}

function scen(){var set=S.scenarios.map(function(s){return {s:s,opts:shuffle(s.o.map(function(t,k){return {t:t,c:k===s.a};}))};}),i=0;
 function show(){var it=set[i],box=h('div',{class:'card'}),fb=h('div'),done=false;
  box.appendChild(h('span',{class:'pill',text:'Scenario '+(i+1)+' of '+set.length}));box.appendChild(h('h2',{text:it.s.s,style:'margin-top:12px'}));box.appendChild(h('p',{class:'muted',text:'What is the best move?'}));
  it.opts.forEach(function(o,k){var b=h('button',{class:'choice',onclick:function(){if(done)return;done=true;Array.prototype.forEach.call(box.querySelectorAll('.choice'),function(bb,kk){bb.disabled=true;if(it.opts[kk].c)bb.classList.add('right');});if(!o.c)b.classList.add('wrong');
   fb.appendChild(h('div',{class:'expl'},h('b',{text:o.c?'Good call. ':'Not the best move. '}),it.s.e));
   fb.appendChild(h('div',{class:'row'},h('button',{class:'btn',disabled:i===0,text:'Previous',onclick:function(){i--;show();}}),h('button',{class:'btn primary',text:i+1<set.length?'Next scenario':'Restart',onclick:function(){i=(i+1)%set.length;show();}})));}},h('span',{class:'k',text:LET[k]}),h('span',{text:o.t}));box.appendChild(b);});
  box.appendChild(fb);mount(h('h1',{text:'Junior admin scenarios'}),h('p',{class:'lead',text:'20 short situations to practice thinking like an administrator. They also make good interview stories.'}),box);}
 show();}

function interview(){mount(h('h1',{text:'Interview questions'}),h('p',{class:'lead',text:'Write your own answer first. Then compare it with the EXAMPLE. Use only things you really did or learned. Your notes save in this browser only.'}),
 S.interview.map(function(x,i){var key='iv'+i;var ta=h('textarea',{placeholder:'Your answer in your own words...',value:st.notes[key]||'',oninput:function(e){st.notes[key]=e.target.value;save();}});
  return h('details',{class:'card',style:'margin-bottom:10px'},h('summary',{style:'cursor:pointer;font-weight:700'},(i+1)+'. '+x[0]),h('div',{style:'margin-top:10px'},ta,h('div',{class:'ex',text:x[1]})));}));}

function portfolio(){function copy(t,btn){try{navigator.clipboard.writeText(t);btn.textContent='Copied';setTimeout(function(){btn.textContent='Copy';},1500);}catch(e){}}
 mount(h('h1',{text:'Portfolio and resume bullets'}),h('p',{class:'lead',text:'A simple GitHub README for your labs, plus resume bullets that stay honest. Only use a bullet once you have really done the lab behind it.'}),
 h('h2',{text:'README template'}),h('div',{class:'card'},h('pre',{text:S.portfolio}),h('button',{class:'btn small',text:'Copy',onclick:function(e){copy(S.portfolio,e.target);}})),
 h('p',{class:'note',text:'Everything marked EXAMPLE in the template is a sample to replace with your own work. Hide private details in screenshots.'}),
 h('h2',{text:'Three resume bullets (EXAMPLES to adapt)'}),S.bullets.map(function(b){return h('div',{class:'card',style:'margin-bottom:8px'},h('p',{text:b}),h('button',{class:'btn small',text:'Copy',onclick:function(e){copy(b,e.target);}}));}));}

function plan(){var ck=st.chk;function block(title,arr,pre){return h('div',null,h('h2',{text:title}),h('div',{class:'card'},arr.map(function(p,i){var key=pre+i;return h('label',{class:'chk'},h('input',{type:'checkbox',checked:!!ck[key],onchange:function(e){ck[key]=e.target.checked;save();}}),h('span',null,h('b',{text:p[0]+': '}),p[1]));})));}
 mount(h('h1',{text:'Study plans'}),h('p',{class:'lead',text:'Start light after your Security+ exam on January 9. Check items off as you go.'}),block('30-day plan',S.plan30,'p30_'),block('90-day roadmap',S.plan90,'p90_'));}

function reminders(){mount(h('h1',{text:'Reminders'}),h('p',{class:'lead',text:'Key dates in Central time. Push reminders are set up separately outside this site. You always book the exam yourself.'}),
 h('table',{class:'t'},h('thead',null,h('tr',null,h('th',{text:'When'}),h('th',{text:'What'}))),h('tbody',null,S.reminders.map(function(r){return h('tr',null,h('td',{text:r[0]}),h('td',{text:r[1]}));}))));}

// ---- router ----
function route(){stopTimer();nav();var p=(location.hash||'#/').replace(/^#/,'').split('/').filter(Boolean);var a=p[0]||'';
 if(a==='')home();else if(a==='exam')exam();else if(a==='guide')p[1]?guide(p[1]):guideIdx();else if(a==='practice')practiceIdx();else if(a==='drill')drill(p[1]||'all');else if(a==='mock')mock();else if(a==='labs')labs();else if(a==='scen')scen();else if(a==='interview')interview();else if(a==='portfolio')portfolio();else if(a==='plan')plan();else if(a==='reminders')reminders();else home();}
window.addEventListener('hashchange',route);route();
})();
