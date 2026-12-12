const el=id=>document.getElementById(id)
const key='cnit422.practice.2', ids=bank.map(q=>q.id)
let s={answers:{},topic:-1,difficulty:'Medium',order:ids.slice(),shuffled:false,at:0,missed:null,prior:null,done:false}
try{Object.assign(s,JSON.parse(localStorage.getItem(key)||localStorage.getItem('cnit422.practice.1')||'{}'))}catch{}
if(!['Easy','Medium','Hard'].includes(s.difficulty))s.difficulty='Medium'
s.order=[...new Set((Array.isArray(s.order)?s.order:[]).filter(i=>Number.isInteger(i)&&bank[i]))]
s.order.push(...ids.filter(i=>!s.order.includes(i)))
let page=Math.floor(s.at/25)
const relevant=i=>bank[i].difficulty===s.difficulty&&(s.topic<0||bank[i].topic===s.topic)
const queue=()=>s.order.filter(i=>relevant(i)&&(!s.missed||s.missed.includes(i)))
const answered=i=>s.answers[i]!=null
const right=i=>bank[i].answer===s.answers[i]
const cls=i=>answered(i)?right(i)?'ok':'bad':''
const count=list=>list.filter(answered).length
function save(){try{localStorage.setItem(key,JSON.stringify(s))}catch{el('save').textContent='Progress available for this visit only'}}
function button(name,fn,style=''){
 const b=document.createElement('button');b.textContent=name;b.onclick=fn;b.className=style;return b
}
for(let i=0;i<23;i++){
 const r=12+i*6.4,x=160-r,y=142+r
 el('print').innerHTML+='<path d="M'+x+' '+(y+24)+' Q'+(x+15)+' 180 '+x+' 138 A'+r+' '+r+' 0 1 1 '+(160+r)+' 138 Q'+(174+r)+' 267 '+(98+r)+' 355" stroke-dasharray="'+(116+i*12)+' 7 '+(49+i*7)+' 5"/>'
}
el('filter').innerHTML=['All topics',...topics].map((t,i)=>'<option value="'+(i-1)+'">'+t+' ('+(i?25:200)+')</option>').join('')
function go(n,scroll=true){
 const list=queue()
 s.done=n===list.length&&count(list)===list.length
 s.at=s.done?list.length-1:Math.max(0,Math.min(n,list.length-1))
 page=Math.floor(s.at/25);render()
 if(scroll&&innerWidth<=760)el('quiz').scrollIntoView({block:'start'})
}
function endRetry(){
 if(s.missed){for(const i of s.missed)if(!answered(i))s.answers[i]=s.prior[i]}
 s.missed=null;s.prior=null
}
function choose(t){endRetry();s.topic=t;go(Math.max(0,queue().findIndex(i=>!answered(i))),false)}
function chooseDifficulty(d){
 endRetry();s.difficulty=d
 document.querySelectorAll('.difficultyModes button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.difficulty===d)))
 const list=queue();go(Math.max(0,list.findIndex(i=>!answered(i))),false)
}
document.querySelectorAll('.difficultyModes button').forEach(b=>b.onclick=()=>chooseDifficulty(b.dataset.difficulty))
el('filter').onchange=e=>{choose(+e.target.value);e.target.blur()}
el('shuffle').onclick=()=>{
 const id=queue()[s.at]
 s.shuffled=!s.shuffled
 s.order=ids.slice()
 if(s.shuffled)for(let i=ids.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[s.order[i],s.order[j]]=[s.order[j],s.order[i]]}
 go(s.shuffled?0:queue().indexOf(id),false)
}
function retry(){
 if(s.missed){choose(s.topic);return}
 const missed=queue().filter(i=>cls(i)==='bad')
 if(!missed.length)return
 s.prior={};s.missed=missed
 for(const i of missed){s.prior[i]=s.answers[i];delete s.answers[i]}
 go(0,false)
}
el('retry').onclick=retry
el('reset').onclick=()=>{
 el('resetTitle').textContent='Reset '+(s.topic<0?'all topics':topics[s.topic])+'?'
 el('notice').textContent='This clears your answers for '+(s.topic<0?'all '+ids.filter(relevant).length+' '+s.difficulty+' questions.':'this topic in '+s.difficulty+' mode only. Other topics and modes keep their scores.')
 el('confirm').returnValue='';el('confirm').showModal()
}
el('confirm').onclose=()=>{
 if(el('confirm').returnValue==='yes'){endRetry();ids.filter(relevant).forEach(i=>delete s.answers[i]);go(0,false)}
}
el('prev').onclick=()=>go(s.done?s.at:s.at-1)
el('next').onclick=()=>{
 if(s.done){if(s.missed)choose(s.topic);else go(0);return}
 const list=queue()
 if(s.at===list.length-1&&count(list)<list.length)go(list.findIndex(i=>!answered(i)))
 else go(s.at+1)
}
function map(){
 const list=queue(),g=el('grid');g.replaceChildren()
 list.slice(page*25,page*25+25).forEach((id,j)=>{
 const n=page*25+j,b=button(n+1,()=>go(n),cls(id)+(n===s.at&&!s.done?' current':''))
 b.setAttribute('aria-label','Question '+(n+1)+', '+(answered(id)?right(id)?'correct':'missed':'unanswered'))
 if(n===s.at&&!s.done)b.setAttribute('aria-current','step')
 g.append(b)
 })
 el('backPage').disabled=page===0;el('forwardPage').disabled=(page+1)*25>=list.length
}
el('backPage').onclick=()=>{page--;map()}
el('forwardPage').onclick=()=>{page++;map()}
function render(){
 const list=queue(),id=list[s.at],item=bank[id],n=count(list),good=list.filter(right).length,miss=n-good,pct=n?Math.round(good/n*100):0
 el('summary').innerHTML=[['Answered',n+' <small>/ '+list.length+'</small>'],['Correct',good],['Score',pct+'%']].map(([k,v])=>'<div><span>'+k+'</span><strong>'+v+'</strong></div>').join('')
 el('filter').value=s.topic;el('retry').disabled=!s.missed&&!miss
 el('retry').querySelector('span').textContent=s.missed?'Exit retry':'Retry missed'+(miss?' ('+miss+')':'')
 el('shuffle').classList.toggle('active',s.shuffled);el('shuffle').setAttribute('aria-pressed',s.shuffled)
 el('position').textContent=(s.missed?'Retry · ':'')+(s.done?'Session complete':'Question '+(s.at+1)+' of '+list.length)+' · '+s.difficulty
 el('progress').style.width=100*n/list.length+'%'
 el('type').textContent=s.done?'Results':item.options.length===2?'True / False':'Multiple choice'
 el('label').textContent=s.done?'Review':topics[item.topic]
 el('question').textContent=s.done?good+' correct out of '+n:item.q
 const a=el('answers'),f=el('feedback');a.replaceChildren();f.replaceChildren();f.className=''
 if(s.done){
 a.innerHTML='<div class="finished"><strong>'+pct+'%</strong><p>'+ (miss?miss+' missed. Select a red question to review its explanation.':'All answers correct. You can review any question on the map.')+'</p></div>'
 if(miss)a.append(button('Retry missed',()=>{if(s.missed)endRetry();retry()},'primary'))
 }else{
 item.options.forEach((opt,j)=>{
 const marked=answered(id),chosen=opt===s.answers[id],correct=opt===item.answer
 const b=button('',()=>{if(!answered(id)){s.answers[id]=opt;render()}},'option '+(marked?(correct?'ok':chosen?'bad':''):''))
 b.innerHTML='<b>'+'ABCDE'[j]+'</b>'+opt+(marked&&correct?'<span>✓</span>':chosen?'<span>✕</span>':'')
 b.disabled=marked;a.append(b)
 })
 if(answered(id)){f.className=cls(id);f.innerHTML='<strong>'+(right(id)?'Correct':'Correct answer — '+item.answer)+'</strong><p>'+item.why+'</p><small>'+item.title+' · '+item.source+'</small>'}
 }
 el('prev').disabled=!s.done&&!s.at
 el('next').textContent=s.done?s.missed?'Exit retry':'Review answers':n===list.length&&s.at===list.length-1?'Results →':s.at===list.length-1?'Next unanswered →':'Next →'
 el('next').disabled=!s.done&&s.at===list.length-1&&!answered(id)&&n===list.length-1
 if(el('next').disabled)el('next').textContent='Results →'
 const t=el('topicList');t.replaceChildren()
 topics.forEach((name,i)=>{
 const group=ids.filter(id=>bank[id].difficulty===s.difficulty&&bank[id].topic===i)
 const b=button(name,()=>{choose(i);if(innerWidth<=760)el('quiz').scrollIntoView()},i===s.topic||s.topic===-1&&item.topic===i?'chosen':'')
 b.innerHTML+='<span>'+count(group)+' / '+group.length+'</span>';t.append(b)
 })
 map();save()
}
document.addEventListener('keydown',e=>{
 if(el('practiceArea').hidden||el('confirm').open||e.target.tagName==='SELECT'||e.ctrlKey||e.metaKey||e.altKey||e.repeat)return
 const k=e.key.toLowerCase()
 if(k==='arrowleft'||k==='arrowright'){e.preventDefault();el(k==='arrowleft'?'prev':'next').click();return}
 const buttons=el('answers').children
 if(!s.done){const j=buttons.length===2&&'tf'.includes(k)?'tf'.indexOf(k):'abcde12345'.indexOf(k)%5;buttons[j]?.click()}
})
render()
