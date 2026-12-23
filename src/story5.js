/* ===== 사건 5 「텅 빈 궁궐」: 판사 모드(첫 판사 사건) + 공소장 변경 =====
   v3: 처음 피고 고종 → 검사(하람)가 공소장 변경을 요청하고, 판사(학생)가 증거를 붙여 허가한다.
   주장 가르기는 1일차 두 칸 → 2일차 ‘의견일 뿐’ → 3일차부터 근거 필수.
   혐의 ① 백성을 두고 지배층만 강화도로 옮긴 죄 → 책임 있음(천도는 전쟁 판단, 산성·섬으로 피하라는 명령 참작)
   혐의 ② 전쟁 중 사치를 누린 죄 → 유죄(사사로운 잔치만, 대장경은 사치가 아님) / 공: 약 30년의 버팀
   고종·최우·유승단·김윤후는 실존 인물, 대사는 상상. */
addCast('gojong',{name:'고종',label:'피고 고종',col:'#8a2a2a',spec:{skin:'#efc9a2',robe:'#b3352b',robe2:'#86241d',collar:'round',hat:'ikseon',hair:'#1c1a20',beard:'thin',emblem:true,iris:'#3a2a20'}});
addCast('choewoo',{name:'최우',label:'방청석의 최우',col:'#2a2b33',spec:{skin:'#e8bf96',robe:'#2a2b33',robe2:'#17181d',collar:'round',hat:'gat',hair:'#1c1a20',beard:'long',beardColor:'#2a2220',iris:'#2e2018'}});
addCast('yuseungdan',{name:'유승단',label:'증인 유승단',col:'#2f5d8a',spec:{skin:'#ecc8a4',robe:'#2f5d8a',robe2:'#1f3f60',collar:'round',hat:'gat',hair:'#d8d8d8',beard:'long',beardColor:'#e6e0d4',iris:'#3a2a20'}});
addCast('gatekeeper',{name:'궁궐 지기',label:'궁궐 지기',col:'#2f4a3a',spec:{skin:'#e2b896',robe:'#2f4a3a',robe2:'#3e2e24',collar:'cross',hat:'bun',hair:'#a8a8a8',beard:'none',iris:'#3a2a20'}});
addCast('yunhu',{name:'김윤후',label:'증인 김윤후',col:'#6a5a30',spec:{skin:'#e2b48a',robe:'#8a6a2a',robe2:'#5e4818',collar:'cross',hat:'short',hair:'#e2b48a',beard:'none',iris:'#3a2a20'}});
addCast('wallkeeper',{name:'성벽 지기',label:'성벽 지기',col:'#4a4a3a',spec:{skin:'#d9a77c',robe:'#5a5a48',robe2:'#3e3e30',collar:'cross',hat:'short',hair:'#2a2220',beard:'thin',iris:'#3a2a20'}});
addCast('carver',{name:'대장경 장인',label:'장인',col:'#5a3a20',spec:{skin:'#e2b48a',robe:'#7a5a3a',robe2:'#5a3e24',collar:'cross',hat:'short',hair:'#1c1a20',beard:'thin',iris:'#3a2a20'}});
addCast('farmer5',{name:'산성에 피한 농부',label:'피해자 농부',col:'#6a5038',spec:{skin:'#d9a77c',robe:'#7a6248',robe2:'#5a4634',collar:'cross',hat:'short',hair:'#2a2220',beard:'thin',iris:'#3a2a20'}});

