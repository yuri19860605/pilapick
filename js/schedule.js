/* 필라픽 · 일정: 월 캘린더, 센터 주간 시간표, 강사 개인 일정, 회원 예약·수강권
   수업(S.classes)은 매주 반복되는 틀이고, 날짜별 실제 수업은 틀 + 대강 공고(r.cls) + 예약(S.books)으로 계산합니다.
   - 대강 확정 시 그날 수업의 담당 강사가 자동으로 바뀝니다.
   - 시간이 겹치는 강사는 추천 점수가 깎이고, 단골 우선 알림 대상에서 빠집니다.
   - 수강권·결제는 시연용 모의 처리입니다(실제 결제 없음). */
var EVK={class:"수업",seek:"대강 구하는 중",sub:"대강",me:"내 일정",pend:"지원 중",trial:"체험",booked:"예약",open:"예약 가능",covered:"대강 요청"};
var PACKS=[{n:5,p:125000,days:60},{n:10,p:240000,days:90}];

function K(id){return S.classes.filter(function(c){return c.id===id})[0]}
function nm(id){return (T(id)||{name:"-"}).name}
function pad(n){return (n<10?"0":"")+n}
function mins(t){var p=String(t||"0:0").split(":");return +p[0]*60+ +p[1]}
function byTime(a,b){return a.time<b.time?-1:a.time>b.time?1:0}
function dowOf(d){return new Date(d+"T00:00:00").getDay()}
function isPast(d,t){return new Date(d+"T"+(t||"23:59")+":00")<new Date()}
function occ(d){return S.classes.filter(function(c){return c.dow===dowOf(d)}).sort(byTime)}
function reqFor(c,d){return S.reqs.filter(function(r){return r.cls===c.id&&r.date===d})[0]}
function effTid(c,d){var r=reqFor(c,d);return r&&r.chosen?r.chosen:c.tid}
function booksOf(c,d){return S.books.filter(function(b){return b.cls===c.id&&b.date===d})}
function ownerKey(){return S.role==="teacher"?S.me:S.role==="member"?"m:"+(S.member||"guest"):"c"}
function cname(){return S.center.name||"필라픽 스튜디오"}

/* ---------- 강사 일정과 충돌 ---------- */
function tEvents(tid,d){var out=[];
 occ(d).forEach(function(c){var r=reqFor(c,d),e=effTid(c,d);
  if(c.tid===tid&&r&&!r.chosen)out.push({k:"covered",time:c.time,title:c.title,sub:"대강 구하는 중"});
  else if(c.tid===tid&&e!==tid)out.push({k:"covered",time:c.time,title:c.title,sub:"대강: "+nm(e)});
  else if(e===tid)out.push({k:"class",time:c.time,title:c.title,sub:(c.tid!==tid?"대강 · ":"")+cname()+" · 예약 "+booksOf(c,d).length+"/"+c.cap})});
 S.reqs.forEach(function(r){if(r.date!==d||r.kind==="job")return;
  if(r.chosen===tid&&!r.cls)out.push({k:"sub",time:r.time,title:r.type+" 대강",sub:r.gu||r.area});
  else if(!r.chosen&&r.apps.indexOf(tid)>-1)out.push({k:"pend",time:r.time,title:r.type+" 대강",sub:"결과 대기"})});
 S.sched.forEach(function(s){if(s.o===tid&&s.date===d)out.push({k:"me",time:s.time,title:s.title,id:s.id})});
 return out.sort(byTime)}
function conflictFor(tid,r){if(!r||r.kind==="job")return"";
 var e=tEvents(tid,r.date).filter(function(x){return(x.k==="class"||x.k==="sub"||x.k==="me")&&Math.abs(mins(x.time)-mins(r.time))<60})[0];return e?e.title:""}
function busy(tid,d,time){return!!conflictFor(tid,{date:d,time:time})}

