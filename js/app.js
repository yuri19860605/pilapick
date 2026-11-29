function notice(r){var c=S.center.name?S.center.name+" ":"";return (priActive(r)?"[단골 우선] ":r.kind==="job"?"[채용] ":"[급구] ")+c+head(r)+" "+loc(r)+" "+(r.form||"")+" 구합니다.\n수업당 "+won(r.pay)+(r.note?"\n"+r.note:"")+"\n지원: "+location.href}
function copyText(t){function ok(){toast("알림 문구를 복사했습니다. 단톡방에 붙여넣으세요")}
 function fb(){var x=document.createElement("textarea");x.value=t;document.body.appendChild(x);x.select();try{document.execCommand("copy");ok()}catch(e){toast("복사하지 못했습니다")}document.body.removeChild(x)}
 if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(ok,fb)}else{fb()}}
function render(){
 var au=S.tab==="auth";
 if(!au){if(S.tab==="my"&&!S.user)S.tab="board";if(S.tab!=="my"&&S.tab!=="sched"){if(S.role==="member")S.tab="trial";else if(S.role==="teacher"&&S.tab==="trial")S.tab="board"}}
 document.querySelectorAll("[data-role]").forEach(function(b){b.setAttribute("aria-pressed",b.dataset.role===S.role)});
 g("seg").style.display=S.user?"none":"";
 g("who").innerHTML=S.user?'<span class="tag hot">'+ROLE[S.user.role]+'</span> <strong>'+esc(S.user.name)+'</strong> <button class="btn ghost sm" data-act="logout">로그아웃</button>':'<button class="btn sm" data-act="login">로그인 · 가입</button>';
 document.querySelector(".tabs").style.display=au?"none":"";
 document.querySelectorAll("[data-tab]").forEach(function(b){b.setAttribute("aria-selected",b.dataset.tab===S.tab);b.style.display=(b.dataset.tab==="my"?!!S.user:b.dataset.tab==="sched"?true:(S.role==="member"?b.dataset.tab==="trial":(S.role==="teacher"?b.dataset.tab!=="trial":true)))?"":"none"});
 g("hero").innerHTML=au?"":hero();var tt=g("ttl");tt.innerHTML=(S.role==="center"&&S.center.name)?ICON[S.center.type]+" "+esc(S.center.name)+"<small>필라픽으로 대강·구인·체험을 관리 중</small>":"필라픽<small>회원·센터·강사를 하나로 잇는 필라픽</small>";
 g("app").innerHTML=au?auth():(S.tab==="my"?my():S.tab==="sched"?sched():(S.tab==="board"?board():(S.tab==="trial"?trial():pay())))}

