/* 필라픽 · UI 보조: 아이콘, 아바타, 상단 히어로 */
var TONES=["#b83d78","#6b2d5c","#d6659a","#8e3f78","#a8456f"];
function ico(id){return '<svg class="i" aria-hidden="true"><use href="#i-'+id+'"/></svg>'}
function tone(id){var h=0;id=String(id);for(var i=0;i<id.length;i++)h=(h*31+id.charCodeAt(i))>>>0;return TONES[h%TONES.length]}
function avatar(t,sm){return '<span class="avatar'+(sm?' sm':'')+'" style="--a:'+tone(t.id)+'" aria-hidden="true">'+esc(t.name.charAt(0))+'</span>'}
function hero(){
 var h,st,me;
 if(S.role==="center"){
  var m=S.reqs.filter(function(r){return r.mine});
  h=["오늘의 대강, 믿을 수 있는 단골 선생님께 먼저","단골 강사에게 먼저 알리고, 답이 없으면 전체에 공개하세요."];
  st=[[m.filter(function(r){return !r.chosen}).length,"구하는 중"],[S.center.regulars.length,"단골 강사"],[m.filter(function(r){return r.chosen}).length,"확정"]]
 }else if(S.role==="teacher"){
  me=T(S.me)||S.teachers[0];
  h=[esc(me.name)+" 선생님께 맞는 수업","단골 센터의 우선 알림을 가장 먼저 받아 보세요."];
  st=[[alertsFor(me).length,"우선 알림"],[S.reqs.filter(function(r){return !r.chosen}).length,"열린 공고"],[S.reqs.filter(function(r){return r.apps.indexOf(me.id)>-1}).length,"내 지원"]]
 }else{
  h=["내게 맞는 필라테스, 부담 없이 체험","종류와 지역으로 고르고 체험부터 시작해 보세요."];
  st=[[S.trials.length,"체험 클래스"],[S.trials.filter(function(t){return !t.price}).length,"무료 체험"],[S.favs.length,"찜"]]
 }
 return '<div class="ht">'+h[0]+'</div><p>'+h[1]+'</p><div class="stats">'+st.map(function(s){return '<div class="stat"><b>'+s[0]+'</b><span>'+s[1]+'</span></div>'}).join("")+'</div>'}