/* ---------- 역할별 하루 일정 ---------- */
function cEvents(d){var out=[];
 occ(d).forEach(function(c){var r=reqFor(c,d),bk=booksOf(c,d);
  out.push({k:r&&!r.chosen?"seek":"class",time:c.time,title:c.title,cls:c.id,req:r,names:bk.map(function(b){return b.who}),sub:nm(effTid(c,d))+" 강사 · 예약 "+bk.length+"/"+c.cap})});
 S.trials.forEach(function(t){if(t.mine&&t.date===d)out.push({k:"trial",time:t.time,title:t.type+" 체험",sub:"신청 "+t.apps.length+"/"+t.seats})});
 S.reqs.forEach(function(r){if(r.mine&&!r.cls&&r.kind!=="job"&&r.date===d)out.push({k:"sub",time:r.time,title:r.type+" 대강 공고",sub:r.chosen?"확정: "+nm(r.chosen):"구하는 중 · 지원 "+r.apps.length+"명"})});
 return out}
function mEvents(d){var out=[],me=S.member;
 occ(d).forEach(function(c){var mine=booksOf(c,d).filter(function(b){return b.who===me})[0],left=c.cap-booksOf(c,d).length,r=reqFor(c,d);
  var sub=(r&&!r.chosen?"강사 확정 대기":nm(effTid(c,d))+" 강사")+" · "+cname();
  if(mine)out.push({k:"booked",time:c.time,title:c.title,sub:sub,bid:mine.id});
  else out.push({k:"open",time:c.time,title:c.title,cls:c.id,left:left,sub:sub+" · 남은 자리 "+left+"/"+c.cap+" · 단건 "+won(c.price)})});
 S.trials.forEach(function(t){if(t.date===d)out.push({k:"trial",time:t.time,title:t.type+" 체험 · "+t.center,tid:t.id,done:me&&t.apps.indexOf(me)>-1,left:t.seats-t.apps.length,sub:"체험 "+(t.price?won(t.price):"무료")+" · 남은 자리 "+(t.seats-t.apps.length)})});
 return out}
function dayEvents(d){
 var out=S.role==="teacher"?tEvents((T(S.me)||S.teachers[0]).id,d):S.role==="center"?cEvents(d):mEvents(d);
 if(S.role!=="teacher")S.sched.forEach(function(s){if(s.o===ownerKey()&&s.date===d)out.push({k:"me",time:s.time,title:s.title,id:s.id})});
 return out.sort(byTime)}

/* ---------- 화면 ---------- */
function calendar(){var c=S.cal,y=+c.ym.slice(0,4),m=+c.ym.slice(5)-1,start=new Date(y,m,1).getDay(),n=new Date(y,m+1,0).getDate(),today=plus(0);
 var h='<div class="card"><div class="row calhead"><div class="calnav"><button class="btn ghost sm" data-act="calnav" data-d="-1" aria-label="이전 달">‹</button><strong class="calt">'+y+'년 '+(m+1)+'월</strong><button class="btn ghost sm" data-act="calnav" data-d="1" aria-label="다음 달">›</button></div><button class="btn ghost sm" data-act="caltoday">오늘</button></div><div class="calgrid">';
 h+=DAYS.map(function(d,i){return '<div class="cdow'+(i===0?' sun':'')+'">'+d+'</div>'}).join("");
 for(var i=0;i<start;i++)h+='<div></div>';
 for(var d=1;d<=n;d++){var ds=c.ym+"-"+pad(d),ev=dayEvents(ds),kinds=[];
  ev.forEach(function(e){if(kinds.indexOf(e.k)<0)kinds.push(e.k)});
  h+='<button class="cell'+(ds===today?' today':'')+(ds===c.sel?' sel':'')+'" data-act="calsel" data-d="'+ds+'" aria-label="'+(m+1)+'월 '+d+'일, 일정 '+ev.length+'개"><span class="dn">'+d+'</span><span class="dots">'+kinds.slice(0,4).map(function(k){return '<i class="dot k-'+k+'"></i>'}).join("")+'</span></button>'}
 var lg={center:["class","seek","sub","trial","me"],teacher:["class","sub","pend","covered","me"],member:["booked","open","trial","me"]}[S.role];
 return h+'</div><div class="legend">'+lg.map(function(k){return '<span><i class="dot k-'+k+'"></i>'+EVK[k]+'</span>'}).join("")+'</div></div>'}

