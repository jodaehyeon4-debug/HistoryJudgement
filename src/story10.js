/* ===== 사건 10 「독립문 앞의 남자」: 검사 하람 또는 판사 다온 · 변호인 잠금 · 시리즈 결말 =====
   모든 혐의 유죄(확정 사실 잠금). 긴장은 ‘피고의 변명을 어떻게 깨느냐’와 ‘시대 탓’ 변명 배척.
   누리는 피고의 변명을 전하는 사람일 뿐이고, 모든 변명에 반박 증거가 있다.
   민영환·박승환의 일은 장면 없이 사실만. 가짜 편지는 게임 속 가짜이며, 이완용에 대한 실제 사실은 하나도 바뀌지 않는다.
   v3·v4: 가짜 편지는 3일차 끝 절벽, 4일차 최종 퍼즐 3단계 ① 편지의 매화 얼룩 ② 낱장 두 장씩 ‘시대가 안 맞는 말’(3번) ③ 해치가 나머지를 펼침.
   기록관은 사건 1의 굴욕 뒤 서고지기가 되어 사건 2부터 낱장을 끼워 넣었다. 「삼국사기」 같은 정식 기록은 가짜가 아니다. 가짜 편지를 누가 바랐는지는 밝히지 않는다.
   고증: 편지의 시대 안 맞는 말은 ‘광복절’(1949년에 정한 이름). ‘광복’이라는 낱말은 1919년 무렵에도 쓰였으므로(대한광복회 1915) 쓰지 않는다. */
addCast('wanyong',{name:'이완용',label:'피고 이완용',col:'#2a2b33',spec:{skin:'#efc9a2',robe:'#2a2b33',robe2:'#17181d',collar:'blazer',hat:'short',hair:'#1c1a20',beard:'thin',iris:'#3a2a20'}});
addCast('comrade',{name:'독립협회의 옛 동료',label:'증인 옛 동료',col:'#3a4a6a',spec:{skin:'#ecc8a4',robe:'#3a4a6a',robe2:'#2a3450',collar:'blazer',hat:'short',hair:'#8a8a8a',beard:'thin',iris:'#3a2a20'}});
addCast('printer',{name:'늙은 인쇄공',label:'인쇄공',col:'#4a4a4a',spec:{skin:'#d9a77c',robe:'#5a5a5a',robe2:'#3a3a3a',collar:'cross',hat:'short',hair:'#a8a8a8',beard:'thin',iris:'#3a2a20'}});
addCast('guard10',{name:'회의실 호위병',label:'호위병',col:'#2a3a2a',spec:{skin:'#e2b48a',robe:'#2a3a2a',robe2:'#1a261a',collar:'blazer',hat:'short',hair:'#1c1a20',beard:'none',iris:'#3a2a20'}});
addCast('envoyfam',{name:'헤이그 특사의 가족',label:'증인 특사의 가족',col:'#5a4a6a',spec:{skin:'#f0caa4',robe:'#6a5a7a',robe2:'#4a3a5a',collar:'cross',hat:'bun',hair:'#1c1a20',beard:'none',iris:'#3a2a20'}});
addCast('soldier10',{name:'해산된 군대의 군인',label:'피해자 군인',col:'#3a3f2a',spec:{skin:'#e2b48a',robe:'#3a3f2a',robe2:'#262a1c',collar:'blazer',hat:'short',hair:'#1c1a20',beard:'thin',iris:'#3a2a20'}});
addCast('student10',{name:'3·1 운동에 나선 여학생',label:'피해자 여학생',col:'#2a3a5a',spec:{skin:'#f6d6b8',robe:'#e8e4dc',robe2:'#2a3a5a',collar:'blazer',hat:'bob',hair:'#1c1a20',beard:'none',iris:'#3a2a20'}});

