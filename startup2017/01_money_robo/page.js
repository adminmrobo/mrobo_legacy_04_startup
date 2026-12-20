/* 01편 실험 패널 연결 */
document.addEventListener('DOMContentLoaded',function(){
  var M=window.MoneyRobo,$=function(id){return document.getElementById(id);};
  var st={growth:0,th:30,wturn:3,view:'easy',lang:'ko'};
  function yn(b){return b?'<td class="y">✔</td>':'<td class="n">✘</td>';}
  // 자료 표
  $('mr-data').innerHTML='<tr><th>회사</th><th>크기</th><th>시가총액</th><th>매출 작년→올해</th><th>영업이익 작년→올해</th><th>영업활동 현금흐름</th><th>최대주주 지분</th></tr>'+
    M.CO.map(function(c){return '<tr><td>'+c.name+'</td><td>'+c.size+'</td><td>'+M.eok(c.cap)+'</td><td>'+c.rev[0]+' → '+c.rev[1]+'</td><td>'+c.op[0]+' → '+c.op[1]+'</td><td>'+c.cf+'</td><td>'+c.stake[0]+'% → '+c.stake[1]+'%</td></tr>';}).join('');
  // ① 원칙
  function f1(){
    var on=[$('c1').checked,$('c2').checked,$('c3').checked],n=0;
    var rows=M.CO.map(function(c){var k=M.check(c,{growth:st.growth});var ok1=k.g>st.growth;
      var pass=(!on[0]||ok1)&&(!on[1]||k.ok2)&&(!on[2]||k.ok3);if(pass)n++;
      return '<tr class="'+(pass?'pass':'')+'"><td>'+c.name+'</td><td>'+M.fmt(k.g)+'%</td>'+yn(ok1)+yn(k.ok2)+yn(k.ok3)+'<td><b>'+(pass?'통과':'탈락')+'</b></td></tr>';});
    $('mr-filter').innerHTML='<div class="tw"><table class="t"><tr><th>회사</th><th>매출 증가율</th><th>① 성장</th><th>② 이익</th><th>③ 현금</th><th>결과</th></tr>'+rows.join('')+'</table></div><div class="result">켠 조건 '+on.filter(Boolean).length+'개 · 통과 <b>'+n+'</b>곳 / 12곳</div>';
    if(on[0]&&on[1]&&on[2]&&st.growth===0)$('pass-n').textContent=n;
  }
  ['c1','c2','c3'].forEach(function(id){$(id).addEventListener('change',f1);});
  $('gth').addEventListener('input',function(){st.growth=+this.value;$('gth-v').textContent=this.value+'%';f1();});
  // ② 사건
  function f2(){
    var rows=[];M.CO.forEach(function(c){M.events(c,{th:st.th}).forEach(function(e){rows.push('<tr><td>'+c.name+'</td><td>'+c.size+'</td><td><span class="chip hot">'+M.EV[e.k].name+'</span></td><td>'+(e.k==='stake'?M.fmt(e.d)+'%p':e.k.indexOf('turn')===0?'부호가 바뀜':M.r1(e.m)+'%')+'</td></tr>');});});
    $('mr-events').innerHTML='<div class="result">찾은 사건 <b>'+rows.length+'</b>건</div><div class="tw"><table class="t"><tr><th>회사</th><th>크기</th><th>사건</th><th>변화</th></tr>'+rows.join('')+'</table></div>';
  }
  $('evth').addEventListener('input',function(){st.th=+this.value;$('evth-v').textContent=this.value+'%';f2();f3();});
  // ③ 선별
  function ranked(){
    var list=[];M.CO.forEach(function(c){M.events(c,{th:st.th}).forEach(function(e){var w=e.k.indexOf('turn')===0?st.wturn:M.EV[e.k].w;list.push({c:c,e:e,s:w*e.m/10});});});
    list.sort(function(a,b){return b.s-a.s||b.c.cap-a.c.cap;});return list;
  }
  function f3(){
    var L=ranked();
    $('mr-rank').innerHTML='<div class="tw"><table class="t"><tr><th>순위</th><th>회사</th><th>사건</th><th>점수</th><th></th></tr>'+L.map(function(x,i){
      return '<tr class="'+(i<4?'pass':'')+'"><td>'+(i+1)+'</td><td>'+x.c.name+'</td><td>'+M.EV[x.e.k].name+'</td><td>'+M.r1(x.s)+'</td><td><div class="bar" style="width:120px"><i style="width:'+Math.min(100,x.s/40*100)+'%"></i></div></td></tr>';}).join('')+'</table></div>';
    f4();
  }
  $('w-turn').addEventListener('input',function(){st.wturn=+this.value;$('w-turn-v').textContent=this.value;f3();});
  // ④ 메일
  function f4(){
    var L=ranked().slice(0,4);
    var hd={ko:'Money-Robo 오늘의 투자 리포트',en:'Money-Robo Morning Brief',zh:'Money-Robo 今日投资简报'}[st.lang];
    $('mr-mail').innerHTML='<div class="mail"><div class="mh">보낸 사람: Money-Robo · 제목: '+hd+' ('+(st.view==='easy'?'초보 투자자용':'기자용')+')</div><div class="mb">'+
      L.map(function(x){var a=M.article(x.c,x.e,st.lang,st.view);return '<div class="art"><h4>'+a.h+'</h4><p style="margin:0">'+a.b+'</p></div>';}).join('')+'</div></div>';
  }
  function seg(id,key,attr){$(id).querySelectorAll('button').forEach(function(b){b.addEventListener('click',function(){
    $(id).querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed','false');});b.setAttribute('aria-pressed','true');st[key]=b.dataset[attr];f4();});});}
  seg('v-seg','view','v');seg('l-seg','lang','l');
  // AI 판단 코너
  var g=M.CO[0],bug=M.article(g,{k:'turn_plus',m:100},'ko','pro',true);
  $('bug-art').innerHTML='<h4>'+bug.h+'</h4><p style="margin:0">'+bug.b+'</p>';
  f1();f2();f3();
  // 대결
  function big(c,th){return M.events(c,{th:30}).some(function(e){return e.k!=='stake';});}
  $('d-run').addEventListener('click',function(){
    var byCap=M.CO.slice().sort(function(a,b){return b.cap-a.cap;}).slice(0,4);
    var seen={},byScore=[];M.ranked().forEach(function(x){if(!seen[x.c.id]&&byScore.length<4){seen[x.c.id]=1;byScore.push(x.c);}});
    function sc(list){return list.filter(big).length;}
    function small(list){return list.filter(function(c){return c.size!=='대형';}).length;}
    var f=sc(byCap),r=sc(byScore);
    $('d-fly').textContent=f+' / 4';$('d-robo').textContent=r+' / 4';
    function names(list){return list.map(function(c){return c.name+(big(c)?' ✔':' ✘');}).join(', ');}
    $('d-out').innerHTML='<div class="say" data-who="asst" data-face="asst_report">큰 변화를 담은 자리는 초파리 쪽 '+f+'곳, 주판봇 쪽 '+r+'곳이에요. 중소형주는 초파리 쪽 '+small(byCap)+'곳, 주판봇 쪽 '+small(byScore)+'곳.</div>'+
      '<div class="result small"><b>초파리</b> '+names(byCap)+'<br><b>주판봇</b> '+names(byScore)+'</div>'+
      '<div class="say" data-who="doc" data-face="doc_judge">'+(r>f?'큰 회사 순으로는 오늘의 변화를 '+(4-f)+'자리나 놓쳤다. 선별 점수를 쓴 주판봇 승. 그리고 개인투자자가 많이 사는 중소형주 소식도 함께 담겼다.':'이번 자료에서는 결과가 비슷하다. 무승부.')+'</div>'+
      '<p class="small muted">눈여겨볼 곳: 큰 회사 가운데 오늘 사건이 있는 곳은 바다해운 하나뿐입니다. 큰 회사 기사는 이미 넘치고, 중소형주 소식은 공시에만 있다는 것이 이 서비스의 출발점이었습니다. 숫자는 이 12곳에서만 나온 교육용 결과예요.</p>';
    LabBuild($('d-out'));this.disabled=true;this.textContent='판정 완료';
  });
});
