const $=s=>document.querySelector(s),all=s=>document.querySelectorAll(s)
const icons=[
'M3 3h18v18H3z M3 17l6-6 4 4 3-3 5 5 M15 8h1v1h-1z',
'M4 7V4h16v3 M12 4v16 M8 20h8',
'M3 6h12v12H3z M15 10l6-4v12l-6-4',
'M9 17V5l11-2v12 M9 17a3 3 0 1 1-3-3h3 M20 15a3 3 0 1 1-3-3h3',
'M4 20v-7h3v7z M11 20V4h3v16z M18 20V9h3v11z',
'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0 M9 9a3 3 0 1 1 4 3l-1 1v1 M12 17h.01',
'M4 9V4h5 M15 4h5v5 M20 15v5h-5 M9 20H4v-5',
'M4 12l5 5L20 6','M5 5l14 14M19 5L5 19','M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0 M12 7v5l3 2']
function icon(n){return '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="'+icons[n]+'"/></svg>'}
const ms=86400000,day=Math.floor(Date.now()/ms),num=day-20801,idx=(num%10+10)%10
const ids=[(idx+1)%10,(idx*3+2)%10,(idx*7)%10,(idx*9+3)%10]
const names=['Image','Text','Video','Music'],questions=['Which image is AI-generated?','Which passage did AI write?','Which video is AI-generated?','Which song was made with AI?']
let seed=day*101
const key=names.map(()=>((seed=seed*16807%2147483647)%2))
const pic=SECOND_LOOK_PAIRS[ids[0]],story=writing[ids[1]]
const link=(url,title)=>'<a target="_blank" rel="noopener" href="'+url+'">'+title+'</a>'
const photoCredit=p=>p.note+' '+link(p.source,'Source')+(p.license?' · '+link(p.license.url,p.license.name):'')
function attribution([title,url,license]){
 const rights=license==='Mixkit Free'?'https://mixkit.co/license/modal/videoFree/':license==='CC0'?'https://creativecommons.org/publicdomain/zero/1.0/':license==='Public domain'?null:'https://creativecommons.org/licenses/'+license.slice(3).toLowerCase().replace(' ','/')+'/'
 return link(url,title)+' · '+(rights?link(rights,license):license)
}
function sources(pair){
 return '<span class="sources">Human · '+attribution(pair[1])+'<br>AI · '+attribution(pair[2])+'</span>'
}
const credits=[photoCredit(pic),story[3],sources(clips[ids[2]]),sources(tunes[ids[3]])]
let historyData={}
try{historyData=JSON.parse(localStorage.getItem('secondlook4'))||{}}catch{}
let state=historyData[day]||{answers:[],round:0},dialog=$('dialog')
function save(){historyData[day]=state;try{localStorage.setItem('secondlook4',JSON.stringify(historyData))}catch{}}
function openBox(html){$('article').innerHTML=html;dialog.showModal()}
$('#close').onclick=()=>dialog.close()
dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
$('#help').innerHTML=icon(5)
$('#help').onclick=()=>openBox('<h2>How to play</h2><p>Four rounds, one point each. Find the AI creation in each pair. Choose A or B to lock in your answer.</p><p>Zoom in on photos, read both excerpts, and replay the clips as often as you like. Videos are silent. Each song plays for ten seconds. Listen for details in the vocals, arrangement and production.</p><p>Everyone gets the same set at midnight UTC. This edition rotates through ten sets. Scores stay on this device.</p>')
$('#stats').innerHTML=icon(4)
$('#stats').onclick=()=>{
let scores=Object.values(historyData).filter(x=>x.round===4).map(x=>x.score),streak=0,k=state.round===4?day:day-1
while(historyData[k--]?.round===4)streak++
openBox('<h2>Your stats</h2><p>Games finished · '+scores.length+'</p><p>Perfect games · '+scores.filter(x=>x===4).length+'</p><p>Current streak · '+streak+' days</p><small>Saved in this browser</small>')}
$('#credits').onclick=()=>openBox('<h2>Credits</h2><p>Human photos, cropped for display</p>'+SECOND_LOOK_PAIRS.map(p=>'<p>'+photoCredit(p)+'</p>').join('')+'<h3>Literature</h3>'+writing.map(x=>x[3]).join('<br>')+'<h3>Videos and songs</h3><p>Video excerpts are cropped, resized and muted. Song excerpts are trimmed, faded and volume-matched. Each excerpt retains its listed license. AI songs may include human-written lyrics or production.</p>'+[...clips,...tunes].map(pair=>'<p>'+pair[0]+sources(pair)+'</p>').join(''))
function tick(){
let left=Math.ceil(((day+1)*ms-Date.now())/1000)
if(left<=0)return location.reload()
$('#clock').innerHTML=icon(9)+' Next challenge in '+(left===86400?'24:00:00':new Date(left*1000).toISOString().slice(11,19))
}
tick();setInterval(tick,1000)
function render(){
const {round:r,answers:a}=state,done=a.length>r,score=a.filter((x,i)=>x===key[i]).length
let track='<div class="track">'+names.map((s,i)=>'<div class="'+(i===r?'active':i<r?'past':'')+'">'+icon(i<r?(a[i]===key[i]?7:8):i)+s+'</div>').join('<b></b>')+'</div>'
if(r===4){
let line=['The robots have added you to their friends list.','You spotted one. The other three have your email now.','Half human, half firmware. Perfectly balanced.','One bot slipped past you. It was wearing a very good hat.','Four for four. The robots want you to take a CAPTCHA.'][score]
$('#game').innerHTML='<div class="results"><div class="score">'+score+' / 4</div><h2>'+line+'</h2>'+track+'<button class="primary" id="share">Share results</button><details><summary>Review answers</summary>'+credits.map((s,i)=>'<p>'+names[i]+' · AI was '+ 'AB'[key[i]]+' · You chose '+'AB'[a[i]]+(i<2?'<br>Human work · ':'')+s+'</p>').join('')+'</details></div>'
$('#share').onclick=async()=>{
let t='Second Look • '+new Date(ms*day).toISOString().slice(0,10)+'\nHuman vs Robot '+score+'/4\n'+a.map((x,i)=>x===key[i]?'🟩':'🟥').join('')+ (location.protocol.startsWith('http')?'\n'+location.href:'')
try{await navigator.clipboard.writeText(t);$('#share').textContent='Copied!'}catch{openBox('<h2>Copy results</h2><textarea readonly></textarea>');$('textarea').value=t;$('textarea').select()}}
return}
function card(j){
let ai=j===key[r],letter='AB'[j],img=ai?pic.ai:pic.real,id=ids[r]+10*ai
let body=['<img src="'+img.src+'" alt="'+img.alt+'"><button class="zoom" aria-label="Enlarge '+letter+'">'+icon(6)+'</button>','<blockquote>'+story[1+Number(ai)]+'</blockquote>','<video muted playsinline controls preload="auto" aria-label="Clip '+letter+'" src="media/v'+id+'.mp4"></video>','<div class="music"><div>'+(r===3?tunes[ids[3]][3][Number(ai)]:[]).map(h=>'<i style="height:'+Math.max(3,h)+'px"></i>').join('')+'</div><audio controls aria-label="Song '+letter+'" src="media/m'+id+'.wav"></audio></div>'][r]
return '<div class="card '+(done?(ai?'correct':'human'):'')+'"><div class="media">'+body+'<span class="letter">'+letter+'</span></div><button class="pick" '+(done?'disabled':'')+'>'+(done?(ai?'AI-generated':'Human-made')+(a[r]===j?' · Your pick':''):'Choose '+letter)+'</button></div>'}
$('#game').innerHTML=track+'<h2>'+questions[r]+'</h2><div class="choices type'+r+'">'+card(0)+card(1)+'</div>'+(done?'<div class="feedback"><div><strong>'+(a[r]===key[r]?'Correct!':'Fooled this time!')+'</strong> '+credits[r]+'</div><button class="primary" id="next">'+(r===3?'See results':'Next round')+' →</button></div>':'<p class="hint">'+['Use the expand icon to inspect each image.','Compare the voice and rhythm of each excerpt.','Replay either five-second clip as often as you like.','Listen to both ten-second excerpts. Headphones recommended.'][r]+'</p>')
all('.zoom').forEach(el=>el.onclick=()=>openBox(el.previousElementSibling.outerHTML))
all('audio').forEach(el=>el.ontimeupdate=()=>{
 const bars=el.parentElement.querySelectorAll('i')
 bars.forEach((bar,i)=>bar.classList.toggle('played',i<bars.length*el.currentTime/10))
})
all('video,audio').forEach(el=>el.onplay=()=>all('video,audio').forEach(m=>{if(el!==m)m.pause()}))
all('.pick').forEach((el,i)=>el.onclick=()=>{if(done)return;a.push(i);save();render();$('#next').focus({preventScroll:true});$('#next').scrollIntoView({block:'nearest'})})
if(done)$('#next').onclick=()=>{state.round++;state.score=score;save();render();window.scrollTo(0,0)}
}
render()