var GATE={post:1,apply:1,tapply:1,addtrial:1,fav:1,review:1,seek:1,book:1,cancelbk:1,buypass:1,addcls:1};
document.addEventListener("click",function(e){
 var b=e.target.closest("button");if(!b)return;
 if(b.dataset.role){S.role=b.dataset.role;S.tab=b.dataset.role==="member"?"trial":"board";save();return render()}
 if(b.dataset.tab){S.tab=b.dataset.tab;save();return render()}
 if(b.dataset.ar){S.ar=b.dataset.ar;return render()}
 var a=b.dataset.act,id=b.dataset.id;if(!a)return;
 if(a==="login"){S.am="login";S.tab="auth";return render()}
 if(a==="authsw"){S.am=S.am==="signup"?"login":"signup";return render()}
 if(a==="authgo")return authgo();
 if(a==="forgot"){var em=g("a-e").value.trim().toLowerCase(),mm=g("a-m");if(!sb){mm.textContent="서버(Supabase) 연결 후 사용할 수 있어요.";return}
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)){mm.textContent="위 칸에 이메일을 입력한 뒤 눌러 주세요.";return}
  sb.auth.resetPasswordForEmail(em,{redirectTo:location.origin+location.pathname}).then(function(r){mm.style.color=r.error?"":"var(--ok)";mm.textContent=r.error?"메일을 보내지 못했어요. 잠시 후 다시 시도하세요.":"비밀번호 재설정 메일을 보냈어요. 메일함을 확인하세요."});return}
 if(a==="logout"){if(sb)sb.auth.signOut();S.user=null;S.tab=S.role==="member"?"trial":"board";save();render();return toast("로그아웃했습니다")}
 if(GATE[a]&&!S.user){S.am="login";S.tab="auth";render();return toast("로그인하면 이용할 수 있어요")}
 var r=S.reqs.filter(function(x){return x.id===id})[0];
 var sm=schedAct(a,b);if(sm!==undefined){save();render();if(sm)toast(sm);return}
 if(a==="reg"){var tid=b.dataset.t,ri=S.center.regulars.indexOf(tid),tn=(T(tid)||{name:""}).name;
  if(ri>-1){S.center.regulars.splice(ri,1);toast(tn+" 강사를 단골에서 해제했습니다")}else{S.center.regulars.push(tid);toast(tn+" 강사를 단골로 지정했습니다")}}
 if(a==="open"){r.pri.until=0;toast("전체에 공개했습니다")}
 if(a==="post"){var d=g("f-date").value,tm=g("f-time").value,p=parseInt(g("f-pay").value,10),q=rd("pr");
  if(!d||!tm||!(p>0)){return toast("날짜, 시간, 단가를 모두 입력하세요")}
  if(!q.area||!q.gu){return toast("수업 지역을 시·군·구까지 선택하세요")}
  if(g("f-kind").value==="job"&&!S.center.biz){return toast("구인 공고는 센터 정보에 사업자등록번호를 먼저 입력하세요")}
  var pp0=makePri(g("f-type").value);
  S.reqs.unshift({id:"r"+Date.now(),date:d,time:tm,type:g("f-type").value,form:g("f-form").value,area:q.area,gu:q.gu,dong:q.dong,pay:p,kind:g("f-kind").value,jt:g("f-jt").value,note:g("f-note").value.trim(),apps:[],chosen:null,added:false,mine:true,pri:pp0.pri});toast(pp0.msg||"요청을 올렸습니다")}
 if(a==="del"){S.reqs=S.reqs.filter(function(x){return x.id!==id});toast("요청을 삭제했습니다")}
 if(a==="apply"){if(!canApply(T(S.me),r)){return toast("단골 강사 우선 공개 중입니다")}var i=r.apps.indexOf(S.me);if(i>-1){r.apps.splice(i,1);toast("지원을 취소했습니다")}else{var cf=conflictFor(S.me,r);if(cf&&!confirm("이 시간에 \'"+cf+"\' 일정이 있어요. 그래도 지원할까요?"))return;r.apps.push(S.me);toast("지원했습니다. 센터 확정을 기다리세요")}}
 if(a==="pick"){r.chosen=b.dataset.t;toast(T(r.chosen).name+" 강사로 확정했습니다")}
 if(a==="addpay"){S.sess.push({id:"s"+Date.now(),tid:r.chosen,date:r.date,title:r.type+" 대강",pay:r.pay});r.added=true;toast("정산에 추가했습니다")}
 if(a==="addsess"){var n=g("p-n").value.trim(),pp=parseInt(g("p-p").value,10),dd=g("p-d").value;
  if(!n||!dd||!(pp>0)){return toast("수업 이름, 날짜, 단가를 입력하세요")}
  S.sess.push({id:"s"+Date.now(),tid:g("p-t").value,date:dd,title:n,pay:pp});S.month=dd.slice(0,7);toast("기록했습니다")}
 if(a==="addtrial"){var td=g("t-d").value,tm2=g("t-t").value,sc2=parseInt(g("t-s").value,10),pr=parseInt(g("t-p").value,10)||0,q2=rd("tr");
  if(!td||!tm2||!(sc2>0)){return toast("날짜, 시간, 정원을 입력하세요")}
  if(!q2.area||!q2.gu){return toast("체험 지역을 시·군·구까지 선택하세요")}
  S.trials.unshift({id:"x"+Date.now(),center:S.center.name||"내 센터",type:g("t-ty").value,form:g("t-f").value,area:q2.area,gu:q2.gu,dong:q2.dong,date:td,time:tm2,price:pr,seats:sc2,apps:[],mine:true});toast("체험 클래스를 올렸습니다")}
 if(a==="deltrial"){S.trials=S.trials.filter(function(x){return x.id!==id});toast("삭제했습니다")}
 if(a==="tapply"){var tr=S.trials.filter(function(x){return x.id===id})[0];if(!S.member){return toast("먼저 위에 이름을 입력하세요")}var ix=tr.apps.indexOf(S.member);if(ix>-1){tr.apps.splice(ix,1);toast("신청을 취소했습니다")}else if(tr.apps.length>=tr.seats){return toast("마감되었습니다")}else{tr.apps.push(S.member);toast("체험을 신청했습니다")}}
 if(a==="editp"){S.edit=!S.edit}
 if(a==="newt"){var nid="t"+Date.now();S.teachers.push({id:nid,name:"새 강사",skills:["클래식"],area:"서울",gu:"강남구",dong:"",days:[1,2,3,4,5],exp:"경력 1년",badge:false});S.me=nid;S.edit=true;toast("새 강사를 만들었습니다. 정보를 입력하세요")}
 if(a==="savep"){var m=T(S.me),nm=g("e-n").value.trim(),pq=rd("ep");if(!nm){return toast("이름을 입력하세요")}
  var sk=[].map.call(document.querySelectorAll(".e-s:checked"),function(x){return x.value}),dy=[].map.call(document.querySelectorAll(".e-d:checked"),function(x){return parseInt(x.value,10)});
  if(!sk.length||!dy.length){return toast("종목과 요일을 하나 이상 고르세요")}
  if(!pq.area||!pq.gu){return toast("활동 지역을 시·군·구까지 선택하세요")}
  m.name=nm;m.area=pq.area;m.gu=pq.gu;m.dong=pq.dong;m.exp=g("e-x").value.trim()||"경력 미입력";m.skills=sk;m.days=dy;S.edit=false;toast("프로필을 저장했습니다")}
 if(a==="fav"){var fi=S.favs.indexOf(id);if(fi>-1)S.favs.splice(fi,1);else S.favs.push(id)}
 if(a==="review"){var tx=g("rv-t-"+id).value.trim();if(!tx)return toast("후기 내용을 입력하세요");var t2=S.trials.filter(function(x){return x.id===id})[0];S.reviews.unshift({id:"v"+Date.now(),center:t2.center,by:S.member,tid:id,rating:parseInt(g("rv-r-"+id).value,10),text:tx,date:plus(0)});toast("후기를 남겼습니다")}
 if(a==="chpw")return chpw();
 if(a==="leave"){if(!confirm("정말 탈퇴할까요? 계정 정보가 삭제됩니다."))return;
  if(sb){sb.rpc("delete_my_account").then(function(r){if(r.error)return toast("탈퇴하지 못했어요. 잠시 후 다시 시도하세요");sb.auth.signOut();S.user=null;S.tab=S.role==="member"?"trial":"board";save();render();toast("탈퇴했습니다")});return}var us2=users();delete us2[S.user.mail];try{localStorage.setItem(UKEY,JSON.stringify(us2))}catch(x){}S.user=null;S.tab=S.role==="member"?"trial":"board";save();render();return toast("탈퇴했습니다")}
 if(a==="copy"){copyText(notice(r));return}
 if(a==="reset"){var u0=S.user;S=seed();S.user=u0;toast("시연 데이터를 처음 상태로 되돌렸습니다")}
 if(a==="delsess"){S.sess=S.sess.filter(function(x){return x.id!==id})}
 save();render()});
