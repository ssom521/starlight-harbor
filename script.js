(()=>{
const STORAGE_KEY='starlight-harbor:v1';
const host=document.getElementById('starport-equipment-plus'), q=s=>host.querySelector(s), show=(id,str)=>{q('#kit-'+id).textContent=str};
const jobs=[
 {item:'⌨️ 키보드',job:'소프트웨어 개발자',role:'코드 마법사',skills:['프로그래밍','문제 해결'],cert:'정보처리기능사',colors:['#2061a8','#79b7ed'],hat:0,
  quest:'항구의 시계를 고쳐라',goal:'배가 출발하기까지 남은 시간을 계산하고, 자정을 넘기는 경우도 확인하기.',
  works:[['출항 시간 계산기','계산 함수','출발 시각과 현재 시각을 분으로 바꿔 남은 시간을 구했다.'],['자정 테스트','테스트 기록','밤 11시 50분에서 다음 날 0시 10분까지 계산하니 음수가 나오는 걸 발견했다.'],['항구 시계 수리','출항 시간 계산기','배가 다음 날 출발할 때는 하루를 더해 계산했다. 밤 11시 50분부터 다음 날 0시 10분까지 20분으로 표시됐다.']]},
 {item:'🎧 헤드셋',job:'게이머 / 게임 테스터',role:'게임 헌터',skills:['집중력','순발력'],cert:'ISTQB CTFL',colors:['#a8342e','#f17d56'],hat:1,
  quest:'등대의 신호를 잡아라',goal:'신호가 켜지면 버튼을 누르는 게임을 다섯 번 해 보고 반응 시간을 비교하기.',
  works:[['게임 규칙 정리','플레이 노트','신호가 켜지기 전에 버튼을 누르면 실패한다는 규칙을 적었다.'],['반응 시간 측정','기록표','첫 세 판의 반응 시간을 적고 신호를 놓친 순간을 표시했다.'],['빛의 신호 테스트','플레이 기록표','다섯 판의 반응 시간을 비교했다. 마지막 판에서는 버튼보다 신호에 시선을 두었더니 실수가 줄었다.']]},
 {item:'🎨 그래픽 태블릿',job:'웹 디자이너 / UI·UX 디자이너',role:'픽셀 아티스트',skills:['디자인','창의력'],cert:'GTQ 1급',colors:['#ae4534','#ff9764'],hat:2,
  quest:'항구의 안내판을 다시 그려라',goal:'축제 안내 화면을 두 가지로 그린 뒤 친구가 날짜를 더 빨리 찾는 쪽을 골라 보기.',
  works:[['정보 배치 정하기','안내판 초안','행사 제목과 날짜가 먼저 보이도록 종이에 배치해 봤다.'],['분위기 바꾸기','색상 시안','같은 안내판을 낮과 노을 두 가지 분위기로 그렸다.'],['축제 안내판 완성','수정 전후 시안','날짜가 눈에 띄지 않는다는 의견을 듣고 달력 모양 안에 날짜를 넣었다. 친구가 바로 날짜를 찾았다.']]},
 {item:'🖥️ 듀얼 모니터',job:'프론트엔드 개발자',role:'인터페이스 마법사',skills:['UI 구현','웹 개발'],cert:'정보처리기능사',colors:['#295aab','#81b5f7'],hat:0,
  quest:'꺼진 등대를 밝혀라',goal:'내 캐릭터 카드를 웹에 배포하고 휴대폰에서도 잘 보이는지 확인하기.',
  works:[['캐릭터 카드 만들기','카드 화면','작은 화면에서는 캐릭터와 능력치가 위아래로 놓이도록 만들었다.'],['직업 선택 기능 만들기','장비 선택 메뉴','장비를 바꾸면 직업과 능력치가 동시에 바뀌도록 연결했다.'],['나의 첫 웹 포트폴리오','별빛 항구 전직 일지','직업 카드를 웹에 배포하고 휴대폰으로 확인했다. 작은 화면에서는 능력치가 두 줄로 보이게 고쳤다.']]},
 {item:'🛡️ 방패',job:'정보보안 전문가',role:'사이버 가디언',skills:['보안','취약점 분석'],cert:'정보보안기사',colors:['#344761','#9db3c8'],hat:3,
  quest:'항구의 명부를 지켜라',goal:'가상의 축제 안내문에서 공개하기 곤란한 개인정보를 찾고 안전한 예시로 고쳐 보기.',
  works:[['정보 분류하기','공개 범위 표','행사 시간과 장소는 공개하고, 참가자의 연락처는 비공개로 분류했다.'],['안내문 살펴보기','점검 노트','예시 안내문에 가상 참가자의 전화번호가 그대로 들어간 부분을 표시했다.'],['명부 보호 완료','공개 전 점검표','참가자 명단을 인원수로 바꾸고 연락처를 지웠다. 다음 공지에도 쓸 수 있게 점검표를 만들었다.']]},
 {item:'🔍 돋보기',job:'데이터 분석가',role:'데이터 탐험가',skills:['데이터 분석','통찰력'],cert:'ADsP',colors:['#794527','#e19b4a'],hat:4,
  quest:'가장 붐비는 부두를 찾아라',goal:'부두별 방문객 수를 나타낸 예시 표를 보고 안내 인력이 필요한 시간대를 골라 보기.',
  works:[['표 정리하기','방문객 수 표','시간대별로 방문객 수를 합산하고 빈칸을 확인했다.'],['시간대 비교하기','막대그래프','점심 무렵에는 동쪽 부두, 저녁에는 서쪽 부두에 사람이 몰리는 걸 발견했다.'],['부두의 혼잡 시간 찾기','그래프와 제안','저녁에 서쪽 부두의 방문객이 가장 많았다. 그 시간에는 안내 인력을 서쪽으로 옮기자고 제안했다.']]},
 {item:'🤖 AI 코어',job:'AI 개발자',role:'AI 소환사',skills:['인공지능','자동화'],cert:'AICE Basic',colors:['#8b3549','#f17e85'],hat:5,
  quest:'안내 로봇을 깨워라',goal:'가상의 관광 문의 다섯 개를 주제별로 분류하고 AI가 고른 주제와 비교하기.',
  works:[['문의 유형 나누기','분류 기준표','관광객의 문의를 교통, 식당, 행사 세 종류로 분류했다.'],['질문 형식 정하기','입력 예시','여러 문의를 한 번에 분류할 수 있도록 질문과 답변 형식을 정리했다.'],['항구 안내 로봇','분류 비교표','다섯 개 중 네 개가 내가 고른 주제와 일치했다. 주제가 두 개인 문의는 직접 확인하도록 표시했다.']]},
 {item:'🌐 네트워크 수정구',job:'클라우드 엔지니어',role:'클라우드 아키텍트',skills:['서버','인프라'],cert:'AWS Cloud Practitioner',colors:['#275e94','#92ceff'],hat:6,
  quest:'항구의 관제탑을 연결하라',goal:'코드가 자동으로 배포되는 과정을 그림으로 정리하고 배포 결과를 확인하기.',
  works:[['웹페이지가 열리는 과정','요청 흐름도','브라우저가 웹페이지를 요청하고 서버에서 파일을 받는 과정을 그렸다.'],['배포 과정 정리','배포 구성도','저장소에서 자동 빌드를 거쳐 사이트가 공개되는 과정을 화살표로 연결했다.'],['첫 자동배포 기록','배포 전후 화면','안내 문구를 수정하고 GitHub Actions 실행 결과를 확인했다. 배포된 페이지에 새 문구가 표시됐다.']]}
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
 const group=q('#kit-pixels'),job=jobs[i],palette={k:'#162641',b:'#603936',h:'#a35142',s:'#ffcd98',r:'#ee8a70',y:'#ffcd57',o:'#c77b40',w:'#fff6de',d:'#97b3d4',p:job.colors[0],l:job.colors[1]};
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
const picker=q('#kit-job'),gear=q('#kit-gear'),buttons=[...host.querySelectorAll('.skills button')];
const list=q('#kit-choices'),label=j=>j.item.slice(j.item.indexOf(' ')+1);
const choices=jobs.map((j,i)=>{
 picker.add(new Option(j.job,String(i)));
 const button=document.createElement('button'),icon=document.createElementNS(svgNS,'svg');
 button.type='button';icon.setAttribute('aria-hidden','true');icon.setAttribute('viewBox','0 0 24 24');
 icon.setAttribute('class','gearicon');icon.setAttribute('shape-rendering','crispEdges');
 addArt(icon,i);button.append(icon,label(j));
 button.setAttribute('aria-label',label(j)+' · '+j.job);
 button.addEventListener('click',()=>{choose(i);setOpen(false,true)});
 list.append(button);
 return button;
});
let index=7,done=jobs.map(()=>false),opened=-1,future=false;
function choose(n){
 if(n===index)return;
 index=n;opened=-1;update();save();
}
function setOpen(open,returnToButton=false){
 list.hidden=!open;gear.setAttribute('aria-expanded',String(open));
 if(open)choices[index].focus({preventScroll:true});
 else if(returnToButton)gear.focus({preventScroll:true});
}
gear.addEventListener('click',()=>setOpen(list.hidden));
gear.addEventListener('keydown',e=>{
 if(['ArrowDown','ArrowUp'].includes(e.key)){e.preventDefault();setOpen(true)}
});
list.addEventListener('keydown',e=>{
 const n=choices.indexOf(e.target);
 if(n<0)return;
 const next={ArrowRight:n+1,ArrowLeft:n-1,ArrowDown:n+2,ArrowUp:n-2,Home:0,End:7};
 if(e.key==='Escape'){e.preventDefault();setOpen(false,true)}
 else if(Object.hasOwn(next,e.key)){e.preventDefault();choices[(next[e.key]+choices.length)%choices.length].focus({preventScroll:true})}
});
function closeOutside(e){if(!list.hidden&&!list.contains(e.target)&&!gear.contains(e.target))setOpen(false)}
document.addEventListener('pointerdown',closeOutside);
document.addEventListener('focusin',closeOutside);
host.addEventListener('keydown',e=>{if(e.key==='Escape'&&!list.hidden)setOpen(false,true)});
function update(){
 const job=jobs[index],won=done[index],up=won||future,active=opened>=0,slot=active?opened:2,work=job.works[slot];
 picker.selectedIndex=index;
 q('.cert').classList.toggle('extended',job.cert.length>16);
 addArt(q('#kit-icon'),index);show('gear-name',label(job));
 gear.setAttribute('aria-label','장비 선택 · '+label(job));
 choices.forEach((el,n)=>el.setAttribute('aria-pressed',String(index===n)));
 q('.journal').classList.toggle('done',up);q('.journal').classList.toggle('future',future);
 q('.view').setAttribute('aria-label',job.role+' · '+job.item+(up?' · 등대 점등':' · 등대 언덕'));
 show('time-label',future?'현재의 나':'미래의 나');
 show('lv',up?'Lv. 2':'Lv. 1');show('role',job.role);show('exp-label',future?'미래의 나 · 목표 경험치':'경험치');
 show('xp',future?'누적 120 XP':won?'20 / 100 XP':'80 / 100 XP');
 q('.bar i').style.width=future?'100%':won?'20%':'80%';show('cert',job.cert);show('status',future?'취득 목표':'준비 중');
 show('slabel',future?'능력치 · 목표 퀘스트 수':'능력치 · 완료한 퀘스트 수');
 buttons.forEach((b,n)=>{
  const count=n===1&&up?2:1;b.textContent=job.skills[n];
  const num=document.createElement('b');num.textContent=count;b.append(num);
  b.setAttribute('aria-pressed',String(opened===n));b.setAttribute('aria-label',job.skills[n]+' '+count+'건, 활동 보기');
 });
 show('tag',active?'포트폴리오  /  '+job.skills[opened]:won?'퀘스트 완료  ·  등대 점등!':future?'전직 목표  03  /  03':'성장 퀘스트  03  /  03');
 show('reward',active?'완료  ·  40 XP':won?'레벨 업  ·  +40 XP':'+40 XP  ·  '+job.skills[1]+' +1');
 show('title',active||won?work[0]:job.quest);
 show('goal',active||won?'결과물  ·  '+work[1]:job.goal);
 show('label',active||won?'성장 기록':'예시 기록');show('note',work[2]);
 show('action',active?'일지로 돌아가기':future?'현재의 나로 돌아가기':won?'완료 전으로':'예시로 퀘스트 완료');
 draw(index,up);
}
function save(){
 try{
  window.localStorage.setItem(STORAGE_KEY,JSON.stringify({index,done,opened,future}));
 }catch(error){
  console.warn('LocalStorage에 저장하지 못했습니다. 현재 화면 상태는 유지됩니다.',error);
 }
}
function restore(){
 let stored;
 try{
  stored=window.localStorage.getItem(STORAGE_KEY);
 }catch(error){
  console.warn('LocalStorage를 읽지 못했습니다. 기본 상태로 시작합니다.',error);
  update();
  return;
 }
 if(stored!==null){
  try{
   const st=JSON.parse(stored);
   if(st&&Number.isInteger(st.index)&&jobs[st.index]&&Array.isArray(st.done)&&st.done.length===jobs.length&&
      [-1,0,1].includes(st.opened)&&typeof st.future==='boolean'){
    index=st.index;done=st.done.map(x=>x===true);opened=st.opened;future=st.future;
   }else{
    console.warn('LocalStorage 데이터 형식이 올바르지 않아 기본 상태로 시작합니다.');
   }
  }catch(error){
   console.warn('LocalStorage 데이터를 해석하지 못해 기본 상태로 시작합니다.',error);
  }
 }
 update();
}
picker.addEventListener('change',()=>choose(picker.selectedIndex));
q('#kit-time').addEventListener('click',()=>{future=!future;opened=-1;update();save()});
buttons.forEach((b,n)=>b.addEventListener('click',()=>{opened=opened===n?-1:n;update();save()}));
q('#kit-action').addEventListener('click',()=>{if(opened>=0)opened=-1;else if(future)future=false;else done[index]=!done[index];update();save()});
restore();
})();
