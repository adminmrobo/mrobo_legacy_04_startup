/* Money-Robo 투자비서 재구현 — 투자 원칙 거르기 · 이벤트 찾기 · 선별 점수 · 기사 쓰기(한·영·중)
   2017 창업선도대학 시제품의 처리 순서(탐색 엔진: 수집 → 이벤트 추출 → 선별 / 리포팅: 관점 설정 → 작성)를
   브라우저에서 돌아가게 다시 구현했다. 회사와 숫자는 모두 교육용 가상 자료다. (단위: 억 원) */
(function(){
  var CO=[
    {id:'a',name:'가람소재',en:'Garam Materials',zh:'伽兰材料',size:'소형',cap:620,rev:[410,560],op:[-12,8],cf:21,stake:[31.2,31.2]},
    {id:'b',name:'누리반도체',en:'Nuri Semicon',zh:'努里半导体',size:'대형',cap:41000,rev:[18200,19100],op:[2100,2350],cf:2900,stake:[22.0,22.0]},
    {id:'c',name:'다온바이오',en:'Daon Bio',zh:'多温生物',size:'소형',cap:880,rev:[95,71],op:[-40,-58],cf:-33,stake:[18.5,16.9]},
    {id:'d',name:'라온식품',en:'Raon Foods',zh:'拉温食品',size:'중형',cap:3400,rev:[2600,2680],op:[150,162],cf:190,stake:[45.0,45.0]},
    {id:'e',name:'마루전자',en:'Maru Electronics',zh:'玛鲁电子',size:'중형',cap:5200,rev:[3100,4300],op:[120,260],cf:310,stake:[28.4,28.4]},
    {id:'f',name:'바다해운',en:'Bada Shipping',zh:'巴达海运',size:'대형',cap:23000,rev:[9800,8900],op:[640,-210],cf:120,stake:[35.1,35.1]},
    {id:'g',name:'새봄화장품',en:'Saebom Cosmetics',zh:'新春化妆品',size:'소형',cap:410,rev:[210,330],op:[14,19],cf:-6,stake:[40.2,40.2]},
    {id:'h',name:'아라통신',en:'Ara Telecom',zh:'阿拉通信',size:'대형',cap:57000,rev:[24000,24400],op:[1800,1760],cf:3100,stake:[30.0,30.0]},
    {id:'i',name:'자연에너지',en:'Jayeon Energy',zh:'自然能源',size:'중형',cap:2700,rev:[1500,1530],op:[60,118],cf:95,stake:[25.0,27.6]},
    {id:'j',name:'참빛조명',en:'Chambit Lighting',zh:'真光照明',size:'소형',cap:350,rev:[180,120],op:[9,-4],cf:2,stake:[50.3,50.3]},
    {id:'k',name:'하늘항공부품',en:'Haneul Aero Parts',zh:'天空航空零件',size:'중형',cap:4100,rev:[1900,2050],op:[-30,45],cf:70,stake:[33.0,33.0]},
    {id:'l',name:'푸른유통',en:'Pureun Retail',zh:'青蓝流通',size:'대형',cap:18000,rev:[12000,12300],op:[400,410],cf:520,stake:[41.0,41.0]}
  ];
  var EV={
    turn_plus:{name:'흑자전환',w:3},turn_minus:{name:'적자전환',w:3},
    rev_up:{name:'매출 급증',w:2},rev_down:{name:'매출 급감',w:2},
    op_up:{name:'영업이익 급증',w:2},stake:{name:'최대주주 지분 변동',w:1.5}
  };
  function pct(a,b){return (b-a)/Math.abs(a)*100;}
  function r1(x){return Math.round(x*10)/10;}
  function fmt(x){return (x>0?'+':'')+r1(x).toFixed(1);}
  /* 1단계: 투자 원칙 세 조건 */
  function check(c,opt){
    opt=opt||{};var g=pct(c.rev[0],c.rev[1]);var th=opt.growth==null?0:opt.growth;
    var ok1=g>th,ok2=c.op[1]>0,ok3=c.cf>0;
    return {g:g,ok1:ok1,ok2:ok2,ok3:ok3,pass:ok1&&ok2&&ok3};
  }
  /* 2단계: 이벤트 찾기 (원래 126개 분류 가운데 대표 6개) */
  function events(c,opt){
    opt=opt||{};var out=[],g=pct(c.rev[0],c.rev[1]),T=opt.th||30;
    if(c.op[0]<=0&&c.op[1]>0)out.push({k:'turn_plus',m:100});
    else if(c.op[0]>0&&c.op[1]<=0)out.push({k:'turn_minus',m:100});
    else if(c.op[0]>0&&c.op[1]>0&&pct(c.op[0],c.op[1])>=50)out.push({k:'op_up',m:Math.min(100,pct(c.op[0],c.op[1]))});
    if(g>=T)out.push({k:'rev_up',m:Math.min(100,g)});
    if(g<=-T)out.push({k:'rev_down',m:Math.min(100,-g)});
    var d=c.stake[1]-c.stake[0];
    if(Math.abs(d)>=1)out.push({k:'stake',m:Math.min(100,Math.abs(d)*20),d:d});
    return out;
  }
  /* 3단계: 선별 점수 = 무게 × 변화 크기(%) ÷ 10  (변화 크기는 100에서 멈춤) */
  function score(e){return EV[e.k].w*e.m/10;}
  function ranked(opt){
    var list=[];CO.forEach(function(c){events(c,opt).forEach(function(e){list.push({c:c,e:e,s:score(e)});});});
    list.sort(function(a,b){return b.s-a.s;});return list;
  }
  /* 4단계: 기사 쓰기 — 관점(독자)과 언어 */
  function bn(x){return 'KRW '+r1(x/10)+' billion';}
  function eok(x){return Math.abs(x)>=10000?r1(x/10000)+'조':x+'억';}
  function article(c,e,lang,view,buggy){
    var g=pct(c.rev[0],c.rev[1]),k=e.k,o=c.op,easy=view==='easy',L={};
    if(lang==='ko'){
      var head={turn_plus:c.name+', 영업이익 흑자전환',turn_minus:c.name+', 영업이익 적자전환',rev_up:c.name+', 매출 '+r1(g)+'% 급증',
        rev_down:c.name+', 매출 '+r1(-g)+'% 급감',op_up:c.name+', 영업이익 '+r1(pct(o[0],o[1]))+'% 늘어',
        stake:c.name+', 최대주주 지분 '+r1(Math.abs(e.d||0))+'%포인트 '+((e.d||0)>0?'늘어':'줄어')}[k];
      var body;
      if(k==='turn_plus'||k==='turn_minus'){
        body=buggy?c.name+'의 영업이익이 '+eok(o[0])+' 원에서 '+eok(o[1])+' 원으로 '+r1((o[1]-o[0])/o[0]*100)+'% 증가했다.'
          :c.name+'의 영업이익이 지난해 '+eok(o[0])+' 원에서 올해 '+eok(o[1])+' 원으로 '+(k==='turn_plus'?'흑자로 돌아섰다.':'적자로 돌아섰다.');
      }else if(k==='stake'){
        body='최대주주 지분율이 '+c.stake[0]+'%에서 '+c.stake[1]+'%로 '+r1(Math.abs(e.d))+'%포인트 '+(e.d>0?'높아졌다.':'낮아졌다.');
      }else if(k==='op_up'){
        body=c.name+'의 영업이익이 '+eok(o[0])+' 원에서 '+eok(o[1])+' 원으로 '+r1(pct(o[0],o[1]))+'% 늘었다.';
      }else{
        body=c.name+'의 매출이 '+eok(c.rev[0])+' 원에서 '+eok(c.rev[1])+' 원으로 '+r1(Math.abs(g))+'% '+(g>0?'늘었다.':'줄었다.');
      }
      var tail=' 같은 기간 매출은 '+eok(c.rev[1])+' 원, 영업활동 현금흐름은 '+eok(c.cf)+' 원이다.';
      var ez={turn_plus:'「흑자전환」은 본업에서 손해를 보던 회사가 이익을 내기 시작했다는 뜻입니다.',
        turn_minus:'「적자전환」은 본업에서 이익을 내던 회사가 손해를 보기 시작했다는 뜻입니다.',
        rev_up:'매출이 크게 늘었다고 이익도 늘었는지는 영업이익을 함께 봐야 합니다.',
        rev_down:'매출이 크게 줄면 다음 분기 실적도 함께 확인하는 것이 좋습니다.',
        op_up:'영업이익은 본업에서 남긴 돈입니다. 일회성 이익과는 다릅니다.',
        stake:'퍼센트포인트(%p)는 퍼센트끼리의 차이입니다. 31%에서 33%가 되면 2%p 늘었다고 씁니다.'}[k];
      L.h=head;L.b=body+tail+(easy?'<br><span class="ez">💡 '+ez+'</span>':'');
    }else if(lang==='en'){
      var hd={turn_plus:c.en+' swings to operating profit',turn_minus:c.en+' swings to operating loss',rev_up:c.en+' revenue jumps '+r1(g)+'%',
        rev_down:c.en+' revenue falls '+r1(-g)+'%',op_up:c.en+' operating profit up '+r1(pct(o[0],o[1]))+'%',stake:c.en+' largest shareholder stake '+((e.d||0)>0?'rises':'falls')+' '+r1(Math.abs(e.d||0))+' pp'}[k];
      var bd={turn_plus:'Operating profit turned positive at '+bn(o[1])+' from '+bn(o[0])+' a year earlier.',
        turn_minus:'Operating profit turned negative at '+bn(o[1])+' from '+bn(o[0])+' a year earlier.',
        rev_up:'Revenue rose to '+bn(c.rev[1])+' from '+bn(c.rev[0])+'.',rev_down:'Revenue fell to '+bn(c.rev[1])+' from '+bn(c.rev[0])+'.',
        op_up:'Operating profit rose to '+bn(o[1])+' from '+bn(o[0])+'.',stake:'The stake moved from '+c.stake[0]+'% to '+c.stake[1]+'%.'}[k];
      L.h=hd;L.b=bd+(easy?'<br><span class="ez">💡 KRW 1 billion = 10 eok (억). pp = percentage points.</span>':'');
    }else{
      var hz={turn_plus:c.zh+' 营业利润扭亏为盈',turn_minus:c.zh+' 营业利润由盈转亏',rev_up:c.zh+' 营收大增'+r1(g)+'%',rev_down:c.zh+' 营收大减'+r1(-g)+'%',
        op_up:c.zh+' 营业利润增长'+r1(pct(o[0],o[1]))+'%',stake:c.zh+' 最大股东持股'+((e.d||0)>0?'增加':'减少')+r1(Math.abs(e.d||0))+'个百分点'}[k];
      var bz={turn_plus:'营业利润由去年的'+o[0]+'亿韩元转为今年的'+o[1]+'亿韩元。',turn_minus:'营业利润由去年的'+o[0]+'亿韩元转为今年的'+o[1]+'亿韩元。',
        rev_up:'营收由'+c.rev[0]+'亿韩元增至'+c.rev[1]+'亿韩元。',rev_down:'营收由'+c.rev[0]+'亿韩元降至'+c.rev[1]+'亿韩元。',
        op_up:'营业利润由'+o[0]+'亿韩元增至'+o[1]+'亿韩元。',stake:'持股比例由'+c.stake[0]+'%变为'+c.stake[1]+'%。'}[k];
      L.h=hz;L.b=bz+(easy?'<br><span class="ez">💡 单位：亿韩元。</span>':'');
    }
    return L;
  }
  window.MoneyRobo={CO:CO,EV:EV,pct:pct,r1:r1,fmt:fmt,check:check,events:events,score:score,ranked:ranked,article:article,eok:eok};
})();