const EVIDENCE5=[
  {id:'Q1',reuse:true,type:'사료',icon:'timeline',title:'1232년 천도',body:'1232년 고려 조정은 몽골의 침입을 피해 수도를 개경에서 강화도로 옮겼다.',src:'「고려사」',trust:3,note:'누가 이 일을 정했을까요?'},
  {id:'Q2',reuse:true,type:'사료',icon:'scroll',title:'최씨 댁의 회의',body:'천도를 정한 회의는 궁궐이 아니라 최우의 집에서 열렸다. 최우가 재상들을 자기 집에 모아 천도를 의논했고, 반대한 신하도 있었다.',src:'「고려사」를 바탕으로 정리',trust:3,note:'결정한 곳이 어디였는지 보세요.'},
  {id:'Q3',type:'사료',icon:'alliance',title:'왕보다 큰 집',body:'최씨 집안은 자기 집에 관청을 두고 벼슬을 정했으며, 많은 군사를 따로 거느리고 나라를 움직였다.',src:'「고려사」를 바탕으로 정리',trust:3,note:'왕보다 힘센 장군 집안이 나라를 움직이던 때예요(무신 정권).'},
  {id:'Q4',type:'사료',icon:'army',title:'처인성의 화살',body:'1232년 처인성(지금의 용인)에서 승려 김윤후와 백성들이 몽골 장수 살리타를 활로 쏘아 쓰러뜨렸다.',src:'「고려사」',trust:3,note:'누가 이긴 싸움이었나요?'},
  {id:'Q5',reuse:true,type:'사료',icon:'map',title:'산성과 섬으로',body:'조정은 백성들에게 산성이나 섬으로 들어가 몽골군을 피하라고 명했다.',src:'「고려사」를 바탕으로 정리',trust:3,note:'백성에게도 피할 길을 열었다는 기록이에요.'},
  {id:'Q6',reuse:true,type:'증언',icon:'scroll',title:'불려 온 백성',body:'강화도에 성을 쌓고 궁궐을 짓는 데 많은 백성이 불려 와 일했다.',src:'성벽 지기의 이야기 · 사료 바탕',trust:2,note:'백성은 그때 무엇을 하고 있었나요?'},
  {id:'Q7',type:'사료',icon:'scroll',title:'대장경 16년',body:'1236년부터 1251년까지 16년 동안 나무판에 불경을 새겼다(팔만대장경). 부처의 힘으로 나라를 지키려는 바람이 담겼다.',src:'「고려사」 · 해인사 대장경판',trust:3,note:'나라를 지키려던 일일까요, 사치일까요?'},
  {id:'Q8',reuse:true,type:'사료',icon:'censer',title:'그해의 잔치',body:'전쟁이 이어지던 때 최우가 자기 집에서 비단과 꽃으로 꾸민 큰 잔치를 열었다는 기록이 있다.',src:'「고려사」 열전을 바탕으로 정리',trust:3,note:'전쟁 중의 잔치예요.'},
  {id:'Q9',type:'증언',icon:'scroll',title:'김윤후의 사양',body:'처인성 싸움 뒤 나라가 높은 벼슬을 내리자, 김윤후는 공을 백성에게 돌리며 사양했다.',src:'「고려사」 김윤후 열전 바탕 · 2일차 법정',trust:3,note:'처인성의 공은 누구의 것인가요?'},
  {id:'QF',type:'문서',icon:'scroll',fake:true,y:1240,title:'잔치 기록 한 장',body:'“1240년 봄, 최우의 잔치에 1만 명이 모여 열흘 밤낮을 놀았다. 그 돈이면 [[팔만대장경]]을 두 번 새겼으리라.” 쓴 사람의 이름이 없다.',src:'최씨 집안 정원에 떨어져 있던 종이',trust:1,note:'다른 기록과 숫자가 맞을까요? 낱말도 살펴보세요.',
   zoom:{say:['종이를 크게 확대해 보았다.','글씨 끝에 작은 [[매화 모양 먹 얼룩]]. 숫자 ‘1만’과 ‘열흘’은 덧쓴 것처럼 먹 색이 다르다.','그리고 1240년에 쓴 종이에 [[‘팔만대장경’]]이라는 이름이 나온다. 그때는 아직 새기는 중이었고, 이 이름은 [[훨씬 뒤에]] 널리 쓰인 이름인데…'],plum:true,note:'매화 얼룩, 숫자를 덧쓴 흔적. 1240년 종이에 훨씬 뒤에 널리 쓰인 이름 ‘팔만대장경’.'}},
  {id:'QK',type:'증언',icon:'scroll',tag:'imagined',title:'고종의 숨은 말',body:'고종: “…내가 천도를 정했다고 하시오. 그렇게 말하지 않으면 나도 [[무사하지 못했을]] 것이오.”',src:'1일차 법정, 고종의 숨은 말 (대사는 상상)',trust:2,note:'왕이 스스로 정한 일이었을까요?'},
  {id:'Q10',type:'증언',icon:'scroll',tag:'imagined',title:'장인이 본 잔치',body:'대장경 장인: “경판 나무를 실어 나르다 그 집 앞을 지났어요. 잔치는 [[하루]], 손님은 [[천 명 남짓]]이었어요. 그날 우리 마을 사람들은 성 쌓으러 불려 가 있었고요.”',src:'3일차 조사, 판각소 장인 (상상, 거울에 비춰 읽은 말)',trust:2,note:'잔치를 직접 본 사람의 말이에요.'},
  {id:'QD1',type:'유물',icon:'censer',title:'청자 술병',body:'푸른빛이 도는 고려청자 술병.',src:'최씨 집 대문 앞',trust:3,note:'고려의 솜씨예요. 쟁점과 이어질까요?'},
  {id:'QD2',type:'물건',icon:'army',title:'몽골 화살',body:'몽골군이 쓰던 화살 한 대.',src:'최씨 집 대문 앞',trust:3,note:'몽골이 쳐들어왔다는 것은 다들 아는 사실이에요.'}
];
Object.entries({Q1:1232,Q2:1232,Q3:1219,Q4:1232,Q5:1232,Q6:1234,Q7:1236,Q8:1245,Q9:1232,QD2:1231,QK:1232,Q10:1245}).forEach(([k,y])=>{ const e=EVIDENCE5.find(x=>x.id===k); if(e) e.y=y; });
const LOCS5=[
  {id:'gaegyeong',name:'개경 빈 궁궐',time:'흐린 아침',rooms:[
    {id:'gk-throne',name:'왕의 자리',intro:'개경 궁궐의 빈 왕좌. 주인이 떠난 지 오래다.',miss:['먼지 쌓인 바닥이다.','텅 빈 방이다.','아무것도 없다.','바람 소리뿐이다.'],
     spots:[{x:47,y:44,w:15,h:16,label:'빈 왕좌',say:['아무도 앉지 않은 왕좌다. 먼지가 두껍게 쌓였다.']},{x:42,y:20,w:33,h:22,label:'해와 달 병풍',say:['해와 달을 그린 병풍이다. 거미줄이 걸렸다.']},{x:4,y:12,w:22,h:42,label:'햇살 드는 창살',say:['창살 사이로 햇살이 들어온다.']},{x:31,y:66,w:11,h:12,label:'넘어진 향로',say:['넘어진 향로다. 단서는 아니다.']}]},
    {id:'gk-office',name:'빈 관청',intro:'나랏일을 보던 관청이다. 서류가 흩어져 있다.',miss:['흩어진 종이다.','빈 책상이다.','아무것도 없다.'],
     spots:[{x:63,y:56,w:22,h:12,label:'책상 위 두루마리',ev:'Q1',say:['책상 위에 두루마리가 펼쳐져 있다. 나라에 알리는 글(방)을 베껴 둔 것이다.','“1232년, 서울을 [[강화도로 옮긴다]].” 수도를 옮긴다는 알림이다.']},{x:0,y:12,w:28,h:50,label:'빈 책장',say:['서랍이 다 열린 책장이다. 서류를 급히 챙겨 간 것 같다.']},{x:30,y:79,w:9,h:11,label:'엎어진 먹통',say:['엎어진 먹통이다. 먹이 말라붙었다.']},{x:41,y:7,w:20,h:11,label:'들보의 판자',say:['글씨가 다 지워진 판자다.']},{x:80,y:6,w:18,h:44,label:'부서진 창살',say:['창살이 부서져 바람이 들이친다.']}]},
    {id:'gk-gate',name:'궁궐 문',intro:'활짝 열린 궁궐 문이다. 지키는 군사는 없고, 늙은 궁궐 지기만 남았다.',miss:['돌바닥이다.','낙엽이다.','아무것도 없다.'],
     spots:[{x:30,y:22,w:40,h:38,label:'활짝 열린 문',say:['커다란 문이 활짝 열려 있다. 닫을 사람도 없다.']},{x:3,y:42,w:20,h:34,label:'쓰러진 나무 울타리',say:['적을 막으려 세운 나무 울타리가 쓰러져 있다.']},{x:44,y:68,w:20,h:24,label:'수레바퀴 자국',say:['수레바퀴 자국이 문 밖으로 길게 이어진다. 모두 짐을 싣고 떠난 모양이다.']}],
     npcs:[{who:'gatekeeper',expr:'base',place:{x:80},topics:[
      {id:'gk-hi',t:'궁궐은 왜 비었나요?',lines:[['gatekeeper','base','다들 강화도로 갔소. 나만 남아 문을 지키지.']]},
      {id:'gk-meet',t:'회의는 어디서',lock:'Q1',must:true,lockSay:'(궁궐 지기는 문만 바라본다. 수도를 옮긴 일을 보여 주면 이야기해 줄지도 모른다.)',
       lines:[['gatekeeper','base','천도 말이오? 그건 궁궐에서 정한 게 아니오.'],['gatekeeper','base','대신들이 [[최씨 댁]]에 불려 가서 정했소. 왕께서는… 그 자리에 계셨는지도 모르겠구려.'],['ME','think','(궁궐이 아니라 최씨 댁에서… 결정한 사람은 누구였을까?)']],gives:['Q2']}],
      present:{Q1:{lines:[['gatekeeper','base','그 알림 말이오? 내가 성문에 붙였지. 그런데 그걸 정한 곳은…']],unlock:'gk-meet'}},
      def:[['gatekeeper','base','늙은이는 잘 모르는 물건이오.']]}]}]},
  {id:'choegate',name:'최씨 집 대문 앞',time:'낮',intro:'최씨 집안의 대문이다. 궁궐 문보다 크고, 군사들이 지키고 있다.',
   miss:['돌바닥이다.','말발굽 자국이다.','아무것도 없다.'],
   spots:[{x:30,y:36,w:32,h:42,label:'커다란 대문',ev:'Q3',say:['궁궐 문보다 큰 대문이다. 문 안쪽으로 관청 같은 건물이 보인다.','최씨 집안은 [[자기 집에 관청을 두고]] 벼슬을 정했다. 왕보다 큰 집이다.']},
    {x:9,y:66,w:7,h:20,label:'청자 술병',ev:'QD1',say:['문 옆에 고려청자 술병이 놓여 있다.','멋진 청자다. 쟁점과 관계가 있을까?']},
    {x:75,y:54,w:13,h:12,label:'박힌 화살',ev:'QD2',say:['짚을 감은 기둥에 몽골 화살 한 대가 박혀 있다.','몽골이 쳐들어온 건 다 아는 사실인데…']},{x:90,y:55,w:10,h:25,label:'장작더미',say:['잘 마른 장작이 가득하다. 성 밖 백성은 땔감도 없었다는데…']}]},
  {id:'cheoin',name:'처인성',time:'아침',from:2,intro:'1232년 김윤후와 백성들이 몽골군과 싸운 처인성(지금의 용인)이다.',
   miss:['흙 성벽이다.','풀이다.','아무것도 없다.'],
   spots:[{x:24,y:40,w:8,h:16,label:'성문 옆 화살통',ev:'Q4',say:['성문 옆에 화살통과 활이 기대어 있다. 화살 깃이 닳도록 쏘았다.','이곳에서 김윤후와 [[백성들이]] 몽골 장수 살리타를 쓰러뜨렸다.']},{x:12,y:3,w:24,h:28,label:'나무 성벽',say:['통나무로 세운 성벽이다. 그리 높지 않다. 여기서 이겼다니.']},{x:3,y:34,w:12,h:24,label:'세워 둔 농기구',say:['쇠스랑과 창이 세워져 있다. 농사짓던 사람들도 성을 지켰나 보다.']},{x:5,y:62,w:15,h:16,label:'쇠솥',say:['큰 쇠솥이다. 성 안 사람들이 밥을 지었나 보다.']},{x:80,y:52,w:20,h:30,label:'나무 말뚝',say:['말이 넘어오지 못하게 엮은 말뚝이다.']}]},
  {id:'ganghwa',name:'강화도 궁궐',time:'낮',from:2,rooms:[
    {id:'gh-yard',name:'궁궐 마당',intro:'강화도에 새로 지은 궁궐의 마당이다.',miss:['새 돌바닥이다.','아무것도 없다.','바닷바람이 분다.'],
     spots:[{x:60,y:44,w:12,h:16,label:'전각 기둥',ev:'Q5',say:['전각 기둥에 작은 종이가 붙어 있다. 나라의 명령이다.','“백성은 [[산성과 섬으로]] 들어가 몽골군을 피하라.”']},{x:2,y:0,w:16,h:64,label:'큰 소나무',say:['바닷바람에 굽은 소나무다.']},{x:22,y:44,w:28,h:10,label:'바다 건너 육지',say:['바다 건너편이 육지다. 이 바다가 몽골군을 막아 주었다.']},{x:56,y:28,w:40,h:14,label:'새 기와지붕',say:['새로 올린 기와지붕이다.']},{x:76,y:82,w:20,h:12,label:'바위',say:['마당 끝의 바위들이다.']}]},
    {id:'gh-garden',name:'최씨 집안 정원',from:3,intro:'강화도 최씨 집안의 넓은 정원이다. 전쟁 중이라고는 믿기지 않는다.',miss:['잘 가꾼 풀밭이다.','연못이다.','아무것도 없다.'],
     spots:[{x:16,y:17,w:35,h:35,label:'비단 장식',ev:'Q8',say:['나무마다 비단과 꽃 장식이 걸려 있다.','최우가 [[큰 잔치]]를 열었다는 기록이 있다. 전쟁이 이어지던 때다.']},
      {x:71,y:75,w:14,h:9,label:'풀밭의 종이',ev:'QF',say:['풀밭에 종이 한 장이 떨어져 있다.','“최우의 잔치에 1만 명이 모여 열흘 밤낮을 놀았다.” …1240년 봄이라고 적혀 있다. 쓴 사람의 이름은 없다.']},
      {x:0,y:60,w:46,h:30,label:'연못',say:['잔잔한 연못이다.']},{x:73,y:50,w:23,h:14,label:'차려 놓은 술상',say:['술과 음식이 식지도 않았다. 방금 전까지 잔치를 한 모양이다.']}]},
    {id:'gh-wall',name:'성벽',intro:'강화도를 두른 성벽이다. 아직 쌓고 있는 곳도 있다.',miss:['돌무더기다.','흙이다.','아무것도 없다.'],
     spots:[{x:2,y:40,w:26,h:20,label:'쌓다 만 성벽',say:['돌을 쌓다 만 성벽이다. 고려는 이 섬에서 [[약 30년]]을 버텼다.']},{x:29,y:38,w:7,h:29,label:'세워 둔 삽',say:['흙 묻은 삽이 세워져 있다.']},{x:2,y:63,w:20,h:28,label:'흙 바구니',say:['흙을 가득 담은 바구니들이다.']},{x:22,y:79,w:18,h:13,label:'나무 달구',say:['땅을 다지는 나무 달구다. 손잡이가 반질반질하다.']},{x:67,y:77,w:30,h:16,label:'지게',say:['돌을 나르던 지게다. 끈이 닳았다.']},{x:72,y:48,w:28,h:24,label:'돌무더기',say:['쌓으려고 모아 둔 돌무더기다.']}],
     npcs:[{who:'wallkeeper',expr:'base',place:{x:56},topics:[
      {id:'wk-hi',t:'성벽은 누가 쌓나요?',lines:[['wallkeeper','base','성벽 쌓는 거 말이오? 바빠서 길게 말 못 하오.']]},
      {id:'wk-work',t:'성벽 공사',lock:'Q1',must:true,lockSay:'(성벽 지기는 돌만 나른다. 수도를 옮긴 일을 보여 주며 물어볼까?)',
       lines:[['wallkeeper','base','수도를 옮기니 성이 있어야 하잖소. 성도 궁궐도 다 [[백성들이 불려 와서]] 쌓았지.'],['wallkeeper','base','농사철에도 불려 왔소.']],gives:['Q6']}],
      present:{Q1:{lines:[['wallkeeper','base','천도라… 그 뒤로 일이 끝이 없었소.']],unlock:'wk-work'}},
      def:[['wallkeeper','base','바쁘오.']]}]}]},
  {id:'carving',name:'대장경 판각소',time:'오후',from:3,intro:'나무판에 불경을 새기는 판각소다. 나무 깎는 소리가 끊이지 않는다.',
   miss:['나무 부스러기다.','먹 냄새가 난다.','아무것도 없다.'],
   spots:[{x:84,y:4,w:16,h:52,label:'경판 선반',ev:'Q7',say:['선반마다 글자를 새긴 나무판이 빽빽하게 쌓여 있다.','1236년부터 16년 동안 새긴 [[대장경]]이다. 부처의 힘으로 나라를 지키려 했다.']},{x:2,y:55,w:34,h:30,label:'나무 담근 물통',say:['나무판을 물에 담가 두었다. 갈라지지 않게 하려는 것이다.']},{x:82,y:72,w:7,h:11,label:'조각칼 통',say:['날이 닳은 조각칼이 꽂혀 있다.']},{x:62,y:55,w:20,h:12,label:'작업대',say:['새기다 만 나무판이 놓여 있다.']},{x:65,y:77,w:11,h:13,label:'바닥의 나무판',say:['바닥에 내려놓은 나무판이다.']}],
   npcs:[{who:'carver',expr:'base',place:{x:46},topics:[
     {id:'cv-hi',t:'무엇을 새기나요?',lines:[['carver','base','부처님 말씀이오. 한 글자 새길 때마다 절을 하지.']]},
     {id:'cv-feast',t:'최씨 댁 잔치를 보셨나요?',must:true,lines:[['carver','base','다니습봤 다 가내 는치잔 그. …앗, 또 거꾸로 나왔네.'],['ME','think','(…뭐라고? 소리 내어 거꾸로 읽어 볼까? 다…니…습…봤…)'],['ttolbang','joy','푸하하! 혀가 꼬이셨어요!'],['judge','normal','(어디선가 해치의 목소리) …소하 다시 해… 아니, 다시 하시오. 크흠.'],['ttolbang','joy','재판장님도 거꾸로 하셨어요! 푸하하하!'],['carver','sweat','경판은 글자를 거꾸로 새기거든요. 오래 하다 보니 말도 가끔…'],['ME','think','(경판은 찍으면 바로 읽히게 [[거꾸로]] 새기지. 그렇다면… [[거울]]에 비춰 보면 되겠다!)'],['guide','normal','(작업대 옆 구리거울에 장인의 말을 적은 종이를 비추자, 글자가 뒤집혀 바로 읽혔다.)'],['carver','base','“그 잔치는 내가 다 봤습니다.” 경판 나무를 실어 나르다 그 집 앞을 지났지요. 잔치는 [[하루]], 손님은 [[천 명 남짓]]이었어요.'],['carver','sweat','그날 우리 마을 사람들은… 성 쌓으러 불려 가 있었고요.'],['ME','think','(1만 명이 열흘이라던 그 종이와 다르잖아…!)']],gives:['Q10']},
     {id:'cv-wood',t:'나무 값',lock:'Q6',must:true,lockSay:'(장인은 칼질만 한다. 백성들이 불려 온 이야기를 꺼내면 대답할지도 모른다.)',
      lines:[['carver','base','나무와 일손은 [[백성에게서]] 나왔지. 그건 맞소.'],['carver','base','그래도 우리는 나라를 지키려고 새겼소. 잔치하고는 다르오.']]}],
    present:{Q6:{lines:[['carver','base','백성들 이야기로군…']],unlock:'cv-wood'}},
    def:[['carver','base','나무판 말고는 잘 모르오.']]}]}
];
const TERMS5=[
  {w:'천도',d:'나라의 수도를 옮기는 일이에요.',ic:'🏯'},
  {w:'무신 정권',d:'왕보다 힘센 장군 집안이 나라를 움직이던 때예요. 최씨 집안이 대표적이에요.',ic:'⚔️'},
  {w:'판사',d:'양쪽 말을 듣고, 증거로 확인된 것과 아닌 것을 가려 판결하는 사람이에요.',ic:'⚖️'},
  {w:'의견일 뿐',d:'좋다·나쁘다처럼 말하는 사람의 생각이에요. 증거로 확인할 수 있는 일이 아니에요.',ic:'💭'},
  {w:'판결 저울',d:'동기·방법·결과·그 뒤의 행동을 하나씩 달아 보는 판사의 도구예요.',ic:'⚖️'},
  {w:'대장경',d:'불교 경전을 나무판에 새긴 것이에요. 고려는 몽골과 싸우던 때 팔만대장경을 새겼어요.',ic:'📜'}
];
const unmask5=on=>{ NAMES.choewoo=on?'피고 최우':'방청석의 최우'; NAMES.gojong=on?'증인 고종':'피고 고종'; };
const C5A=()=>[{t:'고종: 백성을 두고 수도를 강화도로 옮긴 죄'}];
const C5B=()=>[{t:'① 백성을 두고 지배층만 강화도로 옮긴 죄'},{t:'② 전쟁 중 사치를 누린 죄'}];
const T5yu=()=>({key:'유승단',who:'yuseungdan',allReveal:true,lines:[
  {text:'나는 천도에 반대한 신하, 유승단이오.',expr:'base',press:[['daon','normal','왜 반대하셨나요?'],['yuseungdan','base','성을 버리고 섬으로 가면 남은 백성은 어쩌라는 말이오.']]},
  {text:'그날 회의에서 나는 끝까지 반대했소.',expr:'base',press:[['daon','normal','회의는 누가 이끌었나요?'],['yuseungdan','base','…다음 말을 들으시오.']]},
  {text:'그런데 그날 회의에서 말을 끝낸 사람은 왕이 아니었소.',expr:'base',reveal:3,press:[['daon','think','그럼 누구였죠?'],['yuseungdan','base','그, 그것은…'],['judge','normal','판사의 물음이오. 증인은 답하시오.']]},
  {text:'…최우 공이 칼자루를 쥐고 앉아 있었소. 아무도 그 앞에서 다른 말을 하지 못했지.',expr:'base',hidden:true}
]});
const T5go=()=>({key:'고종',who:'gojong',allReveal:true,lines:[
  {text:'내가 천도를 정했다고 하시오.',expr:'base',reveal:1,press:[['daon','think','‘정했다고 하시오’라니… 정했다는 건가요, 그렇게 말하라는 건가요?'],['gojong','fear','그, 그건…'],['judge','normal','피고, 판사의 물음에 답하시오.']]},
  {text:'…그렇게 말하지 않으면 나도 [[무사하지 못했을]] 것이오.',expr:'fear',hidden:true,gives:['QK']},
  {text:'백성을 걱정하지 않은 것은 아니오.',expr:'base',press:[['daon','normal','걱정만으로는 무엇을 했는지 알 수 없어요.'],['gojong','base','…']]}
]});
const T5yh=()=>({key:'김윤후',who:'yunhu',allReveal:true,lines:[
  {text:'처인성의 승려, 김윤후요.',expr:'base',press:[['daon','normal','처인성에서 무엇을 하셨죠?'],['yunhu','base','성을 지켰을 뿐이오.']]},
  {text:'몽골 장수 살리타가 화살에 쓰러졌소.',expr:'base',press:[['daon','normal','큰 공을 세우셨네요. 상을 받으셨나요?'],['yunhu','base','…나라에서 높은 벼슬을 주겠다 했소.']]},
  {text:'그러나 나는 그 벼슬을 받지 않았소.',expr:'base',reveal:3,press:[['daon','think','왜 큰 상을 사양하셨죠?'],['yunhu','base','…']]},
  {text:'싸울 때 내 손에는 활도 칼도 없었소. [[싸운 것은 백성들]]이오.',expr:'base',hidden:true,gives:['Q9']}
]});