const EVIDENCE10=[
  {id:'W1',reuse:true,type:'사료',icon:'censer',title:'독립협회',body:'1896년 독립협회가 생기고, 1897년 독립문을 세웠다. 이완용은 그 위원장이었다.',src:'독립협회 관련 기록 · 독립문',trust:3,note:'피고는 처음엔 ‘독립’을 외쳤어요.'},
  {id:'W2',type:'사료',icon:'scroll',title:'독립신문',body:'독립협회 사람들이 만든 한글 신문. 1896년 처음 나왔다.',src:'「독립신문」',trust:3,note:'그때의 분위기를 보여 줘요.'},
  {id:'W3',reuse:true,type:'사료',icon:'scroll',title:'1905년 11월',body:'1905년 11월 일본이 외교권을 빼앗는 조약(을사늑약)을 강요했다. 학부대신 이완용 등 다섯 대신이 찬성했다.',src:'「고종실록」 · 당시 기록',trust:3,note:'찬성한 다섯 사람 중 하나예요.'},
  {id:'W4',reuse:true,type:'증언',icon:'scroll',title:'반대한 사람들',body:'반대한 대신도 있었다. 참정대신 한규설은 끝까지 반대하다 끌려 나갔다.',src:'중명전 호위병 이야기 · 당시 기록',trust:3,note:'모두가 찬성했을까요?'},
  {id:'W5',reuse:true,type:'사료',icon:'scroll',title:'민영환의 유서',body:'을사늑약에 반대한 민영환이 남긴 글. “동포 형제들이여, 마음을 합하고 힘을 모아 우리의 자유와 독립을 되찾으라.”',src:'민영환이 남긴 글(1905) · 요약',trust:3,note:'같은 시대, 다른 선택을 한 사람이에요.'},
  {id:'W6',reuse:true,type:'사료',icon:'scroll',title:'시일야방성대곡',body:'“이날을 목 놓아 크게 우노라.” 을사늑약을 슬퍼한 황성신문의 글(1905).',src:'「황성신문」 장지연',trust:3,note:'백성은 조용히 받아들였을까요?'},
  {id:'W7',reuse:true,type:'증언',icon:'scroll',title:'헤이그 특사',body:'1907년 고종은 헤이그 만국 평화 회의에 특사를 보내 을사늑약이 잘못되었다고 알리려 했다.',src:'특사의 가족 증언 · 당시 기록',trust:3,note:'황제는 그 조약을 원했을까요?'},
  {id:'W8',reuse:true,type:'사료',icon:'scroll',title:'1907년의 일',body:'일본은 헤이그 특사를 빌미로 고종을 물러나게 했다. 총리대신 이완용이 앞장섰다.',src:'「순종실록」 · 당시 기록',trust:3,note:'혐의 ②의 기록이에요.'},
  {id:'W9',reuse:true,type:'사료',icon:'army',title:'군대 해산',body:'1907년 8월 대한제국의 군대가 해산되었다.',src:'「순종실록」',trust:3,note:'나라를 지킬 군대를 잃었어요.'},
  {id:'W10',reuse:true,type:'증언',icon:'army',title:'그날의 총소리',body:'군대가 해산되던 날 대대장 박승환이 스스로 목숨을 끊었고, 군인들은 총을 들고 맞섰다. 의병 전쟁이 이어졌다.',src:'병영 군인의 이야기 · 당시 기록',trust:3,note:'피가 흐르지 않았을까요?'},
  {id:'W11',reuse:true,type:'사료',icon:'scroll',title:'1910년 8월',body:'1910년 8월 총리대신 이완용이 나라를 일본에 넘기는 조약(병합 조약)에 서명했다.',src:'「순종실록」 · 조약 문서',trust:3,note:'혐의 ③의 기록이에요.'},
  {id:'W12',reuse:true,type:'사료',icon:'censer',title:'작위와 은사금',body:'병합 뒤 이완용은 일본에게서 백작 작위(뒤에 후작)와 은사금을 받았다.',src:'조선총독부 관보 · 당시 기록',trust:3,note:'정말 아무것도 얻지 않았을까요?'},
  {id:'W13',reuse:true,type:'사료',icon:'scroll',title:'1919년의 경고문',body:'1919년 3·1 운동 때 이완용은 만세를 그만두라는 경고문을 신문에 여러 번 실었다.',src:'「매일신보」 1919년',trust:3,note:'만세를 부른 사람들의 편이었을까요?'},
  {id:'WF',type:'문서',icon:'scroll',fake:true,y:1919,title:'피고 쪽 편지',body:'“1919년 3월. 피고는 몰래 독립운동가에게 돈을 보냈다. 언젠가 올 [[광복절]] 아침을 위하여.” 누리가 피고 쪽에서 받은 편지.',src:'변호인 누리가 피고 쪽에서 받은 자료',trust:1,note:'누가 썼을까요? 낱말 하나하나를 보세요.',
   zoom:{say:['끝에 [[매화 모양 먹 얼룩]]. …처음 보는 얼룩이 아니다.','1919년 편지에 [[‘광복절’]]? 광복은 1945년, ‘광복절’이라는 이름은 1949년에 정했는데…'],plum:true,note:'매화 얼룩, 그리고 1949년에 정한 이름 ‘광복절’.'}},
  {id:'PF2',type:'문서',icon:'scroll',fake:true,title:'(사건 2) 준왕의 밀서',body:'“위만을 없애라. 그리고 [[낙랑]]의 군사로 서쪽을 막으라.” 매화 얼룩.',src:'수상한 종이 묶음 · 사건 2',trust:1,note:'위만 때에는 낙랑이 없었어요.'},
  {id:'PF3',type:'문서',icon:'scroll',fake:true,title:'(사건 3) 익명의 쪽지',body:'“553년 겨울. 진흥왕이 성왕의 목을 베라 했다는 문서가 있다. 머지않아 [[관산성 전투]]가 그 증거가 될 것이다.” 매화 얼룩.',src:'수상한 종이 묶음 · 사건 3',trust:1,note:'싸움의 이름은 싸움이 끝난 뒤 붙어요.'},
  {id:'PF4',type:'문서',icon:'scroll',fake:true,title:'(사건 4) 목격담 종이',body:'“927년 겨울, [[후백제]] 왕 견훤이 직접 칼을 들어 왕을 해쳤다.” 매화 얼룩.',src:'수상한 종이 묶음 · 사건 4',trust:1,note:'그 시대 사람들은 그냥 ‘백제’라 불렀어요.'},
  {id:'PF5',type:'문서',icon:'scroll',fake:true,title:'(사건 5) 부풀린 잔치 기록',body:'“1240년 봄, 1만 명이 열흘 밤낮을 놀았다. 그 돈이면 [[팔만대장경]]을 두 번 새겼으리라.” 매화 얼룩.',src:'수상한 종이 묶음 · 사건 5',trust:1,note:'그 이름은 훨씬 뒤에 널리 쓰였어요.'},
  {id:'PF6',type:'문서',icon:'scroll',fake:true,title:'(사건 6) 끼워 넣은 종이',body:'“1619년 3월, 광해군이 [[청나라]]에 조선을 바치려 했다.” 매화 얼룩.',src:'수상한 종이 묶음 · 사건 6',trust:1,note:'그때 북쪽 나라는 아직 후금이었어요.'},
  {id:'PF7',type:'문서',icon:'scroll',fake:true,title:'(사건 7) 고친 필사본',body:'“1645년 4월, 세자의 몸이 검게 변한 것을 보았다. 아우이신 [[효종]]께서도 아신다.” 매화 얼룩.',src:'수상한 종이 묶음 · 사건 7',trust:1,note:'임금의 이런 이름은 세상을 떠난 뒤 붙어요.'},
  {id:'PF8',type:'문서',icon:'scroll',fake:true,title:'(사건 8) 끼워 넣은 족보',body:'“1862년, [[철종]] 임금 때 고쳐 엮음.” 백낙신의 이름을 끼워 넣은 족보. 매화 얼룩.',src:'수상한 종이 묶음 · 사건 8',trust:1,note:'살아 있는 임금을 그 이름으로 부를 수 없어요.'},
  {id:'W14',type:'증언',icon:'scroll',title:'말순 할머니가 본 사람',body:'말순 할머니: “법정 서고에서 누가 종이를 끼워 넣는 걸 [[내 눈으로]] 봤어! 소매에 [[꽃 모양 얼룩]]이 있었어!”',src:'3일차 조사, 신문사 앞 (상상)',trust:3,note:'할머니가 처음으로 직접 본 일이에요.'},
  {id:'WD1',type:'유물',icon:'censer',title:'독립문 돌 조각',body:'독립문을 지을 때 남은 돌 조각.',src:'독립문 앞',trust:3,note:'쟁점과 이어질까요?'},
  {id:'WD2',type:'물건',icon:'scroll',title:'영어 사전',body:'오래된 영어 사전.',src:'신문사',trust:3,note:'피고는 영어를 잘했대요. 쟁점과 이어질까요?'},
  {id:'WD3',type:'물건',icon:'censer',title:'서양식 모자',body:'서양식 모자 하나.',src:'총리대신 집무실',trust:3,note:'무엇을 증명할까요?'},
  {id:'WD4',type:'물건',icon:'censer',title:'대한제국 훈장',body:'대한제국이 준 훈장.',src:'박물관 근대실',trust:3,note:'쟁점과 이어질까요?'}
];
Object.entries({W1:1896,W2:1896,W3:1905,W4:1905,W5:1905,W6:1905,W7:1907,W8:1907,W9:1907,W10:1907,W11:1910,W12:1910,W13:1919,W14:1919,PF2:-194,PF3:553,PF4:927,PF5:1240,PF6:1619,PF7:1645,PF8:1862}).forEach(([k,y])=>{ const e=EVIDENCE10.find(x=>x.id===k); if(e) e.y=y; });
const PFS=['PF2','PF3','PF4','PF5','PF6','PF7','PF8'];
const LOCS10=[
  {id:'dongnimmun',name:'독립문 앞',time:'1896년 · 맑은 날',intro:'새 돌이 하얗게 빛난다.',miss:['돌바닥이다.','아무것도 없다.','사람들 발자국이다.'],
   spots:[{x:36,y:16,w:34,h:52,label:'독립문',ev:'W1',say:['[[독립협회]]가 세운 ‘독립문’이다.','그 위원장은… [[이완용]].']},{x:1,y:74,w:24,h:20,label:'돌 조각',ev:'WD1',say:['공사 때 남은 돌 조각이다.','쟁점과 이어질까?']},{x:79,y:73,w:18,h:20,label:'손수레',say:['돌을 나르던 손수레다.']}]},
  {id:'press',name:'신문사',time:'낮',intro:'잉크 냄새가 난다.',miss:['종이 더미다.','잉크 얼룩이다.','아무것도 없다.'],
   spots:[{x:47,y:7,w:28,h:43,label:'벽에 걸린 신문',ev:'W2',say:['독립협회 사람들이 만든 한글 신문, [[독립신문]]이다.']},{x:3,y:75,w:25,h:18,label:'영어 사전',ev:'WD2',say:['오래된 영어 사전이다.','쟁점과 이어질까?']},
    {x:32,y:75,w:20,h:20,label:'새로 찍은 신문',only2:true,ev:'W6',say:['어제는 없던 신문이다.','“[[이날을 목 놓아 크게 우노라]].” 「시일야방성대곡」이다.']}],
   npcs:[{who:'printer',expr:'base',place:{x:84},until:2,topics:[
    {id:'pr-hi',t:'무엇을 찍으세요?',lines:[['printer','base','속보! 인쇄공, 오늘도 소식을 찍다! …나쁜 소식이 더 많지.']]},
    {id:'pr-speech',t:'그 사람의 연설',lock:'W1',must:true,lockSay:'(활자만 고르는 인쇄공. 독립협회 이야기라면?)',
     lines:[['printer','base','속보! 독립협회 위원장, [[자주독립]]을 외치다! …그 연설, 내가 받아 적었소.'],['printer','sweat','속보… 사람이 변하다. …이 제목은 찍기 싫었소.']]}],
    present:{W1:{lines:[['printer','base','속보! 독립문, 하얗게 서다! …다들 얼굴이 환했지.']],unlock:'pr-speech'}},def:[['printer','base','속보! 인쇄공, 모르는 물건을 보다!']]},
   {who:'malsun',expr:'base',place:{x:84},from:3,topics:[
    {id:'ms10-saw',t:'무엇을 보셨나요?',lock:'PF2',must:true,lockSay:'(할머니는 “이번엔 진짜 봤다니까!”만 되풀이한다.)',
     lines:[['malsun','angry','이번엔 [[내 눈으로]] 봤다니까!'],['malsun','base','그래, [[이 꽃]]! 바로 이 꽃이었어!'],['ME','think','(할머니가 처음으로 직접 본 증인이 됐어!)']],gives:['W14']},
    {id:'ms10-hi',t:'이번엔 무슨 소문인가요?',lines:[['malsun','base','이번엔 진짜 봤다니까! 법정 서고에서 누가 [[종이를 끼워 넣는]] 걸!'],['ttolbang','base','…옆집 사람이 봤죠?'],['ttolbang','joy','속보! 할머니, 또 소문을 퍼뜨리다! …인쇄공 아저씨 흉내예요.'],['malsun','angry','내 눈으로 봤다니까!! 소매에 [[꽃 모양 얼룩]]이 있었어!'],['ME','think','(꽃 모양 얼룩… 수상한 종이의 그 얼룩?)']]}],
    present:Object.fromEntries(PFS.map(k=>[k,{lines:[['malsun','shock','그, 그 얼룩…!']],unlock:'ms10-saw'}])),
    def:[['malsun','base','그건 꽃 모양이 아니잖아.']]}]},
  {id:'jungmyeong',name:'중명전',time:'1905년 11월 밤',from:2,rooms:[
    {id:'jm-room',name:'회의실',intro:'대신들이 모였던 회의실이다.',miss:['긴 탁자다.','아무것도 없다.'],
     spots:[{x:38,y:56,w:22,h:12,label:'탁자 위 조약 초안',ev:'W3',say:['조약 초안. [[찬성한 다섯 사람]] 가운데 학부대신 이완용이 있다.']},{x:11,y:86,w:14,h:10,label:'만년필',say:['값비싼 만년필이다. 누구 것인지는 적혀 있지 않다.']},{x:91,y:18,w:9,h:42,label:'괘종시계',say:['바늘은 새벽 1시를 조금 넘긴 곳에 멈춰 있다.']}]},
    {id:'jm-wait',name:'대기실',intro:'대신들이 기다리던 방이다.',miss:['의자다.','아무것도 없다.'],
     spots:[{x:27,y:46,w:34,h:40,label:'빈 의자들',say:['의자들이 흐트러져 있다.']},{x:7,y:57,w:18,h:12,label:'식은 커피잔',say:['입도 대지 않은 커피가 식어 있다.']},{x:3,y:25,w:12,h:14,label:'걸린 모자',say:['서두르다 두고 간 모자다.']}],
     npcs:[{who:'guard10',expr:'base',place:{x:76},topics:[
      {id:'gd-hi',t:'그날 여기 계셨나요?',lines:[['guard10','base','회의실 앞을 지켰소.']]},
      {id:'gd-against',t:'반대한 사람들',lock:'W3',must:true,lockSay:'(정면만 보는 호위병. 그날의 조약 이야기라면?)',
       lines:[['guard10','base','참정대신 [[한규설]]은 끝까지 반대하다 끌려 나갔소.'],['guard10','base','모두가 뜻을 모았다고? 내가 본 건 그게 아니오.']],gives:['W4']}],
      present:{W3:{lines:[['guard10','sweat','그 초안…!']],unlock:'gd-against'}},def:[['guard10','base','모르는 물건이오.']]}]},
    {id:'jm-hall',name:'복도',intro:'긴 복도다.',miss:['마룻바닥이다.','아무것도 없다.'],
     spots:[{x:38,y:38,w:10,h:22,label:'긴 복도',say:['군홧발 자국이 남아 있다.']}]}]},
  {id:'minhouse',name:'민영환의 집',time:'겨울',from:2,intro:'조용한 집이다.',miss:['마루다.','아무것도 없다.','바람 소리뿐이다.'],
   spots:[{x:33,y:60,w:30,h:12,label:'남겨진 글',ev:'W5',say:['남겨진 글. “[[마음을 합하고 힘을 모아]] 우리의 자유와 독립을 되찾으라.”']},{x:67,y:61,w:20,h:13,label:'접힌 옷',say:['단정하게 접어 둔 옷이다. 옷깃을 바로 펴 주었다.']}]},
  {id:'deoksu',name:'경운궁(덕수궁) 앞',time:'1907년 여름',from:3,intro:'황제가 물러난 경운궁 앞이다.',miss:['돌담이다.','아무것도 없다.'],
   spots:[{x:11,y:26,w:24,h:58,label:'대한문 앞 게시',ev:'W8',say:['문 앞의 알림. 헤이그 특사를 빌미로 [[황제가 물러났다]]. 이완용이 앞장섰다.']},{x:72,y:55,w:16,h:28,label:'인력거',say:['손님이 없는 인력거다.']},{x:5,y:87,w:26,h:12,label:'떨어진 전단',say:['빗물에 번져 글씨를 읽을 수 없다.']}]},
  {id:'barracks',name:'해산된 군대의 병영',time:'1907년 8월',from:3,intro:'텅 빈 병영이다.',miss:['빈 막사다.','아무것도 없다.'],
   spots:[{x:60,y:15,w:20,h:45,label:'벗어 놓은 군복',ev:'W9',say:['벗어 놓은 군복. 1907년 8월, [[군대가 해산]]되었다.']}],
   npcs:[{who:'soldier10',expr:'base',place:{x:30},topics:[
    {id:'sl-hi',t:'여기 계셨나요?',lines:[['soldier10','base','이 병영의 군인이었소.']]},
    {id:'sl-gun',t:'그날의 총소리',lock:'W9',must:true,lockSay:'(군복만 바라보는 군인. 그날의 기록이라면?)',
     lines:[['soldier10','base','해산식 날, 우리 대대장님이… 스스로 목숨을 끊으셨소.'],['soldier10','base','우리는 [[총을 들고 맞섰소]]. 그 뒤 많은 이가 의병이 되었지.']],gives:['W10']}],
    present:{W9:{lines:[['soldier10','base','…그날 일이구려.']],unlock:'sl-gun'}},def:[['soldier10','base','모르는 물건이오.']]}]},
  {id:'pmoffice',name:'총리대신 집무실',time:'1910년 8월',from:3,intro:'넓은 집무실이다.',miss:['큰 책상이다.','아무것도 없다.'],
   spots:[{x:40,y:53,w:24,h:13,label:'책상 위 조약문',ev:'W11',say:['1910년 8월, 나라를 [[일본에 넘기는 조약]]. 서명은 총리대신 이완용.']},{x:86,y:14,w:11,h:17,label:'서양식 모자',ev:'WD3',say:['서양식 모자다. 무엇을 증명할까?']},{x:0,y:52,w:15,h:40,label:'지구본',say:['큰 지구본이다. 대한 제국 자리에 손때가 묻었다.']}]},
  {id:'museum10',name:'박물관 근대실',time:'오늘',from:4,intro:'오늘날의 박물관이다.',miss:['유리 진열장이다.','아무것도 없다.'],
   spots:[{x:21,y:28,w:22,h:36,label:'작위 증서 진열장',ev:'W12',say:['일본이 준 작위 증서. 이완용은 [[백작 작위]]와 은사금을 받았다.']},{x:47,y:30,w:24,h:36,label:'옛 신문 진열장',ev:'W13',say:['1919년 신문. 이완용이 실은 [[만세를 그만두라는 경고문]]이다.']},{x:77,y:30,w:16,h:36,label:'훈장 진열장',ev:'WD4',say:['대한제국 훈장이다.','쟁점과 이어질까?']}]}
];
const TERMS10=[
  {w:'독립협회',d:'1896년 자주독립을 위해 만든 모임이에요. 독립문을 세웠어요.',ic:'🏛️'},
  {w:'외교권',d:'다른 나라와 약속하고 사귈 권리예요. 나라의 ‘열쇠’예요.',ic:'🔑'},
  {w:'을사늑약',d:'1905년 일본이 억지로(‘늑’) 맺어 외교권을 빼앗은 조약이에요.',ic:'📜'},
  {w:'병합',d:'나라를 통째로 합쳐 버리는 것이에요.',ic:'⛓️'},
  {w:'작위',d:'귀족의 칭호예요. 일본은 나라를 넘긴 사람들에게 주었어요.',ic:'🎖️'},
  {w:'은사금',d:'일본이 작위와 함께 준 상금이에요.',ic:'💰'},
  {w:'의병',d:'나라를 지키려고 스스로 일어난 백성의 군대예요.',ic:'⚔️'}
];
const C10CH=()=>[{t:'① 을사늑약에 찬성해 외교권을 넘긴 죄'},{t:'② 고종을 물러나게 하고 군대를 해산하게 한 죄'},{t:'③ 나라를 넘기는 조약에 서명한 죄'},{t:'④ 작위와 돈을 받고 독립운동을 막은 죄'}];
const J10=()=>S.role==='judge';
/* 피고 증언: 검사는 증거로 깨고, 판사는 주장 가르기로 가린다 */
async function wTestimony(title,lines,claims){
  if(!J10()){ const T={key:'이완용',who:'wanyong',lines:lines}; return await testimony(T,title); }
  bgm('testimony'); await titleCard('― 증언 ―',title);
  for(const L of lines) await say('wanyong',L.expr||'base',L.text,{testimony:true,tag:'증언'});
  await say('player','confident','재판장님, 피고의 말을 가려 주십시오.');
  return await sortClaims(claims);
}
async function prologue10(){
  bgm('crisis');
  await say('guide','normal','1919년 3월, 서울.',{view:'prologue10'});
  await say('guide','normal','…23년 전, 같은 자리에 하얀 돌문이 세워졌다.',{view:'prologue10'});
  await say('voice','normal','역사가 묻는다. 시대가 그렇게 흘렀다면, 나라를 넘긴 사람의 책임은 [[사라지는가]].',{view:'prologue10'});
  await titleCard('사건 10','독립문 앞의 남자');
}
async function run10(from){
  if(from<=0){ await prologue10(); bgm('investigate');
    await say('judge','normal',J10()?`${judgeName()} 판사, 마지막이오. 피고는 [[이완용]]. 변호인 자리는 잠갔소.`:'하람 검사, 마지막이오. 피고는 [[이완용]]. 변호인 자리는 잠갔소.',{view:'lobby'});
    await say('rival','normal','나는 피고의 변명만 전할게. 그것도 법정의 일이니까.',{view:'lobby'});
    await say('player','confident','변명마다 반박할 증거가 있을 거야. 끝까지 맞대 보자.',{view:'lobby'}); }
  await playDays([
    {inv:async()=>{ await invDay(1,'[[독립문 앞]]과 [[신문사]]를 조사하자. 1896년의 일부터.'); },court:d1_10,
     learned:['1896년 이완용은 독립협회의 위원장이었다.','그 일은 사실이지만, 뒤의 일을 지우지 못한다.','이제 그 뒤를 따라간다.']},
    {inv:async()=>{ await invDay(2,'[[중명전]]과 [[민영환의 집]]이 열렸어. 신문사에도 새 신문이 나왔대.'); },court:d2_10,
     learned:['을사늑약에 반대한 대신도 있었다. 한규설은 끌려 나갔다.','백성은 조용히 받아들이지 않았다.','민영환은 힘을 모아 독립을 되찾으라고 당부했다.']},
    {inv:async()=>{ await invDay(3,'[[경운궁 앞]], [[병영]], [[총리대신 집무실]]이 열렸어.'); },court:d3_10,
     learned:['1907년 고종이 물러나고 군대가 해산되자 군인들이 맞섰다.','황제는 헤이그 특사로 조약이 잘못됐다고 알리려 했다.','1910년 8월 피고는 병합 조약에 서명했다.']},
    {inv:async()=>{ await invDay(4,'오늘은 짧게. [[박물관 근대실]]이 열렸어.'); },court:d4_10}
  ],from);
}
async function d1_10(){
  await courtOpen(1);
  await say('player','confident','피고의 혐의를 읽겠습니다. 첫째…');
  await shout('hold');
  await say('rival','confident','잠깐만요! 그 전에 피고의 [[독립협회 옛 동료]]를 증인으로 부르겠어요.',{action:true});
  bgm('testimony');
  await say('comrade','base','이 사람은 [[독립문을 세운 독립협회의 위원장]]이었소!');
  Music.sting('murmur'); await wait(900);
  await say('guide','normal','방청석이 술렁였다. “뭐? 이완용이 독립협회?”');
  await say('judge','normal','피고, 증언하시오.');
  bgm('testimony'); await titleCard('― 증언 ―','나는 처음부터 나라의 독립을 위했다');
  await say('wanyong','base','1896년, 나는 독립협회의 위원장으로 독립문을 세웠소.',{testimony:true,tag:'증언 1/2'});
  await say('wanyong','base','그래서 그 뒤의 일도 모두 [[나라를 지키려는 것]]이었소.',{testimony:true,tag:'증언 2/2'});
  if(J10()){ if(!await sortClaims([{who:'wanyong',expr:'base',text:'1896년, 나는 독립협회의 위원장으로 독립문을 세웠소.',ans:'ok',ev:['W1']},{who:'wanyong',expr:'base',text:'그래서 그 뒤의 일도 모두 나라를 지키려는 것이었소.',ans:'no',alt:{op:'속마음을 말하니 의견이라 볼 수도 있소. 다만 그 뒤에 [[무엇을 했는지]]는 기록으로 따질 수 있소. 오늘은 확인 안 된 말로 두겠소.'},after:[['judge','normal','그 말은 오늘 확인할 수 없소.']]}])) return false; }
  else {
    if(!await choose('피고의 첫째 말(1896년)을 어떻게 할까요?',[{t:'사실로 인정한다. 기록과 맞다.',ok:true},{t:'거짓이라고 다툰다.',ok:false,fb:'사실을 부정하면 검사의 말도 힘을 잃소.'}])) return false;
    await say('player','think','(둘째 말은… 지금은 깰 증거가 없어.)');
  }
  setCharges(C10CH());
  await say('player','confident','다시 읽겠습니다. [[외교권을 넘긴]] 죄, [[군대를 해산]]하게 한 죄, [[조약에 서명]]한 죄, [[작위와 돈]]을 받은 죄입니다.');
  await say('judge','normal','같은 사람이 10년 사이에 [[어디로 갔는지]] 따라가 보시오.');
  await say('judge','normal','그리고 지난 재판들의 [[수상한 종이]]를 모두 증거 수첩에 넣어 두겠소.');
  { const had=new Set(loadPapers().map(x=>x.case)); PFS.forEach(id=>S.found.add(id)); track('papers_held',{played:[...had]}); toast(`수상한 종이 ${PFS.length}장이 증거 수첩에 들어왔다`); }
  await timeline('이완용의 길',[{y:'1896',t:'독립협회 위원장, 독립문'},{y:'1905',t:'을사늑약'},{y:'1907',t:'고종 퇴위, 군대 해산'},{y:'1910',t:'병합 조약'},{y:'1919',t:'3·1 운동'}],'하루씩 따라갑니다.');
  await gavel(); await titleCard('― 1일차 끝 ―','독립을 외친 사람');
  return true;
}
async function d2_10(){
  await courtOpen(2);
  await say('judge','normal','피고, 1905년의 일을 증언하시오.');
  if(!await wTestimony('을사늑약은 피할 수 없었다',[
    {text:'일본의 힘이 너무 컸소. 피할 수 없었지.',expr:'base',press:[['player','normal','그래서 찬성했나요?'],['wanyong','base','그렇소.']]},
    {text:'대신들 모두가 어쩔 수 없다는 데 뜻을 모았소.',expr:'base',lie:true,ev:'W4',press:[['player','normal','모두가요?'],['wanyong','base','그렇소.']],
     hit:[['player','present','참정대신 [[한규설]]은 끝까지 반대하다 끌려 나갔어요!'],['wanyong','sweat','…'] ]},
    {text:'백성들도 조용히 받아들였소.',expr:'base',lie:true,ev:'W6',press:[['player','normal','조용히요?'],['wanyong','base','그렇소.']],
     hit:[['player','present','“[[이날을 목 놓아 크게 우노라]].” 온 나라가 울었어요!'],['wanyong','sweat','…크흠.']]}],
    [{who:'wanyong',expr:'base',text:'대신들 모두가 어쩔 수 없다는 데 뜻을 모았소.',ans:'no',ev:['W4']},{who:'wanyong',expr:'base',text:'백성들도 조용히 받아들였소.',ans:'no',ev:['W6']}])) return false;
  await say('judge','normal','같은 시대, 다른 선택을 한 사람의 글이오. [[민영환의 유서]].');
  Music.stop(0.6); Music.sting('wind'); await wait(400);
  showEvidence('W5'); await say('judge','normal','“[[마음을 합하고 힘을 모아]] 우리의 자유와 독립을 되찾으라.”'); hideEvidence();
  await say('judge','normal','…민영환은 그해 스스로 목숨을 끊으며 이 당부를 남겼소.');
  bgm('testimony');
  await say('player','confident','[[헤이그 특사의 가족]]을 증인으로 부르겠습니다.');
  await say('envoyfam','base','황제께서는 헤이그로 특사를 보내, 이 조약이 [[잘못되었다고 세계에 알리려]] 하셨어요.');
  await gotEv('W7');
  await say('rival','normal','(피고의 변명) …그래도 [[피를 흘리지 않게]] 하려고…');
  await say('judge','normal','그 말은 내일 확인하겠소.');
  await gavel(); await titleCard('― 2일차 끝 ―','피할 수 없었는가');
  return true;
}
async function d3_10(){
  await courtOpen(3);
  await say('judge','normal','피고, 1907년과 1910년의 일을 증언하시오.');
  if(!await wTestimony('나는 피를 흘리지 않게 했다',[
    {text:'1907년, 나는 나라를 위해 어려운 일을 맡았소.',expr:'base',press:[['player','normal','어떤 일이죠?'],['wanyong','base','황제의 자리를 옮기는 일이었지.']]},
    {text:'내가 서명했기에 이 땅에 피가 흐르지 않았소.',expr:'base',lie:true,ev:'W10',press:[['player','normal','피가 흐르지 않았다고요?'],['wanyong','base','그렇소.']],
     hit:[['player','present','군대가 해산되던 날, 군인들은 [[총을 들고 맞섰어요]]. 의병 전쟁도 이어졌어요!'],['wanyong','sweat','…']]},
    {text:'황제께서도 결국 원하셨소.',expr:'base',lie:true,ev:'W7',press:[['player','normal','황제가요?'],['wanyong','base','그렇소.']],
     hit:[['player','present','황제는 헤이그 특사로 [[조약이 잘못되었다고]] 세계에 알리려 했어요!'],['wanyong','sweat','크흠…']]}],
    [{who:'wanyong',expr:'base',text:'내가 서명했기에 이 땅에 피가 흐르지 않았소.',ans:'no',ev:['W10']},{who:'wanyong',expr:'base',text:'황제께서도 결국 원하셨소.',ans:'no',ev:['W7']}])) return false;
  await victim('soldier10',[['base','나라가 넘어간 날, 우리는 [[이미 총을 빼앗긴 뒤]]였소.'],['base','…싸울 수 있는 사람은 산으로 갔지.']]);
  await say('rival','normal','(피고의 변명) 피고는 [[아무것도 얻지 않았습니다]].');
  bgm('crisis');
  await say('rival','normal','피고 쪽에서 [[편지]]도 한 장 받았어요. 피고가 [[몰래 독립운동가에게 돈을 보냈다]]고 적혀 있어요.');
  S.found.add('WF'); showEvidence('WF'); Music.sting('murmur'); await wait(900); hideEvidence();
  await say('rival','think','…저는 아직 이 편지를 [[확인하지 못했어요]]. 그래서 법정에서 함께 따져 달라고 내는 거예요.');
  await say('player','shock','…그럴 리가. 그런데 정말이라면?');
  await say('judge','normal','그 편지는 내일 따지겠소.');
  await gavel(); await titleCard('― 3일차 끝 ―','몰래 독립운동을 도왔다?');
  return true;
}
async function d4_10(){
  await courtOpen(4);
  await say('rival','normal','(피고의 변명) 피고는 아무것도 얻지 않았습니다.');
  if(J10()){ if(!await sortClaims([{who:'rival',expr:'normal',text:'피고는 아무것도 얻지 않았다.',ans:'no',ev:['W12']}])) return false; }
  else if(!await presentFor('이 변명을 깰 증거를 고르세요.',['W12'],{say:()=>'피고는 일본에게서 [[백작 작위와 큰돈]]을 받았어요!'})) return false;
  await say('judge','normal','피고, 최후 증언을 하시오.');
  if(!await wTestimony('나는 처음과 같은 사람이다',[
    {text:'나는 독립협회 때처럼 나라를 위했을 뿐이오.',expr:'base',press:[['player','think','처음과 같다고요?'],['wanyong','base','그렇소.']]},
    {text:'1919년 만세를 부르던 젊은이들도 나와 같은 생각이었소.',expr:'base',lie:true,ev:'W13',press:[['player','normal','같은 생각이요?'],['wanyong','base','나라를 걱정했다는 점에서.']],
     hit:[['player','present','피고는 [[만세를 그만두라고]] 신문에 여러 번 실었어요!'],['wanyong','sweat','…']]}],
    [{who:'wanyong',expr:'base',text:'1919년 만세를 부르던 젊은이들도 나와 같은 생각이었소.',ans:'no',ev:['W13']}])) return false;
  // 최대 반전: 독립문
  Music.stop(0.4);
  await say('judge','normal','1919년 3월, 만세를 부른 [[여학생]]의 이야기를 듣겠소.');
  await playShadow('manse');
  bgm('testimony');
  await say('student10','base','우리는 [[독립문 앞]]에서도 만세를 불렀어요. 독립협회가 세운 그 문이요.',{tag:'피해자 진술'});
  await say('student10','base','…그 문을 세운 사람이, 우리에게 그만두라고 했지요.',{tag:'피해자 진술'});
  Music.sting('thud'); flash(); await wait(500);
  await say('judge','normal','그 문은 [[다른 사람들이 지켰소]].');
  await say('wanyong','base','……');
  await say('guide','normal','피고는 끝내 잘못을 말하지 않았다.');
  // 붓을 든 자: 최종 퍼즐 3단계
  bgm('crisis');
  await say('rival','normal','어제 낸 [[편지]]를 함께 따져 주세요. 진짜라면 피고를 다시 봐야 하고, 가짜라면 밝혀야 하니까요.');
  const z=await choiceSheet(`${J10()?'판사':'검사'}는 이 편지를 어떻게 할까요?`,[{t:'증거 확대로 살펴본다.',ok:true,tag:'zoom'},{t:'변호인이 낸 것이니 받아들인다.',ok:false,tag:'accept'}]);
  S.flags.letter=z.tag; track('letter',{v:z.tag});
  if(z.tag!=='zoom'){ await say('judge','stern','누가 냈든, 기록은 의심하고 맞대 보아야 하오.'); await loseTrust(); if(S.trust<=0){ await loseTrial(); return false; } }
  await titleCard('최종 퍼즐 ①','편지의 얼룩');
  await openZoomScene('WF');
  await say(ME(),'shock','…[[매화 얼룩]]과 [[광복절]]! 이 얼룩, 처음이 아니야!');
  Music.sting('realize'); flash();
  await titleCard('최종 퍼즐 ②','시대가 안 맞는 말');
  await say('judge','normal','종이들을 편지와 한 장씩 [[맞대어]], [[시대가 안 맞는 말]]을 찾으시오.');
  const ROUND=[{id:'PF2',q:'사건 2 준왕의 밀서',w:['위만','낙랑','서쪽'],a:'낙랑',why:'낙랑은 위만보다 80여 년 뒤의 이름이에요.'},
    {id:'PF6',q:'사건 6 끼워 넣은 종이',w:['광해군','청나라','조선'],a:'청나라',why:'1619년엔 아직 후금이었어요. 청은 1636년부터예요.'},
    {id:'PF7',q:'사건 7 고친 필사본',w:['세자','효종','검게'],a:'효종',why:'봉림대군이 ‘효종’이라 불린 것은 세상을 떠난 뒤예요.'}];
  let right=0;
  for(const R of ROUND){
    showEvidence('WF'); await wait(300); showEvidence(R.id);
    await say('judge','normal',`편지와 「${R.q}」를 맞대 보시오. 둘 다 매화 얼룩이오.`); hideEvidence();
    for(let k=0;;k++){
      const c=await choiceSheet(`「${R.q}」 ${plain(EV_BY_ID[R.id].body).replace(' 매화 얼룩.','')} 여기에서 시대가 안 맞는 말은?`,R.w.map(x=>({t:x,ok:x===R.a})));
      track('puzzle_word',{id:R.id,pick:c.t,ok:c.ok});
      if(c.ok){ if(k===0) right++; Music.sting('get'); await say(ME(),'confident',`‘${R.a}’! ${R.why}`); break; }
      await say('judge','normal','그 말은 그때도 쓰던 말이오. 그 [[해]]에 아직 없던 이름을 찾으시오.');
    }
  }
  S.flags.puzzle=right;
  await titleCard('최종 퍼즐 ③','같은 붓');
  const filed=new Set(loadPapers().map(x=>x.case));
  await infoCard('해치가 펼친 수상한 종이들',`<p>모든 낱장에 <b>매화 얼룩</b>과 <b>시대가 안 맞는 말</b> 하나.</p><ol class="ladder"><li><b>사건 2</b> ‘낙랑’</li><li><b>사건 3</b> ‘관산성 전투’ (싸움 뒤에 붙은 이름)</li><li><b>사건 4</b> ‘후백제’ (그때는 그냥 ‘백제’)</li><li><b>사건 5</b> ‘팔만대장경’ (뒷날 널리 쓴 이름)</li><li><b>사건 6</b> ‘청나라’</li><li><b>사건 7</b> ‘효종’</li><li><b>사건 8</b> ‘철종’ (살아 있는 임금)</li><li><b>사건 10</b> ‘광복절’</li></ol>${filed.size<7?'<p>해 보지 않은 사건의 종이는 해치가 한 줄로 알려 주었어요.</p>':''}<p>여러 시대의 말을 다 아는 사람은 서고에 사는 사람뿐이에요.</p>`);
  await say('judge','stern','이 편지를 쓴 사람은 [[이 법정에 있소]].');
  Music.stop(0.02); Music.sting('thud'); shake('quake'); await wait(400);
  bgm('crisis');
  await say('guide','normal','방청석 맨 뒤에서 한 사람이 일어섰다. 사건 1의 [[기록관]]. 소매에 매화 얼룩.');
  Music.sting('get'); await say('ttolbang','shock','앗, 재판장님! 첫날 제 방망이에서 나온 [[서고 열쇠]]요! 서고지기 한 사람만 가진 열쇠예요!');
  await say('judge','normal','열쇠를 가졌다는 것만으로는 모자라오. 종이를 끼워 넣는 것을 [[직접 본 증거]]가 있소?');
  if(!await presentFor('종이를 끼워 넣는 사람을 본 증거를 고르세요.',['W14'],{allowUsed:true,hint:'신문사 앞에서 “이번엔 내 눈으로 봤다”고 한 사람이 있었소.',say:()=>'말순 할머니가 [[직접 본 일]]입니다. 소매에 꽃 모양 얼룩이 있는 사람이 서고에서 종이를 끼워 넣었어요!'})) return false;
  if(S.found.has('W14')) await say('malsun','base','(방청석에서) 저 사람이야! 내가 [[내 눈으로]] 봤다니까!',{view:'witness'});
  await say('scribe2','base','…사건 1의 법정에서 내 붓은 무너졌소. 그 뒤 서고를 맡았지.',{view:'witness'});
  await say('scribe2','base','기록을 의심하라던 법정에, [[의심할 기록을 잔뜩 안겨 주고 싶었소]]. 사건마다 한 장씩.',{view:'witness'});
  await say('rival','sweat','…역시 가짜였구나. 그래서 확인해 달라고 한 거야.');
  await say('player','confident','그러니까 우리가 맞대 보는 거야. [[처음부터 지금까지]].');
  await say('player','normal','우리는 그날 기록을 따졌지, [[당신을 비웃지 않았어]].');
  await say('judge','normal','…그대를 서고에 들인 것은 [[나였소]]. 나 또한 확인하지 않았소. 재판관도 틀릴 수 있소.');
  await say('judge','normal','진실을 묻는 것과 사람을 몰아붙이는 것은 다르오. 그날 나는 그대를 [[위로하지 않았소]].');
  await say('scribe2','sweat','……');
  await say('judge','normal','모두 들으시오. 「삼국사기」 같은 정식 기록은 [[가짜가 아니오]]. 이 사람이 만든 것은 보관함에 끼워 넣은 낱장들뿐이오.');
  await say('judge','normal','[[대부분의 기록은 진짜요]]. 그래서 여러 기록을 맞대면 가짜가 드러나는 것이오.');
  await say('judge','normal','역사를 지우는 자보다 무서운 것은 역사를 입맛대로 쓰는 자요. 그래서 [[맞대고, 확인하는 것]]이오.');
  await say('judge','normal','기록관은 따로 재판하겠소. 판결로 돌아가오.');
  bgm('investigate');
  await say('judge','normal',`${J10()?'판사':'검사'}, 혐의마다 판결의 이유와 근거를 대시오.`);
  if(!await verdictKind('혐의 ① 을사늑약에 찬성해 외교권을 넘긴 죄','guilty',{q:'찬성과 서명은 정책 판단이 아니라, 백성의 동의 없이 나라를 내준 행위예요.',idx:0,fb:{resp:'나라를 넘기는 데 찬성한 것은 정책이 아니오. 법과 도리를 어긴 [[행위]]요.'}})) return false;
  if(!await reasonEv('혐의 ①을 유죄로 보는 이유는?',[{t:'반대한 대신도 있었는데, 피고는 그 조약에 찬성했다.',ok:true,ev:['W3','W4']},{t:'일본의 힘이 컸으니 어쩔 수 없었다.',ok:false,fb:'그것이 바로 깨야 할 변명이오.'},{t:'피고가 한때 독립협회의 위원장이었다.',ok:false,fb:'앞의 일은 뒤의 잘못을 증명하지 않소. 1905년에 [[한 일]]을 보시오.'}])) return false;
  if(!await verdictKind('혐의 ② 고종을 물러나게 하고 군대를 해산하게 한 죄','guilty',{q:'황제를 몰아내는 데 앞장섰어요.',idx:1})) return false;
  if(!await reasonEv('혐의 ②를 유죄로 보는 이유는?',[{t:'고종을 물러나게 하는 데 앞장섰고, 이어 군대가 해산되었다.',ok:true,ev:['W8','W9']},{t:'황제가 원했다.',ok:false,fb:'황제는 조약이 잘못되었다고 세계에 알리려 했소.'},{t:'군대가 약했으므로 없애는 편이 나았다.',ok:false,fb:'그것은 피고 쪽의 변명이지, 유죄의 이유가 아니오.'}])) return false;
  if(!await verdictKind('혐의 ③ 나라를 넘기는 조약에 서명한 죄','guilty',{q:'나라를 넘기는 서명은 정책이 아니에요.',idx:2,fb:{resp:'나라를 넘기는 서명은 정책이 아니오. 백성의 동의 없이 나라를 내준 [[행위]]요.'}})) return false;
  if(!await reasonEv('혐의 ③을 유죄로 보는 이유는?',[{t:'1910년 8월 총리대신으로 병합 조약에 서명했다.',ok:true,ev:['W11']},{t:'피가 흐르지 않게 하려고 서명했으니 무죄다.',ok:false,fb:'군인들은 총을 들고 맞섰고, 의병 전쟁이 이어졌소.'},{t:'일본이 만든 조약이니 서명한 사람은 중요하지 않다.',ok:false,fb:'그 조약에 [[이름을 적은 사람]]이 피고요.'}])) return false;
  if(!await verdictKind('혐의 ④ 작위와 돈을 받고 독립운동을 막은 죄','guilty',{q:'대가를 받았고, 만세를 막는 글을 실었어요.',idx:3})) return false;
  if(!await reasonEv('혐의 ④를 유죄로 보는 이유는?',[{t:'작위와 돈을 받았고, 3·1 운동 때 만세를 그만두라는 경고문을 실었다.',ok:true,ev:['W12','W13']},{t:'몰래 독립운동가에게 돈을 보냈다.',ok:false,fb:'그 편지는 가짜로 밝혀졌소.'},{t:'독립문을 세웠으니 상을 받을 만했다.',ok:false,fb:'그 작위와 돈은 [[일본이]] 준 것이오. 무엇의 대가였는지 보시오.'}])) return false;
  if(!await reasonEv('‘어차피 그렇게 될 일이었다(시대 탓)’는 변명을 배척하는 이유는? (가장 중요한 이유요)',[
    {t:'같은 시대에도 끝까지 반대하고, 세계에 알리고, 힘을 모으라고 당부한 사람들이 있었다.',ok:true,ev:['W5','W7','W4']},
    {t:'피고는 나쁜 사람이기 때문이다.',ok:false,fb:'그것은 의견이오. 같은 시대의 다른 선택으로 답하시오.'},
    {t:'그때 일본이 약했기 때문이다.',ok:false,fb:'증거와 맞지 않소.'}])) return false;
  bgm('verdict'); await gavel();
  const reader=J10()?'daon':'judge', rv=J10()?{view:'judge'}:{};
  if(J10()) await say('judge','normal','판사, 판결을 읽으시오.');
  for(let i=0;i<4;i++) chargeSt(i,'guilty');
  await say(reader,J10()?'base':'stern','혐의 ①, ②, ③, ④. 모두 [[유죄]]입니다.',rv);
  await say(reader,J10()?'base':'normal','‘시대 탓’ 변명은 배척합니다.',rv);
  await say('judge','normal','그 문을 지킨 것은 [[같은 시대에 다른 길을 고른 사람들]]이었소.');
  await say('judge','normal','시대는 [[핑계가 될 수 없소]].');
  /* 시리즈 마지막 콜백: 박수 아저씨의 맞는 때 박수, 해치의 마지막 아재개그, 똘방의 메밀묵 */
  Music.sting('clap'); await say('clapper','moved','(이번에는 꼭 맞는 때에) …짝, 짝, 짝.',{view:'witness'});
  Music.sting('cheer'); await say('guide','normal','(법정 전체가 따라 박수를 쳤다. 해치도 이번엔 방울을 흔들지 않았다.)');
  await say('judge','normal','…열 번의 재판이 끝났으니, 오늘은 [[재판장]] 말고 [[재판 짱]]이라 불러도 좋소.');
  Music.sting('cheer'); await say('guide','normal','(처음으로, [[모두가 웃었다]].)');
  await say('judge','normal','똘방, 그동안 깎은 메밀묵을 [[모두 돌려주겠소]].'); mukReturn();
  await say('ttolbang','muk','흐어어엉…! 메밀묵이 법정에 가득해요!');
  await say('rival','normal','열 번의 재판이었어. 처음엔 이기고 지는 줄만 알았는데.',{view:'courtyard'});
  await say('player','normal','증거로 따지고, 기록을 의심하고, 다른 선택을 한 사람들을 기억하는 거였어.',{view:'courtyard'});
  const pts=(S.flags.letter==='zoom'?1:0)+(S.trust>=3?1:0)+((S.log||[]).filter(x=>!x.ok).length<=1?1:0);
  const G=J10()?['역사를 지킨 판사','공정한 판사','견습 판사']:['역사를 지킨 검사','진실을 세운 검사','견습 검사'];
  caseResult({grade:G[pts>=3?0:pts===2?1:2],lead:'독립을 외치던 사람의 길을 따라가며 변명을 깼고, 기록을 입맛대로 쓰던 자도 밝혀냈습니다.',
    items:[`가짜 편지: ${S.flags.letter==='zoom'?'증거 확대로 의심함':'처음엔 받아들임'}`,`시대가 안 맞는 말 찾기: 처음에 맞힌 것 ${S.flags.puzzle||0}/3`,'‘시대 탓’ 변명: 같은 시대의 다른 선택으로 배척','시리즈 비밀 「붓을 든 자」: 정체를 밝힘'],
    real:['「삼국사기」','「삼국유사」','「사기」 조선열전','「위략」','「일본서기」','「고려사」','「광해군일기」','「책중일록」','「인조실록」','「남한일기」','「고종실록」·「순종실록」','박규수의 조사 보고','민영환이 남긴 글','「독립신문」','「황성신문」','「매일신보」','북한산 순수비·삼전도비·척화비'],
    judge:'역사를 지우는 자보다 무서운 것은, 역사를 입맛대로 쓰는 자요.',history:HIST10});
  return true;
}
const HIST10='이완용은 1896년 독립협회의 위원장으로 독립문을 세우는 데 참여했습니다. 그러나 1905년 학부대신으로 을사늑약에 찬성했고, 1907년 총리대신으로 헤이그 특사를 빌미로 고종을 물러나게 하는 데 앞장섰으며, 그해 군대가 해산되었습니다. 1910년 8월 병합 조약에 서명했고, 일본에게서 작위와 은사금을 받았습니다. 1919년 3·1 운동 때는 만세를 그만두라는 경고문을 신문에 실었습니다. 같은 시대에 한규설은 끝까지 반대했고, 민영환은 목숨을 끊으며 독립을 당부했고, 고종은 헤이그에 특사를 보냈습니다. 이 사건의 기록관과 가짜 편지는 게임 속 상상입니다.';
regCase(10,{title:'독립문 앞의 남자',desc:'이완용 · 검사·판사 · 난이도 9 (마지막 사건)',ev:EVIDENCE10,locs:LOCS10,terms:TERMS10,defName:'이완용',time:'100~120분',p2at:2,
  lead:'마지막 사건. 변호인 자리는 잠겨 있어요. 검사나 판사로 피고의 변명을 깨 보세요. (교사 사전 검토 필수)',
  locked:{def:'변호인 잠금'},
  openLine:'지금부터 [[역사 법정]]을 엽니다. 마지막 피고, 이완용.',history:HIST10,
  views:{prologue10:prologueView('#2c2f3a','#0d0e14')},storyMode:true,
  goal:{pros:'피고의 변명을 증거로 깨고, ‘시대 탓’에는 같은 시대의 다른 선택으로 답해요.',judge:'피고의 변명을 가르고, ‘시대 탓’에는 같은 시대의 다른 선택으로 답해요.'},
  recall:{q:'1868년 도굴 사건을 1866년 박해의 이유로 쓸 수 없었던 까닭은?',opts:[{t:'뒤의 일은 앞의 일의 이유가 될 수 없어서',ok:true},{t:'도굴이 실패했기 때문에'},{t:'다른 나라 사람이 한 일이라서'}],yes:'잘 기억하는구려. 이번엔 1896년부터 1919년까지 따라가 보시오.',no:'…뒤의 일은 앞의 일의 이유가 될 수 없소. 이번에도 연도를 보시오.'},
  bgCards:{1:{ic:'🏛️',t:'1896년 독립협회가 생기고, 이듬해 독립문을 세웠어요.'},2:{ic:'📜',t:'1905년 일본이 외교권을 빼앗는 조약(을사늑약)을 억지로 맺었어요.'},3:{ic:'⛓️',t:'1907년 고종이 물러나고 군대가 해산되었고, 1910년 나라가 일본에 넘어갔어요.'},4:{ic:'🇰🇷',t:'1919년 3월, 사람들이 독립 만세를 불렀어요(3·1 운동). 마지막 판결의 날이에요.'}},
  lesson:{opts:[{t:'시대는 핑계가 될 수 없다.',r:'그렇소. 같은 시대에 다른 길을 고른 사람들이 있었소.'},{t:'대부분의 기록은 진짜다. 맞대면 가짜가 드러난다.',r:'그렇소. 의심은 믿기 위해 하는 것이오.'},{t:'다른 길을 고른 사람들을 기억한다.',r:'그렇소. 그 문을 지킨 것은 그들이었소.'}]},
  paper:{id:'WF',anach:'광복절',say:'이 편지도 [[수상한 종이]] 묶음에 넣겠소. 마지막 장이오.'},
  gag:{scene:'말순 할머니 「이번엔 진짜 봤다니까!」',
    inv:{1:[['ttolbang','bang','마지막 사건이에요! 증거 나와라, 뚝딱!'],['guide','normal','(방망이에서 작은 [[열쇠]]가 떨어졌다.)'],['ttolbang','shock','어? 이건 법정 [[서고 열쇠]] 같은데… 왜 제 방망이에서?'],['ME','think','(서고 열쇠… 일단 넣어 두자.)']],
      2:[['ttolbang','base','중명전에 그날 회의실 앞을 지킨 호위병이 있대요.']],
      3:[['ttolbang','base','말순 할머니가 신문사 앞에 오셨어요. “진짜 봤다”는데… 또 옆집 사람 아닐까요?']],
      4:[['ttolbang','base','마지막 날이에요. 박물관만 가요.']]},
    fix:{2:{say:'어제 법정 요약! 이완용은 처음부터 끝까지 [[나라를 판 사람]]이었대요!',opts:[{t:'아니야. 처음엔 독립협회 위원장이었어. 그 뒤를 따라가는 거야.',ok:true},{t:'맞아. 처음부터 그랬어.'}]},
      3:{say:'어제 법정 요약! 을사늑약 때 대신들은 [[모두]] 찬성했대요!',opts:[{t:'아니야. 한규설은 끝까지 반대하다 끌려 나갔어.',ok:true},{t:'맞아. 모두 찬성했어.'}]}},
    clap:'(이번에도 너무 일찍) 짝짝… 아, 아니구나.'},
  gojeung:['독립협회 창립(1896)과 이완용의 직책(위원장), 독립문 건립(1897)','을사늑약 찬성 대신 다섯 명, 한규설의 반대','민영환 자결과 유서, 「시일야방성대곡」(황성신문, 장지연)','헤이그 특사(1907)와 고종 퇴위 과정에서 이완용의 역할','군대 해산과 박승환 자결, 그 뒤 의병 전쟁','병합 조약 서명(1910.8)','작위(백작, 뒤에 후작)와 은사금 액수','1919년 경고문 게재 횟수와 신문(매일신보)','3·1 운동 때 독립문 부근 만세 시위','기록관(붓을 든 자)과 가짜 편지, 말순 할머니는 게임 속 상상','‘광복절’ 명칭 제정(1949) — 가짜 편지의 시대 안 맞는 말 (‘광복’이라는 낱말 자체는 1910년대에도 쓰였으므로 쓰지 않음)'],
  roles:{pros:run10,judge:run10}});