function evRow(e,d){var past=isPast(d,e.time),a="",x="";
 if(S.role==="center"&&e.cls){
  if(!past){if(e.req&&!e.req.chosen)a='<span class="tag warn">지원 '+e.req.apps.length+'명</span><button class="btn ghost sm" data-tab="board">공고 보기</button>';
   else if(e.req)a='<span class="tag ok">대강 확정</span>';
   else a='<button class="btn sm" data-act="seek" data-cls="'+e.cls+'" data-d="'+d+'">대강 구하기</button>'}
  if(e.names.length)x='<details class="sub"><summary>예약자 '+e.names.length+'명</summary><div class="mute">'+e.names.map(esc).join(", ")+'</div></details>'}
 if(e.k==="open"&&!past)a=e.left>0?'<button class="btn sm" data-act="book" data-cls="'+e.cls+'" data-d="'+d+'">예약</button>':'<span class="tag">마감</span>';
 if(e.k==="booked"&&!past)a='<button class="btn ghost sm" data-act="cancelbk" data-id="'+e.bid+'">예약 취소</button>';
 if(e.k==="trial"&&e.tid&&!past)a='<button class="btn ghost sm" data-act="tapply" data-id="'+e.tid+'"'+(e.left<1&&!e.done?' disabled':'')+'>'+(e.done?'신청 취소':'체험 신청')+'</button>';
 if(e.k==="me")a='<button class="btn ghost sm" data-act="delme" data-id="'+e.id+'" aria-label="일정 삭제">삭제</button>';
 return '<div class="ev'+(past?' past':'')+'"><span class="evt">'+esc(e.time)+'</span><i class="dot k-'+e.k+'"></i><div class="evb"><strong>'+esc(e.title)+'</strong><div class="mute">'+esc(e.sub||EVK[e.k])+'</div>'+x+'</div><div class="eva">'+a+'</div></div>'}

function dayDetail(){var d=S.cal.sel,ev=dayEvents(d);
 return '<div class="card"><h2>'+dlabel(d)+(d===plus(0)?' · 오늘':'')+'</h2>'+(ev.length?ev.map(function(e){return evRow(e,d)}).join(""):'<div class="mute">이 날은 일정이 없어요.</div>')+'</div>'}

function passCard(){var me=S.member,p=S.passes[me],ok=p&&p.left>0&&p.until>=plus(0);
 return '<div class="card pass"><div class="row"><div><strong>'+ico("star")+' 내 수강권</strong><div class="mute">'+(S.user?(ok?'남은 '+p.left+'회 · '+dlabel(p.until)+'까지':'보유한 수강권이 없어요. 수강권이 없으면 단건 결제로 예약돼요.'):'로그인하면 수강권을 구매하고 예약할 수 있어요.')+'</div></div><div style="display:flex;gap:8px;flex-wrap:wrap">'+
  PACKS.map(function(k){return '<button class="btn ghost sm" data-act="buypass" data-n="'+k.n+'">'+k.n+'회권 '+won(k.p)+'</button>'}).join("")+'</div></div><p class="mute" style="margin:8px 0 0">결제는 시연용 모의 처리입니다. 수업 2시간 전까지 취소하면 수강권 1회가 복구되고, 이후 취소는 차감됩니다.</p></div>'}