async function prologue5(){
  bgm('crisis');
  await say('guide','normal','1232년, 고려의 수도 개경.',{view:'gk-throne'});
  await playShadow('emptypalace');
  await say('guide','normal','몽골군이 쳐들어오자, 조정은 바다 건너 강화도로 떠났다. 궁궐은 텅 비었다.',{view:'prologue5'});
  await say('voice','normal','역사가 묻는다. 이름만 왕인 사람과 실제로 결정한 사람이 다르다면, [[누구에게 책임을 물어야 하는가]].',{view:'prologue5'});
  await titleCard('사건 5','텅 빈 궁궐');
}
async function runJudge5(from){
  unmask5(!!S.flags.switched);
  if(from<=0){ await prologue5(); bgm('investigate');
    await say('judge','normal',`${judgeName()} 판사, 이번에는 그대가 [[판사석]]에 앉으시오. 내가 옆에서 돕겠소.`,{view:'lobby'});
    await say('player','confident','검사 하람이에요. 피고는 고려의 왕, [[고종]]이에요.',{view:'lobby'});
    await say('rival','confident','변호인 누리예요. 판사가 어느 쪽 말을 받아들일지 기대할게요.',{view:'lobby'});
    await infoCard('판사 모드 규칙','<p><b>1. 주장 가르기</b> — 검사·변호인·증인의 주장마다 <b>증거로 확인됨 / 확인 안 됨 / 의견일 뿐</b>을 고르고, ‘확인됨’이면 증거를 붙여요.</p><p><b>2. 더 묻기</b> — 증인에게 물어 숨은 말을 끌어내요. 판사는 증거로 증언을 공격하지 않아요.</p><p><b>3. 판결 저울</b> — 동기, 방법, 결과, 그 뒤의 행동을 하나씩 달아요.</p><p><b>4. 피고 바꾸기</b> — 피고를 정하는 사람은 <b>검사</b>예요. 검사가 바꾸겠다고 하면, <b>판사</b>는 증거를 보고 허가할지 정해요. (이 사건만)</p><p>증거 없는 주장을 ‘확인됨’으로 고르거나, 근거와 안 맞는 판결 이유를 쓰면 해치 방울이 깨져요.</p>');
    await say('daon','base','재판 전에 증거부터 살펴보겠어요.',{view:'lobby'}); }
  await playDays([
    {inv:async()=>{ await invDay(1,'[[개경 빈 궁궐]]과 [[최씨 집 대문]]을 조사하자. 궁궐은 구역 세 곳이 있어. 판사도 증거를 알아야 가를 수 있어.'); },court:d1_5,
     learned:['1232년 수도를 강화도로 옮기는 결정은 궁궐이 아니라 최우의 집에서 내려졌다.','‘확인 안 됨’과 ‘의견일 뿐’은 다르다.','판사는 겉의 자리가 아니라 실제로 한 일을 본다.']},
    {inv:async()=>{ await invDay(2,'[[처인성]]과 [[강화도 궁궐]]이 열렸어. 강화도에는 마당과 성벽이 있어.'); },court:d2_5,
     learned:['조정은 백성에게 산성과 섬으로 피하라고 명했다.','처인성의 승리는 김윤후와 백성들의 공이다.','‘다르게 할 수도 있었다’는 의견이지, 유죄의 증거가 아니다.']},
    {inv:async()=>{ await invDay(3,'[[대장경 판각소]]가 열렸고, 강화도의 [[최씨 집안 정원]]에도 들어갈 수 있어.'); },court:d3_5,
     learned:['대장경은 나라를 지키려던 일이고, 사사로운 잔치와는 다르다.','백성이 성 쌓기에 불려 가던 때 큰 잔치가 열렸다.','두 증거를 맞대면 하나로는 보이지 않던 것이 보인다.']},
    {court:d4_5}
  ],from);
}
/* 공소장 변경: 피고를 정하는 것은 검사, 그 요청이 증거에 맞는지 보는 것은 판사 */
async function permitSwitch(){
  if(!await presentFor('허가의 근거가 될 증거를 고르세요. (결정한 사람이 왕이 아니었음을 보여 줄 것)',['Q2','QK'],{allowUsed:true,hint:'천도를 정한 회의가 어디서 열렸는지, 또는 왕이 숨긴 말을 떠올려 보시오.',say:e=>`근거는 ‘${e.title}’입니다. 천도를 결정한 사람은 왕이 아니었어요.`})) return false;
  await say('daon','base','검사의 [[공소장 변경]]을 허가합니다.',{view:'judge'});
  await say('judge','normal','피고를 정하는 것은 [[검사]]요. 그 요청이 증거에 맞는지 보는 것이 [[판사]]요.');
  await say('judge','normal','다만 고종에게 책임이 없다는 뜻은 아니오. 이 재판에서 묻는 ‘결정한 사람’이 아니라는 뜻이오.');
  return true;
}
async function switchDefendant(){
  unmask5(true); S.flags.switched=true; setCharges(C5B());
  await say('judge','normal','판사는 겉의 자리가 아니라 [[실제로 한 일]]을 보오.');
  Music.sting('thud'); flash(); await wait(400);
  await say('guide','normal','방청석 앞줄에 앉아 있던 사람이 천천히 일어섰다.');
  await say('choewoo','gallery','…검사가 나를 지목하고 판사가 허락했군. 좋소. 나는 최우요.',{view:'witness'});
  await say('player','confident','그럼 피고 최우의 혐의를 다시 세우겠어요. 첫째, [[백성을 두고 지배층만 강화도로 옮긴 죄]]. 둘째, [[전쟁 중 사치를 누린 죄]].');
}
async function d1_5(){
  await courtOpen(1);
  setCharges(C5A());
  await say('player','confident','피고 고종은 백성을 버리고 수도를 강화도로 옮겼습니다.');
  await say('rival','confident','왕은 나라를 지키려 했습니다!');
  await say('judge','normal','판사, 첫 연습이오. 두 사람의 주장을 [[가려 보시오]].');
  await say('judge','normal','오늘은 연습이오. 주장마다 [[증거로 확인됨]]인지 [[확인 안 됨]]인지, 두 칸만 가르시오.');
  if(!await sortClaims([
    {who:'player',expr:'confident',text:'왕이 천도를 결정했다.',ans:'no',ev:['Q2'],after:[['judge','normal','그렇소. 결정한 자리는 궁궐이 아니라 최씨 댁이었소.']]},
    {who:'rival',expr:'confident',text:'왕은 백성을 걱정했다.',ans:'op',demo:'“걱정했다”는 마음의 일이라 증거로 확인할 수 없소. 이런 주장은 내일부터 [[의견일 뿐]]이라는 세 번째 칸으로 가르게 될 것이오.'}],{stage:1})) return false;
  await say('player','normal','그럼 증인을 부를게요. 천도에 반대한 신하 [[유승단]]입니다.');
  bgm('testimony'); await say('yuseungdan','base','유승단이오.');
  if(!await testimony(T5yu(),'나는 반대했소','판사는 더 묻기로 숨은 말을 끌어내요')) return false;
  await say('judge','normal','이번엔 피고 고종에게 물으시오.');
  bgm('testimony'); await say('gojong','base','…고려의 왕이오.');
  if(!await testimony(T5go(),'내가 정했다고 하시오','판사는 더 묻기로 숨은 말을 끌어내요')) return false;
  bgm('crisis');
  await say('player','confident','재판장님, 판사님. 검사는 [[공소장을 바꾸겠습니다]]. 피고를 고종에서 [[최우]]로 하겠습니다.');
  await say('judge','normal','판사, 검사의 요청을 허가하겠소?');
  const c=await choiceSheet('판사, 검사의 공소장 변경을 허가하겠소?',[{t:'허가합니다. 천도를 실제로 정한 사람은 최우입니다. 그 근거를 붙이겠습니다.',ok:true,tag:'switch'},{t:'아직 허가하지 않습니다. 오늘 들은 것만으로는 판단하기 이릅니다.',ok:true,tag:'later'}]);
  S.flags.switchDay=c.tag==='switch'?1:2; track('switch',{day:S.flags.switchDay});
  if(c.tag==='switch'){ if(!await permitSwitch()) return false; await switchDefendant(); }
  else { await say('judge','normal','…판사의 판단을 존중하오. 다만 증거가 가리키는 곳을 잘 보시오.'); }
  await gavel(); await titleCard('― 1일차 끝 ―','왕좌 뒤의 사람');
  return true;
}
async function d2_5(){
  await courtOpen(2);
  if(!S.flags.switched){
    await say('player','confident','판사님, 어제의 증거로 [[공소장 변경]]을 다시 요청합니다. 천도를 정한 곳은 [[최씨 댁]]이었고, 회의를 끝낸 사람은 최우였어요.');
    await say('rival','normal','변호인도 반대하지 않아요. 이름만 왕인 사람을 벌하는 건 공정하지 않아요.');
    if(!await permitSwitch()) return false;
    await switchDefendant();
  }
  await say('judge','normal','피고 최우, 증언하시오.');
  bgm('testimony');
  await say('choewoo','base','나는 나라를 지켰소. 몽골에 맞서 강화도에서 버텼지.',{testimony:true,tag:'증언'});
  await say('judge','normal','판사, 오늘부터는 [[의견일 뿐]] 칸도 쓰시오. 피고의 주장을 가르시오.');
  if(!await sortClaims([
    {who:'choewoo',expr:'base',text:'백성에게도 피할 길을 열어 주었소.',ans:'ok',ev:['Q5']},
    {who:'choewoo',expr:'cold',text:'그래서 백성은 모두 안전했소.',ans:'no',after:[['judge','normal','‘모두 안전했다’는 증거는 아직 없소. 피해를 입은 사람의 말을 들어 봐야 하오.']]}],{stage:2})) return false;
  await say('player','normal','증인을 부를게요. 처인성의 승려 [[김윤후]]입니다.');
  bgm('testimony'); await say('yunhu','base','김윤후요.');
  if(!await testimony(T5yh(),'처인성에서','판사는 더 묻기로 숨은 말을 끌어내요')) return false;
  if(!await sortClaims([{who:'player',expr:'confident',text:'최우도 김윤후처럼 싸울 수 있었다.',ans:'op',after:[['judge','normal','그것은 ‘그랬으면 좋았겠다’는 생각이오. 참작의 재료일 수는 있어도 유죄의 증거는 아니오.']]},
    {who:'choewoo',expr:'cold',text:'처인성의 승리도 결국 내가 다스린 나라의 공이오.',ans:'no',after:[['judge','normal','판사, 그 주장을 막으려면 증거 [[두 개]]가 필요하오. 누가 싸웠는지, 그리고 상을 받은 사람이 무엇이라 했는지.']]}],{stage:2})) return false;
  if(!await presentPair('처인성의 공이 누구의 것인지 보여 줄 두 증거를 고르세요.','Q4','Q9',{hint:'처인성 싸움의 기록과, 김윤후가 벼슬을 사양하며 한 말을 함께 보시오.',say:'처인성에서 살리타를 쓰러뜨린 것은 [[김윤후와 백성들]]이었고, 김윤후는 공을 백성에게 돌렸어요. 피고의 공이 아닙니다.'})) return false;
  if(!await scale('혐의 ① 백성을 두고 지배층만 강화도로 옮긴 죄',[
    {k:'동기',q:'최우가 천도를 정한 까닭으로 증거에 맞는 것은?',opts:[{t:'몽골군을 피해 나라의 중심을 지키려 했다.',ok:true},{t:'백성이 미워서 버리려 했다.',ok:false,fb:'그런 증거는 없소. 미워했다는 것은 짐작이오.'}]},
    {k:'방법',q:'어떻게 정했나?',opts:[{t:'자기 집에 재상들을 모아, 반대를 누르고 정했다.',ok:true},{t:'백성의 뜻을 물어 정했다.',ok:false,fb:'그런 기록은 없소.'}]},
    {k:'결과',q:'무슨 일이 일어났나?',opts:[{t:'지배층은 섬으로 갔고, 백성은 산성과 섬으로 피하라는 명을 받았다. 피하지 못한 백성도 있었다.',ok:true},{t:'모든 백성이 무사했다.',ok:false,fb:'그것은 아직 확인되지 않은 주장이었소.'}]},
    {k:'그 뒤의 행동',q:'그 뒤 최우가 한 일은?',opts:[{t:'강화도에서 약 30년을 버티는 바탕을 만들었지만, 성 쌓기에 백성을 불러들였다.',ok:true},{t:'아무 일도 하지 않았다.',ok:false,fb:'증거를 다시 보시오.'}]}])) return false;
  await say('rival','confident','그런데 재판장님, 검사는 내일 [[팔만대장경]]까지 사치라고 할 거예요!');
  await say('player','sweat','그, 그건…!');
  await gavel(); await titleCard('― 2일차 끝 ―','사치와 나라 지키기');
  return true;
}
async function d3_5(){
  await courtOpen(3);
  await say('judge','normal','혐의 ②를 다루오. 판사, 오늘부터는 [[근거가 꼭]] 있어야 하오. ‘확인 안 됨’이면 무엇이 빠졌는지, ‘의견일 뿐’이면 어느 말이 생각인지 짚으시오.');
  if(!await sortClaims([
    {who:'player',expr:'confident',text:'대장경을 새긴 것도 사치였다.',ans:'no',ev:['Q7'],alt:{op:'‘사치’라는 말만 보면 생각이라고 볼 수도 있소. 다만 [[무엇을 하려고 새겼는지]]는 기록으로 따질 수 있소. 그 기록을 보시오.'},after:[['judge','normal','대장경은 나라를 지키려는 바람으로 새긴 것이오. 사사로운 잔치와는 다르오.']]},
    {who:'player',expr:'confident',text:'최우는 전쟁 중에 큰 잔치를 열었다.',ans:'ok',ev:['Q8']},
    {who:'rival',expr:'confident',text:'그 잔치도 군사들의 사기를 높이려던 것이었다.',ans:'op',opPhrase:'사기를 높이려던 것이었다',alt:{no:'그런 기록이 없으니 ‘확인 안 됨’이라 볼 수도 있소. 다만 잔치를 연 사람의 [[속마음]]을 짐작한 말이라, 의견에 더 가깝소.'},after:[['judge','normal','그렇게 볼 수도 있다는 생각이오. 확인할 기록은 없소.']]},
    {who:'player',expr:'confident',text:'그 잔치에는 1만 명이 모여 열흘 밤낮을 놀았다.',ans:'no',ev:['Q10'],after:[['judge','normal','장인이 직접 본 잔치는 하루, 천 명 남짓이었소. 1만 명·열흘은 [[열 배로 부풀린]] 말이오.'],['player','sweat','…그 숫자는 정원에서 주운 종이에 적혀 있었어요. 쓴 사람의 이름도 없는 종이에…']]}],{stage:3})) return false;
  await say('judge','normal','판사, 잔치가 열린 때가 언제였는지 [[두 증거를 맞대어]] 보이시오.');
  if(!await presentPair('잔치가 열린 때를 보여 줄 두 증거를 고르세요.','Q8','Q6',{say:'백성이 성 쌓기에 불려 가던 바로 그때, 최씨 집에서는 비단으로 꾸민 큰 잔치가 열렸어요!',hint:'잔치 기록과, 그때 백성이 무엇을 하고 있었는지를 함께 보시오.'})) return false;
  await say('choewoo','sweat','…잔치를 연 때까지 맞춰 볼 줄은 몰랐소.');
  bgm('open');
  await victim('farmer5',[['base','산성으로 피했던 농부요.'],['base','산성까지 걸어가는 동안 [[마을이 불탔소]].'],['base','강화도는 멀었소. 우리 같은 사람이 갈 수 있는 곳이 아니었지.'],['base','…그 뒤엔 성 쌓으러 불려 갔소.']]);
  await gavel(); await titleCard('― 3일차 끝 ―','성벽 밖에 남은 사람들');
  return true;
}
async function d4_5(){
  await courtOpen(4);
  await say('judge','normal','판사, 이제 판결의 이유와 근거를 세우시오.');
  if(!await reasonEv('고종을 이 재판의 피고에서 뺀 이유는?',[
    {t:'천도는 최우의 집에서 최우가 정했고, 왕은 그렇게 말하지 않으면 무사하지 못했다.',ok:true,ev:['Q2','QK']},
    {t:'왕은 벌할 수 없는 사람이기 때문이다.',ok:false,fb:'자리 때문이 아니라 증거 때문에 뺀 것이오.'},
    {t:'고종은 착한 왕이었기 때문이다.',ok:false,fb:'그것은 의견일 뿐이오.'}])) return false;
  if(!await verdictKind('혐의 ① 백성을 두고 지배층만 강화도로 옮긴 죄','resp',{q:'천도는 몽골과의 전쟁 중에 내린 나라의 판단이었어요. 그 결과 육지의 백성이 큰 피해를 입었어요. 어떻게 판결할까요?',idx:0,fb:{guilty:'천도는 사람에게 직접 해를 끼친 행위가 아니라 [[전쟁 판단]]이었소. 원칙 카드를 보시오.'}})) return false;
  if(!await reasonEv('혐의 ①을 ‘책임 있음’으로 보는 가장 알맞은 이유는?',[
    {t:'백성을 두고 지배층만 섬으로 옮겼다. 다만 산성과 섬으로 피하라는 명령은 참작한다.',ok:true,ev:['Q1','Q2']},
    {t:'몽골이 쳐들어왔으니 아무 책임이 없다.',ok:false,fb:'몽골의 침입은 상황이지, 피고의 선택을 지우지 않소.'},
    {t:'최우는 김윤후처럼 싸우지 않았으므로 전부 유죄다.',ok:false,fb:'그것은 의견이었소.'}])) return false;
  if(!await presentFor('혐의 ①에서 참작할 사정의 근거를 고르세요.',['Q5'],{allowUsed:true,say:()=>'참작할 사정은 ‘산성과 섬으로’입니다. 백성에게도 피할 길을 열었어요.'})) return false;
  if(!await verdictKind('혐의 ② 전쟁 중 사치를 누린 죄','guilty',{q:'백성이 성 쌓기에 불려 가던 때, 자기 집에서 큰 잔치를 열었어요. 사사로운 사치예요. 어떻게 판결할까요?',idx:1,fb:{resp:'사사로운 잔치는 나라를 위한 판단이 아니오. 피고 [[자신을 위한 행위]]요.'}})) return false;
  if(!await reasonEv('혐의 ②를 유죄로 보는 가장 알맞은 이유는?',[
    {t:'백성이 성 쌓기에 불려 가던 전쟁 중에, 사사로운 큰 잔치를 열었다.',ok:true,ev:['Q8']},
    {t:'16년 동안 대장경을 새겼다.',ok:false,fb:'대장경은 사치가 아니오.'},
    {t:'1만 명이 열흘 동안 놀았다는 기록이 있다.',ok:false,fb:'그 숫자가 적힌 종이는 누가 쓴 것인지 알 수 없소.'}])) return false;
  const k=await choose('최우의 공으로 판결 이유에 남길 것은?',[
    {t:'몽골에 맞서 약 30년을 버틴 것',ok:true},
    {t:'처인성에서 몽골 장수 살리타를 쓰러뜨린 것',ok:false,fb:'처인성의 공은 김윤후와 백성들의 것이오. 김윤후도 그렇게 말했소.'}]);
  if(!k) return false;
  bgm('verdict'); await gavel();
  await say('judge','normal','판사, 판결을 읽으시오.');
  await say('daon','base','고종은 이 재판의 피고에서 제외합니다. 천도를 결정한 사람은 왕좌에 앉은 사람이 아니었습니다.',{view:'judge'});
  chargeSt(0,'resp','산성·섬으로 피하라는 명령 참작');
  await say('daon','base','혐의 ①, [[책임 있음]]. 백성을 두고 지배층만 섬으로 옮겼습니다. 산성과 섬으로 피하라는 명령은 참작하되, 그 결과는 역사에 기록합니다.',{view:'judge'});
  chargeSt(1,'guilty','사사로운 잔치만');
  await say('daon','base','혐의 ②, [[유죄]]. 사사로운 잔치에 대해서만입니다. 대장경은 사치가 아닙니다.',{view:'judge'});
  await say('daon','base','공으로 기록합니다. 몽골에 맞서 약 30년을 버텼습니다.',{view:'judge'});
  await say('judge','normal','강화도의 성벽은 나라를 지켰소. 그러나 그 성벽 밖에 남은 백성이 있었소. 그리고 그 성벽을 정한 사람은 [[왕좌에 앉은 사람이 아니었소]].');
  const miss=S.claimMiss||0, pts=(S.flags.switchDay===1?1:0)+(miss<=1?1:0)+(S.trust>=3?1:0);
  caseResult({grade:pts>=3?'공정한 판사':pts===2?'꼼꼼한 판사':'견습 판사',lead:'겉의 자리가 아니라 실제로 결정한 사람에게 책임을 물었고, 주장마다 확인된 것과 의견을 가려 판결했습니다.',
    items:[`공소장 변경 허가: ${S.flags.switchDay===1?'1일차 (첫 요청에 증거를 붙여)':'2일차 (다시 요청을 받고)'}`,`주장 가르기에서 헷갈린 횟수: ${miss}번`,`잔치 기록 한 장(가짜): ${S.plums&&S.plums.has('QF')?'확대해 매화 얼룩을 찾음':'확대하지 않음'}`],
    judge:'판사는 겉의 자리가 아니라 실제로 한 일을 보오.',history:HIST5});
  return true;
}
const HIST5='1231년부터 몽골이 여러 차례 고려에 쳐들어왔습니다. 1232년 무신 집권자 최우는 자기 집에서 재상들과 의논해 수도를 강화도로 옮겼고, 백성에게는 산성과 섬으로 피하라고 했습니다. 처인성에서는 김윤후와 백성들이 몽골 장수 살리타를 쓰러뜨렸습니다. 고려는 약 30년을 버티며 팔만대장경을 새겼지만, 육지의 백성은 큰 피해를 입었습니다. 이 무렵 왕은 이름만 있고 실제 권력은 최씨 집안에 있었습니다.';
regCase(5,{title:'텅 빈 궁궐',desc:'최우 · 판사(첫 판사 모드) · 난이도 4',ev:EVIDENCE5,locs:LOCS5,terms:TERMS5,defName:'피고',time:'90~100분',main:'judge',
  lead:'사건 5는 판사 자리예요. 주장을 가르고, 공소장 변경을 허가할지 정하고, 판결 저울을 달아요.',
  goal:{judge:'처음으로 판사석에 앉아요. 주장을 가르고, 검사의 공소장 변경을 증거로 허가하고, 판결 저울을 달아요.'},
  recall:{q:'지난 사건에서 숨은 피고(늙은 사신)를 찾은 실마리는 무엇이었나요?',opts:[{t:'늦게 왔다면서, 새 왕을 누가 왜 골랐는지 알고 있었다',ok:true},{t:'가장 큰 소리로 다른 증인을 꾸짖었다'},{t:'이름을 크게 밝혔다'}],yes:'잘 기억하고 있구려. 이번에는 그대가 판사석에 앉아 그런 말을 가려내시오.',no:'…‘들은 것밖에 모른다’면서 너무 많이 알고 있었소. 이번에는 판사석에서 그런 말을 가려내시오.'},
  bgCards:{1:{ic:'🏯',t:'1231년부터 몽골이 고려에 쳐들어왔어요. 1232년 조정은 수도를 개경에서 강화도로 옮겼어요(천도).'},2:{ic:'⚔️',t:'이때 고려는 왕보다 힘센 장군 집안(최씨)이 나라를 움직였어요(무신 정권).'},3:{ic:'📜',t:'몽골과 싸우던 1236년부터 16년 동안 대장경을 새겼어요. 부처의 힘으로 나라를 지키려는 바람이었어요.'},4:{ic:'⚖️',t:'판결하는 날이에요. 판결 저울에 달고, 망치를 두드려요.'}},
  record:['산성과 섬으로 피하다 마을과 논밭을 잃은 육지의 백성들','강화도의 성과 궁궐을 쌓으러 불려 간 백성들','피하지 못하고 몽골군에 끌려간 사람들'],
  lesson:{opts:[{t:'겉의 자리가 아니라 실제로 한 일을 본다.',r:'그렇소. 이름만 왕인 사람과 결정한 사람은 다르오.'},{t:'‘확인 안 됨’과 ‘의견일 뿐’은 다르다.',r:'그렇소. 판사의 첫 일은 말을 가르는 것이오.'},{t:'오래 버틴 공과 백성의 희생은 함께 기록한다.',r:'그렇소. 한쪽만 적으면 기록이 아니오.'}]},
  paper:{id:'QF',anach:'팔만대장경'},
  teaser:'1618년, 굳게 닫힌 서궁의 문. 의뢰인 광해군은 [[변호인에게도]] 거짓말을 한다.',
  gag:{scene:'대장경 장인 「거울 보는 날」',
    inv:{1:[['ttolbang','bang','판사님 첫 조사예요! 증거 나와라, 뚝딱!'],['guide','normal','(메밀묵이 나왔다. 텅 빈 궁궐에 뚝딱 소리만 메아리친다.)'],['ttolbang','sad','…궁궐이 비어서 메아리가 커요. 메밀묵도 혼자네요.']],
      2:[['ttolbang','base','강화도는 바다를 건너야 해요. 저는 배멀미가… 우웩. 먼저 가세요!']],
      3:[['ttolbang','base','판각소의 장인 아저씨는 가끔 말을 [[거꾸로]] 한대요. 다니습했 …앗, 저도 옮았어요!']]},
    fix:{2:{say:'어제 법정 요약! 천도는 고종 임금님이 궁궐에서 [[혼자 정했대요]]!',opts:[{t:'아니야. 최씨 댁에서 열린 회의에서 최우가 정했어.',ok:true},{t:'맞아. 왕이 혼자 정했어.'}]},
      3:{say:'어제 법정 요약! 처인성에서 몽골 장수를 쓰러뜨린 건 [[최우의 군대]]래요!',opts:[{t:'아니야. 김윤후와 백성들이었고, 김윤후는 공을 백성에게 돌렸어.',ok:true},{t:'맞아. 최우의 군대였어.'}]}},
    pun:[['judge','normal','판사석에 앉은 첫날이니, 오늘은 내가 [[판사]]를 도와 [[판 사]]… 아니, 판을 살리겠소.'],['ttolbang','joy','파, 판을 살린다! 하하하!'],['guide','normal','(판사석이 조용해졌다.)']],punDay:2},
  locked:{pros:'판사 사건',def:'판사 사건'},
  openLine:()=>`지금부터 [[역사 법정]]을 엽니다. 오늘은 판사석에 ${judgeName()} 판사가 앉습니다.`,history:HIST5,
  views:{prologue5:prologueView('#2e2a24','#0e0c0a'),'gk-throne':prologueView('#2e2a24','#0e0c0a')},
  gojeung:['1232년 천도 결정 과정(최우의 집에서 재상 회의), 유승단의 반대','무신 정권기 왕과 최씨 집권자의 관계(정방·도방)','입보(산성·섬으로 옮기기) 명령','1232년 처인성 전투, 김윤후의 벼슬 사양','대장경 조판 기간(1236~1251)과 목적','최우의 잔치 기록(채붕 등)','잔치 기록 한 장(1만 명·열흘)은 게임 속 가짜'],
  roles:{judge:runJudge5}});
