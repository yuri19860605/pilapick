/* 필라픽 · 단골강사 먼저 알림
   공고 r.pri = { until: 우선 공개 종료 시각(ms), to: [알림받은 단골 강사 id] }
   - 종료 전: to 에 포함된 강사만 지원할 수 있고, 다른 강사에게는 잠금 카드로 보입니다.
   - 종료 후 또는 센터가 '지금 공개'를 누르면 모두에게 열립니다. */
var WINDOWS=[{m:30,l:"30분"},{m:60,l:"1시간"},{m:180,l:"3시간"}];

function priActive(r){return !!(r.pri&&r.pri.until>Date.now()&&!r.chosen)}
function priLeft(r){return r.pri?r.pri.until-Date.now():0}
function canApply(t,r){return !priActive(r)||r.pri.to.indexOf(t.id)>-1}
function isReg(id){return S.center.regulars.indexOf(id)>-1}
function regTargets(type,date,time,excl){return S.center.regulars.map(T).filter(function(t){return t&&t.id!==excl&&t.skills.indexOf(type)>-1&&!(date&&busy(t.id,date,time))}).map(function(t){return t.id})}
function alertsFor(t){return S.reqs.filter(function(r){return priActive(r)&&r.pri.to.indexOf(t.id)>-1&&r.apps.indexOf(t.id)<0})}
function leftLabel(ms){var m=Math.max(1,Math.ceil(ms/60000));return m>=60?Math.floor(m/60)+"시간 "+(m%60?(m%60)+"분":""):m+"분"}
function cd(r){return '<b data-until="'+r.pri.until+'">'+leftLabel(priLeft(r))+'</b>'}

/* 우선 알림 대상 계산: 종목이 맞고, 그 시간에 일정이 겹치지 않는 단골 강사만 */
function priFor(type,date,time,min,excl){
 var to=regTargets(type,date,time,excl);
 if(to.length)return{pri:{until:Date.now()+min*60000,to:to},msg:"단골 강사 "+to.length+"명에게 먼저 알렸습니다"};
 return{pri:null,msg:S.center.regulars.length?"종목이 맞고 시간이 비는 단골 강사가 없어 전체에 바로 공개했습니다":"단골 강사를 먼저 지정하면 우선 알림을 쓸 수 있어요. 전체에 공개했습니다"}}
function makePri(type){
 var el=g("f-pri");if(!el||!el.checked)return{pri:null,msg:""};
 return priFor(type,g("f-date").value,g("f-time").value,parseInt(g("f-win").value,10))}

/* ---------- 화면 조각 ---------- */
function regCard(){var rg=S.center.regulars;
 return '<div class="card"><div class="row"><h2 style="margin:0">'+ico("star")+' 단골 강사</h2><span class="mute">'+rg.length+'명 지정</span></div>'+
  '<p class="mute" style="margin:6px 0 12px">별을 눌러 단골로 지정하면, 새 공고를 올릴 때 이 분들께 먼저 알림이 갑니다.</p><div class="chips">'+
  S.teachers.map(function(t){var on=isReg(t.id);
   return '<button class="chip" data-act="reg" data-t="'+esc(t.id)+'" aria-pressed="'+on+'" aria-label="'+esc(t.name)+' 단골 '+(on?'해제':'지정')+'">'+avatar(t,true)+esc(t.name)+'<svg class="i star" aria-hidden="true"><use href="#i-star"/></svg></button>'}).join("")+'</div></div>'}

function priForm(c){
 return '<div class="prio"><div class="row" style="justify-content:flex-start;gap:14px"><label class="switch"><input type="checkbox" id="f-pri"'+(c.regulars.length?' checked':'')+'><i></i>단골강사 먼저 알림</label>'+
  '<select id="f-win" style="width:auto" aria-label="우선 공개 시간">'+WINDOWS.map(function(w){return '<option value="'+w.m+'">'+w.l+' 동안 먼저</option>'}).join("")+'</select></div>'+
  '<p class="mute" style="margin:8px 0 0">종목이 맞는 단골 강사에게만 먼저 알리고, 설정한 시간이 지나면 전체에 자동 공개됩니다.</p></div>'}

function priBox(r){
 if(!r.pri)return"";
 var names=r.pri.to.map(function(id){var t=T(id);return t?esc(t.name):""}).filter(Boolean).join(", ");
 if(priActive(r))return '<div class="pri-box">'+ico("bell")+'<span style="flex:1">단골 '+r.pri.to.length+'명('+names+')에게 먼저 알림 · '+cd(r)+' 후 전체 공개</span><button class="btn ghost sm" data-act="open" data-id="'+r.id+'">지금 공개</button></div>';
 return '<div class="pri-box done">'+ico("bell")+'<span>단골 '+r.pri.to.length+'명에게 먼저 알린 뒤 전체에 공개되었습니다</span></div>'}

function alertCard(r){
 return '<div class="card alert"><div class="row"><div><span class="tag warn">'+ico("bell")+' 단골 우선 알림</span><div style="margin-top:6px"><strong>'+head(r)+'</strong></div><div class="tags">'+tags(r)+'<span class="tag">'+cd(r)+' 후 전체 공개</span></div>'+(r.note?'<div class="mute">'+esc(r.note)+'</div>':'')+'</div>'+
  '<div style="text-align:right"><div class="pay">'+won(r.pay)+'</div><button class="btn sm" data-act="apply" data-id="'+r.id+'">먼저 지원하기</button></div></div></div>'}

/* 카운트다운: 숫자만 갱신하고, 만료되면 다시 그립니다 */
setInterval(function(){var ex=false,now=Date.now();
 document.querySelectorAll("[data-until]").forEach(function(el){var ms=+el.dataset.until-now;if(ms<=0)ex=true;else el.textContent=leftLabel(ms)});
 var a=document.activeElement;if(ex&&!(a&&/INPUT|SELECT|TEXTAREA/.test(a.tagName)))render()},15000);
