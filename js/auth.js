function chpw(){var us=users(),u=us[S.user.mail],o=g("pw-o").value,n=g("pw-n").value;function m(t){g("pw-m").textContent=t}
 if(n.length<8||!/[a-zA-Z]/.test(n)||!/\d/.test(n))return m("새 비밀번호는 영문과 숫자를 섞어 8자 이상이어야 해요.");
 if(sb)return sbChpw(o,n,m);hash(o,u.salt).then(function(h){if(h!==u.pw)return m("현재 비밀번호가 맞지 않아요.");var salt=String(Math.random()).slice(2)+Date.now();return hash(n,salt).then(function(h2){u.salt=salt;u.pw=h2;try{localStorage.setItem(UKEY,JSON.stringify(us))}catch(x){return m("저장할 수 없어요.")}toast("비밀번호를 변경했습니다");render()})})}
/* ---------- 로그인 / 회원가입 (시연용: 이 브라우저에만 저장) ---------- */
function loadProfile(user,welcome){return sb.from("profiles").select("*").eq("id",user.id).single().then(function(r){
 if(r.error||!r.data){toast("프로필을 불러오지 못했어요. 잠시 후 다시 시도하세요");return}
 var d=r.data;enter(user.email,{name:d.name,role:d.role,region:{area:d.area,gu:d.gu,dong:d.dong},tid:user.id},!welcome)})}
function sbLogin(e,p,m){m("로그인 중…");return sb.auth.signInWithPassword({email:e,password:p}).then(function(r){
 if(r.error)return m(/not confirmed/i.test(r.error.message)?"이메일 인증을 먼저 완료해 주세요. (메일함 확인)":"이메일 또는 비밀번호가 맞지 않아요.");
 return loadProfile(r.data.user,true)})}
function sbSignup(e,p,n,rr,ro,m){m("가입 중…");return sb.auth.signUp({email:e,password:p,options:{emailRedirectTo:location.origin+location.pathname,data:{name:n,role:ro,area:rr.area,gu:rr.gu,dong:rr.dong}}}).then(function(r){
 if(r.error)return m(/registered|already/i.test(r.error.message)?"이미 가입된 이메일이에요.":"가입하지 못했어요: "+r.error.message);
 if(r.data.user&&r.data.user.identities&&!r.data.user.identities.length)return m("이미 가입된 이메일이에요.");
 if(r.data.session)return loadProfile(r.data.user,true);
 S.am="login";S.tab="auth";render();var x=g("a-m");x.style.color="var(--ok)";x.textContent="인증 메일을 보냈어요. 메일의 링크를 누른 뒤 로그인하세요."})}
function sbChpw(o,n,m){return sb.auth.signInWithPassword({email:S.user.mail,password:o}).then(function(r){
 if(r.error)return m("현재 비밀번호가 맞지 않아요.");
 return sb.auth.updateUser({password:n}).then(function(x){if(x.error)return m("변경하지 못했어요: "+x.error.message);toast("비밀번호를 변경했습니다");render()})})}
function recoverPw(){var np=g("a-p").value;function m(t){g("a-m").textContent=t}
 if(np.length<8||!/[a-zA-Z]/.test(np)||!/\d/.test(np))return m("영문과 숫자를 섞어 8자 이상이어야 해요.");
 return sb.auth.updateUser({password:np}).then(function(r){if(r.error)return m("변경하지 못했어요. 메일의 링크를 다시 눌러 주세요.");
  S.am="login";recovering=false;toast("비밀번호를 변경했습니다");
  sb.auth.getSession().then(function(x){if(x.data&&x.data.session)loadProfile(x.data.session.user,true);else{S.tab="auth";render()}})})}
