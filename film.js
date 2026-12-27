'use strict'
const lang={
 zh:{doc:"zh-Hans",top:"动画短片",title:"一纸租约",sub:"THE LEASE",hook:"父亲把酒店留给了儿子。\n女儿却请他先签个字。",play:["有声播放","暂停","继续播放","再看一次"],select:"点选镜头回看",book:"对白本　/　点选台词跳转",credit:"青砚动画原创。由 Codex AI 编写剧本，用程序绘制角色并制作动画。英文对白为 AI 合成，演员和酒店均属虚构。",who:["父亲","女儿"],
 captions:["酒店归你哥哥。","银器就留给你吧。","那就得让他签个字了，爸。","租约？","房东是谁？","我。","周五，我买下了这栋楼。"],
 notes:["让观众先听见钥匙落桌，再听父亲开口。","他瞥向桌面，分起了家产。","切到女儿。她早就想好了下一步。","手指在签名处停一下，给观众时间看清纸上的字。","他抬起眼睛，身后的窗户亮了一下。","留半秒空白，再让女儿回答。","推近父亲的脸，把接不上话的一拍留给他。","女儿说到日期时才露出笑意。","他又看了一眼桌上的租约。","手指离开纸面，落下片名。"]},
 en:{doc:"en",top:"Animated short",title:"The Lease",sub:"QINGYAN LAB",hook:"He left the hotel to his son.\nHis daughter brought the paperwork.",play:["Play with sound","Pause","Resume","Play again"],select:"Replay a shot",book:"Script  /  Jump to a line",credit:"An original by Qingyan Lab. Written and animated in code by Codex AI, with synthetic English voices. The characters and hotel are fictional.",who:["Father","Daughter"],
 captions:["Your brother gets\nthe hotel.","You can keep the silver.","Then he’ll need to\nsign this, Dad.","A lease?","Who’s the landlord?","I am.","I bought the building\non Friday."],
 notes:["The key hits the desk before either character speaks.","A glance at the desk as he divides the estate.","She already knows her next move.","A fingertip holds the shot on the signature line.","A flash catches the window as he looks up.","A half-beat before she answers.","Hold close on the reply he can’t quite manage.","The smile comes with the date.","His gaze returns to the lease.","Her hand leaves the page. Cut to the title."]},
 ja:{doc:"ja",top:"短編アニメ",title:"貸主",sub:"THE LEASE",hook:"父はホテルを息子に譲った。\n娘は一枚の書類を差し出した。",play:["音声つきで再生","一時停止","再開","もう一度見る"],select:"カットを選んで再生",book:"台本　/　セリフから再生",credit:"青砚アニメーションのオリジナル作品。Codex AI が脚本を執筆し、作画と動きをコードで制作。英語の音声は AI 合成です。人物とホテルは架空です。",who:["父","娘"],
 captions:["ホテルは兄さんに譲る。","お前には銀食器をやろう。","なら兄さんのサインがいるわね、\nお父さん。","賃貸契約書？","貸主は誰だ？","私よ。","金曜日にこのビルを買ったの。"],
 notes:["鍵が机に落ちてから、父の声が入る。","遺産の話をしながら机に目をやる。","娘の答えはもう決まっている。","署名欄に指を置き、書類を読む間を作る。","父が顔を上げると、背後の窓が光る。","答える前に少し間を置く。","言葉に詰まる父の表情に寄る。","曜日を口にしたところで娘が微笑む。","父の視線が契約書に戻る。","指が紙を離れ、タイトルが浮かぶ。"]}
}
const $=id=>document.getElementById(id),v=document.querySelector("video")
const frames=[0,32,142,196,254,301,334,354,417,440],times=[[1.167,3.61,0],[4.22,5.98,0],[6.29,8.15,1],[9.463,10.473,0],[10.96,12.22,0],[12.92,13.963,1],[15.09,17.262,1]]
const nav=[...document.querySelectorAll("nav button")],pad=x=>String(x).padStart(2,"0"),stamp=t=>"00:"+pad(Math.floor(t))
let code="",copy,idx=-1,tracks={}
if(typeof VTTCue==="function" && v.addTextTrack){
 for(let [tag,t] of Object.entries(lang)){
  const track=v.addTextTrack("captions",({zh:"中文",en:"English",ja:"日本語"})[tag],t.doc)
  track.mode="hidden"
  times.forEach(([start,end],i)=>{
   let line=new VTTCue(start,end,t.captions[i])
   line.snapToLines=false; line.line=69; line.size=95; line.position=50; line.align="center"
   track.addCue(line)
  })
  track.mode="disabled";tracks[tag]=track
 }
}
function start(time){
 if(typeof time==="number")v.currentTime=time
 v.muted=false;v.play().catch(()=>{if(v.error)$("play").hidden=true})
}
function label(){
 let on=!v.ended&&!v.paused
 $("play").querySelector("span").textContent=copy.play[on?1:v.ended?3:v.currentTime>0?2:0]
 $("play").querySelector("path").setAttribute('d',on?'M3 2H8V18H3Z M12 2H17V18H12Z':'M4 1L18 10L4 19Z')
}
function sync(t){
 if(!tracks[code]){$("captions").textContent=copy.captions[times.findIndex(x=>t>=x[0]&&t<x[1])]||""}
 let i=0;while(i<9&&t*24+.0001>=frames[i+1])i++
 if(idx===i)return
 idx=i
 ;[...$("strip").children].forEach((b,j)=>b.setAttribute("aria-current",String(j===i)))
 $("cur").value=pad(i+1)+" / 10"
 let k=frames[i]
 $("stamp").textContent=(k/24).toFixed(2)+"s"
 $("about").textContent=copy.notes[i]
}
function setLang(key){
 code=key;copy=lang[key];idx=-1
 document.documentElement.lang=copy.doc;document.title=copy.title+" · Qingyan Lab"
 nav.forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.l===code)))
 for(const [tag,tr] of Object.entries(tracks))tr.mode=tag===key?"showing":"disabled"
 for(let [id,field] of Object.entries({kicker:"top",name:"title",line:"hook",pick:"select",book:"book",how:"credit"}))$(id).textContent=copy[field]
 $("sub").textContent=copy.sub+"　·　00:20　·　9:16"
 v.setAttribute("aria-label",copy.title);$("strip").setAttribute("aria-label",copy.select)
 $("strip").replaceChildren()
 frames.forEach((k,i)=>{
  let b=document.createElement("button");b.type="button"
  b.title=pad(i+1)+" / "+copy.notes[i];b.setAttribute("aria-label",b.title)
  b.style.backgroundPosition=(100*i/9)+"% 0"
  b.addEventListener("click",()=>start((k+.2)/24))
  $("strip").append(b)
 })
 $("script").replaceChildren()
 times.forEach(([t,,who],i)=>{
  let b=document.createElement("button");b.type="button"
  for(let text of [stamp(t),copy.who[who],copy.captions[i].replace(/\n/g,key==="en"?" ":"")]){
   let s=document.createElement("span");s.textContent=text;b.append(s)
  }
  b.addEventListener("click",()=>{v.scrollIntoView({block:"center"});start(Math.max(0,t-.11))})
  $("script").append(b)
 })
 sync(v.currentTime);label()
}
for(let b of nav)b.onclick=()=>{location.hash=b.dataset.l}
function readLang(){
 const key=location.hash.slice(1),fallback=(navigator.language||"").slice(0,2)
 setLang(Object.keys(lang).includes(key)?key:["zh","ja"].includes(fallback)?fallback:"en")
}
window.addEventListener("hashchange",readLang)
$("play").onclick=()=>v.paused||v.ended?start(v.ended?0:undefined):v.pause()
for(const e of ['pause','play','seeked','ended','loadedmetadata'])v.addEventListener(e,()=>{sync(v.currentTime);label()})
if(v.requestVideoFrameCallback){const tick=(_,metadata)=>{sync(metadata.mediaTime);v.requestVideoFrameCallback(tick)};v.requestVideoFrameCallback(tick)}
else v.ontimeupdate=()=>sync(v.currentTime)
readLang()
