/* 02편 실험 — 기사 생산 계산, 두 곳 서버 운영(2-way) 흉내, 설문 오차범위, 사업 모델 계산기, 대결
   숫자는 보고서에 나온 공개 가능한 값(사업 기간, 기사 5,000여 건, 설문 63건·400명)과 교육용 예시값만 쓴다. */
(function(){
  var DAYS=274,PER=18; // 2017-07-01 ~ 2018-03-31 = 274일, 하루 평균 약 18건
  function rng(seed){return function(){seed=(seed*1103515245+12345)&0x7fffffff;return seed/0x7fffffff;};}
  /* 서버 흉내: 날마다 로컬·클라우드가 각각 확률 p1·p2로 멈춘다 (서로 독립) */
  function simulate(p1,p2,seed){
    var r=rng(seed||2017),days=[],miss1=0,miss2=0,arts=0;
    for(var d=0;d<DAYS;d++){
      var a=r()<p1,b=r()<p2,n=PER+Math.round((r()-0.5)*8);
      var s=a&&b?'both':a?'local':b?'cloud':'ok';
      if(a)miss1++;if(a&&b)miss2++;else arts+=n;
      days.push({s:s,n:n});
    }
    return {days:days,missOne:miss1,missTwo:miss2,arts:arts};
  }
  function margin(n,p){return 1.96*Math.sqrt(p*(1-p)/n)*100;}
  function bm(v,c,a,price,clients,fee){
    var b2c=v*c*a*price*30,b2b=clients*fee,need=b2b/(c*a*price*30);
    return {b2c:b2c,b2b:b2b,need:need};
  }
  window.Record={DAYS:DAYS,PER:PER,simulate:simulate,margin:margin,bm:bm};
})();
