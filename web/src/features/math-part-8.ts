import { type Lesson, rad, f, pt, polar, vec, line, dot, O, curve, plot, plane, show, clamp, plus, ease, hermite, arcLab, leg, fabrik, coral, purple } from './math-model';
export const part8: Record<number, Lesson> = {
  63:{
    intro: "플레이어가 갑자기 10 m 앞에 나타났어요. 프레임 수가 달라도 같은 시간에 비슷한 거리를 따라가게 해요.",
    controls: [["반감기", "초", 0.1, 2, 0.5, 0.1], ["경과 시간", "초", 0, 4, 1, 0.1]],
    concept: "반감기는 남은 차이가 절반이 되는 시간이에요. 매 프레임 고정 비율을 쓰면 빠른 컴퓨터에서 더 자주 줄어들어요. 시간에 비례하는 지수로 남길 비율을 정해요.",
    worked: "반감기 0.5초라면 0초에 0, 0.5초에 5, 1초에 7.5예요. 같은 시간마다 이동한 거리는 작아져요.",
    task: "반감기를 두 배로 바꾸고 1초 뒤 위치를 비교해요.",
    quiz: ["간격 16이 반감기 세 번 뒤 남기는 거리는?", ["2", "4", "8"], 0, "16 → 8 → 4 → 2예요."],
    code: "// a = 반감기(초), b = 경과 시간(초)\nstatic object Calculate(float a, float b)\n{\n    return 10f*(1-Mathf.Pow(2f,-b/a));\n}",
    note: "실제 갱신에서는 시작 대신 현재 위치, t 대신 이번 프레임 시간을 써요. 목표가 고정일 때 같은 결과가 나와요.",
    run: (a,b) => {
      const x=(t:number)=>10*(1-2**(-t/a));
      return show(f(x(b))+' m','남은 거리 '+f(10-x(b))+' m','보라 점선이 목표, 민트가 카메라 위치예요.',plot([0,4,0,11],'시간(초) · 위치(m)',[curve(4,t=>pt(t,x(t))),line([pt(0,10),pt(4,10)],purple,true),dot(pt(b,x(b)),coral)]))
    }
  },
  64:{
    intro: "자동문이 출발과 정지 순간에 덜컥거려요. 이동 거리 대신 시간의 진행률을 바꿔요.",
    controls: [["진행률", "%", 0, 100, 25, 5], ["문 너비", "m", 2, 10, 8]],
    concept: "0부터 1까지 비율을 S자 곡선에 통과시키면 시작과 끝의 기울기가 0이 돼요. 양 끝에서는 느리고 중간에서는 빨라요.",
    worked: "진행률 0.25일 때 0.25² × 2.5 = 0.15625예요. 폭 8 m인 문은 2 m 대신 1.25 m만 열려요.",
    task: "25%, 50%, 75%에 멈춰 선형 보간보다 언제 앞서기 시작하는지 찾아요.",
    quiz: ["진행률 0.5를 넣은 결과는?", ["0.25", "0.75", "0.5"], 2, "0.5² × (3−1) = 0.5예요."],
    code: "// a = 진행률(%), b = 문 너비(m)\nstatic object Calculate(float a, float b)\n{\n    float t=a/100f; return b*t*t*(3-2*t);\n}",
    note: "곡선의 도함수는 6t(1−t)예요. 입력 범위 밖에서는 먼저 0과 1 사이로 제한해요.",
    run: (a,b) => {
      const s=(t:number)=>t*t*(3-2*t),t=a/100;
      return ease(t,b,s,'Smoothstep')
    }
  },
  65:{
    intro: "보상 창이 빨리 나타나고 끝에서 살짝 멈추게 해요. 같은 1초라도 초반에 얼마나 이동하는지 비교해요.",
    controls: [["진행률", "%", 0, 100, 50, 5], ["지수", "", 1, 5, 2]],
    concept: "Ease-in은 tⁿ으로 천천히 출발해요. Ease-out은 그 움직임을 시간과 위치 양쪽에서 뒤집어 빠르게 출발하고 천천히 멈춰요.",
    worked: "n=2, t=0.5이면 들어가기 곡선은 0.25, 나가기 곡선은 1−0.5²=0.75예요. 같은 순간 100픽셀 중 각각 25와 75까지 가요.",
    task: "지수를 1로 두고 선형과 맞춰 보세요. 이후 4로 바꿔 초반 이동량을 보세요.",
    quiz: ["n=2인 Ease-out에 0.2를 넣으면?", ["0.36", "0.04", "0.64"], 0, "남은 비율 0.8을 제곱한 0.64를 1에서 빼요."],
    code: "// a = 진행률(%), b = 지수\nstatic object Calculate(float a, float b)\n{\n    return 100f*(1-Mathf.Pow(1-a/100f,b));\n}",
    note: "클릭 가능한 영역도 화면에 보이는 위치와 함께 움직이는지 확인해요.",
    run: (a,b) => {
      const t=a/100;
      return show(f(100*(1-(1-t)**b))+' px','Ease-in '+f(100*t**b)+' px','민트는 Ease-out, 주황은 Ease-in이에요.',plot([0,1,0,100],'진행률 · 이동(px)',[curve(1,x=>pt(x,100*x**b),coral,true),curve(1,x=>pt(x,100*(1-(1-x)**b))),dot(pt(t,100*(1-(1-t)**b)))]))
    }
  },
  66:{
    intro: "네 지점 중 가운데 두 지점을 반드시 지나는 카메라 경로를 만들어요.",
    controls: [["첫 높이", "m", -2, 6, 0], ["마지막 높이", "m", -2, 6, 0], ["진행률", "%", 0, 100, 50, 5]],
    concept: "균일 Catmull-Rom은 양쪽 이웃으로 진행 방향을 구해요. 가운데 P₁에서 P₂로 갈 때 출발 접선은 (P₂−P₀)/2, 도착 접선은 (P₃−P₁)/2예요. 접선은 그 지점에서 나아갈 방향과 변화량이에요.",
    worked: "높이를 차례로 0,2,4,0으로 두면 두 접선의 세로 성분은 2와 −1이에요. 절반에서 두 높이의 평균 3에 (2−(−1))/8을 더해 3.375예요.",
    task: "마지막 점 높이만 바꾸면서 시작과 끝 높이가 변하지 않는지 확인해요.",
    quiz: ["통과 구간의 시작과 끝은?", ["P₀과 P₃", "P₁과 P₂", "P₀과 P₁"], 1, "바깥 점 두 개는 접선을 정하는 이웃이에요."],
    code: "// a = 첫 높이(m), b = 마지막 높이(m), c = 진행률(%)\nstatic object Calculate(float a, float b, float c)\n{\n    float t=c/100f; return 2+2*t*t*(3-2*t)+t*(1-t)*((1-t)*(4-a)/2-t*(b-2)/2);\n}",
    note: "점 사이 거리가 크게 다르면 균일 방식은 꺾이거나 지나칠 수 있어요. 경로가 장애물을 가로지르는지도 확인해요.",
    run: (a,b,c) => {
      const h=(t:number)=>hermite(t,(4-a)/2,(b-2)/2);
      return show(f(h(c/100))+' m','접선 높이 '+f((4-a)/2)+' / '+f((b-2)/2),'바깥 보라 점은 접선을 정하고 민트 곡선은 안쪽 두 점을 이어요.',plot([-1,9,-3,7],'가로 · 높이 (m)',[line([pt(0,a),pt(3,2),pt(6,4),pt(9,b)],purple,true),dot(pt(0,a),purple),dot(pt(9,b),purple),curve(1,t=>pt(3+3*t,h(t))),dot(pt(3+3*c/100,h(c/100)),coral)]))
    }
  },
  67:{
    intro: "점프 연출의 양 끝 높이는 2와 4로 고정하고 출발과 착지 방향만 바꿔요.",
    controls: [["출발 기울기", "", -8, 8, 6], ["도착 기울기", "", -8, 8, -2], ["진행률", "%", 0, 100, 50, 5]],
    concept: "에르미트 곡선은 두 위치와 두 접선을 입력받아요. 접선 항에는 t(1−t)가 들어가서 양 끝에서는 위치를 바꾸지 않아요. S는 64강의 Smoothstep이에요.",
    worked: "출발 기울기 6, 도착 기울기 −2이면 중간 높이는 3+(6+2)/8=4예요. 음의 도착 기울기는 끝에 내려오도록 만들어요.",
    task: "두 기울기를 0으로 놓고 64강과 비교해요. 둘 다 2로 설정하면 직선이 돼요.",
    quiz: ["양쪽 접선이 0이면 중간 높이는?", ["2", "4", "3"], 2, "부드러운 보간만 남아 높이 2와 4의 중간이에요."],
    code: "// a = 출발 기울기, b = 도착 기울기, c = 진행률(%)\nstatic object Calculate(float a, float b, float c)\n{\n    float t=c/100f; return 2+2*t*t*(3-2*t)+t*(1-t)*((1-t)*a-t*b);\n}",
    note: "접선은 진행률 한 단위에 대한 변화량이에요. 실제 속도를 쓰려면 구간 소요 시간을 곱해요.",
    run: (a,b,c) => {
      const h=(t:number)=>hermite(t,a,b),t=c/100;
      return show(f(h(t))+' m','시작 2 m → 도착 4 m','보라 점선은 두 끝의 접선이에요.',plot([0,1,-1,7],'진행률 · 높이(m)',[curve(1,x=>pt(x,h(x))),line([pt(0,2),pt(.2,2+.2*a)],purple,true),line([pt(.8,4-.2*b),pt(1,4)],purple,true),dot(pt(t,h(t)),coral)]))
    }
  },
  68:{
    intro: "곡선에서 진행률을 절반으로 둬도 이동 거리의 절반이 아닐 수 있어요. 거리 기준으로 다시 재생해요.",
    controls: [["분할 수", "개", 2, 40, 10], ["진행률", "%", 0, 100, 50, 5]],
    concept: "곡선을 작은 선분으로 쪼개고 누적 거리를 저장해요. 원하는 거리를 포함한 구간을 찾은 뒤 그 선분 안에서 비율을 다시 계산해요.",
    worked: "경로 (8t², 6t)에서 t=0.5이면 (2,3)이에요. 두 구간으로만 나눠도 앞길 √13보다 뒷길 √45가 더 길어요. 거리의 절반은 두 번째 선분에 있어요.",
    task: "분할 수를 2에서 40으로 늘려요. 주황 점과 민트 점이 출발과 도착에서는 만나는지 확인해요.",
    quiz: ["구간 길이가 2와 6일 때 전체 절반은 두 번째 구간의 어디일까요?", ["1/2", "1/3", "2/3"], 1, "총 8의 절반 4에서 앞 구간 2를 빼면 2가 남아요. 2 ÷ 6이에요."],
    code: "// a = 분할 수(개), b = 진행률(%)\nstatic object Calculate(float a, float b)\n{\n    var points=new Vector2[(int)a+1]; float sum=0;\n    for(int i=1;i<=a;i++){float t=i/a; points[i]=new Vector2(8*t*t,6*t); sum+=Vector2.Distance(points[i-1],points[i]);}\n    float d=sum*b/100;\n    for(int i=1;i<=a;i++){float len=Vector2.Distance(points[i-1],points[i]); if(d<=len) return Vector2.Lerp(points[i-1],points[i],d/len); d-=len;}\n    return points[(int)a];\n}",
    note: "실제 게임에서는 경로가 바뀔 때만 누적 길이 표를 다시 계산해요. 곡률이 큰 곳은 더 잘게 나눠요.",
    run: (a,b) => {
      return arcLab(a,b/100)
    }
  },
  69:{
    intro: "어깨와 팔꿈치를 돌려 로봇 손을 움직여요. 팔꿈치 각도를 고정해도 손은 왜 움직일까요?",
    controls: [["어깨", "°", -180, 180, 0, 5], ["팔꿈치", "°", -180, 180, 90, 5]],
    concept: "순방향 운동학은 관절 각도에서 끝점 위치를 구해요. 먼저 어깨에서 팔꿈치까지 이동하고 새 방향을 기준으로 손까지 이동해요. u는 각도에 따른 단위 방향이에요.",
    worked: "위팔 3, 아래팔 2에 어깨 0°, 팔꿈치 90°이면 팔꿈치는 (3,0), 손은 (3,2)예요. 어깨를 90°로 돌리면 손은 (−2,3)이에요.",
    task: "팔꿈치를 0으로 펴고 어깨를 돌려요. 손과 어깨 사이의 거리는 계속 5예요.",
    quiz: ["어깨 30°, 팔꿈치 상대각 20°라면 아래팔의 월드 각도는?", ["20°", "10°", "50°"], 2, "부모가 이미 30° 돌아 있어서 20°를 더해요."],
    code: "// a = 어깨(°), b = 팔꿈치(°)\nstatic object Calculate(float a, float b)\n{\n    Vector2 Dir(float x)=>new Vector2(Mathf.Cos(x*Mathf.Deg2Rad),Mathf.Sin(x*Mathf.Deg2Rad));\n    return 3*Dir(a)+2*Dir(a+b);\n}",
    note: "모든 각도는 오른쪽을 0°로 두고 반시계를 양수로 정했어요.",
    run: (a,b) => {
      const e=polar(3,a),q=plus(e,polar(2,a+b));
      return show(vec(q),'아래팔 '+(a+b)+'°','보라색 어깨에서 민트 관절을 거쳐 주황 손까지 이어져요.',plane(6,[line([O,e,q]),dot(O,purple),dot(e),dot(q,coral)]))
    }
  },
  70:{
    intro: "발이 계단 위의 목표를 따라가게 해요. 다리 길이보다 멀리 있는 목표라면 어떻게 해야 할까요?",
    controls: [["가로", "m", -4, 4, 3], ["아래 거리", "m", 1, 6, 4]],
    concept: "역운동학은 끝점에서 관절 자세를 거꾸로 찾아요. 길이 3과 2의 다리는 최대 5, 완전히 접으면 최소 1까지 닿아요. 먼저 닿을 수 있는 목표를 고른 뒤 무릎을 구해요.",
    worked: "가로 3, 아래 4라면 √25=5라서 다리가 곧게 펴져요. 아래로 5를 요구하면 √34가 되어 목표 직전에서 멈춰요.",
    task: "가로와 높이를 모두 1로 놓고 굽힌 자세를 보세요. 이후 목표를 멀리 보내요.",
    quiz: ["두 뼈 길이가 4와 2라면 가장 가까운 거리는?", ["2", "0", "6"], 0, "접었을 때 긴 뼈에서 짧은 뼈 길이를 뺀 만큼 남아요."],
    code: "// a = 가로(m), b = 아래 거리(m)\nstatic object Calculate(float a, float b)\n{\n    var p=new Vector2(a,-b); return p.normalized*Mathf.Clamp(p.magnitude,1,5);\n}",
    note: "코드는 발 위치 제한 단계예요. 그림의 무릎 위치를 구하는 원리는 71강에서 다뤄요. 무릎을 구부릴 쪽도 정해야 해요.",
    run: (a,b) => {
      return leg(a,-b)
    }
  },
  71:{
    intro: "팔꿈치에서 어깨와 손을 바라봤을 때 그 사이 각도를 구해요.",
    controls: [["손까지 거리", "m", 1, 7, 5, 0.25], ["굽힘 방향", "", -1, 1, 1, 2]],
    concept: "코사인 법칙은 피타고라스 정리를 직각이 아닌 삼각형으로 넓혀요. c²=a²+b²−2ab cos C에서 C가 90°이면 마지막 항은 0이에요. 역코사인 acos로 각도를 되찾아요.",
    worked: "길이 3과 4, 어깨와 손 사이 5이면 (9+16−25)/24=0이라 90°예요. 손이 7까지 가면 180°로 완전히 펴져요.",
    task: "목표 거리를 1과 7로 바꾸고 내각과 FK에서 쓰는 굽힘 각도의 합을 확인해요.",
    quiz: ["내각 120°일 때 곧게 편 자세 기준 굽힘 각도는?", ["120°", "60°", "30°"], 1, "곧게 폈을 때의 내각 180°에서 120°를 빼요."],
    code: "// a = 손까지 거리(m), b = 굽힘 방향\nstatic object Calculate(float a, float b)\n{\n    return Mathf.Acos(Mathf.Clamp((25-a*a)/24,-1,1))*Mathf.Rad2Deg;\n}",
    note: "반올림 오차로 acos 입력이 범위를 벗어나지 않게 −1과 1 사이로 제한해요.",
    run: (a,b) => {
      const t=Math.acos(clamp((25-a*a)/24,-1,1))/rad,x=(a*a-7)/(2*a),e=pt(x,b*Math.sqrt(Math.max(0,9-x*x)));
      return show(f(t)+'°','굽힘 '+f(180-t)+'°','주황 점이 팔꿈치예요. 같은 내각으로도 두 자세를 만들 수 있어요.',plot([-4,8,-5,5],'가로 · 높이 (m)',[line([O,e,pt(a,0)]),dot(e,coral),dot(O),dot(pt(a,0))],true))
    }
  },
  72:{
    intro: "세 마디 촉수의 끝을 목표에 붙이면서 뿌리도 움직이지 않게 해요.",
    controls: [["목표 x", "m", 1, 6, 3], ["목표 y", "m", 1, 6, 4], ["왕복 횟수", "회", 1, 12, 2]],
    concept: "FABRIK은 먼저 끝을 목표에 놓고 끝에서 뿌리로 길이를 맞춰요. 이어 뿌리를 원래 자리에 고정하고 끝을 향해 다시 맞춰요. 한 번 왕복할 때마다 끝과 목표 사이 오차를 재요.",
    worked: "길이가 2인 세 마디는 6까지 닿아요. 목표 (3,4)는 거리 5여서 도달 범위 안이에요. (6,4)는 약 7.21이라 곧게 펴도 약 1.21이 남아요.",
    task: "왕복 횟수를 1과 10으로 바꾸고 오차를 비교해요. 멀리 있는 목표에서는 반복해도 오차가 남아요.",
    quiz: ["왕복 후 뿌리가 떠 있는 문제를 막으려면?", ["두 번째 단계에서 뿌리 고정", "마디 무한 확장", "전체를 목표로 이동"], 0, "끝에서 시작한 보정으로 뿌리가 밀리므로 다시 원래 자리에 고정해요."],
    code: "// a = 목표 x(m), b = 목표 y(m), c = 왕복 횟수(회)\nstatic object Calculate(float a, float b, float c)\n{\n    var p=new[]{Vector2.zero,new Vector2(2,0),new Vector2(4,0),new Vector2(6,0)}; var target=new Vector2(a,b);\n    if(target.magnitude>=6) return target.normalized*6;\n    for(int k=0;k<c;k++){\n        p[3]=target; for(int i=2;i>=0;i--) p[i]=p[i+1]+2*(p[i]-p[i+1]).normalized;\n        p[0]=Vector2.zero; for(int i=1;i<=3;i++) p[i]=p[i-1]+2*(p[i]-p[i-1]).normalized;\n    }\n    return p[3];\n}",
    note: "실제 캐릭터에는 관절 각도 제한과 허용 오차, 최대 반복 횟수를 같이 둬요. 목표에 닿지 못할 때는 목표 방향으로 펴요.",
    run: (a,b,c) => {
      return fabrik(a,b,c)
    }
  },
};