function persForm(){
 return '<div class="card"><h2>내 일정 추가</h2><div class="grid"><div><label for="ps-d">날짜</label><input id="ps-d" type="date" value="'+S.cal.sel+'"></div><div><label for="ps-t">시간</label><input id="ps-t" type="time" value="14:00"></div><div><label for="ps-n">내용</label><input id="ps-n" maxlength="30" placeholder="'+(S.role==="member"?'예: 개인 운동, 병원':'예: 개인 수업, 세미나')+'"></div></div><p style="margin:12px 0 0"><button class="btn" data-act="addme">일정 추가</button></p></div>'}

function weekTable(){
 var cols=[1,2,3,4,5,6,0];
 return '<div class="card"><h2>주간 시간표</h2><div class="scroll"><div class="week">'+cols.map(function(dw){var cs=S.classes.filter(function(c){return c.dow===dw}).sort(byTime);
  return '<div class="wcol"><div class="wh">'+DAYS[dw]+'</div>'+(cs.length?cs.map(function(c){return '<div class="blk"><b>'+c.time+'</b> '+ICON[c.type]+' '+esc(c.type)+'<div class="mute">'+esc(c.form)+'<br>'+esc(nm(c.tid))+' · 정원 '+c.cap+'</div><button class="x" data-act="delcls" data-id="'+c.id+'" aria-label="수업 삭제">×</button></div>'}).join(""):'<div class="wempty">-</div>')+'</div>'}).join("")+'</div></div>'+
  '<h2 style="margin-top:18px;font-size:16px">수업 추가</h2><div class="grid"><div><label for="kc-d">요일</label><select id="kc-d">'+[1,2,3,4,5,6,0].map(function(i){return '<option value="'+i+'">'+DAYS[i]+'요일</option>'}).join("")+'</select></div><div><label for="kc-t">시작 시간</label><input id="kc-t" type="time" value="10:00"></div><div><label for="kc-ty">종류</label><select id="kc-ty">'+opts(TYPES,S.center.type)+'</select></div><div><label for="kc-f">수업 형태</label><select id="kc-f">'+opts(FORMS,S.center.form)+'</select></div><div><label for="kc-th">담당 강사</label><select id="kc-th">'+S.teachers.map(function(t){return '<option value="'+esc(t.id)+'">'+esc(t.name)+'</option>'}).join("")+'</select></div><div><label for="kc-c">정원</label><input id="kc-c" type="number" min="1" max="30" value="6"></div><div><label for="kc-p">단건 수업료(원)</label><input id="kc-p" type="number" min="0" step="1000" value="25000"></div><div><label for="kc-y">대강비(원)</label><input id="kc-y" type="number" min="0" step="1000" value="45000"></div></div><p style="margin:12px 0 0"><button class="btn" data-act="addcls">수업 추가</button></p></div>'}

function sched(){var h="";
 if(S.role==="member")h+=passCard();
 h+=calendar()+dayDetail();
 if(S.role==="center")h+=weekTable();
 return h+persForm()}

/* ---------- 동작 (처리했으면 토스트 문장을, 아니면 undefined 반환) ---------- */
function doBook(c,d){var me=S.member;
 if(!me)return"이름 정보가 없어요. 로그인해 주세요";
 if(isPast(d,c.time))return"이미 지난 수업이에요";
 var bk=booksOf(c,d);
 if(bk.some(function(b){return b.who===me}))return"이미 예약한 수업이에요";
 if(bk.length>=c.cap)return"마감되었습니다";
 var p=S.passes[me],how="drop";if(p&&p.left>0&&p.until>=d){p.left--;how="pass"}
 S.books.push({id:"b"+Date.now(),cls:c.id,date:d,who:me,how:how});
 return how==="pass"?"예약했어요. 수강권 1회를 사용했어요 (남은 "+p.left+"회)":"예약했어요. 수강권이 없어 단건 "+won(c.price)+"(모의 결제)로 처리돼요"}
