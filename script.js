(()=>{
const el=document.getElementById('harbor-game'), $=s=>el.querySelector(s);
const write=(selector,v)=>{$(selector).textContent=v};
function resources(host){
 const q=s=>host.querySelector(s);
const jobs=[
 {item:'⌨️ 키보드',job:'소프트웨어 개발자',role:'코드 마법사',skills:['프로그래밍','문제 해결'],cert:'정보처리기능사',colors:['#2061a8','#79b7ed'],hat:0},
 {item:'🎧 헤드셋',job:'게이머 / 게임 테스터',role:'게임 헌터',skills:['집중력','순발력'],cert:'ISTQB CTFL',colors:['#a8342e','#f17d56'],hat:1},
 {item:'🎨 그래픽 태블릿',job:'웹 디자이너 / UI·UX 디자이너',role:'픽셀 아티스트',skills:['디자인','창의력'],cert:'GTQ 1급',colors:['#ae4534','#ff9764'],hat:2},
 {item:'🖥️ 듀얼 모니터',job:'프론트엔드 개발자',role:'인터페이스 마법사',skills:['UI 구현','웹 개발'],cert:'정보처리기능사',colors:['#295aab','#81b5f7'],hat:0},
 {item:'🛡️ 방패',job:'정보보안 전문가',role:'사이버 가디언',skills:['보안','취약점 분석'],cert:'정보보안기사',colors:['#344761','#9db3c8'],hat:3},
 {item:'🔍 돋보기',job:'데이터 분석가',role:'데이터 탐험가',skills:['데이터 분석','통찰력'],cert:'ADsP',colors:['#794527','#e19b4a'],hat:4},
 {item:'🤖 AI 코어',job:'AI 개발자',role:'AI 소환사',skills:['인공지능','자동화'],cert:'AICE Basic',colors:['#8b3549','#f17e85'],hat:5},
 {item:'🌐 네트워크 수정구',job:'클라우드 엔지니어',role:'클라우드 아키텍트',skills:['서버','인프라'],cert:'AWS Cloud Practitioner',colors:['#275e94','#92ceff'],hat:6}
];
const hats=[
 ['.........kkkk','........kllpk','.......kllppk','......kllppppk','......klpypppk','.....klpyyypppk','....klllpyppppk','....kyyyyyyyyyyk','..kklllllllllpppkk','..kpppppppppppppppk','...kkkkkkkkkkkkkkk'],
 ['','','','','.......kkkkkkkk','......kbhhhbbbbk','.....khhhbbbbbbbk','....khhbbbbbbbbbk','....khbbbhbbbbbbk','....kbbhbbhbbbbbk','....kbbhssbhssbhk'],
 ['','','','......kkkkkkkk','....kkllllllppkk','...klllyllllppppk','...kllyyyllppppppk','...kpppypppppppppk','....kkkkkkkkkkkkk','.....kbbbbbbbkk','....kbbbbsbbbbbk'],
 ['.........kk','.......kkrrkk','......krrrrrrk','.....kddddddddk','....kdwdldldlddk','...kdwddlldldlddk','...kdddyyyddddpkk','...kppplylppppppk','...kddddydddddddk','...kkppppppppppkk','...kkkyyyyyyyyykk'],
 ['','','........kkk','.......kyyyk','.....kkpppppkk','....klppppppppk','....klpplllpppk','...klppppppppppk','...kyyyyyyyyyyyyk','.kkllllllllllllllkk','.kppppppppppppppppk'],
 ['.........k','........kyk','.........k','.......kkkkkk','.....kkddddddkk','....kdwwdddddddk','...kdwddpppppdddk','...kdddpplwlppddk','...kdddpppppppddk','...kppppppppppppk','...kkkkkkkkkkkkkk'],
 ['.........kk','........kwwk','.......kllllk','.....kkllwwllkk','....kllwwwwwwllk','...klwwlllwwwwwlk','...kwwllppplllwwk','...kpllpplllppppk','...kkllllllllllkk','..kkppplyyypppppkk','..kkkkkkkkkkkkkkkk']
];
const body=['....kbbbhhhhssssk','....kbbhhsssssssk','....kbbhssksssksk','....kbbhssksssksk','....kbbhssrrssssk','.....kbbhssssssk','....kllppkkkkkk','...klppplyyyyypk','...kppppkwwyyppkk','..klpppplkwpppkssk','..kpppppplkppkkssk','..kpppksskyyykkk','..klppksskwpppk','..kppppkkwwppppk','.klpppppppppppppk','.kkkkkkkkkkkkkkk','.....kbbbk.kbbbk','....kkkkkk.kkkkkk'];
const svgNS='http://www.w3.org/2000/svg';
const paint={k:'#132943',n:'#25476f',b:'#3864a4',s:'#508de2',a:'#77c7ff',i:'#c3edff',w:'#fffdf1',z:'#aac0d6',d:'#617e9e',h:'#794129',c:'#c76628',o:'#f39239',y:'#ffc64c',l:'#fff294',r:'#c1412f',u:'#ff7650'};
// Shared 24-pixel item designs for the character and equipment menu.
function sprite(fn){
 const grid=Array.from({length:24},()=>Array(24).fill(''));
 function box(x,y,w,h,color){
  for(let r=y;r<y+h;r++)for(let t=x;t<x+w;t++)if(grid[r]&&t>=0&&t<24)grid[r][t]=color;
 }
 function bevel(x,y,w,h,color,r=1){
  for(let j=0;j<h;j++){const m=Math.max(0,r-j,r-h+j+1);box(x+m,y+j,w-2*m,1,color)}
 }
 function disk(x,y,r,color){
  for(let j=-r;j<=r;j++){const w=Math.floor(Math.sqrt((r+.25)**2-j*j));box(x-w,y+j,2*w+1,1,color)}
 }
 function line(x,y,x2,y2,color,w=1){
  const num=Math.max(Math.abs(x2-x),Math.abs(y2-y),1);
  for(let j=0;j<=num;j++)box(Math.round(x+(x2-x)*j/num),Math.round(y+(y2-y)*j/num),w,w,color);
 }
 fn(box,bevel,disk,line);
 const paths={};
 grid.forEach((row,y)=>{
  for(let x=0;x<24;){
   let e=x+1;while(e<24&&row[e]===row[x])e++;
   const c=row[x];if(c)paths[c]=(paths[c]||'')+'M'+x+' '+y+'h'+(e-x)+'v1h-'+(e-x)+'z';x=e;
  }
 });
 return paths;
}
const icons=[
 sprite((p,v)=>{
  p(10,4,2,5,'k');p(11,3,6,2,'k');p(16,1,2,3,'k');p(12,4,4,1,'d');
  v(1,7,22,14,'k');p(0,13,24,7,'k');p(2,8,20,11,'w');p(1,14,22,5,'z');
  p(2,9,20,8,'n');p(2,17,20,1,'w');p(2,19,20,1,'d');
  for(let y=10;y<=14;y+=2)for(let x=3;x<=19;x+=3)p(x,y,2,1,'i');
  p(3,10,2,1,'u');p(18,12,3,3,'o');p(18,12,3,1,'l');p(7,15,9,2,'z');p(7,15,9,1,'w');
 }),
 sprite((p,v)=>{
  v(2,1,20,18,'k',6);v(3,2,18,16,'d',5);v(4,3,16,15,'n',5);
  p(8,2,8,1,'z');v(5,5,14,16,'k',4);v(6,6,12,15,'',3);p(6,10,12,11,'');
  for(const x of [1,16]){
   const l=x===1;v(x,10,7,10,'k',2);v(x+1,11,5,8,'r');p(x+(l?2:3),11,2,7,'u');
   p(x+(l?4:1),11,2,8,'n');p(x+(l?2:3),12,2,2,'y');p(x+(l?1:4),15,2,2,'o');
  }
  p(19,18,2,3,'k');p(14,20,6,2,'k');p(15,20,4,1,'z');v(10,19,6,4,'k');p(11,20,4,1,'i');
 }),
 sprite((p,v,d,line)=>{
  v(1,5,21,16,'k',2);v(2,6,19,13,'n');p(3,7,3,11,'b');p(4,8,1,2,'i');p(4,12,1,2,'a');p(4,15,1,2,'a');
  p(7,7,12,11,'i');p(7,8,12,9,'a');p(7,12,12,5,'s');d(10,10,1,'l');
  line(7,15,11,11,'w');line(11,11,15,15,'w');line(10,16,15,11,'b',2);p(8,19,8,1,'d');
  line(11,14,20,5,'k',4);line(19,6,21,4,'k',3);line(12,15,21,6,'y',2);line(12,16,21,7,'o');
  line(19,8,20,9,'h');line(20,7,21,6,'u',2);p(11,15,2,2,'w');p(10,17,2,1,'k');
 }),
 sprite((p,v)=>{
  for(const x of [0,12]){
   p(x+4,16,4,4,'k');p(x+5,16,2,3,'z');p(x+2,19,8,2,'k');p(x+3,19,6,1,'d');
   v(x,4,12,13,'k');p(x+1,5,10,10,'d');p(x+1,6,10,8,'n');p(x+5,15,2,1,'i');
  }
  p(2,7,8,6,'b');p(2,7,8,1,'a');p(3,9,2,1,'w');p(5,10,1,1,'w');p(3,11,2,1,'w');p(6,11,3,1,'l');
  p(14,7,8,6,'i');p(14,7,8,2,'s');p(15,10,3,3,'o');p(19,10,3,1,'b');p(19,12,3,1,'b');
 }),
 sprite((p,v)=>{
  const outer=[2,5,8,10,10,10,10,10,10,10,9,9,8,8,7,6,5,4,3,2,1];
  outer.forEach((w,y)=>{
   p(12-w,y+1,2*w,1,'k');
   if(y<1||y>18)return;
   const a=w-(y<4?2:1);p(12-a,y+1,2*a,1,'c');p(12-a,y+1,a,1,'l');p(12,y+1,a,1,'y');
   if(y<3||y>16)return;const m=Math.min(a-2,7,17-y);
   p(12-m,y+1,2*m,1,'n');p(12-m,y+1,m,1,'s');p(12,y+1,m,1,'b');
  });
  p(11,7,2,9,'y');p(8,10,8,3,'y');p(11,7,2,5,'w');p(8,10,6,2,'l');p(4,6,2,2,'w');p(18,6,2,2,'w');
 }),
 sprite((p,v,d,line)=>{
  line(2,18,10,10,'k',5);line(3,19,10,12,'h',3);line(3,19,9,13,'o',2);
  line(7,14,10,17,'k');line(8,13,11,16,'y');
  d(14,9,8,'k');d(14,9,7,'o');d(14,8,6,'y');d(14,9,5,'n');d(14,9,4,'a');
  p(11,7,3,1,'w');p(11,8,2,2,'w');p(13,6,3,1,'i');p(16,10,2,2,'s');p(14,12,2,1,'s');p(12,3,4,1,'l');
 }),
 sprite((p,v)=>{
  for(const n of [6,11,16]){p(n-1,1,4,22,'k');p(1,n-1,22,4,'k');p(n,2,2,20,'y');p(2,n,20,2,'y')}
  v(4,4,16,16,'k',1);v(5,5,14,14,'r');v(6,5,12,12,'u');p(7,5,10,1,'l');
  v(6,7,12,10,'w',2);v(7,8,10,7,'k',1);p(9,10,2,3,'a');p(13,10,2,3,'a');p(9,10,2,1,'w');p(13,10,2,1,'w');
  p(11,16,2,1,'o');
 }),
 sprite((p,v,d,line)=>{
  d(12,10,9,'k');d(12,10,8,'b');d(11,9,7,'a');d(12,10,6,'s');d(13,11,5,'b');
  line(7,11,11,7,'i');line(11,7,17,10,'w');line(7,11,13,14,'w');line(17,10,13,14,'i');line(11,7,13,14,'i');
  for(const [x,y] of [[7,11],[11,7],[17,10],[13,14]]){d(x,y,1,'l');p(x,y,1,1,'w')}
  p(7,5,3,1,'i');p(6,6,2,2,'w');p(9,4,4,1,'i');p(5,9,1,1,'w');
  v(5,17,14,4,'k');p(6,18,12,1,'y');p(7,18,4,1,'l');p(8,19,8,2,'h');
  v(4,20,16,3,'k');p(6,20,12,1,'o');p(6,21,12,1,'y');p(8,21,3,1,'l');
 })
];
function addArt(el,i){
 el.replaceChildren();
 for(const [color,d] of Object.entries(icons[i])){
  const path=document.createElementNS(svgNS,'path');
  path.setAttribute('fill',paint[color]);path.setAttribute('d',d);el.append(path);
 }
}
function draw(i,upgraded){
 const group=q('.view > g[id$="-pixels"]'),job=jobs[i],palette={k:'#162641',b:'#603936',h:'#a35142',s:'#ffcd98',r:'#ee8a70',y:'#ffcd57',o:'#c77b40',w:'#fff6de',d:'#97b3d4',p:job.colors[0],l:job.colors[1]};
 group.replaceChildren();
 function stamp(rows,x,y,scale=1){
  const paths={};
  rows.forEach((row,j)=>[...row].forEach((v,k)=>{if(palette[v])paths[v]=(paths[v]||'')+'M'+k+' '+j+'h1v1h-1z'}));
  for(const [c,d] of Object.entries(paths)){
   const px=document.createElementNS('http://www.w3.org/2000/svg','path');
   px.setAttribute('transform','translate('+x+' '+y+') scale('+scale+')');px.setAttribute('fill',palette[c]);px.setAttribute('d',d);group.append(px);
  }
 }
 if(upgraded)stamp(['w','yww','yyww','yyllww','.yyllww','..yylww','..wyylww','..wwyyllw','...wyyllww','....yyllww','.....yyllw'],-3,12);
 stamp([...hats[job.hat],...body],0,0);
 if(i===0||i===3){
  stamp(['..y','.ywy','yywyy','.yyy','..b','..b','..b','..b','..b','..b','..b','..b','..b','..b','..b','..b','..b','..b'],16,11);
  stamp(['.y','ywy','.y'],21,9,.7);
 }
 const [x,y,scale]=[[20.3,10,.7],[1.45,.65,.93],[15,12,.7],[20.8,10,.7],[12.5,13.2,.69],[14.9,6,.78],[17.2,10,.72],[16,8.6,.78]][i];
 const item=document.createElementNS(svgNS,'g');
 item.setAttribute('class',i===1?'headset':'gearart');
 item.setAttribute('transform','translate('+x+' '+y+') scale('+scale+')');addArt(item,i);group.append(item);
 if(i===5)stamp(['kss','ksk'],17,20,.8);
 if(i===7||i===6)stamp(['.w','wyw','.w'],16,9,.88);
 if(upgraded)stamp(['y...y...y','wy.ywy.yw','yyywwwyyy','.yyyyyyy.'],6,2,.95);
}

 return {jobs,addArt,draw,svgNS};
}
const {jobs,addArt,draw,svgNS}=resources(el);
const missions=[
 [
  ['항구의 시계를 고쳐라','지금은 밤 11시 50분, 출항은 내일 0시 10분이에요. 출항까지 몇 분 남았을까요?',['10분','20분','40분'],1,'자정까지 10분, 자정부터 출항까지 몇 분일까요?','자정을 기준으로 두 구간을 더해 20분을 구했어요.'],
  ['멈춘 전광판을 켜라','전광판이 5분마다 갱신돼요. 12시 55분 다음에 표시할 시각을 고르세요.',['12시 60분','1시 05분','1시 정각'],2,'60분이 되면 시각이 한 시간 넘어가요.','60분이 될 때 시각을 바꾸도록 고쳤어요.'],
  ['출항 알림을 맞춰라','출항 15분 전에 등대를 켜야 해요. 새벽 1시 출항이라면 몇 시에 켤까요?',['0시 45분','0시 55분','1시 15분'],0,'새벽 1시에서 15분을 거꾸로 세어 보세요.','출항 시각에서 15분을 빼 알림을 예약했어요.']
 ],
 [
  ['등대 신호를 시험하라','신호가 켜진 뒤에만 점수를 줘야 해요. 어떤 기록이 오류일까요?',['켜지기 전에 눌러서 득점','켜진 직후 눌러서 득점','아무것도 안 눌러서 0점'],0,'불이 꺼져 있을 때는 점수가 오르면 안 돼요.','신호가 켜지기 전에 점수가 오르는 오류를 발견했어요.'],
  ['가장 빠른 기록을 찾아라','신호가 켜진 뒤 버튼을 누르기까지 걸린 시간이에요. 가장 빠른 기록은요?',['0.8초','0.5초','0.2초'],2,'기다린 시간이 짧을수록 빨라요.','세 기록을 비교해 가장 빠른 반응 시간을 찾았어요.'],
  ['고친 게임을 다시 시험하라','너무 일찍 눌러도 점수가 오르던 문제를 고쳤어요. 무엇을 다시 해 볼까요?',['배경 음악 바꾸기','신호 전에 눌러 점수 확인하기','캐릭터 옷 바꾸기'],1,'처음 오류가 났던 행동을 반복해 보세요.','같은 조건에서 오류가 사라졌는지 확인했어요.']
 ],
 [
  ['축제 안내판을 고쳐라','사람들이 축제 날짜를 자꾸 물어봐요. 제목 바로 아래에 어떤 정보를 크게 넣을까요?',['주최자 이름','축제 날짜','지난해 사진'],1,'사람들이 가장 많이 묻는 정보를 먼저 보여 주세요.','축제 날짜를 제목 아래에 크게 배치했어요.'],
  ['안개 속 글자를 살려라','흰색 안내판에서 가장 또렷하게 읽힐 글자색을 고르세요.',['짙은 남색','밝은 회색','연한 노란색'],0,'흰 바탕과 밝기 차이가 큰 색을 고르세요.','배경과 밝기 차이가 큰 남색으로 글자를 바꿨어요.'],
  ['길을 잃은 손님을 안내하라','화면을 누르면 등대 지도가 열려요. 어떤 버튼 이름이 가장 분명할까요?',['확인','여기','등대 지도 열기'],2,'버튼을 누르면 열리는 곳을 이름에 담아 보세요.','“등대 지도 열기”로 버튼의 목적을 분명히 했어요.']
 ],
 [
  ['모바일 안내판을 고쳐라','휴대폰에서 캐릭터와 능력치가 겹쳐요. 작은 화면에서는 어떻게 배치할까요?',['글씨를 더 작게 줄이기','위아래로 나누기','능력치를 가리기'],1,'두 정보를 모두 편하게 읽을 수 있는 배치를 찾아보세요.','좁은 화면에서 캐릭터와 능력치를 위아래로 배치했어요.'],
  ['장비와 화면을 연결하라','돋보기를 장착했는데 화면에 이전 직업이 남았어요. 무엇을 함께 바꿔야 할까요?',['배경 음악','페이지 주소','직업명과 능력치'],2,'돋보기를 들면 데이터 탐험가가 돼요.','장비를 바꾸면 새 직업과 능력치가 함께 표시되게 했어요.'],
  ['꺼진 등대를 밝혀라','배포한 항구 지도가 휴대폰에서 보이는지 확인하려면 어디를 열까요?',['휴대폰에서 배포 주소 열기','PC에서 코드만 읽기','폴더 이름 확인하기'],0,'실제 방문자와 같은 기기로 같은 주소를 열어 보세요.','배포된 화면을 휴대폰에서 확인하는 방법을 골랐어요.']
 ],
 [
  ['항구의 명부를 지켜라','축제 공지에서 공개하기 전에 가려야 하는 정보는 무엇일까요?',['행사 날짜','행사장 위치','참가자 전화번호'],2,'개인에게 직접 연락할 수 있는 정보를 찾아보세요.','공지에서 참가자 개인 연락처를 찾아 가렸어요.'],
  ['통계판을 만들어라','항구 방문객 규모만 알리려고 해요. 어떤 정보만 있으면 될까요?',['방문객 수','집 주소','실명 목록'],0,'규모를 설명하는 데 이름은 필요하지 않아요.','개인 명단을 공개하지 않고 합계만 표시했어요.'],
  ['안전하게 공지하라','한 번 가렸던 연락처가 새 공지에 다시 들어갔어요. 다음부터는 어떻게 할까요?',['그대로 올리기','공개 전마다 개인정보 확인하기','제목만 고치기'],1,'올릴 파일마다 내용이 달라져요.','공개 직전에 개인정보가 남아 있는지 확인하도록 정했어요.']
 ],
 [
  ['가장 붐비는 부두를 찾아라','동쪽은 45명, 서쪽은 70명, 남쪽은 30명이 기다려요. 안내원을 어디에 보낼까요?',['동쪽','서쪽','남쪽'],1,'세 곳 중 대기 인원이 가장 많은 곳을 찾아보세요.','70명이 기다리는 서쪽 부두로 안내원을 보냈어요.'],
  ['대기 인원 변화를 읽어라','서쪽 부두에서 70명이 기다리다가 25명이 배를 탔어요. 몇 명이 남았을까요?',['45명','55명','95명'],0,'기다리던 인원에서 탑승한 인원을 빼 보세요.','탑승한 인원을 빼고 남은 대기 인원을 구했어요.'],
  ['야간 근무를 배치하라','시간별 방문객은 6시에 30명, 7시에 25명, 8시에 60명이에요. 언제 인력을 늘릴까요?',['6시','7시','8시'],2,'방문객이 가장 많은 시간에 맞춰요.','방문객이 60명으로 늘어나는 8시에 인력을 추가했어요.']
 ],
 [
  ['안내 로봇을 깨워라','“마지막 배는 몇 시에 떠나요?” 이 질문을 로봇의 어느 메뉴로 보낼까요?',['교통','식당','축제'],0,'배의 운항 시간에 관한 질문이에요.','배 출항 시각을 묻는 질문을 교통으로 분류했어요.'],
  ['로봇의 실수를 찾아라','로봇이 질문마다 메뉴를 골랐어요. 잘못 연결된 짝을 찾으세요.',['막차 시간 → 교통','점심 메뉴 → 식당','불꽃놀이 일정 → 식당'],2,'불꽃놀이 일정은 행사 정보에 해당해요.','축제 일정을 식당으로 분류한 오류를 찾았어요.'],
  ['두 가지 부탁을 처리하라','“부두에 어떻게 가고 근처에서 뭘 먹을까요?” 로봇이 놓치는 질문이 없게 하려면요?',['교통만 안내하기','교통과 식당으로 나눠 안내하기','식당만 안내하기'],1,'길 찾기와 식사 장소를 모두 물어봤어요.','두 가지 요청을 분리해 각각 알맞은 메뉴로 보냈어요.']
 ],
 [
  ['등대 서버를 연결하라','배 80척에 동시에 신호를 보낼 수 있는 서버를 고르세요.',['최대 40척','최대 100척','최대 60척'],1,'80척이 한꺼번에 연결돼요. 최대 용량이 80척 이상이어야 해요.','최대 100척을 지원하는 서버에 배 80척을 연결했어요. 20척이 더 와도 괜찮아요.'],
  ['가장 빠른 통신망을 찾아라','등대에서 배까지 신호가 닿는 시간이에요. 가장 빠른 통신망을 고르세요.',['3초','5초','1초'],2,'전달 시간이 짧을수록 빨라요.','1초 만에 신호가 도착했어요. 등대 위에 신호등이 켜졌어요.'],
  ['꺼진 등대를 밝혀라','주 서버가 멈췄어요. 어떻게 해야 배에 신호를 다시 보낼 수 있을까요?',['예비 서버로 전환하기','모든 서버 끄기','화면 밝기만 높이기'],0,'주 서버 대신 신호를 보낼 수 있는 장치를 찾아보세요.','예비 서버로 전환해 배 80척에 신호를 다시 보냈어요.']
 ]
];
const gameDefaults=()=>({job:7,scores:Array(8).fill(0),future:false,success:false,log:false});
let state=gameDefaults(),mistake=-1;
const points=[0,30,60,100],art=$('.vista'),choiceBox=$('.answers'),change=$('.career'),bag=$('#harbor-jobs');
const STORAGE_KEY='starlight-harbor:v2';
function saveGame(){
 try{window.localStorage.setItem(STORAGE_KEY,JSON.stringify(state))}catch{}
}
function restore(){
 try{
  const saved=JSON.parse(window.localStorage.getItem(STORAGE_KEY));
  if(!saved || !Number.isInteger(saved.job) || !jobs[saved.job] ||
    !Array.isArray(saved.scores) || saved.scores.length!==jobs.length ||
    !saved.scores.every(n=>Number.isInteger(n)&&n>=0&&n<=3))return;
  state={job:saved.job,scores:[...saved.scores],future:saved.future===true,
    success:saved.success===true && saved.scores[saved.job]>0,log:saved.log===true};
 }catch{}
}
const guide=$('#guide'),help=$('.help-open');
help.addEventListener('click',()=>{
 if(!guide.open){guide.showModal();guide.scrollTop=0}
});
guide.addEventListener('close',()=>help.focus({preventScroll:true}));
guide.addEventListener('keydown',e=>{
 if(e.key==='Escape'){e.preventDefault();guide.close()}
});
guide.addEventListener('click',e=>{
 if(e.target!==guide)return;
 const rect=guide.getBoundingClientRect();
 if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)guide.close();
});
function gearLabel(j){return j.item.slice(j.item.indexOf(' ')+1)}
function icon(n){
 const svg=document.createElementNS(svgNS,'svg');
 svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('class','icon24');svg.setAttribute('shape-rendering','crispEdges');svg.setAttribute('aria-hidden','true');addArt(svg,n);return svg;
}
function make(tag,t){const e=document.createElement(tag);if(t!=null)e.textContent=t;return e}
function toggleBag(isOpen,back=false){
 bag.hidden=!isOpen;change.setAttribute('aria-expanded',String(isOpen));
 if(isOpen)bag.querySelectorAll('.equipment button')[state.job].focus({preventScroll:true});
 else if(back)change.focus({preventScroll:true});
}
const gearButtons=jobs.map((j,n)=>{
 const b=make('button'),names=make('div');b.type='button';names.append(make('strong',gearLabel(j)),make('small',j.job));
 b.append(icon(n),names);$('.equipment').append(b);
 b.onclick=()=>{state.job=n;state.success=false;state.future=false;state.log=false;mistake=-1;toggleBag(false,true);updateGame();saveGame()};
 return b;
});
change.onclick=()=>toggleBag(bag.hidden);
$('.dismiss').onclick=()=>toggleBag(false,true);
el.addEventListener('keydown',e=>{
 if(bag.hidden)return;
 if(e.key==='Escape'){toggleBag(false,true);return}
 const i=gearButtons.indexOf(e.target);
 if(i===-1)return;
 const step=getComputedStyle($('.equipment')).gridTemplateColumns.split(' ').length;
 const at={ArrowRight:i+1,ArrowLeft:i-1,ArrowUp:i-step,ArrowDown:i+step,Home:0,End:7};
 if(Object.hasOwn(at,e.key)){e.preventDefault();gearButtons[(at[e.key]+8)%8].focus()}
});
for(const key of ['focusin','pointerdown'])document.addEventListener(key,e=>{
 if(!bag.hidden&&!bag.contains(e.target)&&!change.contains(e.target))toggleBag(false);
});
function chooseTime(future){state.future=future;mistake=-1;updateGame();saveGame()}
$('.now').onclick=()=>chooseTime(false);
$('.later').onclick=()=>chooseTime(true);
$('.log').ontoggle=()=>{
 const isOpen=$('.log').open;write('.log-toggle',isOpen?'접기':'열기');
 if(isOpen!==state.log){state.log=isOpen;saveGame()}
};
function server(i){
 const s=document.createElementNS(svgNS,'svg');s.setAttribute('width','32');s.setAttribute('height','32');s.setAttribute('viewBox','0 0 28 28');s.setAttribute('shape-rendering','crispEdges');s.setAttribute('aria-hidden','true');
 function rect(x,y,w,h,color){const r=document.createElementNS(svgNS,'rect');for(const [k,v] of Object.entries({x,y,width:w,height:h,fill:color}))r.setAttribute(k,v);s.append(r)}
 const v=[1,3,2][i];
 rect(3,24,22,2,'#95abc8');
 for(let k=0;k<v;k++){
  const y=16-k*7;rect(3,y,22,9,'#153353');rect(5,y+2,18,5,'#72a7df');rect(5,y+2,18,1,'#c8eaff');rect(7,y+4,8,2,'#215294');rect(19,y+3,3,3,'#ffd155');
 }
 return s;
}
function renderLog(j,n,steps){
 $('.gear-info').replaceChildren(icon(j),'장착 장비 · '+gearLabel(jobs[j]));
 write('.cert-info','목표 자격증 · '+jobs[j].cert);
 const ol=$('.log ol');ol.replaceChildren();
 steps.forEach((m,k)=>{
  const li=make('li');li.append(make('strong',m[0]+' · '+(k<n?'완료':k===n?'진행 중':'예정')));
  if(k<n)li.append(make('div',m[5]));
  ol.append(li);
 });
 $('.log').open=state.log;write('.log-toggle',state.log?'접기':'열기');
}
function showHint(m){
 [...choiceBox.children].forEach((btn,i)=>btn.classList.toggle('wrong',i===mistake));
 write('.resultline',mistake<0?'':'힌트 · '+m[4]);
}
function answer(i,m){
 const j=state.job;
 if(state.future||state.success||state.scores[j]>=3||missions[j][state.scores[j]]!==m)return;
 if(i!==m[3]){mistake=i;showHint(m);return}
 state.scores[j]++;state.success=true;mistake=-1;updateGame();saveGame();$('.advance').focus({preventScroll:true});
}
$('.advance').onclick=()=>{
 if(state.future){chooseTime(false);($('.answers button')||$('.now')).focus({preventScroll:true});return}
 if(state.scores[state.job]===3){
  if(state.scores.every(v=>v===3)){$('.log').open=true;$('.log summary').focus();return}
  toggleBag(true);gearButtons.find((_,i)=>state.scores[i]<3)?.focus();return;
 }
 state.success=false;mistake=-1;updateGame();saveGame();$('.answers button').focus({preventScroll:true});
};
function updateGame(){
 const j=state.job,n=state.scores[j],job=jobs[j],steps=missions[j],isPreview=state.future,won=n===3,post=state.success||won;
 const stage=post?n-1:n,m=steps[stage],gain=[30,30,40][stage],ability=job.skills[stage===0?0:1],target=isPreview?3:n;
 const xp=points[target];
 write('.jobname',job.job);addArt($('.career svg'),j);change.setAttribute('aria-label','직업과 장비 변경 · '+job.job);
 gearButtons.forEach((b,i)=>{b.setAttribute('aria-pressed',String(j===i));b.querySelector('small').textContent=jobs[i].job+(state.scores[i]===3?' · 완료':'')});
 art.classList.toggle('charged',n>=1);art.classList.toggle('linked',n>=2);art.classList.toggle('beacon',won);
 art.querySelector('.view').setAttribute('aria-label',job.role+' · '+(isPreview?'미래 모습 · ':'')+['꺼진 등대','마을 점등','등대 신호 연결','등대 점등'][n]);
 write('.map-pin span',isPreview?'미래 미리보기':'등대 언덕');draw(j,won||isPreview);
 $('.now').setAttribute('aria-pressed',String(!isPreview));$('.later').setAttribute('aria-pressed',String(isPreview));
 write('.hero-name h2',job.role);write('.lvl',target===3?'Lv. 2':'Lv. 1');write('.exp-label',isPreview?'목표 경험치':'누적 경험치');write('.value',xp+' / 100 XP');
 $('.exp-track').setAttribute('aria-valuenow',xp);$('.exp-track div').style.width=xp+'%';$('.exp-track div').style.setProperty('--part',xp?100/xp:1);
 $('.stats').replaceChildren(...job.skills.map((s,i)=>{const slot=make('span',s);slot.append(make('b',i?Math.max(0,target-1):Math.min(1,target)));return slot}));
 choiceBox.replaceChildren();write('.resultline','');$('.victory').hidden=!isPreview&&!post;
 if(isPreview){
  write('.chapter span','미래의 나 · 미리보기');write('.gain','현재 기록 유지');
  write('.question',job.job+'의 하루');write('.story',futureStories[j]);write('.earned','목표 자격증 · '+job.cert);write('.advance span','현재로 돌아가기');
 }else if(post){
  write('.chapter span',won?'퀘스트 3개 완료':'퀘스트 '+n+' 완료');write('.gain','+'+gain+' XP · '+ability+' +1');
  write('.question',won?'등대가 켜졌어요!':n===1?'항구에 불이 들어왔어요!':'등대에 신호가 닿았어요!');
  write('.story',m[5]);write('.earned',won?'Lv. 2 달성 · '+state.scores.filter(t=>t===3).length+'개 직업 완료':n+'개 완료 · '+(3-n)+'개 남음');
  write('.advance span',won?state.scores.every(x=>x===3)?'성장 기록 보기':'다른 직업 고르기':'다음 퀘스트');
 }else{
  write('.chapter span','등대 밝히기 '+(n+1)+' / 3');write('.gain','+'+gain+' XP · '+ability+' +1');
  write('.question',m[0]);write('.story',m[1]);
  choiceBox.classList.toggle('long',m[2].some(a=>a.length>7));
  m[2].forEach((text,i)=>{
   const b=make('button');b.type='button';b.className='option';const mark=j===7&&n===0?server(i):make('span','ABC'[i]);
   mark.setAttribute('aria-hidden','true');b.append(mark,make('span',text));b.onclick=()=>answer(i,m);choiceBox.append(b);
  });
  showHint(m);
 }
 $('.task').setAttribute('aria-label',$('.question').textContent);
 write('.mobile-notice',isPreview?'미래 모습 미리보기':post?$('.question').textContent+' '+$('.gain').textContent:m[0]+' '+m[1]);
 renderLog(j,n,steps);
}
const futureStories=[
 '배가 출항할 때까지 남은 시간을 계산하고, 자정에도 정확히 작동하도록 프로그램을 만들어요.',
 '게임을 여러 방식으로 플레이하고, 오류가 발생한 순간을 기록해 개발자에게 전달해요.',
 '항구를 처음 찾은 사람도 날짜와 위치를 쉽게 찾도록 안내 화면을 디자인해요.',
 '방문객이 스마트폰으로 지도를 열고 원하는 부두를 찾을 수 있도록 웹 화면을 만들어요.',
 '축제 안내에 개인정보가 노출되지 않도록 확인하고 안전한 공개 방법을 정해요.',
 '부두별 방문객 수를 비교해 사람들이 몰리는 시간에 안내원을 배치하도록 제안해요.',
 '관광객의 질문을 분류하고 알맞은 안내를 찾아주는 로봇을 만들어요.',
 '배가 몰리는 밤에도 등대 신호가 끊기지 않게 서버를 관리하고 예비 통신망을 준비해요.'
];
restore();
updateGame();
})();