function users(){try{return JSON.parse(localStorage.getItem(UKEY)||"{}")}catch(e){return{}}}
function hash(p,s){return crypto.subtle.digest("SHA-256",new TextEncoder().encode(s+p)).then(function(b){return Array.from(new Uint8Array(b)).map(function(x){return ("0"+x.toString(16)).slice(-2)}).join("")})}
function auth(){if(S.am==="recover")return '<div class="card auth"><h2>새 비밀번호 설정</h2><div class="f"><label for="a-p">새 비밀번호 (영문+숫자 8자 이상)</label><input id="a-p" type="password" autocomplete="new-password"></div><div class="err" id="a-m" role="alert"></div><button class="btn" style="width:100%" data-act="authgo">변경하기</button></div>';
 var su=S.am==="signup",ro=S.ar||"member";
 return '<div class="card auth"><h2>'+(su?"회원가입":"로그인")+'</h2>'+
 (su?'<div class="seg f" role="group" aria-label="가입 유형">'+["member","teacher","center"].map(function(k){return '<button data-ar="'+k+'" aria-pressed="'+(k===ro)+'">'+ROLE[k]+'</button>'}).join("")+'</div><p class="mute" style="margin-top:0">'+{member:"체험 수업을 찾고 신청해요",teacher:"대강·구인 공고에 지원해요",center:"대강·구인·체험을 올려요"}[ro]+'</p><div class="f"><label for="a-n">'+(ro==="center"?"센터 이름":"이름")+'</label><input id="a-n" maxlength="20" autocomplete="name"></div>':'')+
 '<div class="f"><label for="a-e">이메일</label><input id="a-e" type="email" autocomplete="email"></div><div class="f"><label for="a-p">비밀번호'+(su?' (영문+숫자 8자 이상)':'')+'</label><input id="a-p" type="password" autocomplete="'+(su?'new-password':'current-password')+'"></div>'+
 (su?'<div class="f"><label for="a-p2">비밀번호 확인</label><input id="a-p2" type="password" autocomplete="new-password"></div><div class="f"><label>'+(ro==="center"?"센터 위치":ro==="teacher"?"활동 가능 지역":"자주 가는 지역")+'</label>'+reg("ar",{})+'</div><label class="chk"><input type="checkbox" id="a-t">이용약관과 개인정보 수집·이용에 동의합니다. (필수)</label>':'')+
 '<div class="err" id="a-m" role="alert"></div><button class="btn" style="width:100%" data-act="authgo">'+(su?"가입하기":"로그인")+'</button>'+(su?'':'<p style="text-align:center;margin:10px 0 0"><button class="btn ghost sm" data-act="forgot">비밀번호를 잊으셨나요?</button></p>')+'<p style="text-align:center;margin:12px 0 0" class="mute">'+(su?"이미 계정이 있나요? ":"처음이세요? ")+'<button class="btn ghost sm" data-act="authsw">'+(su?"로그인":"회원가입")+'</button></p></div>'}
function enter(e,u,quiet){S.user={mail:e,name:u.name,role:u.role};S.role=u.role;var r=u.region;
 if(u.role==="teacher"){if(!T(u.tid))S.teachers.push({id:u.tid,name:u.name,skills:["클래식"],area:r.area,gu:r.gu,dong:r.dong,days:[1,2,3,4,5],exp:"경력 미입력",badge:false});S.me=u.tid}
 if(u.role==="center"){S.center.name=u.name;S.center.area=r.area;S.center.gu=r.gu;S.center.dong=r.dong}
 if(u.role==="member"){S.member=u.name;S.f.area=r.area;S.f.gu=r.gu;S.f.dong=r.dong}
 S.tab=u.role==="member"?"trial":"board";save();render();if(!quiet)toast(u.name+"님, 환영합니다")}
function authgo(){if(S.am==="recover")return recoverPw();var su=S.am==="signup",e=g("a-e").value.trim().toLowerCase(),p=g("a-p").value,us=users();
 function m(t){g("a-m").textContent=t}
 if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e))return m("이메일 형식을 확인해 주세요.");
 if(!su&&sb)return sbLogin(e,p,m);
 if(!su){var u=us[e];if(!u)return m("이메일 또는 비밀번호가 맞지 않아요.");return hash(p,u.salt).then(function(h){if(h!==u.pw)return m("이메일 또는 비밀번호가 맞지 않아요.");enter(e,u)})}
 var n=g("a-n").value.trim(),rr=rd("ar"),ro=S.ar||"member";
 if(!n)return m("이름을 입력해 주세요.");
 if(p.length<8||!/[a-zA-Z]/.test(p)||!/\d/.test(p))return m("비밀번호는 영문과 숫자를 섞어 8자 이상이어야 해요.");
 if(p!==g("a-p2").value)return m("비밀번호 확인이 일치하지 않아요.");
 if(!rr.area||!rr.gu)return m("시·도와 시·군·구까지 선택해 주세요.");
 if(!g("a-t").checked)return m("필수 약관에 동의해 주세요.");
 if(sb)return sbSignup(e,p,n,rr,ro,m);
 if(us[e])return m("이미 가입된 이메일이에요. 로그인해 주세요.");
 var salt=String(Math.random()).slice(2)+Date.now();
 hash(p,salt).then(function(h){var u={name:n,role:ro,region:rr,salt:salt,pw:h,tid:"t"+Date.now()};us[e]=u;
  try{localStorage.setItem(UKEY,JSON.stringify(us))}catch(x){return m("브라우저 저장소를 사용할 수 없어요.")}enter(e,u)})}