function doCancel(id){var b=S.books.filter(function(x){return x.id===id})[0];if(!b)return"";var c=K(b.cls),p=S.passes[b.who];
 S.books=S.books.filter(function(x){return x.id!==id});
 var early=c?new Date(b.date+"T"+c.time+":00").getTime()-Date.now()>=2*3600000:true;
 if(b.how==="pass"){if(early&&p){p.left++;return"취소했어요. 수강권 1회가 복구됐어요"}return"취소했어요. 수업 2시간 전 이후라 수강권 1회가 차감돼요"}
 return"취소했어요"+(early?"":" (2시간 전 이후 취소는 단건 요금이 환불되지 않아요)")}

function schedAct(a,b){var d=b.dataset.d,id=b.dataset.id;
 if(a==="calnav"){var x=new Date(+S.cal.ym.slice(0,4),+S.cal.ym.slice(5)-1+(+d),1);S.cal.ym=x.getFullYear()+"-"+pad(x.getMonth()+1);S.cal.sel=S.cal.ym===plus(0).slice(0,7)?plus(0):S.cal.ym+"-01";return""}
 if(a==="caltoday"){S.cal.ym=plus(0).slice(0,7);S.cal.sel=plus(0);return""}
 if(a==="calsel"){S.cal.sel=d;S.cal.ym=d.slice(0,7);return""}
 if(a==="seek"){var c=K(b.dataset.cls);
  if(reqFor(c,d))return"이미 대강 공고가 올라가 있어요";
  var pz=priFor(c.type,d,c.time,60,c.tid);
  S.reqs.unshift({id:"r"+Date.now(),date:d,time:c.time,type:c.type,form:c.form,area:S.center.area,gu:S.center.gu,dong:S.center.dong,pay:c.pay||45000,note:c.title+" 수업 대강",apps:[],chosen:null,added:false,mine:true,cls:c.id,pri:pz.pri});
  return pz.msg||"대강 공고를 올렸어요"}
 if(a==="book")return doBook(K(b.dataset.cls),d);
 if(a==="cancelbk")return doCancel(id);
 if(a==="buypass"){var k=PACKS.filter(function(x){return x.n===+b.dataset.n})[0],p=S.passes[S.member]||(S.passes[S.member]={left:0,until:plus(0)});
  if(!confirm(k.n+"회권 "+won(k.p)+"을 구매할까요? (시연용 모의 결제입니다)"))return"";
  p.left+=k.n;p.until=plus(k.days);return k.n+"회 수강권을 구매했어요 (모의 결제)"}
 if(a==="addcls"){var t=g("kc-t").value,cap=parseInt(g("kc-c").value,10);if(!t||!(cap>0))return"시간과 정원을 입력하세요";
  var ty=g("kc-ty").value,fm=g("kc-f").value;
  S.classes.push({id:"k"+Date.now(),dow:+g("kc-d").value,time:t,type:ty,form:fm,title:ICON[ty]+" "+ty+" · "+fm,tid:g("kc-th").value,cap:cap,price:parseInt(g("kc-p").value,10)||0,pay:parseInt(g("kc-y").value,10)||45000});return"수업을 추가했어요"}
 if(a==="delcls"){if(!confirm("이 수업과 예약을 삭제할까요?"))return"";S.classes=S.classes.filter(function(c){return c.id!==id});S.books=S.books.filter(function(x){return x.cls!==id});return"수업을 삭제했어요"}
 if(a==="addme"){var dd=g("ps-d").value,tt=g("ps-t").value,nn=g("ps-n").value.trim();if(!dd||!tt||!nn)return"날짜, 시간, 내용을 입력하세요";
  S.sched.push({id:"e"+Date.now(),o:ownerKey(),date:dd,time:tt,title:nn});S.cal.sel=dd;S.cal.ym=dd.slice(0,7);return"일정을 추가했어요"}
 if(a==="delme"){S.sched=S.sched.filter(function(x){return x.id!==id});return"일정을 삭제했어요"}}
