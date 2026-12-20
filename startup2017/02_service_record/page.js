/* 02편 실험 패널 연결 */
document.addEventListener('DOMContentLoaded',function(){
  var R=window.Record,$=function(id){return document.getElementById(id);};
  function n0(x){return Math.round(x).toLocaleString('ko-KR');}
  function r1(x){return (Math.round(x*10)/10).toFixed(1);}
  // ① 생산량
  function f1(){
    var a=+$('n-arts').value||0,d=Math.max(1,+$('n-days').value||1),m=Math.max(1,+$('n-mail').value||1),per=a/d;
    $('prod-out').innerHTML='하루 평균 <b class="big">'+r1(per)+'</b>건 · 사람 기자(하루 3.5건 가정) 약 <b>'+r1(per/3.5)+'</b>명 몫 · 구독자 한 명이 하루에 받는 기사 <b>'+m+'</b>건(전체의 '+r1(m/Math.max(per,0.0001)*100)+'%)';
  }
  ['n-arts','n-days','n-mail'].forEach(function(id){$(id).addEventListener('input',f1);});
  // ② 달력
  var seed=2017;
  function f2(){
    var p1=+$('p1').value/100,p2=+$('p2').value/100,s=R.simulate(p1,p2,seed);
    $('cal').innerHTML=s.days.map(function(x,i){return '<i class="'+x.s+'" title="'+(i+1)+'일째"></i>';}).join('');
    $('cal-out').innerHTML='로컬만 멈춘 날 <b>'+s.days.filter(function(x){return x.s==='local';}).length+'</b>일 · 클라우드만 멈춘 날 <b>'+s.days.filter(function(x){return x.s==='cloud';}).length+'</b>일 · <span style="color:var(--bad)">둘 다 멈춰 메일이 빠진 날 <b>'+s.missTwo+'</b>일</span><br>'+
      '<span class="small muted">기댓값: 한 곳만 쓰면 274 × '+(p1*100)+'% ≈ '+r1(274*p1)+'일, 두 곳이면 274 × '+(p1*100)+'% × '+(p2*100)+'% ≈ '+r1(274*p1*p2)+'일 · 이 흉내에서 나간 기사 약 '+n0(s.arts)+'건</span>';
  }
  $('p1').addEventListener('input',function(){$('p1-v').textContent=this.value+'%';f2();});
  $('p2').addEventListener('input',function(){$('p2-v').textContent=this.value+'%';f2();});
  $('reseed').addEventListener('click',function(){seed=(seed*7+13)%100000;f2();});
  // ③ 설문
  function f3(){
    var n=+$('sn').value,p=+$('sp').value/100,m=R.margin(n,p);
    $('sn-v').textContent=n+'명';$('sp-v').textContent=Math.round(p*100)+'%';
    var lo=Math.max(0,p*100-m),hi=Math.min(100,p*100+m);
    $('sv-out').innerHTML='<div class="result">오차범위 <b class="big">±'+r1(m)+'%p</b> → 실제 만족 비율은 대략 <b>'+r1(lo)+'% ~ '+r1(hi)+'%</b> 사이(95% 신뢰)'+
      '<div style="position:relative;height:22px;background:var(--panel2);border-radius:6px;margin-top:10px"><i style="position:absolute;left:'+lo+'%;width:'+(hi-lo)+'%;top:0;bottom:0;background:#bcd7ff;border-radius:6px"></i><i style="position:absolute;left:calc('+(p*100)+'% - 1px);width:3px;top:-3px;bottom:-3px;background:var(--ink)"></i></div></div>';
  }
  $('sn').addEventListener('input',f3);$('sp').addEventListener('input',f3);
  document.querySelectorAll('[data-n]').forEach(function(b){b.addEventListener('click',function(){$('sn').value=b.dataset.n;f3();});});
  // ④ 사업 모델
  function f4(){
    var v=+$('bv').value,c=+$('bc').value,p=+$('bp').value,n=+$('bn').value,f=+$('bf').value*10000,x=R.bm(v,c,2,p,n,f);
    $('bv-v').textContent=n0(v)+'명';$('bc-v').textContent=c+'회';$('bp-v').textContent=p+'원';$('bn-v').textContent=n+'곳';$('bf-v').textContent=(f/10000)+'만 원';
    var mx=Math.max(x.b2c,x.b2b,1);
    $('bm-out').innerHTML='<div class="result">광고형 월 매출 <b>'+n0(x.b2c)+'원</b><div class="bar" style="margin:4px 0 10px"><i style="width:'+(x.b2c/mx*100)+'%;background:var(--c-asst)"></i></div>'+
      'B2B 월 매출 <b>'+n0(x.b2b)+'원</b><div class="bar" style="margin:4px 0 10px"><i style="width:'+(x.b2b/mx*100)+'%;background:var(--c-robo)"></i></div>'+
      '방문자 한 명이 한 달에 벌어 주는 돈 '+n0(c*2*p*30)+'원(광고 2개 기준) · B2B와 같아지려면 하루 방문자 <b class="big">'+n0(x.need)+'</b>명 필요</div>';
  }
  ['bv','bc','bp','bn','bf'].forEach(function(id){$(id).addEventListener('input',f4);});
  f1();f2();f3();f4();
  // 대결
  $('d-run').addEventListener('click',function(){
    var one=0,two=0;for(var k=0;k<10;k++){var s=R.simulate(0.04,0.02,1000+k*37);one+=s.missOne;two+=s.missTwo;}
    one/=10;two/=10;
    $('d-fly').textContent=r1(two)+'일';$('d-robo').textContent=r1(one)+'일';
    $('d-out').innerHTML='<div class="say" data-who="asst" data-face="asst_report">열 번 흉내 낸 평균이에요. 한 대로 버틴 주판봇 쪽은 '+r1(one)+'일, 두 곳으로 나눈 초파리 쪽은 '+r1(two)+'일 메일이 빠졌어요.</div>'+
      '<div class="say" data-who="doc" data-face="doc_judge">'+(two<one?'아낀 서버비보다 빠진 아침이 더 비싸다. 두 곳 운영, 초파리 승.':'이번 흉내에서는 차이가 없다. 무승부.')+'</div>'+
      '<p class="small muted">눈여겨볼 곳: 기댓값 계산(약 11일 대 0.2일)과 흉내 결과가 거의 같습니다. 식으로 미리 알 수 있는 일은 실제로 겪기 전에 막을 수 있다는 뜻이에요.</p>';
    LabBuild($('d-out'));this.disabled=true;this.textContent='판정 완료';
  });
});
