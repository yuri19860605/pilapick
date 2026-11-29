function iso(d){var m=d.getMonth()+1,x=d.getDate();return d.getFullYear()+"-"+(m<10?"0":"")+m+"-"+(x<10?"0":"")+x}
function plus(n){var d=new Date();d.setDate(d.getDate()+n);return iso(d)}
function nextDow(w){for(var i=1;i<=7;i++){var d=new Date();d.setDate(d.getDate()+i);if(d.getDay()===w)return iso(d)}}
function seed(){return{
 role:"center",tab:"board",cal:{ym:plus(0).slice(0,7),sel:plus(0)},passes:{"김하나":{left:7,until:plus(60)}},sched:[{id:"e1",o:"t1",date:nextDow(4),time:"14:00",title:"개인 수업(외부)"}],
 classes:[
  {id:"k1",dow:1,time:"10:00",type:"클래식",form:"소그룹(3~6명)",title:"🏛️ 클래식 · 소그룹(3~6명)",tid:"t1",cap:6,price:25000,pay:45000},
  {id:"k2",dow:2,time:"19:30",type:"매트",form:"그룹(7명+)",title:"🧘 매트 · 그룹(7명+)",tid:"t4",cap:10,price:20000,pay:45000},
  {id:"k3",dow:3,time:"10:00",type:"클래식",form:"소그룹(3~6명)",title:"🏛️ 클래식 · 소그룹(3~6명)",tid:"t1",cap:6,price:25000,pay:45000},
  {id:"k4",dow:4,time:"11:00",type:"산전후",form:"소그룹(3~6명)",title:"🤰 산전후 · 소그룹(3~6명)",tid:"t4",cap:5,price:30000,pay:50000},
  {id:"k5",dow:6,time:"10:30",type:"매트",form:"그룹(7명+)",title:"🧘 매트 · 그룹(7명+)",tid:"t4",cap:10,price:20000,pay:45000}],
 books:[{id:"b1",cls:"k1",date:nextDow(1),who:"김하나",how:"pass"},{id:"b2",cls:"k1",date:nextDow(1),who:"박서연",how:"pass"},{id:"b3",cls:"k2",date:nextDow(2),who:"최유리",how:"drop"},{id:"b4",cls:"k5",date:nextDow(6),who:"김하나",how:"pass"}],
 me:"t1",user:null,center:{name:"",type:"클래식",form:"그룹(7명+)",biz:"",area:"서울",gu:"강남구",dong:"삼성동",regulars:["t1","t4"]},edit:false,month:plus(0).slice(0,7),tax:true,member:"",favs:[],reviews:[{id:"v1",center:"모두필라테스 마포점",by:"김하나",tid:"x1",rating:5,text:"강사님이 자세를 꼼꼼히 봐주세요. 체험 후 바로 등록했어요.",date:plus(-3)},{id:"v2",center:"모두필라테스 마포점",by:"박서연",tid:"x1",rating:4,text:"시설이 깔끔해요. 주차는 어려워요.",date:plus(-8)},{id:"v3",center:"리듬필라테스 강남점",by:"최유리",tid:"x2",rating:5,text:"1:1이라 부담 없이 배울 수 있었어요.",date:plus(-5)}],f:{type:"전체",form:"전체",area:"",gu:"",dong:""},
 teachers:[
  {id:"t1",name:"전효정",skills:["클래식","매트"],area:"서울",gu:"강남구",days:[1,2,3,4,5],exp:"경력 6년",badge:true},
  {id:"t2",name:"이정원",skills:["바레","모던"],area:"경기",gu:"성남시 분당구",days:[0,3,6],exp:"경력 4년",badge:false},
  {id:"t3",name:"유진열",skills:["리포머","모던"],area:"부산",gu:"해운대구",days:[1,3,5,6],exp:"경력 3년",badge:true},
  {id:"t4",name:"강초롱",skills:["매트","클래식","산전후"],area:"서울",gu:"서초구",days:[0,2,4,6],exp:"경력 8년",badge:true}],
 reqs:[
  {id:"r5",date:nextDow(2),time:"19:30",type:"매트",form:"그룹(7명+)",area:"서울",gu:"강남구",dong:"삼성동",pay:48000,note:"화요일 매트 그룹 수업 대강 (단골 선생님 우선)",apps:[],chosen:null,added:false,mine:true,cls:"k2",pri:{until:Date.now()+45*60000,to:["t1"]}},
  {id:"r1",date:plus(1),time:"19:00",type:"리포머",form:"1:1 개인",area:"서울",gu:"강남구",dong:"삼성동",pay:45000,note:"기구 필라테스 초급 클래스",apps:["t3"],chosen:null,added:false,mine:true},
  {id:"r2",date:plus(2),time:"10:30",type:"매트",form:"그룹(7명+)",area:"경기",gu:"성남시 분당구",dong:"정자동",pay:40000,note:"아침 매트 클래스",apps:[],chosen:null,added:false,mine:false},
  {id:"r3",date:plus(3),time:"20:00",type:"모던",form:"1:1 개인",area:"부산",gu:"해운대구",dong:"우동",pay:50000,note:"1:1 PT 2타임 연속",apps:[],chosen:null,added:false,mine:false},
  {id:"r4",kind:"job",jt:"시간제",date:plus(10),time:"00:00",type:"모던",form:"소그룹(3~6명)",area:"서울",gu:"성동구",dong:"성수동",pay:35000,note:"주 3일 오후 강사, 경력 2년 이상",apps:[],chosen:null,added:false,mine:false}],
 trials:[
  {id:"x1",center:"모두필라테스 마포점",type:"바레",form:"그룹(7명+)",area:"서울",gu:"마포구",dong:"합정동",date:plus(2),time:"11:00",price:15000,seats:6,apps:["김하나"],mine:false},
  {id:"x2",center:"리듬필라테스 강남점",type:"클래식",form:"1:1 개인",area:"서울",gu:"강남구",dong:"역삼동",date:plus(3),time:"19:30",price:20000,seats:4,apps:[],mine:false},
  {id:"x3",center:"숨 스튜디오 분당점",type:"산전후",form:"소그룹(3~6명)",area:"경기",gu:"성남시 분당구",dong:"정자동",date:plus(4),time:"10:00",price:0,seats:5,apps:[],mine:false}],
 sess:[
  {id:"s1",tid:"t1",date:plus(0).slice(0,8)+"02",title:"기구 필라테스",pay:45000},
  {id:"s2",tid:"t1",date:plus(0).slice(0,8)+"05",title:"그룹 필라테스",pay:40000},
  {id:"s3",tid:"t3",date:plus(0).slice(0,8)+"04",title:"매트 필라테스",pay:38000}]}}
var S;
try{S=JSON.parse(localStorage.getItem(KEY)||"null")}catch(e){S=null}
if(!S||!S.reqs)S=seed();
if(!S.reviews)S.reviews=seed().reviews;if(!S.favs)S.favs=[];if(!S.center.regulars)S.center.regulars=[];
var _sd=seed();["classes","books","passes","sched","cal"].forEach(function(k){if(!S[k])S[k]=_sd[k]});
var DREF=null,LASTJ="";
function shared(){return JSON.stringify({center:S.center,teachers:S.teachers,reqs:S.reqs,sess:S.sess,trials:S.trials,classes:S.classes,books:S.books,passes:S.passes,sched:S.sched})}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}
 if(DREF){var j=shared();if(j!==LASTJ){LASTJ=j;DREF.set({json:j}).catch(function(){toast("공유 저장에 실패했습니다. 편집 권한을 확인하세요")})}}}
