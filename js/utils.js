function g(i){return document.getElementById(i)}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function won(n){return Math.round(n).toLocaleString("ko-KR")+"원"}
function T(id){return S.teachers.filter(function(t){return t.id===id})[0]}
function dlabel(d){var x=new Date(d+"T00:00:00");return (x.getMonth()+1)+"월 "+x.getDate()+"일("+DAYS[x.getDay()]+")"}
function loc(o){return [o.area,o.gu,o.dong].filter(Boolean).join(" ")}
function toast(m){var e=g("toast");e.textContent=m;e.className="toast on";setTimeout(function(){e.className="toast"},1800)}
function opts(arr,sel,ph){return (ph?'<option value="">'+ph+'</option>':'')+arr.map(function(a){return '<option'+(a===sel?' selected':'')+'>'+esc(a)+'</option>'}).join("")}
/* 시·도 → 시·군·구 → 동 3단계 선택 */
function reg(p,v,any){v=v||{};var ph=any?"전체":"선택",gs=R[v.area]?Object.keys(R[v.area]):[],ds=(R[v.area]&&R[v.area][v.gu])||[];
 return '<div class="reg" data-reg="'+p+'"><div><label for="'+p+'-a">시·도</label><select id="'+p+'-a">'+opts(Object.keys(R),v.area,ph)+'</select></div><div><label for="'+p+'-g">시·군·구</label><select id="'+p+'-g"'+(gs.length?'':' disabled')+'>'+opts(gs,v.gu,ph)+'</select></div><div><label for="'+p+'-d">동·읍·면</label><input id="'+p+'-d" list="'+p+'-dl" autocomplete="off" maxlength="20" placeholder="'+(any?"전체 (선택·입력)":"선택하거나 직접 입력")+'" value="'+esc(v.dong||"")+'"'+(v.gu?'':' disabled')+'><datalist id="'+p+'-dl">'+ds.map(function(x){return '<option value="'+esc(x)+'">'}).join("")+'</datalist></div></div>'}
function rd(p){return{area:g(p+"-a").value,gu:g(p+"-g").value,dong:g(p+"-d").value}}
function fill(p,l,arr){if(l==="d"){g(p+"-dl").innerHTML=arr.map(function(x){return '<option value="'+esc(x)+'">'}).join("");var i=g(p+"-d");i.value="";i.disabled=!g(p+"-g").value;return}
 var s=g(p+"-"+l);s.innerHTML=opts(arr,"",p==="mf"?"전체":"선택");s.disabled=!arr.length}
function score(t,r){var wd=new Date(r.date+"T00:00:00").getDay(),a=0,why=[];
 if(t.skills.indexOf(r.type)>-1){a+=50;why.push("종목 일치")}
 if(t.area===r.area){a+=20;why.push("지역 일치");if(t.gu&&t.gu===r.gu){a+=10;why.push("구 일치")}}
 if(r.kind==="job"){a+=20}else if(busy(t.id,r.date,r.time)){a-=40;why.push("일정 겹침")}else if(t.days.indexOf(wd)>-1){a+=20;why.push("요일 가능")}
 return{s:a,why:why.join(" · ")}}
function head(r){return (r.kind==="job"?"[구인·"+(r.jt||"")+"] 마감 "+dlabel(r.date):"[대강] "+dlabel(r.date)+" "+r.time)+" · "+ICON[r.type]+" "+r.type}
function stars(n){return "★★★★★".slice(0,n)+"☆☆☆☆☆".slice(0,5-n)}
function rate(c){var l=S.reviews.filter(function(v){return v.center===c});return l.length?'<span class="tag">★ '+(l.reduce(function(a,v){return a+v.rating},0)/l.length).toFixed(1)+' ('+l.length+')</span>':''}
function revMini(c){var l=S.reviews.filter(function(v){return v.center===c});return l.length?'<details class="sub"><summary>후기 '+l.length+'개 보기</summary>'+l.slice(0,5).map(function(v){return '<p style="margin:8px 0"><strong>'+stars(v.rating)+'</strong> <span class="mute">'+esc(v.by)+'</span><br>'+esc(v.text)+'</p>'}).join("")+'</details>':''}
function revList(c){var l=S.reviews.filter(function(v){return v.center===c});return '<h2 style="margin-top:18px">받은 후기</h2>'+(l.length?l.map(function(v){return '<div class="card"><strong>'+stars(v.rating)+'</strong> <span class="mute">'+esc(v.by)+' · '+dlabel(v.date)+'</span><div>'+esc(v.text)+'</div></div>'}).join(""):'<div class="empty">아직 받은 후기가 없습니다. 체험에 참여한 회원이 후기를 남기면 여기에 표시돼요.</div>')}
function tags(o){return '<span class="tag">'+esc(loc(o))+'</span>'+(o.form?'<span class="tag">'+esc(o.form)+'</span>':'')}