document.addEventListener("change",function(e){
 var t=e.target,rg=t.closest&&t.closest(".reg");
 if(rg){var p=rg.dataset.reg,lv=t.id.slice(-1);
  if(lv==="a"){fill(p,"g",R[t.value]?Object.keys(R[t.value]):[]);fill(p,"d",[])}
  if(lv==="g"){var A=g(p+"-a").value;fill(p,"d",(R[A]&&R[A][t.value])||[])}
  var q=rd(p);
  if(p==="mf"){S.f.area=q.area;S.f.gu=q.gu;S.f.dong=q.dong;save();render()}
  if(p==="cl"){S.center.area=q.area;S.center.gu=q.gu;S.center.dong=q.dong;save()}
  return}
 if(t.id==="f-me"){S.me=t.value;save();render()}
 if(t.id==="p-m"&&t.value){S.month=t.value;save();render()}
 if(t.id==="p-tax"){S.tax=t.checked;save();render()}
 if(t.id==="c-n"){S.center.name=t.value.trim();save();render()}
 if(t.id==="c-l"){S.center.type=t.value;save();render()}
 if(t.id==="c-f"){S.center.form=t.value;save()}
 if(t.id==="c-b"){S.center.biz=t.value.trim();save()}
 if(t.id==="m-n"){S.member=t.value.trim();save();render()}
 if(t.id==="m-t"){S.f.type=t.value;save();render()}
 if(t.id==="m-f"){S.f.form=t.value;save();render()}});
render();
if(sb){sb.auth.onAuthStateChange(function(ev){if(ev==="PASSWORD_RECOVERY"){recovering=true;S.am="recover";S.tab="auth";render()}});
 sb.auth.getSession().then(function(r){if(recovering)return;
  if(r.data&&r.data.session)loadProfile(r.data.session.user,false);
  else if(S.user){S.user=null;save();render()}})}
/* 행안부 법정동 코드 변환본(regions.json) 불러오기 */
fetch("regions.json").then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(j){if(j&&Object.keys(j).length){Object.keys(j).forEach(function(k){R[k]=j[k]});render()}}).catch(function(){});
try{if(window.claude&&window.claude.use){window.claude.use("db").then(function(db){if(!db)return;DREF=db.doc("pilapick3/state");
 DREF.onSnapshot(function(snap){
  if(!snap.exists){LASTJ=shared();DREF.set({json:LASTJ}).catch(function(){});return}
  var d=snap.data(),j=d&&d.json;if(!j||j===LASTJ)return;
  try{var n=JSON.parse(j);S.center=n.center||S.center;S.teachers=n.teachers||S.teachers;S.reqs=n.reqs||S.reqs;S.sess=n.sess||S.sess;S.trials=n.trials||S.trials;S.classes=n.classes||S.classes;S.books=n.books||S.books;S.passes=n.passes||S.passes;S.sched=n.sched||S.sched;if(!S.center.regulars)S.center.regulars=[];LASTJ=j;
   if(!T(S.me))S.me=S.teachers[0].id;
   try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}
   var ae=document.activeElement;if(!(ae&&/INPUT|SELECT|TEXTAREA/.test(ae.tagName)))render()}catch(e){}
 },function(){});
 g("sync").textContent="공유 모드: 초대받은 사람들과 데이터가 실시간으로 공유됩니다. 초기화 버튼은 모두의 데이터를 초기화합니다."}).catch(function(){})}}catch(e){}
/* PWA: 서비스워커 등록 */
if("serviceWorker" in navigator)window.addEventListener("load",function(){navigator.serviceWorker.register("sw.js").catch(function(){})});
