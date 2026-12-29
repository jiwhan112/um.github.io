import{D as vt,r as E,j as r,w as I,e as Dt,a as lt,aE as Mt,Z as it,c as $,S as Ft,L as Q,a9 as mt,t as wt,aF as Rt,aw as Bt,o as It,aG as Tt,H as Ht,m as Et,aH as Lt}from"./index-DfEyhM7_.js";const yt={name:"clock-3",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 6v6h4",key:"135r8i"}]]};yt.node;const zt=vt(yt);const qt={name:"crosshair",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"22",x2:"18",y1:"12",y2:"12",key:"l9bcsi"}],["line",{x1:"6",x2:"2",y1:"12",y2:"12",key:"13hhkx"}],["line",{x1:"12",x2:"12",y1:"6",y2:"2",key:"10w3f3"}],["line",{x1:"12",x2:"12",y1:"22",y2:"18",key:"15g9kq"}]]};qt.node;const $t=vt(qt),Gt={1:`# a = 가로 거리(m), b = 세로 거리(m), c = 공격 사거리(m)
func calculate(a: float, b: float, c: float):
    return a*a+b*b<=c*c`,2:`# a = 공격력, b = 버프(%), c = 고정 방어력
func calculate(a: float, b: float, c: float):
    return maxf(0,a*(1+b/100.0)-c)`,3:`# a = 처음 간격(m), b = 플레이어(m/s), c = 적(m/s)
func calculate(a: float, b: float, c: float):
    return a/(b-c) if b>c else INF`,4:`# a = 레벨, b = 매 레벨 증가율(%)
func calculate(a: float, b: float):
    return 100*pow(1+b/100.0,a-1)`,5:`# a = 발판 높이(m), b = 처음 위쪽 속도(m/s)
func calculate(a: float, b: float):
    return (b+sqrt(b*b+20*a))/10.0`,6:`# a = 동쪽 x(m), b = 북쪽 z(m), c = 높이 y(m)
func calculate(a: float, b: float, c: float):
    return Vector3(a,c,b).length()`,7:`# a = 깃발 x, b = 깃발 y, c = 이동 비율(%)
func calculate(a: float, b: float, c: float):
    return Vector2(2,1).lerp(Vector2(a,b),c/100.0)`,8:`# a = 좌우 키, b = 상하 키, c = 속력(m/s)
func calculate(a: float, b: float, c: float):
    return Vector2(a,b).normalized()*c`,9:`# a = 총알 수(개), b = 첫 탄 각도(°), c = 반지름(m)
func calculate(a: float, b: float, c: float):
    var shots=[]
    for i in range(int(a)):
        shots.append(Vector2.from_angle(deg_to_rad(b+360.0*i/a))*c)
    return shots`,10:`# a = 마우스 x, b = 마우스 y
func calculate(a: float, b: float):
    if a==0 and b==0: return null
    return rad_to_deg(atan2(b,a))`,11:`# a = 방향(°), b = 전체 시야각(°), c = 대상 거리(m)
func calculate(a: float, b: float, c: float):
    var facing=Vector2.RIGHT
    var target=Vector2.from_angle(deg_to_rad(a))
    return c<=5 and facing.dot(target)>=cos(deg_to_rad(b/2.0))-0.000001`,12:`# a = 현재 방향(°), b = 목표 방향(°)
func calculate(a: float, b: float):
    return Vector2.from_angle(deg_to_rad(a)).cross(Vector2.from_angle(deg_to_rad(b)))`,13:`# a = 경사(°), b = 입력 방향(°), c = 속력(m/s)
func calculate(a: float, b: float, c: float):
    var u=Vector2.from_angle(deg_to_rad(a))
    var v=Vector2.from_angle(deg_to_rad(b))*c
    return v.dot(u)*u`,14:`# a = 목표 체력(HP), b = 소요 시간(초), c = 경과 시간(초)
func calculate(a: float, b: float, c: float):
    return lerpf(100,a,clampf(c/b,0,1))`,15:`# a = 초당 프레임(FPS), b = 목표 속력(m/s)
func calculate(a: float, b: float):
    var dt=1.0/a
    return b*dt`,16:`# a = 초기 속력(m/s), b = 가속도(m/s²), c = 경과 시간(초)
func calculate(a: float, b: float, c: float):
    return a*c+0.5*b*c*c`,17:`# a = 최고 높이(m), b = 총 체공 시간(초), c = 진행률(%)
func calculate(a: float, b: float, c: float):
    var t=b*c/100.0
    var launch=4*a/b
    var g=8*a/(b*b)
    return launch*t-g*t*t/2.0`,18:`# a = 발사 속력(m/s), b = 발사 각도(°), c = 비행 진행률(%)
func calculate(a: float, b: float, c: float):
    var v=Vector2.from_angle(deg_to_rad(b))*a
    var t=2*v.y/10*c/100
    return v*t+Vector2(0,-5*t*t)`,19:`# a = 미는 힘(N), b = 질량(kg), c = 마찰계수
func calculate(a: float, b: float, c: float):
    return maxf(0,a-b*c*10)/b`,20:`# a = 질량(kg), b = 기존 속도(m/s), c = 충격량(N·s)
func calculate(a: float, b: float, c: float):
    return (a*b+c)/a`,21:`# a = 중심 차이 x(m), b = 중심 차이 y(m), c = 각 반지름(m)
func calculate(a: float, b: float, c: float):
    var delta=Vector2(a,b)
    var r=2*c
    return [delta.length_squared()<=r*r,abs(a)<=r and abs(b)<=r]`,22:`# a = 조준 각도(°), b = 벽 위치 x(m), c = 최대 길이(m)
func calculate(a: float, b: float, c: float):
    var dx=cos(deg_to_rad(a))
    return dx>0.000001 and b/dx<=c+0.000001`,23:`# a = 가로 속도(m/s), b = 아래쪽 속력(m/s), c = 반발계수
func calculate(a: float, b: float, c: float):
    var v=Vector2(a,-b)
    var n=Vector2(0,1)
    return v-(1+c)*v.dot(n)*n`,24:`# a = 용수철 강도, b = 감쇠 계수, c = 경과 시간(초)
func calculate(a: float, b: float, c: float):
    var x=0.0
    var v=0.0
    for i in range(roundi(c*100)):
        v+=(a*(1-x)-b*v)*0.01
        x+=v*0.01
    return x`,25:`# a = 캐릭터 x(m), b = 캐릭터 y(m), c = 몸 회전(°)
func calculate(a: float, b: float, c: float):
    return Vector2(2,0).rotated(deg_to_rad(c))+Vector2(a,b)`,26:`# a = 가로 배율(배), b = 회전(°)
func calculate(a: float, b: float):
    var p=Vector2(2,1)
    return (p*Vector2(a,1)).rotated(deg_to_rad(b))`,27:`# a = 기수 올리기(°), b = 기체 길이(m)
func calculate(a: float, b: float):
    var nose=Vector3(cos(deg_to_rad(a)),sin(deg_to_rad(a)),0)*b
    return Vector3(nose.x,0,nose.z).length()/b`,28:`# a = 시작(°), b = 목표(°), c = 진행률(%)
func calculate(a: float, b: float, c: float):
    var axis=Vector3(0,0,1)
    var start=Quaternion(axis,deg_to_rad(a))
    var goal=Quaternion(axis,deg_to_rad(b))
    return start.slerp(goal,c/100.0)`,29:`# a = 카메라 x(m), b = 적 x(m), c = 깊이(m)
func calculate(a: float, b: float, c: float):
    return 100*(b-a)/c`,30:`# a = 제어점 x, b = 제어점 높이, c = 진행률(%)
func calculate(a: float, b: float, c: float):
    var t=c/100.0
    var mid=Vector2(a,b)
    return Vector2.ZERO.lerp(mid,t).lerp(mid.lerp(Vector2(10,0),t),t)`,31:`# a = 관찰 시각(초), b = 측정 간격(초)
func calculate(a: float, b: float):
    return ((a+b)*(a+b)-a*a)/b`,32:`# a = 나눈 구간 수(개), b = 가속도(m/s²)
func calculate(a: float, b: float):
    var h=4.0/a
    var distance=0.0
    for i in range(int(a)): distance+=b*i*h*h
    return distance`,33:`# a = 한 번의 드롭률(%), b = 시도 횟수(회)
func calculate(a: float, b: float):
    return 1-pow(1-a/100.0,b)`,34:`# a = 희귀 가중치, b = 전설 가중치, c = 추첨 위치(%)
func calculate(a: float, b: float, c: float):
    var roll=floori((70+a+b)*c/100)
    return "일반" if roll<70 else ("희귀" if roll<70+a else "전설")`,35:`# a = 성공률(%), b = 한 번 비용(골드), c = 가진 예산(골드)
func calculate(a: float, b: float, c: float):
    var p=a/100.0
    return [b/p,1-pow(1-p,floor(c/b))]`,36:`# a = 평균, b = 표준편차, c = 관찰할 공격력
func calculate(a: float, b: float, c: float):
    var z=(c-a)/b
    return [z,exp(-0.5*z*z)/(b*sqrt(2*PI))]`,37:`# a = 적 x(m), b = 적 y(m), c = 기울기
func calculate(a: float, b: float, c: float):
    var d = absf(b-c*a) / sqrt(1+c*c)
    return d <= 1.5`,38:`# a = 적 x(m), b = 적 y(m), c = 검 길이(m)
func calculate(a: float, b: float, c: float):
    var nearest = Vector2(clampf(a,0,c),0)
    return nearest.distance_to(Vector2(a,b))`,39:`# a = 도착 x(m), b = 도착 y(m), c = 벽 높이(m)
func calculate(a: float, b: float, c: float):
    var t = 4.0/a
    return t <= 1 and t*b <= c`,40:`# a = 적 x(m), b = 적 y(m), c = 합친 반경(m)
func calculate(a: float, b: float, c: float):
    var dx = a-clampf(a,0,6)
    return dx*dx+b*b <= c*c`,41:`# a = 클릭 x(m), b = 클릭 y(m)
func calculate(a: float, b: float):
    return minf(minf(a,b),6-a-b) >= 0`,42:`# a = 위치 x(m), b = 위치 y(m)
func calculate(a: float, b: float):
    if b<0 or b>6: return false
    var hits = int(a<0)+int(a<(6 if b<2 else 2))
    return hits%2==1`,43:`# a = 발 x(m), b = 발 y(m), c = 위 꼭짓점 높이(m)
func calculate(a: float, b: float, c: float):
    if a+b>6: return NAN
    return a+b*c/6.0`,44:`# a = 드론 x(m), b = 드론 y(m), c = 기울기
func calculate(a: float, b: float, c: float):
    var n = Vector3(-c,1,0).normalized()
    return n.dot(Vector3(a,b,0))`,45:`# a = 카메라 높이(m), b = 세로 방향
func calculate(a: float, b: float):
    if b>=0: return NAN
    return -a/b`,46:`# a = 교점 x(m), b = 교점 z(m), c = 발사 높이(m)
func calculate(a: float, b: float, c: float):
    var t = c
    return t>=0 and a>=0 and b>=0 and a+b<=6`,47:`# a = 화살 x(m), b = 화살 y(m), c = 회전(°)
func calculate(a: float, b: float, c: float):
    var q = Vector2(a,b).rotated(deg_to_rad(-c))
    return abs(q.x)<=3.000001 and abs(q.y)<=1.000001`,48:`# a = 가로 간격(m), b = 세로 간격(m), c = 두 번째 회전(°)
func calculate(a: float, b: float, c: float):
    for t in [0.0,90.0,c,c+90]:
        var u = deg_to_rad(t)
        var v = deg_to_rad(t-c)
        var r = 3*(abs(cos(u))+abs(cos(v)))+abs(sin(u))+abs(sin(v))
        if abs(a*cos(u)+b*sin(u))>r+0.00001: return false
    return true`,49:`# a = 발판(m/s), b = 걸음(m/s), c = 경과 시간(초)
func calculate(a: float, b: float, c: float):
    return (a+b)*c`,50:`# a = 가로 속도(m/s), b = 세로 속도(m/s), c = 경과 시간(초)
func calculate(a: float, b: float, c: float):
    return Vector2(1,2)+Vector2(a,b)*c`,51:`# a = 간격(m), b = 표적 속력(m/s), c = 탄속(m/s)
func calculate(a: float, b: float, c: float):
    if c<=b: return INF
    return a/sqrt(c*c-b*b)`,52:`# a = 저항 계수(1/s), b = 경과 시간(초)
func calculate(a: float, b: float):
    return 10*b if a==0 else 10*(1-exp(-a*b))/a`,53:`# a = 미는 힘(N), b = 정지 계수, c = 운동 계수
func calculate(a: float, b: float, c: float):
    var resistance = a if a<=100*b+0.0001 else 100*c
    return a-resistance`,54:`# a = 처음 각속도(°/s), b = 각가속도(°/s²), c = 경과 시간(초)
func calculate(a: float, b: float, c: float):
    return a*c+0.5*b*c*c`,55:`# a = 지레팔(m), b = 미는 힘(N), c = 각도(°)
func calculate(a: float, b: float, c: float):
    return a*b*sin(deg_to_rad(c))`,56:`# a = 추 하나의 질량(kg), b = 중심 거리(m), c = 토크(N·m)
func calculate(a: float, b: float, c: float):
    var inertia = 2*a*b*b
    return c/inertia`,57:`# a = 첫 공(m/s), b = 둘째 공(m/s), c = 반발계수
func calculate(a: float, b: float, c: float):
    var v=(a+b-c*(a-b))/2.0
    return Vector2(v,a+b-v)`,58:`# a = 초당 단계(회), b = 가속도(m/s²)
func calculate(a: float, b: float):
    var x=0.0
    var v=0.0
    for i in range(int(a)):
        x+=v/a
        v+=b/a
    return x`,59:`# a = 초당 단계(회), b = 가속도(m/s²)
func calculate(a: float, b: float):
    var x=0.0
    var v=0.0
    for i in range(int(a)):
        v+=b/a
        x+=v/a
    return x`,60:`# a = 줄 길이(m), b = 시간 간격(초), c = 경과 시간(초)
func calculate(a: float, b: float, c: float):
    var p=Vector2(a,0)
    var old=p
    for i in range(int(floor(c/b+0.00001))):
        var next=2*p-old+Vector2(0,-10)*b*b
        old=p
        p=next.normalized()*a
    return p`,61:`# a = 이전 잔여(ms), b = 프레임 시간(ms), c = 물리 간격(ms)
func calculate(a: float, b: float, c: float):
    var steps=floori((a+b)/c)
    return a+b-steps*c`,62:`# a = 속력(m/s), b = 단계 길이(초), c = 반지름(m)
func calculate(a: float, b: float, c: float):
    var impact=(5-c)/a
    return impact<=b+0.000001`,63:`# a = 반감기(초), b = 경과 시간(초)
func calculate(a: float, b: float):
    return 10.0*(1.0-pow(2.0,-b/a))`,64:`# a = 진행률(%), b = 문 너비(m)
func calculate(a: float, b: float):
    var t=a/100.0
    return b*t*t*(3-2*t)`,65:`# a = 진행률(%), b = 지수
func calculate(a: float, b: float):
    return 100*(1-pow(1-a/100.0,b))`,66:`# a = 첫 높이(m), b = 마지막 높이(m), c = 진행률(%)
func calculate(a: float, b: float, c: float):
    var t=c/100.0
    return 2+2*t*t*(3-2*t)+t*(1-t)*((1-t)*(4-a)/2-t*(b-2)/2)`,67:`# a = 출발 기울기, b = 도착 기울기, c = 진행률(%)
func calculate(a: float, b: float, c: float):
    var t=c/100.0
    return 2+2*t*t*(3-2*t)+t*(1-t)*((1-t)*a-t*b)`,68:`# a = 분할 수(개), b = 진행률(%)
func calculate(a: float, b: float):
    var points=[Vector2.ZERO]
    var total=0.0
    for i in range(1,int(a)+1):
        var t=i/a
        points.append(Vector2(8*t*t,6*t))
        total+=points[i-1].distance_to(points[i])
    var d=total*b/100.0
    for i in range(1,int(a)+1):
        var length=points[i-1].distance_to(points[i])
        if d<=length: return points[i-1].lerp(points[i],d/length)
        d-=length
    return points[-1]`,69:`# a = 어깨(°), b = 팔꿈치(°)
func calculate(a: float, b: float):
    return Vector2.from_angle(deg_to_rad(a))*3+Vector2.from_angle(deg_to_rad(a+b))*2`,70:`# a = 가로(m), b = 아래 거리(m)
func calculate(a: float, b: float):
    var p=Vector2(a,-b)
    return p.normalized()*clampf(p.length(),1,5)`,71:`# a = 손까지 거리(m), b = 굽힘 방향
func calculate(a: float, b: float):
    return rad_to_deg(acos(clampf((25-a*a)/24.0,-1,1)))`,72:`# a = 목표 x(m), b = 목표 y(m), c = 왕복 횟수(회)
func calculate(a: float, b: float, c: float):
    var p=[Vector2.ZERO,Vector2(2,0),Vector2(4,0),Vector2(6,0)]
    var target=Vector2(a,b)
    if target.length()>=6: return target.normalized()*6
    for k in range(int(c)):
        p[3]=target
        for i in [2,1,0]: p[i]=p[i+1]+2*(p[i]-p[i+1]).normalized()
        p[0]=Vector2.ZERO
        for i in [1,2,3]: p[i]=p[i-1]+2*(p[i]-p[i-1]).normalized()
    return p[3]`,73:`# a = 가로(칸), b = 세로(칸)
func calculate(a: float, b: float):
    return Vector3(sqrt(a*a+b*b),a+b,maxf(a,b))`,74:`# a = A 누적 비용, b = A 남은 추정, c = B 남은 추정
func calculate(a: float, b: float, c: float):
    return Vector2(a+b,2+c)`,75:`# a = 목표 x(칸), b = 목표 y(칸)
func calculate(a: float, b: float):
    return Vector2(a-1,b-1).normalized()`,76:`# a = 목표 x(m), b = 목표 y(m), c = 속력(m/s)
func calculate(a: float, b: float, c: float):
    var seek=Vector2(a,b).normalized()*c
    return -seek`,77:`# a = 남은 거리(m), b = 감속 반경(m), c = 최고 속력(m/s)
func calculate(a: float, b: float, c: float):
    return c*minf(1,a/b)`,78:`# a = 표적 속도(m/s), b = 예측 시간(초)
func calculate(a: float, b: float):
    var future=Vector2(4,a*b)
    return future.normalized()`,79:`# a = 속력(m/s), b = 예측 시간(초), c = 옆 간격(m)
func calculate(a: float, b: float, c: float):
    var dx=maxf(0,5-a*b)
    return dx*dx+c*c<=2.25`,80:`# a = 분리, b = 정렬, c = 응집
func calculate(a: float, b: float, c: float):
    return a*Vector2.LEFT+b*Vector2(0,1)+c*Vector2(1,0.5)`,81:`# a = 표면 사이 간격(m), b = 각자 속력(m/s), c = 예측 시간(초)
func calculate(a: float, b: float, c: float):
    return minf(b,a/(2*c))`,82:`# a = 체력(%), b = 적 거리(m)
func calculate(a: float, b: float):
    return minf(clampf(1-a/60.0,0,1),clampf(1-b/10.0,0,1))`,83:`# a = 입력 x, b = 이동량, c = w
func calculate(a: float, b: float, c: float):
    var m=Projection(Transform3D(Basis.IDENTITY,Vector3(b,0,0)))
    return (m*Vector4(a,0,0,c)).x`,84:`# a = 로컬 x, b = 모델 이동, c = 카메라 x
func calculate(a: float, b: float, c: float):
    var world=a+b
    var view=world-c
    return view/4.0`,85:`# a = 반높이(m), b = 물체 높이(m), c = 깊이(m)
func calculate(a: float, b: float, c: float):
    return 720.0*b/(2*a)`,86:`# a = 세로 시야각(°), b = 깊이(m), c = 종횡비
func calculate(a: float, b: float, c: float):
    return 2*b*tan(deg_to_rad(a)/2)*c`,87:`# a = 가로(m), b = 깊이(m), c = 반지름(m)
func calculate(a: float, b: float, c: float):
    var d=minf(minf(b-1,8-b),(b-absf(a))/sqrt(2.0))
    return d>=-c`,88:`# a = 가로 배율(배), b = 세로 배율(배)
func calculate(a: float, b: float):
    return Vector2(-1/a,1/b).normalized()`,89:`# a = 입사각(°), b = 광원 세기
func calculate(a: float, b: float):
    return b*maxf(0,cos(deg_to_rad(a)))`,90:`# a = 입사각(°), b = 입사 굴절률, c = 통과 굴절률
func calculate(a: float, b: float, c: float):
    var k=b/c*sin(deg_to_rad(a))
    return NAN if k>1 else rad_to_deg(asin(k))`,91:`# a = U, b = V
func calculate(a: float, b: float):
    return Vector2i(mini(7,floori(a*8)),mini(7,floori(b*8)))`,92:`# a = 회색 A, b = 회색 B, c = 감마
func calculate(a: float, b: float, c: float):
    return pow((pow(a,c)+pow(b,c))*0.5,1.0/c)`,93:`# a = 시드, b = 뽑는 순번(회)
func calculate(a: float, b: float):
    var x=int(a)
    for i in range(int(b)): x=(21*x+1)%100
    return x`,94:`# a = 균등 표본, b = 각도(°), c = 반지름(m)
func calculate(a: float, b: float, c: float):
    return Vector2.from_angle(deg_to_rad(b))*c*sqrt(a)`,95:`# a = 왼쪽 기울기, b = 오른쪽 기울기, c = 구간 위치
func calculate(a: float, b: float, c: float):
    var t=c*c*c*(c*(6*c-15)+10)
    return lerpf(a*c,b*(c-1),t)`,96:`# a = 층수(개), b = 감쇠율, c = 위치
func calculate(a: float, b: float, c: float):
    var total=0.0
    var amp=1.0
    for i in range(int(a)):
        var k=floori(c)
        var t=c-k
        var w=t*t*t*(t*(6*t-15)+10)
        total+=amp*(1 if k%2==0 else -1)*lerpf(t,1-t,w)
        amp*=b
        c*=2
    return total`,97:`# a = 선택 x(칸), b = 선택 y(칸), c = C의 x(칸)
func calculate(a: float, b: float, c: float):
    var p=Vector2(a,b)
    var sites=[Vector2(1,1),Vector2(7,1),Vector2(c,7)]
    var best=0
    for i in [1,2]:
        if p.distance_squared_to(sites[i])<p.distance_squared_to(sites[best]): best=i
    return best`,98:`# a = 성공률(%), b = 원하는 성공(회)
func calculate(a: float, b: float):
    var p=a/100.0
    return [1,5,10,10,5,1][int(b)]*pow(p,b)*pow(1-p,5-b)`,99:`# a = 성공률(%), b = 첫 성공 시도(회)
func calculate(a: float, b: float):
    var p=a/100.0
    return pow(1-p,b-1)*p`,100:`# a = 치명타(%), b = 전투 수(회), c = 시드
func calculate(a: float, b: float, c: float):
    var rng=RandomNumberGenerator.new()
    rng.seed=int(c)
    var wins=0
    for i in range(int(b)):
        var crit=0
        for j in range(3):
            if rng.randf()<a/100.0: crit+=1
        if crit>=2: wins+=1
    return wins/b`,101:`# a = 회당 성공률(%), b = 시도(회)
func calculate(a: float, b: float):
    var p=a/100.0
    var x=1.0
    var y=0.0
    var z=0.0
    for i in range(int(b)):
        var old=x
        x=(x+y)*(1-p)
        z+=y*p
        y=old*p
    return z`,102:`# a = 가격(골드), b = 탄력성, c = 원가(골드)
func calculate(a: float, b: float, c: float):
    var q=100*pow(a/100.0,-b)
    return (a-c)*q`,103:`# a = 첫 정수, b = 둘째 정수
func calculate(a: float, b: float):
    var x=a/10.0+b/10.0
    return x-(a+b)/10.0`,104:`# a = 기준값, b = 추가 차이, c = 상대 허용(%)
func calculate(a: float, b: float, c: float):
    var tolerance=maxf(0.01,c*(a+b)/100.0)
    return b<=tolerance`,105:`# a = 틱 수(회), b = 주파수(Hz)
func calculate(a: float, b: float):
    var buf=PackedFloat32Array([0.0,1.0/b])
    for i in range(int(a)): buf[0]=buf[0]+buf[1]
    return (buf[0]-a/b)*1000.0`,106:`# a = 거리 지수, b = 원하는 이동(m)
func calculate(a: float, b: float):
    var origin=pow(2.0,a)
    var world=origin+b
    return PackedFloat32Array([world-origin])[0]`,107:`# a = 틱당 이동(mm), b = 소수 자릿수, c = 틱 수(회)
func calculate(a: float, b: float, c: float):
    var s=int(pow(10,b))
    var step=floori((a*s+500)/1000.0)
    return step*int(c)/float(s)`,108:`# a = 감쇠 강도(1/s), b = 단계 길이(초), c = 단계 수(회)
func calculate(a: float, b: float, c: float):
    var v=1.0
    for i in range(int(c)): v-=a*v*b
    return v`},Ot=[["√","루트 · 제곱근","제곱했을 때 안의 값이 되는 0 이상의 수예요. √25 = 5예요.",1],["x²","엑스의 제곱","x를 두 번 곱해요. 거리 제곱의 단위는 m²예요.",1],["≈","거의 같다","반올림이나 근사 계산을 표시해요. √2 ≈ 1.41이에요.",1],["≤","작거나 같다","사거리와 정확히 같은 경우도 포함해요. ≥는 크거나 같다는 뜻이에요.",1],["%","퍼센트","100으로 나눈 비율이에요. 20%는 0.2예요. 코드에서 %는 나머지 연산일 수도 있어요.",2],["^","거듭제곱","수식에서 a^n은 a를 n번 곱해요. C#과 GDScript의 ^는 비트 연산이라서 거듭제곱 함수를 써요.",4],["log","로그","밑을 몇 제곱하면 주어진 수가 되는지 거꾸로 물어요.",4],["±","플러스마이너스","더하는 경우와 빼는 경우를 함께 표기해요. 착지 시각은 물리적으로 가능한 근을 골라요.",5],["|x|","절댓값","0에서 떨어진 거리예요. |−3|은 3이에요.",6],["‖v‖","벡터의 크기","화살표 길이예요. (3,4)의 길이는 5예요.",8],["θ","세타","각도를 표시해요. 코드에서 도와 라디안을 구별하세요.",9],["π","파이 · 원주율","원둘레를 지름으로 나눈 값이에요. π 라디안은 180°예요.",9],["sin · cos","사인 · 코사인","단위원에서 위쪽 성분과 오른쪽 성분이에요. cos 0°는 1이에요.",9],["tan","탄젠트","사인을 코사인으로 나눈 값이에요. 분모가 0인 방향에서는 정의되지 않아요.",10],["a·b","내적 · 닷","두 벡터의 같은 축 성분을 곱한 뒤 합해요. 결과는 숫자예요.",11],["a×b","외적 · 크로스","3D 벡터 두 개에 수직인 벡터를 구해요. 숫자 사이의 ×는 일반 곱셈이에요.",12],["Δ","델타","나중 값에서 처음 값을 뺀 변화량이에요. Δt는 흐른 시간이에요.",15],["m/s²","미터 매 초 제곱","1초 동안 속도가 몇 m/s씩 바뀌는지 나타내는 가속도 단위예요.",16],["v₀","초기 속도","아래 작은 0은 시작 시점을 뜻해요. v₁과 v₂는 서로 다른 시각이나 물체를 나타낼 수 있어요.",16],["g","중력 가속도 크기","실습에선 계산에 편하도록 10 m/s² 등을 사용해요. 방향 부호는 좌표축에 따라 정해요.",17],["N","뉴턴 · 수직항력","단위 N은 kg·m/s²예요. 마찰 공식에서 변수 N은 바닥이 물체를 밀어내는 힘이에요.",19],["μ","뮤","마찰에서는 계수, 통계에서는 평균을 나타내요. 단위와 문맥을 확인해요.",19],["v′","브이 프라임","충돌 뒤 또는 갱신 뒤 속도를 표시해요. 미분에서는 도함수를 뜻하기도 해요.",23],["R⁻¹","알의 역행렬","회전 R을 되돌리는 변환이에요. 30° 회전을 취소하려면 −30° 회전해요.",25],["dx/dt","시간에 대한 위치의 미분","시간 간격을 0으로 보낼 때의 변화율이에요. 위치 그래프의 순간 기울기예요.",31],["Σ","시그마 · 합","항들을 차례로 더해요. 구간별 속도와 시간을 곱한 값을 더하면 이동량을 근사해요.",32],["∫","인테그랄 · 적분","작은 변화량을 이어 합쳐요. 속도 그래프에서 부호를 고려한 넓이가 변위예요.",32],["P(A)","사건 A의 확률","0에서 1 사이예요. 확률 0.25를 백분율로 표현하면 25%예요.",33],["E","기댓값","결과에 해당 확률을 곱해 모두 더한 평균이에요. 한 번의 결과를 보장하지 않아요.",35],["σ","소문자 시그마","평균 주변으로 얼마나 퍼졌는지 나타내는 표준편차예요.",36],["clamp","클램프 · 범위 제한","최솟값보다 작으면 최솟값, 최댓값보다 크면 최댓값으로 맞춰요.",38],["α β γ","알파 · 베타 · 감마","삼각형 안의 점을 만드는 세 꼭짓점의 몫이에요. 다른 강의에서는 각가속도나 감마 지수로도 써요.",43],["e","자연상수 · 반발계수","지수함수의 e는 약 2.718이에요. 충돌식의 e는 튀어 오르는 비율이에요.",52],["ω","오메가","단위 시간당 변한 각도예요. 라디안 기준 한 바퀴는 2π예요.",54],["τ","타우","문을 돌리는 효과인 토크예요. 단위는 N·m예요.",55],["I","아이 · 관성 모멘트","회전 속도를 바꾸기 어려운 정도예요. 조명 계산에서는 밝기를 뜻하기도 해요.",56],["⌊x⌋","바닥 함수 · floor","x 이하의 가장 큰 정수예요. ⌊−1.2⌋는 −2예요.",61],["∇","나블라 · 기울기","값이 가장 빨리 커지는 방향과 크기를 나타내요. 음수를 붙이면 내리막 방향이에요.",75],["Mᵀ","엠의 전치행렬","행과 열을 맞바꿔요. 법선 변환에서 역행렬과 함께 사용해요.",88],["argmin","아그민 · 최솟값을 주는 입력","최소 거리 자체가 아니라 그 거리를 만드는 거점 번호를 찾아요.",97],["C(n,k)","엔 개 중 케이 개의 조합","순서 없이 선택하는 방법의 개수예요. C(5,2)는 10이에요.",98],["ε","엡실론","수치 비교에서는 작은 허용량, 수요 모형에서는 가격 탄력성의 크기로 써요.",104]],A=t=>String(+t.toFixed(3)),W=Math.PI/180,Ut=[{name:"공중 몬스터에게 닿는 화살",refs:[1,2,6],goal:"동쪽 3 m, 북쪽 4 m에 있는 적을 지상 사거리 안에 두되, 공중에서는 빗나가게 하세요. 기본 사거리 4 m에 버프가 적용돼요.",controls:[["고도","m",0,8,0],["사거리 증가","%",0,100,0,5]],run:(t,n)=>{const a=4*(1+n/100),e=Math.hypot(5,t);return["지도 거리",a>=5?"5 m · 명중":"5 m · 실패","공간 거리",A(e)+" m · "+(a>=e?"명중":"실패"),a>=5&&a<e]},comparison:"지상의 반경 검사와 공중 구의 거리 검사를 같은 대상에 적용해요. 사거리 버프는 두 검사에 똑같이 들어가요.",solution:"버프를 25%로 맞추면 사거리는 5 m예요. 고도를 4 m로 올리면 지도 거리 5 m, 공간 거리 약 6.4 m라서 결과가 달라져요.",quiz:["사거리 5 m, 고도 0, 가로 3 m와 세로 4 m이면 어느 판정이 명중할까요?",["지도만","둘 다","둘 다 실패"],1,"고도 0에서는 두 거리 모두 5 m예요. 경계도 사거리에 포함해요."]},{name:"대각선 돌진 보정",refs:[7,8,11],goal:"오른쪽 위로 1초 돌진해요. 체력 소모 없이 이동할 수 있는 한도가 5 m일 때 원래 입력은 초과하고 보정한 이동은 5 m가 되게 하세요.",controls:[["가로 입력","",0,1,1,.25],["세로 입력","",0,1,0,.25],["최고 속력","m/s",1,8,4]],run:(t,n,a)=>{const e=Math.hypot(t,n),o=e*a,s=Math.min(1,e)*a;return["입력 그대로",A(o)+" m","길이 1로 제한",A(s)+" m",o>5&&s===5]},comparison:"입력에 속력을 바로 곱하는 방식과 길이가 1을 넘을 때만 정규화하는 방식을 비교해요. 작은 스틱 입력도 시험해요.",solution:"입력 (1, 1)에 최고 속력 5를 곱하면 약 7.07 m예요. 길이 제한을 먼저 하면 5 m로 줄어요.",quiz:["스틱을 (0.3, 0.4)만큼 밀었고 최고 속력이 6이라면 길이 제한 후 속력은?",["3 m/s","6 m/s","4.2 m/s"],0,"길이는 0.5예요. 1보다 작을 때는 그대로 두므로 6의 절반만 이동해요."]},{name:"낮은 천장 아래 점프",refs:[16,17,18,32],goal:"지면에서 위로 뛰어 1.5 m 턱을 넘고 2 m 천장에는 닿지 않게 하세요. 0.1초 간격으로 계산한 근사 높이도 같은 범위여야 해요.",controls:[["발사 속력","m/s",3,14,6,.5],["중력 크기","m/s²",8,24,10,2]],run:(t,n)=>{const a=t*t/(2*n);let e=0,o=0;for(let s=t;s>0;)s-=n*.1,e+=s*.1,o=Math.max(o,e);return["연속 운동 공식",A(a)+" m","속도를 먼저 갱신",A(o)+" m",Math.min(a,o)>1.5&&Math.max(a,o)<2]},comparison:"연속 운동의 최고점과 속도를 먼저 갱신한 프레임별 최고점을 비교해요. 0.1초 간격에서 생기는 오차가 통과 여부까지 바꿔요.",solution:"속력 5.5와 중력 8을 써 보세요. 공식은 5.5² ÷ 16 ≈ 1.89 m, 근삿값은 1.62 m라서 둘 다 통과해요.",quiz:["같은 속력으로 위로 뛰는데 중력만 두 배라면 최고 높이는?",["두 배","그대로","절반"],2,"높이는 v²/(2g)예요. 분모가 두 배가 돼요."]},{name:"포탑의 로컬 총구 배치",refs:[25,26,28],goal:"본체는 (2,1)에 있고 총구는 오른쪽 2 m에 있어요. 가로 배율을 두 배로 늘리고 회전해 총구를 (2,5)에 놓으세요.",controls:[["회전","°",0,360,0,15],["가로 배율","배",1,3,1,.5]],run:(t,n)=>{const a=Math.cos(t*W),e=Math.sin(t*W);return["확대 → 회전","("+A(2+2*n*a)+", "+A(1+2*n*e)+")","회전 → 확대","("+A(2+2*n*a)+", "+A(1+2*e)+")",Math.abs(a)<1e-6&&Math.abs(2*n*e-4)<1e-6&&n===2]},comparison:"로컬 축을 먼저 늘린 뒤 회전한 결과와 월드 가로축을 늘린 결과를 비교해요. 이동은 두 경우 모두 마지막이에요.",solution:"90°에 배율 2이면 로컬에서 길이 4가 된 뒤 위로 회전해요. 회전을 먼저 하면 이미 가로 성분이 0이어서 끝점은 (2,3)에 머물러요.",quiz:["로컬 길이 2를 3배 늘린 다음 180° 돌리고 (2,1)을 더하면?",["(−4,1)","(8,1)","(−6,0)"],0,"왼쪽으로 6만큼 이동한 벡터에 부모 위치를 더해요."]},{name:"보상 상자 예산 잡기",refs:[33,34,35],goal:"상자 하나는 10골드예요. 100골드 안에서 한 개 이상 얻을 확률은 80% 이상이고 평균 획득 수는 2개 이하가 되게 하세요.",controls:[["드롭률","%",5,50,10,5],["개봉 수","회",1,15,5]],run:(t,n)=>{const a=1-(1-t/100)**n,e=n*t/100;return["한 개 이상",A(a*100)+"%","평균 개수",A(e)+"개 · "+10*n+"골드",n<=10&&a>=.8&&e<=2]},comparison:"모두 실패할 확률을 1에서 뺀 값과 매 시도의 평균 보상 합을 비교해요. 평균 개수가 1이어도 획득을 보장하지 않아요.",solution:"20%로 8번 열면 평균 1.6개, 한 개 이상 얻을 확률은 1−0.8⁸ ≈ 83.22%예요. 비용은 80골드예요.",quiz:["드롭률 50% 상자 두 개를 열어 평균 1개를 얻는다면 하나도 못 얻을 확률은?",["0%","25%","50%"],1,"두 번 모두 실패할 확률 0.5 × 0.5는 25%예요."]},{name:"칼끝의 잘못된 피격 판정 찾기",refs:[37,38,40],goal:"길이 4 m인 검은 원점에서 오른쪽으로 뻗어요. 반지름 1 m인 적이 무한 직선에 닿지만 검에는 닿지 않는 위치를 만드세요.",controls:[["적 x","m",0,7,3,.5],["적 y","m",0,3,.5,.5]],run:(t,n)=>{const a=Math.hypot(Math.max(t-4,0),n);return["무한 직선",A(n)+" m · "+(n<=1?"명중":"실패"),"검 선분",A(a)+" m · "+(a<=1?"명중":"실패"),n<=1&&a>1]},comparison:"무한 직선의 수선 거리와 가장 가까운 검 위의 점까지의 거리를 계산해요. 선분의 끝 바깥에서 차이가 생겨요.",solution:"(6, 0.5)에서 직선 거리는 0.5 m지만 검끝까지는 √4.25 ≈ 2.06 m예요.",quiz:["적이 (5,0)이고 반경이 1이면 실제 검에 닿나요?",["경계에 닿음","완전히 관통","닿지 않음"],0,"가장 가까운 점은 (4,0)이므로 중심 거리 1이 반경과 같아요."]},{name:"움직이는 적을 맞히는 자동 포탑",refs:[5,40,50,51,62],goal:"오른쪽 8 m에서 적이 위로 달려요. 현재 위치를 쏘면 1 m 이상 빗나가고 예측 사격으로 2초 안에 맞히는 설정을 찾으세요.",controls:[["적 속력","m/s",1,8,5],["탄속","m/s",2,12,4]],run:(t,n)=>{const a=8*t/n,e=n>t?8/Math.sqrt(n*n-t*t):1/0;return["현재 위치 사격","x=8일 때 오차 "+A(a)+" m","예측 사격",isFinite(e)?A(e)+"초 · 목표 (8, "+A(e*t)+")":"요격 불가",a>=1&&e<=2]},comparison:"같은 적의 현재 위치와 미래 위치를 각각 겨냥해요. 탄환은 등속으로 직진하고 표적은 방향을 바꾸지 않아요.",solution:"적 3 m/s, 탄속 5 m/s에서 현재 위치를 쏘면 오차는 4.8 m예요. (8,6)을 향해 쏘면 10 m를 2초 동안 날아가 만나요.",quiz:["위 조건에서 프레임 사이로 총알이 표적을 지나치면 어떤 검사가 필요할까요?",["시야각만 검사","최종 좌표만 비교","상대 이동 구간의 충돌 검사"],2,"탄환과 적의 상대 운동으로 바꾼 뒤 움직인 선분이 합친 충돌 반경에 닿는지 확인해요."]},{name:"열쇠를 집는 로봇 팔",refs:[69,70,71],goal:"위팔 3, 아래팔 2인 로봇 손을 (3,2)에 놓으세요. 관절 각도로 구한 손 위치와 역으로 계산한 굽힘 크기를 비교해요.",controls:[["어깨","°",-90,90,30,15],["팔꿈치 상대각","°",-180,180,0,15]],run:(t,n)=>{const a=3*Math.cos(t*W)+2*Math.cos((t+n)*W),e=3*Math.sin(t*W)+2*Math.sin((t+n)*W),o=Math.acos(Math.min(1,Math.max(-1,(a*a+e*e-13)/12)))/W;return["FK 손 좌표","("+A(a)+", "+A(e)+")","거리에서 역산",A(o)+"° 굽힘",Math.hypot(a-3,e-2)<.001]},comparison:"두 각도에서 얻은 손 좌표를 이용해 코사인 법칙으로 굽힘 크기를 복원해요. 같은 거리로는 굽힐 쪽을 구분할 수 없어요.",solution:"어깨 0°, 팔꿈치 90°이면 오른쪽 3, 위쪽 2예요. 팔꿈치 −90°도 거리와 굽힘 크기는 같지만 아래쪽을 집어요.",quiz:["두 관절을 쭉 펴면 손까지 최대 거리는?",["1","5","6"],1,"두 뼈가 같은 방향일 때 길이가 더해져요."]},{name:"목표 앞에서 두 NPC 멈추기",refs:[49,77,81],goal:"두 NPC의 표면 간격은 6 m예요. 2초 앞을 보고 서로 같은 속력으로 접근하되, 단순 도착 조향은 접촉 시각을 넘기고 보정한 쪽은 넘기지 않게 하세요.",controls:[["최고 속력","m/s",1,5,1,.5],["감속 반경","m",1,10,6]],run:(t,n)=>{const a=t*Math.min(1,3/n),e=Math.min(a,1.5);return["도착 조향만",A(4*a)+" m 접근","상호 회피 제한",A(4*e)+" m 접근",4*a>6&&4*e<=6]},comparison:"두 NPC가 정한 속력을 2초간 유지한다고 보고 총 접근 거리를 비교해요. 제한 속력은 두 사람이 같은 책임을 나눠 가진 값이에요.",solution:"최고 속력 3, 감속 반경 3에서 도착 조향만 쓰면 12 m를 좁혀요. 각자 1.5 m/s로 제한하면 6 m만 좁혀요.",quiz:["현재 간격 6 m에서 3초간 접근하려면 각자의 동일 속력 상한은?",["1 m/s","2 m/s","3 m/s"],0,"총 접근 속력 상한은 6 ÷ 3 = 2예요. 두 명이 반씩 가져가요."]},{name:"화면 가장자리에 걸친 적 그리기",refs:[29,86,87],goal:"반지름 1 m 적의 중심은 화면 오른쪽 밖이지만 몸 일부는 보이게 하세요. 가로 시야각은 90°예요.",controls:[["가로 위치","m",0,10,2,.5],["깊이","m",2,8,4]],run:(t,n)=>{const a=(n-t)/Math.SQRT2;return["중심 검사",t<=n?"안":"밖","구와 평면 검사",a>=-1?"그리기 후보":"제외",t>n&&a>=-1]},comparison:"중심 투영 비율 x/d와 절두체 옆면의 부호 거리를 비교해요. 가까운 면과 먼 면은 충분히 떨어져 있어요.",solution:"가로 5 m, 깊이 4 m라면 화면 기준 1.25예요. 중심은 밖이지만 부호 거리는 약 −0.71 m라서 구 일부는 안에 있어요.",quiz:["중심이 경계 밖으로 법선 방향 2 m, 반경 1 m라면?",["부분 노출","전체 제외","중심만 노출"],1,"반경보다 더 멀리 나갔으므로 전체가 바깥이에요."]},{name:"편의점 음료 가격 실험",refs:[4,35,102],goal:"기준 가격 100골드, 기준 판매량 100개, 원가 60골드예요. 가격을 올려 매출은 줄어도 하루 판매 이익은 4,000골드보다 높게 만드세요.",controls:[["판매가","골드",100,200,100,5],["탄력성","",.5,3,1.5,.25]],run:(t,n)=>{const a=100*(t/100)**-n,e=t*a,o=(t-60)*a;return["매출",A(e)+" G","판매 이익",A(o)+" G",e<9999.999&&o>4000.001]},comparison:"수요를 같은 식으로 추정하고 매출 기준과 판매 이익 기준을 비교해요. 재고와 고정비는 제외해요.",solution:"가격 150, 탄력성 1.5이면 수요 약 54.43개예요. 매출 약 8,165골드, 이익 약 4,899골드예요.",quiz:["판매가 140, 원가 60, 하루 50개를 팔면 판매 이익은?",["7,000","3,000","4,000"],2,"매출 7,000에서 판매 원가 3,000을 빼요."]},{name:"브레이크 수치 폭주 막기",refs:[52,61,104,108],goal:"처음 속력은 10 m/s예요. 0.2초 뒤 오일러 결과가 음수가 되지 않고 정확한 감쇠 결과와 차이가 0.1 m/s 이내가 되게 하세요.",controls:[["감쇠 강도","1/s",2,15,12],["세분 횟수","회",1,40,1]],run:(t,n)=>{const a=1-t*.2/n,e=10*a**n,o=10*Math.exp(-t*.2);return["오일러 "+n+"단계",A(e)+" m/s","정확한 지수 감쇠",A(o)+" m/s",a>=0&&Math.abs(e-o)<=.1]},comparison:"같은 실시간 동안 단계 수만 늘려요. 한 단계에서 방향이 뒤집히면 마지막 숫자가 양수여도 실패로 봐요.",solution:"강도 12에서 40단계로 나누면 매 단계 배율은 0.94예요. 10 × 0.94⁴⁰ ≈ 0.842와 정확한 0.907의 차이는 약 0.065예요.",quiz:["배율 −1.2라면 시간이 흐를수록 어떻게 되나요?",["방향이 바뀌며 커짐","항상 0","방향 유지하며 감소"],0,"음수라서 부호가 바뀌고 절댓값이 1을 넘어 매번 크기가 20% 늘어요."]}],Z="var(--mint)",d="var(--coral)",g="var(--accent)",P=Math.PI/180,i=t=>String(+t.toFixed(2)),c=(t,n)=>[t,n],q=(t,n)=>c(t*Math.cos(n*P),t*Math.sin(n*P)),C=t=>"("+t.map(i).join(", ")+")",b=(t,n=Z,a=!1,e=!1)=>({points:t,color:n,dash:a,arrow:e}),f=(t,n=Z)=>b([t],n),y=(t,n,a=Z)=>b([t,n],a,!1,!0),p=c(0,0),N=(t,n,a=Z,e=!1)=>b(Array.from({length:101},(o,s)=>n(t*s/100)),a,e),k=(t,n,a,e=!1)=>({kind:"plot",bounds:t,axes:n,lines:a,equal:e}),S=(t,n,a="가로 x · 세로 y")=>k([-t,t,-t,t],a,n,!0),_=(t,n,...a)=>({kind:"bars",rows:a,max:n,unit:t}),m=(t,n,a,e)=>({value:t,formula:n,caption:a,drawing:e}),at=(t,n,a)=>Math.min(a,Math.max(n,t)),Y=(t,n)=>c(t[0]+n[0],t[1]+n[1]);function G(t,n,a){const e=a/(Math.hypot(t,n)||1);return c(t*e,n*e)}const U=(t,n,a,e=d)=>N(360,o=>Y(c(t,n),q(a,o)),e),et=(t,n)=>k([-2,8,-2,8],"바닥 좌표 (m)",[b([p,c(6,0),c(0,6),p]),f(c(t,n),d)],!0);function Vt([t,n],a){const e=Math.cos(a*P),o=Math.sin(a*P);return c(t*e-n*o,t*o+n*e)}const ot=(t,n,a,e=Z)=>b([c(-3,-1),c(3,-1),c(3,1),c(-3,1),c(-3,-1)].map(o=>Y(c(t,n),Vt(o,a))),e),ht=t=>3*Math.abs(Math.cos(t*P))+Math.abs(Math.sin(t*P));function ct(t,n){const a=Math.max(5,Math.abs(t)+1,Math.abs(n)+1);return k([-a,a,0,3],"가로 성분 · 아래 주황 / 위 민트",[y(c(0,1),c(t,1),d),f(c(t,1),d),y(c(0,2),c(n,2)),f(c(n,2))])}function xt(t,n,a){const e=l=>Array.from({length:t+1},(u,h)=>c(h/t,n*h*(h+l)/(2*t*t))),o=e(-1),s=e(1);return m(i((a?s:o)[t][1])+" m","명시적 "+i(o[t][1])+" / 반암시적 "+i(s[t][1])+" m","보라가 실제 낙하 거리, 주황 점선이 명시적, 민트가 반암시적 계산이에요.",k([0,1,0,n],"시간(초) · 낙하 거리(m)",[b(o,d,!0),b(s),N(1,l=>c(l,n*l*l/2),g)]))}const Zt=(t,n,a,e)=>m(i(n*a(t))+" m",e+" "+i(a(t)*100)+"%","주황은 일정 속력, 민트는 양쪽에서 느려지는 이동이에요.",k([0,1,0,n],"진행률 · 이동(m)",[b([p,c(1,n)],d,!0),N(1,o=>c(o,n*a(o))),f(c(t,n*a(t)))])),pt=(t,n,a)=>2+2*t*t*(3-2*t)+t*(1-t)*((1-t)*n-t*a);function Qt(t,n){const a=x=>c(8*x*x,6*x),e=Array.from({length:t+1},(x,w)=>a(w/t)),o=[0];for(let x=1;x<=t;x++)o.push(o[x-1]+Math.hypot(e[x][0]-e[x-1][0],e[x][1]-e[x-1][1]));const s=o[t]*n,l=Math.max(1,o.findIndex(x=>x>=s)),u=(s-o[l-1])/(o[l]-o[l-1]),h=c(e[l-1][0]*(1-u)+e[l][0]*u,e[l-1][1]*(1-u)+e[l][1]*u);return m(C(h),"경로 길이 약 "+i(o[t]),"민트는 거리 기준, 주황은 원래 진행률 기준이에요. 점선은 표본을 이은 선이에요.",k([-1,9,-1,7],"가로 · 세로",[N(1,a),b(e,g,!0),f(a(n),d),f(h)],!0))}function Wt(t,n){const a=Math.hypot(t,n),e=at(a,1,5),o=G(t,n,e),s=(e*e+5)/(2*e),l=Y(G(t,n,s),G(-n,t,Math.sqrt(Math.max(0,9-s*s))));return m(a<=5?"닿아요":"범위 밖","목표 거리 "+i(a)+" m","보라 점은 원하는 위치예요. 민트 선이 다리, 주황 점이 발이에요.",k([-7,7,-7,5],"가로 · 세로 (m)",[b([p,l,o]),f(l),f(c(t,n),g),f(o,d)],!0))}function Kt(t,n,a){const e=[p,c(2,0),c(4,0),c(6,0)],o=c(t,n),s=(l,u)=>Y(l,G(u[0]-l[0],u[1]-l[1],2));if(Math.hypot(t,n)>=6)for(let l=1;l<=3;l++)e[l]=G(t,n,2*l);else for(let l=0;l<a;l++){e[3]=o;for(let u=2;u>=0;u--)e[u]=s(e[u+1],e[u]);e[0]=p;for(let u=1;u<=3;u++)e[u]=s(e[u-1],e[u])}return m("오차 "+i(Math.hypot(t-e[3][0],n-e[3][1]))+" m","끝점 "+C(e[3]),"보라 점선은 최대 길이, 주황은 목표예요.",k([-7,7,-7,7],"가로 · 세로 (m)",[N(360,l=>q(6,l),g,!0),b(e),...e.map(l=>f(l)),f(o,d)],!0))}function Xt(t,n){const a=[];for(let e=0;e<=6;e++)for(let o=0;o<=6;o++){const s=c(e,o);(e!==t||o!==n)&&a.push(y(s,Y(s,G(t-e,n-o,.66)),e===1&&o===1?g:Z))}return m(C(G(t-1,n-1,1)),"(1,1)에서의 단위 방향","주황 점이 목적지예요. (1,1)의 방향은 보라색으로 강조해요.",k([-1,7,-1,7],"가로 · 세로 (칸)",[...a,f(c(t,n),d)],!0))}const st=t=>t*t*t*(t*(6*t-15)+10),Ct=(t,n,a)=>n*t*(1-st(t))+a*(t-1)*st(t);function Yt(t,n,a){const e=s=>{const l=Math.floor(s),u=l%2?-1:1;return Ct(s-l,u,-u)};function o(s){let l=0;for(let u=0;u<t;u++)l+=n**u*e(s*2**u);return l}return m(i(o(a)),"가장 작은 진폭 "+i(n**(t-1)),"주황 점선이 첫 층, 민트가 층을 합친 결과예요.",k([0,3,-1.8,1.8],"위치 · 높이",[N(3,s=>c(s,e(s)),d,!0),b(Array.from({length:481},(s,l)=>c(l/160,o(l/160)))),f(c(a,o(a)),g)]))}function Jt(t,n){const a=Math.min(7,Math.floor(8*t)),e=Math.min(7,Math.floor(8*n)),o=[];for(let s=0;s<=8;s++)o.push(b([c(0,s),c(8,s)],"var(--line)"),b([c(s,0),c(s,8)],"var(--line)"));return m(C(c(a,e)),"격자 좌표 "+C(c(t*8,n*8)),"주황이 입력 위치, 민트 테두리가 선택한 칸이에요.",k([0,8,0,8],"가로 · 세로 (칸)",[...o,b([c(a,e),c(a+1,e),c(a+1,e+1),c(a,e+1),c(a,e)]),f(c(8*t,8*n),d)],!0))}function tn(t,n,a){const e=[c(1,1),c(7,1),c(a,7)],o=[Z,d,g],s=[],l=(x,w)=>e.map(([V,R])=>(V-x)**2+(R-w)**2),u=x=>x.indexOf(Math.min(...x));for(let x=0;x<=8;x++)for(let w=0;w<=8;w++)s.push(f(c(x,w),o[u(l(x,w))]));const h=l(t,n);return m("거점 "+"ABC"[u(h)],"거리 제곱 "+h.join(" / "),"A는 민트, B는 주황, C는 보라예요. 선택점은 흰 고리로 표시해요.",k([-1,9,-1,9],"가로 · 세로 (칸)",[...s,...e.map(([x,w],V)=>U(x,w,.32,o[V])),U(t,n,.45,"var(--text)")],!0))}function nn(t,n,a){const e=t/100;let o=a,s=0;function l(){return o=(1664525*o+1013904223)%4294967296,o/4294967296}for(let u=0;u<n;u++){let h=0;for(let x=0;x<3;x++)l()<e&&h++;h>=2&&s++}return m(i(100*s/n)+"% 승리",s+"승 "+(n-s)+"패","주황 이론값은 2회 성공과 3회 성공 확률의 합이에요.",_("%",100,["모의 전투",100*s/n],["이론",100*(3*e*e-2*e**3)]))}const an={37:{intro:"원점을 지나는 레이저의 기울기를 바꿔요. 적과 레이저가 가장 가까워지는 곳은 어디일까요?",controls:[["적 x","m",-4,4,2],["적 y","m",-4,4,4],["기울기","",-2,2,1,.25]],concept:"기울기 m은 오른쪽으로 1 갈 때 올라가는 높이예요. 직선에 수직인 방향 (−m, 1)에 적의 위치를 투영하면 가장 짧은 거리가 나와요. 법선의 길이로 나눠야 기울기가 달라도 같은 단위가 돼요.",worked:"적 (2, 4), 기울기 1이면 세로 차이는 2예요. 수직 거리는 2 ÷ √2 ≈ 1.41 m예요. 반경 1.5 m 이내면 맞아요.",task:"기울기 0과 2를 비교해 보세요. 2일 때 레이저가 적의 중심을 지나가요.",quiz:["수평선 y=0에서 (3, −2)까지의 거리는?",["−2 m","2 m","3 m"],1,"부호는 선의 어느 쪽인지 알려 줘요. 거리는 절댓값 2예요."],code:`// a = 적 x(m), b = 적 y(m), c = 기울기
static object Calculate(float a, float b, float c)
{
    float d = Mathf.Abs(b-c*a) / Mathf.Sqrt(1+c*c); return d <= 1.5f;
}`,note:"수직선은 기울기를 쓸 수 없어요. x=k라면 |x−k|로 구해요. 레이저의 끝이 있다면 38강 방식이 필요해요.",run:(t,n,a)=>{const e=(t+n*a)/(1+a*a),o=c(e,e*a),s=Math.abs(n-a*t)/Math.hypot(1,a),l=6/Math.hypot(1,a);return m(s<=1.5?"명중":"빗나감","수직 거리 "+i(s)+" m","민트가 레이저, 주황 점선이 최단 경로예요.",S(7,[b([c(-l,-l*a),c(l,l*a)]),b([c(t,n),o],d,!0),f(c(t,n),d),f(o)]))}},38:{intro:"검이 (0, 0)에서 (4, 0)까지 뻗어 있어요. 검끝 너머의 적도 검에 닿을까요?",controls:[["적 x","m",-3,7,6],["적 y","m",-4,4,1],["검 길이","m",1,6,4]],concept:"선분은 끝이 있는 직선이에요. A에서 B로 가는 방향 u=B−A에 적 P를 투영한 값 t가 0보다 작으면 손잡이, 1보다 크면 검끝이 가장 가까워요. 그 사이라면 수선의 발을 써요.",worked:"적 (6, 1)의 비율은 6 ÷ 4 = 1.5예요. 이를 1로 제한하면 최근접점은 (4, 0)이고 거리는 √5 ≈ 2.24 m예요.",task:"적 x를 6에서 3으로 옮기며 민트 점이 검끝에서 언제 떨어지는지 보세요.",quiz:["길이 4인 이 검과 (−3, 4)의 거리는?",["4 m","3 m","5 m"],2,"가장 가까운 손잡이와의 거리는 √(9+16)이에요. 4는 무한 직선까지의 거리예요."],code:`// a = 적 x(m), b = 적 y(m), c = 검 길이(m)
static object Calculate(float a, float b, float c)
{
    var nearest = new Vector2(Mathf.Clamp(a,0,c),0); return Vector2.Distance(nearest,new Vector2(a,b));
}`,note:"두 끝이 같은 점이면 u·u가 0이에요. 그때는 점 하나와의 거리로 처리해요.",run:(t,n,a)=>{const e=at(t,0,a),o=c(e,0);return m(i(Math.hypot(t-e,n))+" m","최근접점 "+C(o),"민트 선은 검, 주황 선은 검에서 적까지의 최단 경로예요.",k([-4,8,-5,5],"가로 · 세로 (m)",[b([p,c(a,0)]),b([o,c(t,n)],d,!0),f(o),f(c(t,n),d)],!0))}},39:{intro:"총알이 원점에서 (8, 4)까지 한 프레임에 이동해요. x=4에 놓인 짧은 벽을 지나갈까요?",controls:[["도착 x","m",2,8,8],["도착 y","m",0,6,4],["벽 높이","m",1,6,3]],concept:"이동 선분과 벽이 공유하는 점을 찾아요. 이동 중 벽의 x좌표까지 간 비율을 구하고 같은 비율로 y를 구해요. 두 선분 모두의 범위 안이어야 해요.",worked:"가로 8 중 4까지는 절반이에요. 그때 높이는 4 × 0.5 = 2예요. 벽이 y=0부터 3까지라면 충돌해요.",task:"벽 높이를 1로 낮춰 보세요. 직선의 교점이 있어도 벽 끝을 넘으면 통과해요.",quiz:["(8, 6)으로 날아가며 x=4를 지날 때 y는?",["3","4","6"],0,"4 ÷ 8 = 0.5이므로 y도 절반인 3이에요."],code:`// a = 도착 x(m), b = 도착 y(m), c = 벽 높이(m)
static object Calculate(float a, float b, float c)
{
    float t = 4f/a; return t <= 1 && t*b <= c;
}`,note:"일반 선분 두 개는 외적을 이용해 두 비율을 풀어요. 평행할 때는 같은 직선 위에서 구간이 겹치는지 따로 봐요.",run:(t,n,a)=>{const e=4/t,o=e*n;return m(e<=1&&o<=a?"충돌":"통과","벽 위치의 비율 "+i(e),"주황 벽과 민트 이동 구간을 확인해요. 보라 점은 벽의 x에 도달한 위치예요.",k([-1,9,-1,7],"가로 · 세로 (m)",[b([c(4,0),c(4,a)],d),y(p,c(t,n)),...e<=1?[f(c(4,o),g)]:[]],!0))}},40:{intro:"한 프레임에 화살이 적을 통째로 지나가요. 시작과 끝 사이까지 확인하면 어떤 결과가 나올까요?",controls:[["적 x","m",0,8,3],["적 y","m",-3,3,1],["합친 반경","m",.5,2,1,.5]],concept:"화살 중심의 이동을 선분으로 보고 적 중심에서 가장 가까운 점을 찾아요. 화살에도 굵기가 있다면 그 반지름만큼 적의 원을 넓히면 돼요.",worked:"경로가 x=0~6이고 적이 (3, 1)이면 최근접점은 (3, 0)이에요. 반지름 1이면 경계에 닿아요. 양 끝만 검사하면 놓쳐요.",task:"적을 (7, 1)로 옮긴 뒤 반지름을 1에서 1.5로 바꿔요. 검끝 거리 공식을 떠올려 보세요.",quiz:["적 반경 1, 투사체 반경 0.5, 최근접 거리 1.4라면?",["통과","정확히 접함","명중"],2,"반경 합은 1.5예요. 1.4가 더 작으므로 겹쳐요."],code:`// a = 적 x(m), b = 적 y(m), c = 합친 반경(m)
static object Calculate(float a, float b, float c)
{
    float dx = a-Mathf.Clamp(a,0,6); return dx*dx+b*b <= c*c;
}`,note:"이 방법은 충돌 여부만 알려 줘요. 최초로 닿은 시각은 경로와 원의 방정식을 함께 풀어야 해요.",run:(t,n,a)=>{const e=at(t,0,6),o=Math.hypot(t-e,n);return m(o<=a?"명중":"통과","최단 거리 "+i(o)+" m","주황은 합친 충돌 범위, 보라색은 최근접 구간이에요.",k([-3,11,-6,6],"가로 · 세로 (m)",[y(p,c(6,0)),U(t,n,a),b([c(e,0),c(t,n)],g,!0),f(c(t,n),d)],!0))}},41:{intro:"클릭한 지점이 걸어갈 수 있는 삼각형 안인지 검사해요. 경계도 이동 가능한 영역으로 정할게요.",controls:[["클릭 x","m",-1,7,2],["클릭 y","m",-1,7,3]],concept:"삼각형 꼭짓점을 같은 방향으로 돌면서 변 하나마다 점이 왼쪽인지 오른쪽인지 봐요. 세 부호가 모두 0 이상이거나 모두 0 이하면 내부 또는 경계예요.",worked:"꼭짓점 (0,0), (6,0), (0,6)에서는 x와 y가 0 이상이고 x+y가 6 이하면 돼요. (2,3)은 합이 5라 안쪽이에요.",task:"점을 (3,3)에서 (4,3)으로 옮겨요. 빗변에 대한 부호 하나만 바뀌어요.",quiz:["(1,5)는 삼각형의 어디에 있을까요?",["빗변 위","외부","엄밀한 내부"],0,"1+5=6이라 빗변 위예요. 다른 두 변의 안쪽에도 있어요."],code:`// a = 클릭 x(m), b = 클릭 y(m)
static object Calculate(float a, float b)
{
    return Mathf.Min(a,b,6-a-b) >= 0;
}`,note:"실제 메시에서는 세 점이 일직선인 삼각형을 제외해요. 여기서는 고정된 삼각형이라 외적의 공통 계수 6을 나눴어요.",run:(t,n)=>{const a=6-t-n;return m(Math.min(t,n,a)>=0?"이동 가능":"영역 밖","세 판정값 "+[n,a,t].join(" / "),"주황 점을 삼각형의 세 변 너머로 옮겨 보세요.",et(t,n))}},42:{intro:"안전지대가 ㄴ자 모양이에요. 지점을 오른쪽으로 계속 밀면 몇 번이나 경계를 건널까요?",controls:[["위치 x","m",-1.5,7.5,1.5,1],["위치 y","m",-1.5,7.5,3.5,1]],concept:"충분히 먼 곳은 밖이에요. 경계를 한 번 통과할 때마다 안과 밖이 바뀌므로 홀수 번이면 출발점은 내부예요. 오목한 다각형에도 쓸 수 있어요.",worked:"영역의 꼭짓점은 (0,0), (6,0), (6,2), (2,2), (2,6), (0,6)이에요. (1.5,3.5)에서 오른쪽으로 가면 x=2 한 곳만 만나요.",task:"x를 −0.5로 바꾸면 두 번 만나요. y를 1.5로 바꾸면 오른쪽 경계가 6까지 늘어나요.",quiz:["경계를 세 번 제대로 가로지르면 출발점은?",["밖","안","꼭짓점"],1,"밖에서 거꾸로 세 번 전환하면 안이에요. 단순 접촉은 세지 않아요."],code:`// a = 위치 x(m), b = 위치 y(m)
static object Calculate(float a, float b)
{
    if (b<0 || b>6) return false; int hits=(a<0?1:0)+(a<(b<2?6:2)?1:0); return hits%2==1;
}`,note:"꼭짓점 중복을 피하려고 실습은 반 칸 위치만 사용해요. 일반 구현은 경계 위를 먼저 검사하고 각 변의 세로 구간을 한쪽 끝만 포함해 세요.",run:(t,n)=>{const a=n>0&&n<6?[0,n<2?6:2].filter(e=>e>t):[];return m(a.length%2?"안전":"위험","교차 "+a.length+"회","주황 점선과 경계가 교차하는 곳을 보라 점으로 표시했어요.",k([-2,9,-2,8],"가로 · 세로 (m)",[b([p,c(6,0),c(6,2),c(2,2),c(2,6),c(0,6),p]),b([c(t,n),c(9,n)],d,!0),f(c(t,n),d),...a.map(e=>f(c(e,n),g))],!0))}},43:{intro:"삼각형 지형 위에서 발이 뜨지 않게 하려면 세 꼭짓점의 높이를 얼마나 섞어야 할까요?",controls:[["발 x","m",0,6,2],["발 y","m",0,6,1],["위 꼭짓점 높이","m",0,18,12]],concept:"무게중심 좌표는 점을 세 꼭짓점의 가중합으로 써요. 41강 삼각형에서 오른쪽 꼭짓점의 몫은 x/6, 위쪽은 y/6이에요. 나머지를 원점에 배정해요.",worked:"(2,1)이면 원점 몫은 1/2, 오른쪽은 1/3, 위쪽은 1/6이에요. 높이가 각각 0, 6, 12 m이면 0 + 2 + 2 = 4 m예요.",task:"(3,3)을 고른 뒤 위 꼭짓점의 높이만 올리세요. 점의 높이는 그 절반만큼 늘어요.",quiz:["세 높이가 3, 6, 9이고 몫이 각각 1/3이면?",["9 m","18 m","6 m"],2,"세 값을 더한 18에 1/3을 곱해요. 세 몫이 같을 때는 평균이에요."],code:`// a = 발 x(m), b = 발 y(m), c = 위 꼭짓점 높이(m)
static object Calculate(float a, float b, float c)
{
    if (a+b>6) return float.NaN; return a+b*c/6f;
}`,note:"삼각형 밖에서는 음수 몫이 나올 수 있어요. 실습은 내부와 경계에서만 높이를 표시해요.",run:(t,n,a)=>m(t+n<=6?i(t+n*a/6)+" m":"삼각형 밖","세 몫 = ("+[6-t-n,t,n].join(", ")+") ÷ 6","평면을 위에서 본 그림이에요. 오른쪽 높이는 6 m, 원점은 0 m예요.",et(t,n))},44:{intro:"경사면 위를 떠다니는 드론의 센서가 바닥과 얼마나 떨어져 있을까요? 바닥의 위아래도 구분해요.",controls:[["드론 x","m",-3,3,2],["드론 y","m",-3,4,3],["기울기","",-1,1,.5,.25]],concept:"평면은 기준점과 그 면에 수직인 법선으로 정의해요. 평면 위에서는 상대 위치와 법선의 내적이 0이에요. 법선을 위로 정하면 양수는 위, 음수는 아래예요.",worked:"높이가 x의 절반인 바닥에서 (2,3)의 수직축 높이 차이는 2예요. 법선 (−0.5,1)의 길이 √1.25로 나누면 면까지 약 1.79 m예요.",task:"기울기를 0으로 맞추고 y를 음수로 옮겨 보세요. 37강의 절댓값을 빼면 방향 정보가 남아요.",quiz:["위쪽 법선과 위치 차이의 내적이 0이면?",["무조건 원점","평면 위","평면 아래"],1,"기준점과 떨어져 있어도 평면 안의 이동은 법선과 직각이에요."],code:`// a = 드론 x(m), b = 드론 y(m), c = 기울기
static object Calculate(float a, float b, float c)
{
    var n = new Vector3(-c,1,0).normalized; return Vector3.Dot(n,new Vector3(a,b,0));
}`,note:"3D에서 z 방향으로 같은 경사가 이어진다고 가정했어요. 법선을 뒤집으면 거리의 부호도 뒤집혀요.",run:(t,n,a)=>{const e=(t+n*a)/(1+a*a),o=c(e,a*e);return m(i((n-a*t)/Math.hypot(1,a))+" m","세로 차이 "+i(n-a*t)+" m","옆에서 본 지면이에요. 보라색 화살표가 위쪽 법선이에요.",S(6,[b([c(-5,-5*a),c(5,5*a)]),y(p,c(-a,1),g),b([o,c(t,n)],d,!0),f(c(t,n),d)]))}},45:{intro:"카메라에서 마우스 방향으로 쏜 광선이 높이 0인 땅의 어디에 닿을까요?",controls:[["카메라 높이","m",1,6,4],["세로 방향","",-4,2,-2]],concept:"광선의 위치 O+tD를 평면 식에 대입해 t만 남겨요. t가 음수라면 카메라 뒤예요. 분모가 0이면 평면과 평행해요.",worked:"높이 4 m에서 방향 (1,−2)로 쏘면 4−2t=0, 즉 t=2예요. 오른쪽으로 2 m 간 곳에 닿아요. 방향을 정규화하지 않았으므로 t 자체는 거리가 아니에요.",task:"세로 성분을 0과 1로 바꾸고 두 경우 모두 이동 명령을 취소해야 하는 이유를 생각해 보세요.",quiz:["높이 6, 방향 (1,−3)이면 지면의 x는?",["3","6","2"],2,"6−3t가 0일 때 t=2이고 가로 성분이 1이라 x도 2예요. 시작 x는 0이에요."],code:`// a = 카메라 높이(m), b = 세로 방향
static object Calculate(float a, float b)
{
    if (b>=0) return float.NaN; return -a/b;
}`,note:"엔진에서 화면 좌표로 월드 광선을 만들 때는 카메라 투영 방식도 고려해요.",run:(t,n)=>{const a=n<0?-t/n:2;return m(n<0?"x = "+i(a):n===0?"평행":"카메라 뒤","y = "+t+" + ("+n+")t","주황 광선이 민트 지면을 향할 때만 교점을 채택해요.",k([-1,7,-1,11],"가로 · 높이 (m)",[b([p,c(7,0)]),y(c(0,t),c(a,t+a*n),d)],!0))}},46:{intro:"하늘에서 수직으로 내려다보며 삼각형 바닥을 고를 때 평면 검사만 하면 빈 공간도 선택돼요.",controls:[["교점 x","m",-1,7,4],["교점 z","m",-1,7,4],["발사 높이","m",1,10,5]],concept:"먼저 광선과 무한 평면의 교점을 구해요. 그 점을 삼각형의 두 축에 펼치고 무게중심 좌표 세 개가 모두 0 이상인지 검사해요.",worked:"높이 5에서 바로 아래로 쏘면 5 m 뒤 바닥을 만나요. 교점 (4,4)는 41강 삼각형의 x+y 한계 6보다 커서 실제 메시를 놓쳐요.",task:"한 축을 2로 줄여 보세요. 같은 평면을 맞혀도 이번에는 삼각형의 변이 선택돼요.",quiz:["한 광선이 두 삼각형 내부에 각각 3 m와 7 m에서 닿으면 가장 앞쪽은?",["3 m","7 m","5 m"],0,"앞에 있는 유효한 교점 중 거리가 가장 짧은 쪽을 선택해요."],code:`// a = 교점 x(m), b = 교점 z(m), c = 발사 높이(m)
static object Calculate(float a, float b, float c)
{
    float t = c; return t>=0 && a>=0 && b>=0 && a+b<=6;
}`,note:"수직 광선과 수평 삼각형에 한정한 실습이에요. 기울어진 면에서는 먼저 면의 로컬 좌표로 변환해요.",run:(t,n,a)=>m(t>=0&&n>=0&&t+n<=6?"선택됨":"빈 공간","평면까지 "+a+" m · 원점 몫 "+i(1-(t+n)/6),"위에서 본 xz 평면이에요. 주황 점이 수직 광선과 평면의 교점이에요.",et(t,n))},47:{intro:"회전하는 방패의 모서리 쪽에 화살이 왔어요. 바깥 사각형만으로는 빈 공간도 방어해 버려요.",controls:[["화살 x","m",-4,4,0],["화살 y","m",-4,4,2],["회전","°",0,180,90,5]],concept:"OBB는 물체와 함께 축이 돌아가는 상자예요. 점도 상자와 같은 방향으로 돌리는 대신 상자의 회전만큼 역으로 돌리면 원래 축에 나란한 상자에서 검사할 수 있어요.",worked:"반너비 3, 반높이 1인 방패를 90° 돌려요. (0,2)는 로컬 (2,0)이 되어 막히지만 (2,0)은 (0,−2)가 되어 빗나가요.",task:"화살을 (2,0)에 놓고 회전을 0°부터 90°까지 늘려 보세요.",quiz:["방패가 0°일 때 (2,1)은?",["밖","경계에 닿음","중심"],1,"로컬 y가 반높이와 같고 x는 반너비 이내예요."],code:`// a = 화살 x(m), b = 화살 y(m), c = 회전(°)
static object Calculate(float a, float b, float c)
{
    Vector3 q = Quaternion.AngleAxis(-c,Vector3.forward)*new Vector3(a,b,0); return Mathf.Abs(q.x)<=3.000001f && Mathf.Abs(q.y)<=1.000001f;
}`,note:"이 강의는 점과 상자 판정이에요. 두 회전 상자가 겹치는 문제는 다음 강의에서 다뤄요.",run:(t,n,a)=>{const e=Vt(c(t,n),-a);return m(Math.abs(e[0])<=3+1e-9&&Math.abs(e[1])<=1+1e-9?"방어":"빗나감","로컬 "+C(e),"민트 방패와 주황 화살의 중심을 비교해요.",S(5,[ot(0,0,a),f(c(t,n),d)]))}},48:{intro:"길쭉한 상자 두 개가 비스듬히 놓였어요. 겹치지 않는다는 것을 한 방향의 그림자로 증명해 봐요.",controls:[["가로 간격","m",0,6,0,.5],["세로 간격","m",0,5,3,.5],["두 번째 회전","°",0,180,0,5]],concept:"볼록 다각형의 모든 변에 수직인 축을 후보로 두고 꼭짓점을 투영해요. 그림자가 떨어지는 축 하나만 있어도 분리예요. 직사각형 두 개에서는 각 상자에서 두 축씩 검사하면 돼요.",worked:"반너비 3, 반높이 1인 같은 상자 두 개를 수평으로 놓고 중심을 위아래로 3만큼 벌리면 가로는 겹치지만 세로에서 1만큼 떨어져요.",task:"회전을 0°, 가로 간격을 0으로 맞추고 세로 간격을 2에서 3으로 늘려요. 이후 한 상자만 90° 돌려요.",quiz:["후보 축 4개 중 한 축에서만 구간이 분리되면?",["분리","충돌","판단 불가"],0,"겹치는 점이 있다면 그 점의 그림자는 어떤 축에서도 공통 구간에 들어가야 해요."],code:`// a = 가로 간격(m), b = 세로 간격(m), c = 두 번째 회전(°)
static object Calculate(float a, float b, float c)
{
    foreach(float t in new float[]{0,90,c,c+90}) {
        float u=t*Mathf.Deg2Rad, v=(t-c)*Mathf.Deg2Rad;
        float r=3*(Mathf.Abs(Mathf.Cos(u))+Mathf.Abs(Mathf.Cos(v)))+Mathf.Abs(Mathf.Sin(u))+Mathf.Abs(Mathf.Sin(v));
        if(Mathf.Abs(a*Mathf.Cos(u)+b*Mathf.Sin(u))>r+0.00001f) return false;
    }
    return true;
}`,note:"두 상자 모두 반크기 (3,1)이에요. 평행한 축은 중복 검사해도 결과가 같아요. 접촉은 충돌로 포함해요.",run:(t,n,a)=>{const e=[0,90,a,a+90].map(s=>Math.abs(t*Math.cos(s*P)+n*Math.sin(s*P))-ht(s)-ht(s-a)),o=Math.max(...e);return m(o>1e-8?"분리":"충돌","가장 큰 축 간격 "+i(o)+" m","양수면 빈틈이 있어요. 주황 상자만 회전해요.",k([-5,10,-5,10],"가로 · 세로 (m)",[ot(0,0,0),ot(t,n,a,d)],!0))}}},en={49:{intro:"오른쪽으로 이동하는 발판에서 왼쪽으로 걸어요. 화면에서는 어느 쪽으로 움직일까요?",controls:[["발판","m/s",-4,4,3],["걸음","m/s",-4,4,-2],["경과 시간","초",0,4,2,.1]],concept:"월드 속도는 발판 속도와 발판 위에서 걸은 속도를 더한 값이에요. 발판에 서서 바라본 속도는 반대로 월드 속도에서 발판 속도를 빼요.",worked:"발판이 +3 m/s, 걸음이 −2 m/s이면 월드에서는 +1 m/s예요. 2초 동안 발판은 6 m, 캐릭터는 2 m 이동해서 발판 기준 −4 m예요.",task:"걸음을 −3으로 놓아 보세요. 발판 위를 걸어도 배경에 대한 위치는 멈춰요.",quiz:["발판 +4, 캐릭터의 월드 속도 +1이면 상대속도는?",["+3 m/s","−3 m/s","+5 m/s"],1,"1에서 4를 빼요. 반대 순서로 빼면 관찰자와 대상이 바뀌어요."],code:`// a = 발판(m/s), b = 걸음(m/s), c = 경과 시간(초)
static object Calculate(float a, float b, float c)
{
    return (a+b)*c;
}`,note:"회전하는 발판은 접촉 지점마다 속도가 달라요. 여기서는 직선 이동만 가정해요.",run:(t,n,a)=>m(i((t+n)*a)+" m","월드 속도 "+(t+n)+" m/s","발판 기준점은 주황, 캐릭터는 민트예요.",ct(t*a,(t+n)*a))},50:{intro:"0.5초 뒤 폭발하는 장판을 움직이는 적 앞에 놓아 봐요.",controls:[["가로 속도","m/s",-4,4,4],["세로 속도","m/s",-4,4,-2],["경과 시간","초",0,2,.5,.1]],concept:"속도는 한 초 동안의 변위예요. x와 y 성분에 각각 대기 시간을 곱하면 그동안 이동할 벡터가 나와요.",worked:"적이 (1,2)에 있고 속도가 (4,−2)라면 0.5초 뒤 위치는 (1+2,2−1)=(3,1)이에요.",task:"시간을 0으로 돌린 뒤 속도 방향을 바꿔요. 처음 위치는 변하지 않아요.",quiz:["(1,2)에서 속도 (2,1)로 2초 뒤 위치는?",["(4,2)","(3,3)","(5,4)"],2,"변위 (4,2)를 현재 좌표에 더해야 해요."],code:`// a = 가로 속도(m/s), b = 세로 속도(m/s), c = 경과 시간(초)
static object Calculate(float a, float b, float c)
{
    return new Vector2(1,2)+new Vector2(a,b)*c;
}`,note:"급회전하거나 가속하는 적은 오차가 커져요. 새 속도를 얻을 때마다 예측을 갱신해요.",run:(t,n,a)=>{const e=c(1+t*a,2+n*a);return m(C(e),"변위 "+C(c(t*a,n*a)),"주황은 지금 위치, 민트는 예측 위치예요.",S(11,[y(c(1,2),e),f(c(1,2),d),f(e)]))}},51:{intro:"표적은 오른쪽 d 지점에서 위로 달려요. 총알을 어느 지점으로 보내야 동시에 도착할까요?",controls:[["간격","m",2,10,8],["표적 속력","m/s",0,6,3],["탄속","m/s",2,10,5]],concept:"t초 뒤 표적은 (d, vt)에 있어요. 탄환이 갈 수 있는 거리 st와 피타고라스 정리를 합치면 d²+(vt)²=(st)²이에요. s가 v보다 커야 양의 해가 나와요.",worked:"간격 8 m, 표적 3 m/s, 탄속 5 m/s라면 유효 접근 속력은 √(25−9)=4예요. 2초 뒤 (8,6)을 겨냥해요.",task:"탄속을 표적 속력까지 낮춰요. 목표가 직각으로 달릴 때 왜 만날 수 없는지 보세요.",quiz:["d=4, s=5, v=3일 때 탄환의 비행 시간은?",["1초","0.8초","2초"],0,"4 ÷ √(25−9) = 1이에요. 0.8초는 처음 위치를 겨냥한 시간이에요."],code:`// a = 간격(m), b = 표적 속력(m/s), c = 탄속(m/s)
static object Calculate(float a, float b, float c)
{
    if(c<=b) return float.PositiveInfinity; return a/Mathf.Sqrt(c*c-b*b);
}`,note:"일반 방향에서는 상대 위치 r에 대해 (v·v−s²)t²+2(r·v)t+r·r=0의 가장 작은 양의 근을 택해요. 이차항이 0이면 일차식으로 풀어요.",run:(t,n,a)=>{const e=a>n?t/Math.sqrt(a*a-n*n):0,o=e?n*e:6,s=Math.max(t,o,6)+1;return m(e?i(e)+"초":"요격 불가",e?"조준점 "+C(c(t,o)):"탄속을 높여 보세요.","주황은 표적 경로, 민트는 탄환 경로예요.",k([-1,s,-1,s],"가로 · 세로 (m)",[b([c(t,0),c(t,o)],d),f(c(t,0),d),...e?[y(p,c(t,o)),f(c(t,o))]:[]],!0))}},52:{intro:"낙하산을 펴면 아래로 당기는 힘이 여전한데도 속력이 계속 늘지 않는 이유를 살펴봐요.",controls:[["저항 계수","1/s",0,3,2,.25],["경과 시간","초",0,4,1,.1]],concept:"아래를 양수로 두고 가속도를 g−kv로 정해요. k는 속력 1당 줄어드는 가속도예요. 가속도가 0인 속력을 종단 속력이라고 해요. e는 약 2.718인 지수함수의 밑이에요.",worked:"중력 10, k=2이면 속력 5에서 가속도가 0이에요. 정지에서 시작해 1초 뒤 5×(1−e⁻²) ≈ 4.32 m/s가 돼요.",task:"저항을 0으로 바꿔 자유낙하 직선과 비교하세요. 이때는 나눗셈 없이 gt를 써요.",quiz:["g=10, k=0.5일 때 종단 속력은?",["5 m/s","10 m/s","20 m/s"],2,"10−0.5v=0에서 v=20이에요."],code:`// a = 저항 계수(1/s), b = 경과 시간(초)
static object Calculate(float a, float b)
{
    return a==0 ? 10*b : 10*(1-Mathf.Exp(-a*b))/a;
}`,note:"선형 저항을 택한 게임 모델이에요. 실제 공기 저항은 상황에 따라 속력의 제곱에 가까워요.",run:(t,n)=>{const a=e=>t?10*(1-Math.exp(-t*e))/t:10*e;return m(i(a(n))+" m/s",t?"종단 속력 "+i(10/t):"저항 없음","주황은 자유낙하, 민트는 저항을 적용한 속력이에요.",k([0,4,0,40],"시간(초) · 낙하 속력(m/s)",[b([p,c(4,40)],d,!0),N(4,e=>c(e,a(e))),f(c(n,a(n)))]))}},53:{intro:"같은 상자도 처음 밀기 어렵고 일단 움직이면 계속 밀기 쉬워요.",controls:[["미는 힘","N",0,100,50,5],["정지 계수","",.4,1,.6,.1],["운동 계수","",0,.4,.4,.1]],concept:"정지 마찰은 한계 안에서 외력을 상쇄해요. 오른쪽으로 미끄러질 때는 운동 마찰이 왼쪽으로 작용해요. 수직항력은 바닥이 떠받치는 힘이에요.",worked:"수직항력 100 N, 정지 계수 0.6, 운동 계수 0.4이면 한계는 60 N, 미끄러질 때는 40 N이에요. 50 N으로 밀면 정지 상태는 그대로지만 움직이는 상자는 10 N이 남아요.",task:"미는 힘을 30 N으로 줄여요. 이미 움직이던 상자에 남는 힘의 부호를 보세요.",quiz:["정지 한계 60 N, 외력 20 N이면 실제 정지 마찰 크기는?",["20 N","60 N","0 N"],0,"정지 마찰은 필요한 20 N만큼만 버텨요."],code:`// a = 미는 힘(N), b = 정지 계수, c = 운동 계수
static object Calculate(float a, float b, float c)
{
    float resistance = a<=100*b+0.0001f ? a : 100*c; return a-resistance;
}`,note:"미끄러지다 속도가 0이 되는 순간에는 다시 정지 조건을 검사해요.",run:(t,n,a)=>{const e=t<=100*n+1e-8?t:100*a;return m(t<=100*n+1e-8?"정지 유지":"출발","미끄러질 때 알짜힘 "+i(t-100*a)+" N","막대는 각 상태에서 마찰이 버티는 크기예요.",_(" N",100,["외력",t],["정지에서 시작",e],["이동 중",100*a]))}},54:{intro:"출발하는 자동차 바퀴에 붙인 작은 스티커가 얼마나 돌아갔을까요?",controls:[["처음 각속도","°/s",0,120,30,10],["각가속도","°/s²",0,120,60,10],["경과 시간","초",0,4,2,.1]],concept:"초당 바뀌는 각도가 각속도예요. 각속도가 매초 늘어나는 양은 각가속도예요. 일정한 각가속도에서는 시작과 끝 각속도의 평균에 시간을 곱해요.",worked:"처음 30°/s에서 매초 60°/s씩 빨라지면 2초 뒤 150°/s예요. 평균 90°/s로 2초를 돌아 총 180°예요.",task:"각가속도를 0으로 두고 시간만 늘린 뒤 다시 60으로 올려요. 회전각이 360°를 넘을 때 스티커가 어디에 있는지도 보세요.",quiz:["초당 90°로 4초 돌면?",["반 바퀴","한 바퀴","두 바퀴"],1,"90 × 4 = 360°예요. 보이는 자세가 같아도 누적 각도는 달라요."],code:`// a = 처음 각속도(°/s), b = 각가속도(°/s²), c = 경과 시간(초)
static object Calculate(float a, float b, float c)
{
    return a*c+0.5f*b*c*c;
}`,note:"반지름과 각속도를 곱해 테두리 속력을 구할 때는 각속도를 라디안 단위로 바꿔요.",run:(t,n,a)=>{const e=t*a+n*a*a/2;return m(i(e)+"°","현재 "+i(t+n*a)+"°/s","오른쪽에서 출발한 주황 점을 따라가 보세요.",S(4,[U(0,0,3,g),y(p,q(3,e)),f(q(3,e),d)]))}},55:{intro:"경첩 가까이에서 문을 밀 때와 손잡이 끝에서 밀 때를 비교해요.",controls:[["지레팔","m",0,3,2,.25],["미는 힘","N",0,20,10],["각도","°",-90,90,90,5]],concept:"토크는 회전시키는 힘의 효과예요. 회전축에서 힘을 가한 곳까지의 거리 r이 길수록 유리해요. 문을 따라 미는 힘은 회전에 기여하지 않아요.",worked:"경첩에서 2 m 떨어진 지점에 10 N으로 직각으로 밀면 20 N·m예요. 30°로 밀면 수직 성분이 절반이라 10 N·m가 돼요.",task:"힘의 각도를 음수로 내리면서 문이 열리는 쪽이 바뀌는지 확인해요.",quiz:["1 m 떨어진 곳에서 문을 따라 20 N으로 당기면?",["20 N·m","1 N·m","0 N·m"],2,"힘의 작용선이 축을 지나므로 수직 성분이 0이에요."],code:`// a = 지레팔(m), b = 미는 힘(N), c = 각도(°)
static object Calculate(float a, float b, float c)
{
    return a*b*Mathf.Sin(c*Mathf.Deg2Rad);
}`,note:"그림은 위에서 본 문이에요. 문에 가한 힘을 이동과 회전으로 바꾸려면 경첩 제약도 고려해야 해요.",run:(t,n,a)=>{const[e,o]=q(n/10,a);return m(i(t*n*Math.sin(a*P))+" N·m","수직 힘 "+i(o*10)+" N","민트가 문, 주황이 힘이에요. 힘 화살표 1칸은 10 N이에요.",k([-1,6,-3,3],"위에서 본 문 (m)",[b([p,c(3,0)]),f(p,g),y(c(t,0),c(t+e,o),d)],!0))}},56:{intro:"회전판의 추를 중심에서 멀리 옮기면 같은 토크로도 느리게 회전하기 시작해요.",controls:[["추 하나의 질량","kg",1,5,2],["중심 거리","m",.5,3,1,.25],["토크","N·m",1,12,8]],concept:"관성 모멘트 I는 물체가 회전 속도 변화를 얼마나 버티는지 나타내요. 질량이 없는 막대 양끝에 같은 점질량 두 개를 붙인 모델로 볼게요.",worked:"각각 2 kg인 추 두 개가 축에서 1 m이면 I=4예요. 토크 8을 주면 각가속도 2 rad/s²예요. 거리를 2배로 늘리면 I는 4배가 돼요.",task:"추를 중심에 가깝게 옮기고 관성 모멘트와 각가속도 중 무엇이 커지는지 보세요.",quiz:["토크를 유지하고 관성 모멘트를 두 배로 하면 각가속도는?",["두 배","절반","네 배"],1,"분모만 두 배가 되므로 나눈 값은 절반이에요."],code:`// a = 추 하나의 질량(kg), b = 중심 거리(m), c = 토크(N·m)
static object Calculate(float a, float b, float c)
{
    float inertia=2*a*b*b; return c/inertia;
}`,note:"같은 물체라도 회전축에 따라 I가 바뀌어요. 막대의 질량을 무시할 수 없으면 그 기여도 더해요.",run:(t,n,a)=>{const e=2*t*n*n;return m(i(a/e)+" rad/s²","관성 모멘트 "+i(e)+" kg·m²","중심 양쪽의 주황 점이 추예요. 보라 점선은 회전 경로예요.",S(4,[U(0,0,n,g),b([c(-n,0),c(n,0)]),f(c(n,0),d),f(c(-n,0),d),f(p)]))}},57:{intro:"당구공 두 개가 일직선에서 부딪혀요. 처음 공이 멈추려면 어떤 조건이 필요할까요?",controls:[["첫 공","m/s",4,10,6],["둘째 공","m/s",0,3,0],["반발계수","",0,1,1,.1]],concept:"외부 충격이 없으면 운동량의 합이 같아요. 같은 질량이면 두 속도의 합도 같아요. 충돌 뒤 멀어지는 속력은 접근 속력에 반발계수 e를 곱한 값이에요.",worked:"첫 공 6, 둘째 0, e=1이면 첫 공은 0, 둘째는 6이 돼요. e=0이면 둘 다 3으로 움직이고 운동 에너지 일부가 다른 형태로 바뀌어요.",task:"반발계수만 바꾸며 두 속도의 합이 일정한지 확인해요.",quiz:["같은 질량에서 속도 8과 2, e=0이면 공통 속도는?",["10 m/s","3 m/s","5 m/s"],2,"두 속도의 합 10을 둘이 똑같이 나눠 가져요."],code:`// a = 첫 공(m/s), b = 둘째 공(m/s), c = 반발계수
static object Calculate(float a, float b, float c)
{
    float v=(a+b-c*(a-b))/2f; return new Vector2(v,a+b-v);
}`,note:"두 공이 이미 멀어지는 중에는 이 충돌식을 적용하지 않아요.",run:(t,n,a)=>{const e=(t+n-a*(t-n))/2;return m(i(e)+" / "+i(t+n-e),"충돌 후 합 "+(t+n)+" m/s","충돌 직후 각 공의 속도예요. e가 1이면 두 속도가 바뀌어요.",_(" m/s",10,["첫 공",e],["둘째 공",t+n-e]))}},58:{intro:"정지한 돌을 떨어뜨렸는데 첫 프레임에는 위치가 그대로예요. 코드 순서가 어떤 차이를 만들까요?",controls:[["초당 단계","회",1,30,2],["가속도","m/s²",1,20,10]],concept:"명시적 오일러 방법은 구간 시작의 위치와 속도를 사용해 다음 값을 구해요. 낙하 방향을 양수로 두고 1초 동안 같은 크기의 시간 조각을 반복해요.",worked:"가속도 10, 두 구간이면 0.5초씩이에요. 처음 속도는 0, 다음은 5라서 거리는 0+2.5=2.5 m예요. 실제 5 m의 절반이에요.",task:"구간을 2개에서 20개로 늘려요. 실제 값에 아래에서 접근하는 이유를 생각해 보세요.",quiz:["10 m/s²로 1초간 한 번만 갱신할 때 첫 이동 거리는?",["0 m","5 m","10 m"],0,"위치 계산 시점의 속도가 0이에요. 다음 속도 10은 아직 사용하지 않아요."],code:`// a = 초당 단계(회), b = 가속도(m/s²)
static object Calculate(float a, float b)
{
    float x=0,v=0,h=1f/a; for(int i=0;i<a;i++){ x+=v*h; v+=b*h; } return x;
}`,note:"정확도가 충분한지는 게임 속도와 요구하는 충돌 오차에 따라 달라요.",run:(t,n)=>xt(t,n,!1)},59:{intro:"58강의 두 줄 순서만 바꾸면 어떤 일이 일어날까요? 첫 프레임부터 돌이 떨어져요.",controls:[["초당 단계","회",1,30,2],["가속도","m/s²",1,20,10]],concept:"반암시적 오일러(Semi-Implicit Euler)는 속도를 먼저 바꿔요. 일정 가속도에서 구간 끝의 속도를 쓰기 때문에 양의 가속도에서는 이동량을 크게 잡아요.",worked:"가속도 10, 0.5초씩 두 번이면 속도 5와 10을 사용해요. 거리는 2.5+5=7.5 m예요. 이전 방식의 2.5와 정확한 거리 5를 비교해요.",task:"단계 수를 10으로 맞춰요. 두 오일러 방법의 오차 방향과 크기를 확인해요.",quiz:["정지 상태에서 가속도 4, 시간 간격 0.5초일 때 첫 이동량은?",["0 m","1 m","2 m"],1,"새 속도 2 m/s에 0.5초를 곱해요."],code:`// a = 초당 단계(회), b = 가속도(m/s²)
static object Calculate(float a, float b)
{
    float x=0,v=0,h=1f/a; for(int i=0;i<a;i++){ v+=b*h; x+=v*h; } return x;
}`,note:"용수철에서는 명시적 방법보다 에너지 증가를 줄일 수 있지만 시간 간격이 너무 크면 여전히 불안정해져요.",run:(t,n)=>xt(t,n,!0)},60:{intro:"고리에 매단 추 하나로 밧줄을 시작해요. 다음 위치를 예측하고 고리와의 길이를 다시 맞춰요.",controls:[["줄 길이","m",1,4,3],["시간 간격","초",.01,.1,.1,.01],["경과 시간","초",0,4,1,.1]],concept:"베를레(Verlet) 적분은 현재 위치와 이전 위치의 차이를 관성 이동으로 사용해요. 예측한 위치가 줄 길이를 위반하면 고리에서 그 방향으로 정해진 길이만큼 다시 놓아요.",worked:"길이 3인 줄을 오른쪽으로 수평으로 놓고 중력 10을 0.1초 적용하면 처음 예측은 (3,−0.1)이에요. 길이가 3보다 조금 길어져서 방향만 남기고 길이 3을 곱해요.",task:"시간을 진행하고 단계 간격을 바꿔요. 큰 간격에서 수치적인 감쇠가 커지는지도 살펴보세요.",quiz:["현재 3, 이전 2, 가속도 0이면 제약 전 다음 위치는?",["4","3","5"],0,"직전 변위는 1이에요. 3에 1을 더해요."],code:`// a = 줄 길이(m), b = 시간 간격(초), c = 경과 시간(초)
static object Calculate(float a, float b, float c)
{
    var p=new Vector2(a,0); var old=p;
    for(int i=0;i<Mathf.FloorToInt(c/b+0.00001f);i++){
        var next=2*p-old+Vector2.down*10*b*b; old=p; p=next.normalized*a;
    }
    return p;
}`,note:"여러 점을 연결하면 이웃 사이 길이를 여러 번 보정해요. 고정 끝점은 움직이지 않아요.",run:(t,n,a)=>{let e=c(t,0),o=e;const s=[e];for(let l=0;l<Math.floor(a/n+1e-8);l++){const u=2*e[0]-o[0],h=2*e[1]-o[1]-10*n*n,x=t/Math.hypot(u,h);o=e,e=c(u*x,h*x),s.push(e)}return m(C(e),"진행 "+(s.length-1)+"단계","보라 점선은 지금까지의 경로, 민트는 길이를 보정한 줄이에요.",S(5,[b(s,g,!0),b([p,e]),f(e,d),f(p)]))}},61:{intro:"렌더링 한 번에 물리 계산이 두 번 일어날 수도 있을까요? 남은 시간을 저금하듯 모아 봐요.",controls:[["이전 잔여","ms",0,9,8],["프레임 시간","ms",1,60,35],["물리 간격","ms",10,30,20]],concept:"한 프레임의 경과 시간을 누적해요. 물리 한 단계 h를 실행할 때마다 h를 빼요. 남은 시간은 다음 프레임으로 넘기므로 화면 갱신과 물리 갱신의 횟수가 달라도 돼요.",worked:"남은 8 ms에 35 ms를 더하면 43 ms예요. 20 ms짜리 물리 계산을 두 번 하고 3 ms가 남아요.",task:"프레임 시간을 11에서 12로 올려요. 남은 시간이 8일 때 첫 물리 단계가 언제 발생하나요?",quiz:["누적 53 ms, 간격 16 ms라면?",["4회와 0 ms","3회와 5 ms","3회와 1 ms"],1,"16 × 3 = 48이고 53 − 48 = 5예요."],code:`// a = 이전 잔여(ms), b = 프레임 시간(ms), c = 물리 간격(ms)
static object Calculate(float a, float b, float c)
{
    int steps=Mathf.FloorToInt((a+b)/c); return (a+b)-steps*c;
}`,note:"Unity의 FixedUpdate 또는 Godot의 _physics_process를 쓰면 엔진이 고정 간격을 관리해요. 예제는 원리를 보여 주는 별도 계산이에요.",run:(t,n,a)=>{const e=Math.floor((t+n)/a),o=t+n-e*a;return m(e+"회","잔여 "+o+" ms","처리한 시간과 남은 시간을 더하면 누적 시간이에요.",_(" ms",70,["누적",t+n],["처리",e*a],["다음으로",o]))}},62:{intro:"고속 탄환이 얇은 벽을 한 번에 통과해요. 프레임 끝의 겹침 검사와 이동 중 검사 결과를 비교해요.",controls:[["속력","m/s",10,50,40],["단계 길이","초",.05,.25,.2,.01],["반지름","m",.1,1,.5,.1]],concept:"불연속 검사는 한 순간의 위치를 봐요. 연속 충돌 검출은 이동 구간 전체에서 처음 닿는 순간을 찾아요. 여기서는 오른쪽으로 달리는 공과 x=5인 수직 벽이에요.",worked:"반지름 0.5 m, 속도 40 m/s라면 4.5 ÷ 40 = 0.1125초에 닿아요. 0.2초 뒤 중심은 이미 x=8이라 끝점 검사로는 놓쳐요.",task:"시간 간격을 0.1초, 0.12초, 0.2초로 바꿔 두 결과가 달라지는 구간을 찾으세요.",quiz:["속도 10, 반지름 1, 출발 0, 벽 5의 최초 접촉 시각은?",["0.5초","0.6초","0.4초"],2,"중심이 4에 왔을 때 앞부분은 이미 5에 닿아요."],code:`// a = 속력(m/s), b = 단계 길이(초), c = 반지름(m)
static object Calculate(float a, float b, float c)
{
    float impact=(5-c)/a; return impact<=b+0.000001f;
}`,note:"접촉 후 남은 시간을 반사 운동에 사용할 수 있어요. 실습은 최초 충돌 판정만 하고 예상 끝점을 그대로 표시해요.",run:(t,n,a)=>{const e=t*n;return m(e+a>=5-1e-8?"구간 명중":"미도달","끝점은 "+(Math.abs(e-5)<=a+1e-8?"겹침":"분리")+" · 접촉 "+i((5-a)*1e3/t)+" ms","보라 벽과 주황색 예상 끝점을 비교하세요.",k([-1,14,-3,3],"가로 위치 (m)",[b([c(5,-3),c(5,3)],g),y(p,c(e,0)),U(e,0,a)],!0))}}},on={63:{intro:"플레이어가 갑자기 10 m 앞에 나타났어요. 프레임 수가 달라도 같은 시간에 비슷한 거리를 따라가게 해요.",controls:[["반감기","초",.1,2,.5,.1],["경과 시간","초",0,4,1,.1]],concept:"반감기는 남은 차이가 절반이 되는 시간이에요. 매 프레임 고정 비율을 쓰면 빠른 컴퓨터에서 더 자주 줄어들어요. 시간에 비례하는 지수로 남길 비율을 정해요.",worked:"반감기 0.5초라면 0초에 0, 0.5초에 5, 1초에 7.5예요. 같은 시간마다 이동한 거리는 작아져요.",task:"반감기를 두 배로 바꾸고 1초 뒤 위치를 비교해요.",quiz:["간격 16이 반감기 세 번 뒤 남기는 거리는?",["2","4","8"],0,"16 → 8 → 4 → 2예요."],code:`// a = 반감기(초), b = 경과 시간(초)
static object Calculate(float a, float b)
{
    return 10f*(1-Mathf.Pow(2f,-b/a));
}`,note:"실제 갱신에서는 시작 대신 현재 위치, t 대신 이번 프레임 시간을 써요. 목표가 고정일 때 같은 결과가 나와요.",run:(t,n)=>{const a=e=>10*(1-2**(-e/t));return m(i(a(n))+" m","남은 거리 "+i(10-a(n))+" m","보라 점선이 목표, 민트가 카메라 위치예요.",k([0,4,0,11],"시간(초) · 위치(m)",[N(4,e=>c(e,a(e))),b([c(0,10),c(4,10)],g,!0),f(c(n,a(n)),d)]))}},64:{intro:"자동문이 출발과 정지 순간에 덜컥거려요. 이동 거리 대신 시간의 진행률을 바꿔요.",controls:[["진행률","%",0,100,25,5],["문 너비","m",2,10,8]],concept:"0부터 1까지 비율을 S자 곡선에 통과시키면 시작과 끝의 기울기가 0이 돼요. 양 끝에서는 느리고 중간에서는 빨라요.",worked:"진행률 0.25일 때 0.25² × 2.5 = 0.15625예요. 폭 8 m인 문은 2 m 대신 1.25 m만 열려요.",task:"25%, 50%, 75%에 멈춰 선형 보간보다 언제 앞서기 시작하는지 찾아요.",quiz:["진행률 0.5를 넣은 결과는?",["0.25","0.75","0.5"],2,"0.5² × (3−1) = 0.5예요."],code:`// a = 진행률(%), b = 문 너비(m)
static object Calculate(float a, float b)
{
    float t=a/100f; return b*t*t*(3-2*t);
}`,note:"곡선의 도함수는 6t(1−t)예요. 입력 범위 밖에서는 먼저 0과 1 사이로 제한해요.",run:(t,n)=>{const a=o=>o*o*(3-2*o),e=t/100;return Zt(e,n,a,"Smoothstep")}},65:{intro:"보상 창이 빨리 나타나고 끝에서 살짝 멈추게 해요. 같은 1초라도 초반에 얼마나 이동하는지 비교해요.",controls:[["진행률","%",0,100,50,5],["지수","",1,5,2]],concept:"Ease-in은 tⁿ으로 천천히 출발해요. Ease-out은 그 움직임을 시간과 위치 양쪽에서 뒤집어 빠르게 출발하고 천천히 멈춰요.",worked:"n=2, t=0.5이면 들어가기 곡선은 0.25, 나가기 곡선은 1−0.5²=0.75예요. 같은 순간 100픽셀 중 각각 25와 75까지 가요.",task:"지수를 1로 두고 선형과 맞춰 보세요. 이후 4로 바꿔 초반 이동량을 보세요.",quiz:["n=2인 Ease-out에 0.2를 넣으면?",["0.36","0.04","0.64"],0,"남은 비율 0.8을 제곱한 0.64를 1에서 빼요."],code:`// a = 진행률(%), b = 지수
static object Calculate(float a, float b)
{
    return 100f*(1-Mathf.Pow(1-a/100f,b));
}`,note:"클릭 가능한 영역도 화면에 보이는 위치와 함께 움직이는지 확인해요.",run:(t,n)=>{const a=t/100;return m(i(100*(1-(1-a)**n))+" px","Ease-in "+i(100*a**n)+" px","민트는 Ease-out, 주황은 Ease-in이에요.",k([0,1,0,100],"진행률 · 이동(px)",[N(1,e=>c(e,100*e**n),d,!0),N(1,e=>c(e,100*(1-(1-e)**n))),f(c(a,100*(1-(1-a)**n)))]))}},66:{intro:"네 지점 중 가운데 두 지점을 반드시 지나는 카메라 경로를 만들어요.",controls:[["첫 높이","m",-2,6,0],["마지막 높이","m",-2,6,0],["진행률","%",0,100,50,5]],concept:"균일 Catmull-Rom은 양쪽 이웃으로 진행 방향을 구해요. 가운데 P₁에서 P₂로 갈 때 출발 접선은 (P₂−P₀)/2, 도착 접선은 (P₃−P₁)/2예요. 접선은 그 지점에서 나아갈 방향과 변화량이에요.",worked:"높이를 차례로 0,2,4,0으로 두면 두 접선의 세로 성분은 2와 −1이에요. 절반에서 두 높이의 평균 3에 (2−(−1))/8을 더해 3.375예요.",task:"마지막 점 높이만 바꾸면서 시작과 끝 높이가 변하지 않는지 확인해요.",quiz:["통과 구간의 시작과 끝은?",["P₀과 P₃","P₁과 P₂","P₀과 P₁"],1,"바깥 점 두 개는 접선을 정하는 이웃이에요."],code:`// a = 첫 높이(m), b = 마지막 높이(m), c = 진행률(%)
static object Calculate(float a, float b, float c)
{
    float t=c/100f; return 2+2*t*t*(3-2*t)+t*(1-t)*((1-t)*(4-a)/2-t*(b-2)/2);
}`,note:"점 사이 거리가 크게 다르면 균일 방식은 꺾이거나 지나칠 수 있어요. 경로가 장애물을 가로지르는지도 확인해요.",run:(t,n,a)=>{const e=o=>pt(o,(4-t)/2,(n-2)/2);return m(i(e(a/100))+" m","접선 높이 "+i((4-t)/2)+" / "+i((n-2)/2),"바깥 보라 점은 접선을 정하고 민트 곡선은 안쪽 두 점을 이어요.",k([-1,9,-3,7],"가로 · 높이 (m)",[b([c(0,t),c(3,2),c(6,4),c(9,n)],g,!0),f(c(0,t),g),f(c(9,n),g),N(1,o=>c(3+3*o,e(o))),f(c(3+3*a/100,e(a/100)),d)]))}},67:{intro:"점프 연출의 양 끝 높이는 2와 4로 고정하고 출발과 착지 방향만 바꿔요.",controls:[["출발 기울기","",-8,8,6],["도착 기울기","",-8,8,-2],["진행률","%",0,100,50,5]],concept:"에르미트 곡선은 두 위치와 두 접선을 입력받아요. 접선 항에는 t(1−t)가 들어가서 양 끝에서는 위치를 바꾸지 않아요. S는 64강의 Smoothstep이에요.",worked:"출발 기울기 6, 도착 기울기 −2이면 중간 높이는 3+(6+2)/8=4예요. 음의 도착 기울기는 끝에 내려오도록 만들어요.",task:"두 기울기를 0으로 놓고 64강과 비교해요. 둘 다 2로 설정하면 직선이 돼요.",quiz:["양쪽 접선이 0이면 중간 높이는?",["2","4","3"],2,"부드러운 보간만 남아 높이 2와 4의 중간이에요."],code:`// a = 출발 기울기, b = 도착 기울기, c = 진행률(%)
static object Calculate(float a, float b, float c)
{
    float t=c/100f; return 2+2*t*t*(3-2*t)+t*(1-t)*((1-t)*a-t*b);
}`,note:"접선은 진행률 한 단위에 대한 변화량이에요. 실제 속도를 쓰려면 구간 소요 시간을 곱해요.",run:(t,n,a)=>{const e=s=>pt(s,t,n),o=a/100;return m(i(e(o))+" m","시작 2 m → 도착 4 m","보라 점선은 두 끝의 접선이에요.",k([0,1,-1,7],"진행률 · 높이(m)",[N(1,s=>c(s,e(s))),b([c(0,2),c(.2,2+.2*t)],g,!0),b([c(.8,4-.2*n),c(1,4)],g,!0),f(c(o,e(o)),d)]))}},68:{intro:"곡선에서 진행률을 절반으로 둬도 이동 거리의 절반이 아닐 수 있어요. 거리 기준으로 다시 재생해요.",controls:[["분할 수","개",2,40,10],["진행률","%",0,100,50,5]],concept:"곡선을 작은 선분으로 쪼개고 누적 거리를 저장해요. 원하는 거리를 포함한 구간을 찾은 뒤 그 선분 안에서 비율을 다시 계산해요.",worked:"경로 (8t², 6t)에서 t=0.5이면 (2,3)이에요. 두 구간으로만 나눠도 앞길 √13보다 뒷길 √45가 더 길어요. 거리의 절반은 두 번째 선분에 있어요.",task:"분할 수를 2에서 40으로 늘려요. 주황 점과 민트 점이 출발과 도착에서는 만나는지 확인해요.",quiz:["구간 길이가 2와 6일 때 전체 절반은 두 번째 구간의 어디일까요?",["1/2","1/3","2/3"],1,"총 8의 절반 4에서 앞 구간 2를 빼면 2가 남아요. 2 ÷ 6이에요."],code:`// a = 분할 수(개), b = 진행률(%)
static object Calculate(float a, float b)
{
    var points=new Vector2[(int)a+1]; float sum=0;
    for(int i=1;i<=a;i++){float t=i/a; points[i]=new Vector2(8*t*t,6*t); sum+=Vector2.Distance(points[i-1],points[i]);}
    float d=sum*b/100;
    for(int i=1;i<=a;i++){float len=Vector2.Distance(points[i-1],points[i]); if(d<=len) return Vector2.Lerp(points[i-1],points[i],d/len); d-=len;}
    return points[(int)a];
}`,note:"실제 게임에서는 경로가 바뀔 때만 누적 길이 표를 다시 계산해요. 곡률이 큰 곳은 더 잘게 나눠요.",run:(t,n)=>Qt(t,n/100)},69:{intro:"어깨와 팔꿈치를 돌려 로봇 손을 움직여요. 팔꿈치 각도를 고정해도 손은 왜 움직일까요?",controls:[["어깨","°",-180,180,0,5],["팔꿈치","°",-180,180,90,5]],concept:"순방향 운동학은 관절 각도에서 끝점 위치를 구해요. 먼저 어깨에서 팔꿈치까지 이동하고 새 방향을 기준으로 손까지 이동해요. u는 각도에 따른 단위 방향이에요.",worked:"위팔 3, 아래팔 2에 어깨 0°, 팔꿈치 90°이면 팔꿈치는 (3,0), 손은 (3,2)예요. 어깨를 90°로 돌리면 손은 (−2,3)이에요.",task:"팔꿈치를 0으로 펴고 어깨를 돌려요. 손과 어깨 사이의 거리는 계속 5예요.",quiz:["어깨 30°, 팔꿈치 상대각 20°라면 아래팔의 월드 각도는?",["20°","10°","50°"],2,"부모가 이미 30° 돌아 있어서 20°를 더해요."],code:`// a = 어깨(°), b = 팔꿈치(°)
static object Calculate(float a, float b)
{
    Vector2 Dir(float x)=>new Vector2(Mathf.Cos(x*Mathf.Deg2Rad),Mathf.Sin(x*Mathf.Deg2Rad));
    return 3*Dir(a)+2*Dir(a+b);
}`,note:"모든 각도는 오른쪽을 0°로 두고 반시계를 양수로 정했어요.",run:(t,n)=>{const a=q(3,t),e=Y(a,q(2,t+n));return m(C(e),"아래팔 "+(t+n)+"°","보라색 어깨에서 민트 관절을 거쳐 주황 손까지 이어져요.",S(6,[b([p,a,e]),f(p,g),f(a),f(e,d)]))}},70:{intro:"발이 계단 위의 목표를 따라가게 해요. 다리 길이보다 멀리 있는 목표라면 어떻게 해야 할까요?",controls:[["가로","m",-4,4,3],["아래 거리","m",1,6,4]],concept:"역운동학은 끝점에서 관절 자세를 거꾸로 찾아요. 길이 3과 2의 다리는 최대 5, 완전히 접으면 최소 1까지 닿아요. 먼저 닿을 수 있는 목표를 고른 뒤 무릎을 구해요.",worked:"가로 3, 아래 4라면 √25=5라서 다리가 곧게 펴져요. 아래로 5를 요구하면 √34가 되어 목표 직전에서 멈춰요.",task:"가로와 높이를 모두 1로 놓고 굽힌 자세를 보세요. 이후 목표를 멀리 보내요.",quiz:["두 뼈 길이가 4와 2라면 가장 가까운 거리는?",["2","0","6"],0,"접었을 때 긴 뼈에서 짧은 뼈 길이를 뺀 만큼 남아요."],code:`// a = 가로(m), b = 아래 거리(m)
static object Calculate(float a, float b)
{
    var p=new Vector2(a,-b); return p.normalized*Mathf.Clamp(p.magnitude,1,5);
}`,note:"코드는 발 위치 제한 단계예요. 그림의 무릎 위치를 구하는 원리는 71강에서 다뤄요. 무릎을 구부릴 쪽도 정해야 해요.",run:(t,n)=>Wt(t,-n)},71:{intro:"팔꿈치에서 어깨와 손을 바라봤을 때 그 사이 각도를 구해요.",controls:[["손까지 거리","m",1,7,5,.25],["굽힘 방향","",-1,1,1,2]],concept:"코사인 법칙은 피타고라스 정리를 직각이 아닌 삼각형으로 넓혀요. c²=a²+b²−2ab cos C에서 C가 90°이면 마지막 항은 0이에요. 역코사인 acos로 각도를 되찾아요.",worked:"길이 3과 4, 어깨와 손 사이 5이면 (9+16−25)/24=0이라 90°예요. 손이 7까지 가면 180°로 완전히 펴져요.",task:"목표 거리를 1과 7로 바꾸고 내각과 FK에서 쓰는 굽힘 각도의 합을 확인해요.",quiz:["내각 120°일 때 곧게 편 자세 기준 굽힘 각도는?",["120°","60°","30°"],1,"곧게 폈을 때의 내각 180°에서 120°를 빼요."],code:`// a = 손까지 거리(m), b = 굽힘 방향
static object Calculate(float a, float b)
{
    return Mathf.Acos(Mathf.Clamp((25-a*a)/24,-1,1))*Mathf.Rad2Deg;
}`,note:"반올림 오차로 acos 입력이 범위를 벗어나지 않게 −1과 1 사이로 제한해요.",run:(t,n)=>{const a=Math.acos(at((25-t*t)/24,-1,1))/P,e=(t*t-7)/(2*t),o=c(e,n*Math.sqrt(Math.max(0,9-e*e)));return m(i(a)+"°","굽힘 "+i(180-a)+"°","주황 점이 팔꿈치예요. 같은 내각으로도 두 자세를 만들 수 있어요.",k([-4,8,-5,5],"가로 · 높이 (m)",[b([p,o,c(t,0)]),f(o,d),f(p),f(c(t,0))],!0))}},72:{intro:"세 마디 촉수의 끝을 목표에 붙이면서 뿌리도 움직이지 않게 해요.",controls:[["목표 x","m",1,6,3],["목표 y","m",1,6,4],["왕복 횟수","회",1,12,2]],concept:"FABRIK은 먼저 끝을 목표에 놓고 끝에서 뿌리로 길이를 맞춰요. 이어 뿌리를 원래 자리에 고정하고 끝을 향해 다시 맞춰요. 한 번 왕복할 때마다 끝과 목표 사이 오차를 재요.",worked:"길이가 2인 세 마디는 6까지 닿아요. 목표 (3,4)는 거리 5여서 도달 범위 안이에요. (6,4)는 약 7.21이라 곧게 펴도 약 1.21이 남아요.",task:"왕복 횟수를 1과 10으로 바꾸고 오차를 비교해요. 멀리 있는 목표에서는 반복해도 오차가 남아요.",quiz:["왕복 후 뿌리가 떠 있는 문제를 막으려면?",["두 번째 단계에서 뿌리 고정","마디 무한 확장","전체를 목표로 이동"],0,"끝에서 시작한 보정으로 뿌리가 밀리므로 다시 원래 자리에 고정해요."],code:`// a = 목표 x(m), b = 목표 y(m), c = 왕복 횟수(회)
static object Calculate(float a, float b, float c)
{
    var p=new[]{Vector2.zero,new Vector2(2,0),new Vector2(4,0),new Vector2(6,0)}; var target=new Vector2(a,b);
    if(target.magnitude>=6) return target.normalized*6;
    for(int k=0;k<c;k++){
        p[3]=target; for(int i=2;i>=0;i--) p[i]=p[i+1]+2*(p[i]-p[i+1]).normalized;
        p[0]=Vector2.zero; for(int i=1;i<=3;i++) p[i]=p[i-1]+2*(p[i]-p[i-1]).normalized;
    }
    return p[3];
}`,note:"실제 캐릭터에는 관절 각도 제한과 허용 오차, 최대 반복 횟수를 같이 둬요. 목표에 닿지 못할 때는 목표 방향으로 펴요.",run:(t,n,a)=>Kt(t,n,a)}},rn={73:{intro:"같은 맵에서도 보행자와 비행 유닛의 최단 거리 숫자가 달라요.",controls:[["가로","칸",0,8,3],["세로","칸",0,8,4]],concept:"유클리드는 자유로운 직선 이동, 맨해튼은 상하좌우 한 칸씩 이동, 체비쇼프는 대각선도 한 턴인 격자 이동을 가정해요. 장애물 없는 맵이에요.",worked:"가로 3, 세로 4면 직선 5, 네 방향 7이에요. 대각선 세 번과 세로 한 번이면 여덟 방향은 4턴이에요.",task:"가로를 0으로 바꿔 세 수치가 같아지는지 확인해요.",quiz:["가로 5, 세로 2에서 대각선도 한 턴이면?",["7턴","5턴","3턴"],1,"두 번 대각선으로 간 뒤 가로로 세 번 더 가요."],code:`// a = 가로(칸), b = 세로(칸)
static object Calculate(float a, float b)
{
    return new Vector3(Mathf.Sqrt(a*a+b*b),a+b,Mathf.Max(a,b));
}`,note:"대각선 비용을 √2로 정했다면 체비쇼프 대신 대각선 횟수와 직선 횟수에 각 비용을 곱해요.",run:(t,n)=>m(i(Math.hypot(t,n))+" m","한 칸 길이 1 m","위는 실제 길이, 아래 두 줄은 규칙별 이동 횟수예요.",_("",16,["직선(m)",Math.hypot(t,n)],["네 방향(턴)",t+n],["여덟 방향(턴)",Math.max(t,n)]))},74:{intro:"A*가 두 후보 중 다음에 펼칠 칸을 골라요. 목표에 가까운 칸을 항상 먼저 볼까요?",controls:[["A 누적 비용","",0,10,5],["A 남은 추정","",0,10,2],["B 남은 추정","",0,10,4]],concept:"g는 이미 지불한 비용이고 h는 목표까지 남은 비용의 추정치예요. 우선순위 큐에서 f가 가장 작은 후보를 먼저 꺼내요. 네 방향 단위 비용 맵에서 맨해튼 거리를 h로 쓸 수 있어요.",worked:"후보 A의 g=5, h=2라면 7이에요. B가 g=2, h=4라면 6이라 B를 먼저 봐요. 최종 경로가 벌써 정해진 것은 아니에요.",task:"A의 g를 4로 바꿔 동점을 만든 뒤 h를 줄여 보세요.",quiz:["g=3, h=6인 칸의 점수는?",["3","18","9"],2,"지금까지 3과 앞으로의 추정치 6을 더해요."],code:`// a = A 누적 비용, b = A 남은 추정, c = B 남은 추정
static object Calculate(float a, float b, float c)
{
    return new Vector2(a+b,2+c);
}`,note:"최단 경로를 보장하려면 남은 비용을 과대평가하지 않아야 해요. 닫은 노드를 다시 열지 않는 구현에서는 일관성도 살펴요.",run:(t,n,a)=>{const e=t+n,o=2+a;return m(e===o?"동점":e<o?"A 먼저":"B 먼저","A = "+t+" + "+n+" / B = 2 + "+a,"작은 점수를 먼저 꺼내요. B의 누적 비용은 2로 고정했어요.",_("",20,["A 점수",e],["B 점수",o]))}},75:{intro:"수십 명이 같은 목적지로 갈 때 각 칸에 다음 이동 방향을 미리 적어 둬요.",controls:[["목표 x","칸",0,6,4],["목표 y","칸",0,6,5]],concept:"칸마다 숫자가 있으면 스칼라장, 방향 화살표가 있으면 벡터장이에요. 목표까지의 비용 D가 가장 빠르게 커지는 쪽을 기울기 ∇D라고 해요. 반대로 가면 비용이 내려가요.",worked:"장애물이 없다면 (1,1)에서 (4,5)로 가는 화살표는 (3,4)를 길이 5로 나눈 (0.6,0.8)이에요. 같은 칸의 유닛은 방향을 공유해요.",task:"목표를 왼쪽 아래로 옮기고 격자 전체가 어느 방향을 가리키는지 보세요.",quiz:["칸 비용이 오른쪽 2, 왼쪽 5, 위 4, 아래 7이면 최저 비용 칸은?",["오른쪽","왼쪽","아래"],0,"비용이 작은 쪽으로 가면 목표에 가까워져요."],code:`// a = 목표 x(칸), b = 목표 y(칸)
static object Calculate(float a, float b)
{
    return new Vector2(a-1,b-1).normalized;
}`,note:"장애물이 있으면 직선거리만 쓰면 벽에 부딪혀요. 도달 가능한 이웃에 대해 목표부터 누적 비용을 퍼뜨려요.",run:(t,n)=>Xt(t,n)},76:{intro:"플레이어에게 다가가는 경비병과 도망치는 주민을 같은 계산으로 움직여요.",controls:[["목표 x","m",-5,5,3],["목표 y","m",-5,5,4],["속력","m/s",1,6,5]],concept:"Seek는 목표를 향하는 원하는 속도를 구하고 Flee는 그 반대를 구해요. 원하는 속도와 현재 속도의 차이를 줄이면 방향이 서서히 바뀌어요.",worked:"목표가 (3,4), 출발이 원점이고 속력이 5라면 추적 속도는 (3,4), 도망 속도는 (−3,−4)예요.",task:"목표를 원점에 겹쳐요. 방향을 정할 수 없어 두 화살표가 멈춰요.",quiz:["목표가 바로 왼쪽이면 도망 방향은?",["왼쪽","위쪽","오른쪽"],2,"도망 벡터는 목표로 향하는 벡터의 음수예요."],code:`// a = 목표 x(m), b = 목표 y(m), c = 속력(m/s)
static object Calculate(float a, float b, float c)
{
    var seek=new Vector2(a,b).normalized*c; return -seek;
}`,note:"목표와 정확히 겹쳤을 때 도망쳐야 한다면 마지막 방향이나 별도로 정한 방향을 사용해요.",run:(t,n,a)=>{const e=G(t,n,a);return m(C(e),"도망 "+C(c(-e[0],-e[1])),"민트는 추적, 주황은 도망, 보라는 목표예요. 화살표는 1초 이동량이에요.",S(7,[y(p,e),y(p,c(-e[0],-e[1]),d),f(c(t,n),g)]))}},77:{intro:"목표를 지나쳐 앞뒤로 떨리는 몬스터를 멈춰 세워요.",controls:[["남은 거리","m",0,10,2],["감속 반경","m",1,8,4],["최고 속력","m/s",1,8,6]],concept:"목표에서 R보다 멀면 최고 속력을 유지하고 안에 들어오면 남은 거리에 비례해 원하는 속력을 낮춰요. 목표에서는 0이에요.",worked:"최고 속력 6, 감속 반경 4, 남은 거리 2라면 6 × 2/4 = 3 m/s예요. 거리가 1이면 다시 절반으로 줄어요.",task:"남은 거리를 고정하고 반경만 크게 바꾸면 언제부터 느려지는지 확인해요.",quiz:["거리가 반경보다 두 배 멀면 속력은?",["최고 속력","최고 속력 두 배","절반"],0,"비율을 최대 1로 제한했어요."],code:`// a = 남은 거리(m), b = 감속 반경(m), c = 최고 속력(m/s)
static object Calculate(float a, float b, float c)
{
    return c*Mathf.Min(1,a/b);
}`,note:"원하는 속력만 정했어요. 실제 감속 한계가 있다면 제동 거리도 보고, 작은 도착 허용 범위를 두세요.",run:(t,n,a)=>{const e=o=>a*Math.min(1,o/n);return m(i(e(t))+" m/s","거리 비율 "+i(t/n),"왼쪽이 목적지예요. 주황 점을 왼쪽으로 옮기며 감속을 확인해요.",k([0,10,0,9],"남은 거리(m) · 속력(m/s)",[N(10,o=>c(o,e(o))),f(c(t,e(t)),d)]))}},78:{intro:"사냥꾼이 목표의 현재 위치만 쫓아가면 뒤를 따라다녀요. 짧게 앞을 내다봐요.",controls:[["표적 속도","m/s",-3,3,2],["예측 시간","초",0,2,1.5,.1]],concept:"Pursuit는 예상 위치에 Seek를 적용하고 Evade는 예상 위치에 Flee를 적용해요. 여기서는 미리 보는 시간 T를 직접 정해요. 51강의 정확한 요격 시각과는 달라요.",worked:"적은 (4,0)에서 위로 초당 2 m 움직여요. 1.5초 앞은 (4,3)이므로 추적 방향은 (0.8,0.6)이에요.",task:"예측 시간을 0으로 낮추고 현재 위치 추적과 비교해요. 표적 속도도 음수로 바꿔 보세요.",quiz:["위로 3 m/s인 적의 2초 뒤 높이 변화는?",["1.5 m","6 m","3 m"],1,"속도에 시간을 곱해 예상 변위를 구해요."],code:`// a = 표적 속도(m/s), b = 예측 시간(초)
static object Calculate(float a, float b)
{
    var future=new Vector2(4,a*b); return future.normalized;
}`,note:"먼 미래일수록 방향 전환에 취약해져요. 예측 시간에 상한을 두고 자주 갱신해요.",run:(t,n)=>{const a=c(4,t*n),e=G(4,t*n,3);return m(C(a),"추적 단위 방향 "+C(G(4,t*n,1)),"점선은 표적 경로, 민트는 추적, 주황은 회피 방향이에요.",S(7,[b([c(4,0),a],g,!0),f(a,g),y(p,e),y(p,c(-e[0],-e[1]),d)]))}},79:{intro:"길을 따라가는 NPC가 장애물을 얼마나 앞에서 발견해야 할까요?",controls:[["속력","m/s",1,6,4],["예측 시간","초",.5,2,1,.5],["옆 간격","m",-3,3,1,.5]],concept:"원점에서 오른쪽으로 T초 동안 갈 길을 선분으로 만들어요. 장애물 중심과 선분 사이 거리가 합친 반경보다 작거나 같으면 회피를 시작해요.",worked:"속력 4, 미리 보기 1초면 선분은 4 m예요. 장애물이 (5,1)에 있으면 최단 거리는 √2예요. 반경 합 1.5라면 경고해요.",task:"미리 보기 시간을 0.5초로 내리고 경고가 늦어지는지 확인하세요.",quiz:["속력 6에 0.5초 앞을 보면 탐색 길이는?",["6 m","12 m","3 m"],2,"6 × 0.5 = 3이에요."],code:`// a = 속력(m/s), b = 예측 시간(초), c = 옆 간격(m)
static object Calculate(float a, float b, float c)
{
    float dx=Mathf.Max(0,5-a*b); return dx*dx+c*c<=2.25f;
}`,note:"이 검사는 회피가 필요하다는 신호예요. 좌우 공간과 다른 유닛을 검사한 뒤 안전한 쪽을 선택해요.",run:(t,n,a)=>{const e=t*n,o=Math.hypot(5-Math.min(5,e),a);return m(o<=1.5?"회피 시작":"직진","최단 거리 "+i(o)+" m","주황은 넓힌 장애물, 민트는 앞으로 갈 구간이에요.",k([-1,13,-5,5],"가로 · 세로 (m)",[U(5,a,1.5),y(p,c(e,0)),f(c(5,a),d)],!0))}},80:{intro:"물고기 한 마리가 이웃을 피하고 무리 방향을 따르며 중심으로 모이는 세 요구를 동시에 받아요.",controls:[["분리","",0,3,2,.25],["정렬","",0,3,1,.25],["응집","",0,3,1,.25]],concept:"분리는 가까운 이웃과 벌어지는 힘, 정렬은 평균 속도를 따르는 힘, 응집은 평균 위치로 향하는 힘이에요. 지금은 한 순간의 세 조향 벡터를 고정하고 가중치 효과를 살펴봐요.",worked:"분리 (−1,0), 정렬 (0,1), 응집 (1,0.5)에 가중치 2,1,1을 주면 결과는 (−1,1.5)예요. 분리와 응집의 가로 성분이 일부 상쇄돼요.",task:"분리와 응집을 같은 값으로 맞춘 다음 정렬을 바꿔 보세요. 가로 성분이 0인 이유를 확인해요.",quiz:["정렬 가중치만 1이고 나머지가 0이면?",["왼쪽으로","위로","오른쪽으로"],1,"정렬 벡터 (0,1)만 남아요."],code:`// a = 분리, b = 정렬, c = 응집
static object Calculate(float a, float b, float c)
{
    return a*Vector2.left+b*Vector2.up+c*new Vector2(1,0.5f);
}`,note:"실제 무리에서는 이웃을 매번 다시 구하고 가속도와 속력을 제한해요. 이웃이 없을 때는 평균을 계산하지 않아요.",run:(t,n,a)=>{const e=c(a-t,n+a/2);return m(C(e),"가로 "+i(a-t)+" · 세로 "+i(n+a/2),"보라 점선은 분리, 정렬, 응집을 이어 그린 경로예요. 민트가 합이에요.",S(5,[b([p,c(-t,0),c(-t,n),e],g,!0),y(p,e),f(e)]))}},81:{intro:"같은 길에서 마주 오는 두 NPC가 다음 2초 동안 접촉하지 않게 속력을 조절해요. 경계 시각의 접촉은 허용해요.",controls:[["표면 사이 간격","m",1,12,6],["각자 속력","m/s",1,5,2],["예측 시간","초",1,4,2,.5]],concept:"ORCA는 두 유닛의 상대속도에서 위험한 영역을 벗어나도록 각자 절반의 보정을 맡아요. 여기서는 옆으로 피할 수 없는 1차원 대칭 상황으로 제한해요.",worked:"몸 사이 빈틈이 6 m, 각 속력이 2 m/s라면 2초에 8 m를 좁혀요. 허용 접근 속력 3에 맞춰 둘 다 0.5씩 줄여요. 각자 1.5 m/s가 돼요.",task:"빈틈을 유지하고 예측 시간을 늘려요. 미리 보는 시간이 길수록 허용 속력이 작아져요.",quiz:["접근 속력을 합계 2 m/s 줄이려면 각자 얼마나 줄일까요?",["2 m/s","0.5 m/s","1 m/s"],2,"같은 책임을 가정하므로 절반씩 나눠요."],code:`// a = 표면 사이 간격(m), b = 각자 속력(m/s), c = 예측 시간(초)
static object Calculate(float a, float b, float c)
{
    return Mathf.Min(b,a/(2*c));
}`,note:"일반적인 2D ORCA는 이웃마다 속도 평면에 허용 반평면을 만들고 선호 속도에 가까운 가능 해를 찾아요. 여기서는 그중 책임 분담만 실험해요.",run:(t,n,a)=>{const e=Math.min(n,t/(2*a));return m(i(e)+" m/s","각자 "+i(n-e)+" m/s 감속","두 유닛이 해당 시간 동안 함께 좁힐 거리를 비교해요.",_(" m",Math.max(t,2*n*a),["현재 간격",t],["보정 전",2*n*a],["보정 후",2*e*a]))}},82:{intro:"체력이 30%에서 29%로 바뀌자 갑자기 도망치는 적을 좀 더 점진적으로 반응하게 해요.",controls:[["체력","%",0,100,30,5],["적 거리","m",0,12,2]],concept:"퍼지 논리는 조건이 얼마나 맞는지 0과 1 사이 값으로 표현해요. 여기서는 체력 60%부터 0%까지 위험도가 커지고 거리 10 m 안에서 가까울수록 근접도가 높아져요.",worked:"체력 30%이면 위험도 0.5, 거리 2 m면 근접도 0.8이에요. 두 조건을 모두 요구하는 최소 연산으로 후퇴 강도는 0.5예요.",task:"체력을 0으로 고정하고 거리를 바꿔 보세요. 어떤 조건이 전체 강도를 제한하나요?",quiz:["위험 0.7, 근접 0.2일 때 최소 연산의 결과는?",["0.2","0.7","0.9"],0,"AND를 여기서는 작은 쪽을 취하는 규칙으로 정의했어요."],code:`// a = 체력(%), b = 적 거리(m)
static object Calculate(float a, float b)
{
    return Mathf.Min(Mathf.Clamp01(1-a/60f),Mathf.Clamp01(1-b/10f));
}`,note:"소속도는 확률이 아니에요. 점수를 속도 가중치로 쓰거나 여러 행동 점수와 비교할 수 있어요.",run:(t,n)=>{const a=Math.max(0,1-t/60),e=Math.max(0,1-n/10);return m(i(Math.min(a,e)),"후퇴 강도 = min("+i(a)+", "+i(e)+")","두 입력과 최종 행동 강도를 비교해요.",_("",1,["위험",a],["근접",e],["후퇴",Math.min(a,e)]))}}},cn={83:{intro:"오브젝트를 옮길 때 꼭짓점은 따라가는데 바라보는 방향까지 바뀌면 이상해요. 두 값을 어떻게 구별할까요?",controls:[["입력 x","",-4,4,2],["이동량","",-4,4,3],["w","",0,1,1]],concept:"3D 위치에 숫자 하나를 붙인 (x,y,z,w)를 동차좌표라고 해요. 일반적인 아핀 변환에서 점은 w=1, 방향은 w=0으로 두면 같은 행렬로 이동 여부를 구분할 수 있어요.",worked:"x가 2이고 오른쪽 이동량이 3이면 점은 2+3×1=5, 방향 벡터의 x성분은 2+3×0=2예요. 4×4 행렬의 마지막 열이 이동을 담당해요.",task:"이동을 음수로 바꾸고 w를 번갈아 골라요. 방향에는 왜 이동량이 더해지지 않을까요?",quiz:["w=0인 방향에 평행이동만 적용하면?",["원점으로 이동","그대로","반대로 회전"],1,"이동 열 전체에 0을 곱해요. 회전이나 배율은 여전히 영향을 줄 수 있어요."],code:`// a = 입력 x, b = 이동량, c = w
static object Calculate(float a, float b, float c)
{
    var m=Matrix4x4.Translate(new Vector3(b,0,0)); return (m*new Vector4(a,0,0,c)).x;
}`,note:"원근 투영 뒤에는 w가 다른 값도 돼요. 그때는 w로 나눠 화면 좌표를 얻어요.",run:(t,n,a)=>m(i(t+n*a),"x′ = "+t+" + "+n+" × "+a,"주황은 입력, 민트는 결과예요. 방향 모드에서는 두 길이가 같아요.",ct(t,t+n*a))},84:{intro:"같은 정점이 모델 안에서 월드로, 다시 카메라로 이동할 때 값이 어떻게 달라지는지 추적해요.",controls:[["로컬 x","",-2,2,1],["모델 이동","",-4,4,3],["카메라 x","",-4,4,2]],concept:"M은 모델을 월드에 배치하고 V는 카메라 기준으로 바꿔요. P는 투영 행렬이에요. 실습은 이동만 있는 장면에서 투영 배율 1, 앞 깊이 4로 고정해 가로 성분만 따라가요.",worked:"로컬 x=1, 모델 이동 3, 카메라 x=2라면 월드 4, 뷰 2예요. 클립의 (x,w)는 (2,4)이고 w로 나눈 정규화 좌표는 0.5예요.",task:"모델과 카메라를 같은 만큼 옮긴 뒤 뷰 좌표가 같은지 확인하세요.",quiz:["클립 x=3, w=6이면 나눈 뒤 x는?",["0.5","2","18"],0,"원근 나눗셈은 x를 w로 나눠요. 클립 좌표 자체는 아직 3이에요."],code:`// a = 로컬 x, b = 모델 이동, c = 카메라 x
static object Calculate(float a, float b, float c)
{
    float world=a+b; float view=world-c; return view/4f;
}`,note:"그림에서는 클립의 z를 생략해요. 실제 클리핑은 원근 나눗셈 전에 이뤄져요.",run:(t,n,a)=>{const e=t+n,o=e-a;return m(i(o/4),"월드 "+e+" → 뷰 "+o+" → 클립 ("+o+", 4)","주황은 월드 x, 민트는 뷰 x예요. 위 숫자는 나눗셈 뒤의 x예요.",ct(e,o))}},85:{intro:"쿼터뷰에서 멀리 있는 유닛도 가까운 유닛과 같은 크기로 보여 주고 싶어요.",controls:[["반높이","m",3,12,6],["물체 높이","m",1,3,2],["깊이","m",2,12,6]],concept:"직교 투영은 평행한 투영선을 사용해서 카메라 깊이로 나누지 않아요. 뷰 평면에 평행한 세로 길이를 기준으로 계산해요. s는 화면에 보이는 월드 높이의 절반이에요.",worked:"세로 720픽셀에 s=6이면 12 m가 보여요. 1 m당 60픽셀이라서 2 m 높이는 120픽셀이에요.",task:"깊이를 바꿔 고정된 기준 깊이 6 m에서 크기를 맞춘 원근 카메라와 비교해요.",quiz:["s를 두 배로 늘리면 같은 물체의 화면 높이는?",["두 배","절반","그대로"],1,"한 화면에 두 배의 월드 길이를 넣으므로 픽셀 크기는 절반이에요."],code:`// a = 반높이(m), b = 물체 높이(m), c = 깊이(m)
static object Calculate(float a, float b, float c)
{
    return 720f*b/(2*a);
}`,note:"Godot 카메라의 크기는 고정한 축의 전체 길이를 기준으로 설정해요. 아래 코드는 두 엔진 모두 반높이를 입력받아요.",run:(t,n,a)=>{const e=360*n/t;return m(i(e)+" px","세로 "+2*t+" m 표시","원근 카메라만 깊이에 따라 크기가 바뀌어요.",_(" px",Math.max(e,e*6/a),["직교",e],["원근",e*6/a]))}},86:{intro:"세로 시야각은 고정하고 화면만 넓혀요. 옆에 있는 몬스터가 새로 보일까요?",controls:[["세로 시야각","°",30,120,90,5],["깊이","m",2,10,5],["종횡비","",1,2,1.5,.1]],concept:"카메라에서 화면 중앙과 위쪽 끝까지 이은 직각삼각형을 생각해요. 반높이를 깊이로 나눈 값이 세로 반각의 탄젠트예요. 종횡비는 너비를 높이로 나눈 값이에요.",worked:"세로 90°, 깊이 5, 비율 1.5이면 반높이는 5예요. 전체 높이 10에 1.5를 곱하면 폭은 15 m예요.",task:"시야각 90°에서 종횡비만 바꿔요. 높이는 고정되고 폭만 바뀌어요.",quiz:["세로 높이 9, 비율 16:9라면 폭은?",["9","25","16"],2,"9 × (16 ÷ 9) = 16이에요."],code:`// a = 세로 시야각(°), b = 깊이(m), c = 종횡비
static object Calculate(float a, float b, float c)
{
    return 2*b*Mathf.Tan(a*Mathf.Deg2Rad/2)*c;
}`,note:"가로 시야각을 고정하는 게임에서는 세로 영역이 달라져요. 어느 축을 고정하는지 먼저 확인하세요.",run:(t,n,a)=>{const e=2*n*Math.tan(t*P/2),o=e*a;return m(i(o)+" m","세로 "+i(e)+" m","위에서 본 카메라예요. 민트 선이 해당 깊이에서 보이는 가로 범위예요.",k([-o*.6,o*.6,0,n*1.1],"가로 · 깊이 (m)",[b([c(-o/2,n),p,c(o/2,n)],g,!0),b([c(-o/2,n),c(o/2,n)])],!0))}},87:{intro:"화면 오른쪽 경계에 걸친 몬스터를 중심점만 보고 지우면 몸의 절반이 갑자기 사라져요.",controls:[["가로","m",-8,8,5],["깊이","m",0,10,4],["반지름","m",.5,2,1,.5]],concept:"카메라가 볼 수 있는 잘린 피라미드가 절두체예요. 여섯 평면 중 하나에 대해서라도 구 전체가 밖이면 그리기 후보에서 제외해요. 실습은 가로 90°인 절두체의 수평 단면이에요.",worked:"깊이 4, 가로 5인 중심에서 오른쪽 면까지 부호 거리는 (4−5)/√2 ≈ −0.71이에요. 반지름 1이면 일부가 안에 남아 그리기 후보예요.",task:"반지름만 0.5로 줄이세요. 가까운 면 1과 먼 면 8에서도 시험해요.",quiz:["최소 부호 거리 −2, 반지름 1이라면?",["제외","항상 표시","경계에 접함"],0,"−2가 −1보다 작으므로 적어도 한 면 밖에 구 전체가 있어요."],code:`// a = 가로(m), b = 깊이(m), c = 반지름(m)
static object Calculate(float a, float b, float c)
{
    float d=Mathf.Min(b-1,8-b,(b-Mathf.Abs(a))/Mathf.Sqrt(2)); return d>=-c;
}`,note:"평면 검사를 통과해도 모서리에서 실제로 안 보일 수 있어요. 가려짐 검사는 또 다른 단계예요.",run:(t,n,a)=>{const e=Math.min(n-1,8-n,(n-Math.abs(t))/Math.SQRT2);return m(e<-a?"제외":"그리기 후보","최소 거리 "+i(e)+" m","민트 사다리꼴과 주황 경계 구의 단면을 비교해요.",k([-11,11,-3,13],"가로 · 깊이 (m)",[b([c(-1,1),c(-8,8),c(8,8),c(1,1),c(-1,1)]),U(t,n,a)],!0))}},88:{intro:"돌을 가로로만 늘렸더니 조명이 엉뚱하게 비쳐요. 면과 법선이 정말 직각인지 봐요.",controls:[["가로 배율","배",.5,4,2,.5],["세로 배율","배",.5,4,1,.5]],concept:"접선은 면을 따라가고 법선은 그 접선에 수직이에요. 가로와 세로 배율이 다르면 법선에 같은 배율을 곱하는 순간 직각이 깨질 수 있어요. 대각 배율 행렬의 역전치는 각 배율의 역수예요.",worked:"접선 (1,1), 법선 (−1,1)을 가로로 2배 늘려요. 새 접선 (2,1)과 잘못된 법선 (−2,1)의 내적은 −3이에요. (−0.5,1)을 쓰면 0이 돼요.",task:"두 배율을 같게 맞춰요. 정규화한 주황과 보라 방향이 언제 일치하는지 확인하세요.",quiz:["가로 배율 4일 때 법선 x에는 무엇을 곱하나요?",["4","−4","1/4"],2,"배율만 있는 행렬에서 역전치는 각 축의 역배율이에요."],code:`// a = 가로 배율(배), b = 세로 배율(배)
static object Calculate(float a, float b)
{
    return new Vector2(-1/a,1/b).normalized;
}`,note:"배율이 0이면 역행렬이 없어요. 일반 변환에서는 이동을 뺀 선형 부분을 사용해요.",run:(t,n)=>m("보정 내적 0","같은 배율을 쓴 내적 "+i(n*n-t*t),"민트 접선에 보라색이 수직이에요. 주황은 잘못된 변환이에요.",S(5,[y(p,c(t,n)),y(p,G(-t,n,3),d),y(p,G(-1/t,1/n,3),g)]))},89:{intro:"평평한 바닥에 손전등을 비출 때 빛을 기울이면 어두워져요.",controls:[["입사각","°",0,180,60,5],["광원 세기","",0,2,1,.1]],concept:"같은 빛이 비스듬히 들어오면 더 넓은 면에 퍼져요. 단위 법선과 표면에서 광원을 향하는 단위 벡터의 내적은 각도의 코사인이에요. 뒷면에는 직접광을 주지 않아요.",worked:"광원 세기 1, 법선과의 각도 60°이면 cos 60°=0.5라서 밝기는 0.5예요. 120°라면 음수 대신 0이에요.",task:"각도를 90° 너머로 바꿔요. 광원 세기를 늘려도 직접광이 생기지 않아요.",quiz:["빛이 법선과 같은 방향이고 세기 0.8이면?",["0.8","0","1.6"],0,"0°의 코사인은 1이에요. 세기가 그대로 남아요."],code:`// a = 입사각(°), b = 광원 세기
static object Calculate(float a, float b)
{
    return b*Mathf.Max(0,Mathf.Cos(a*Mathf.Deg2Rad));
}`,note:"여기서는 반사율과 정규화 상수를 생략한 확산광 계수만 계산해요. 환경광과 그림자는 따로 적용해요.",run:(t,n)=>{const a=n*Math.max(0,Math.cos(t*P));return m(i(a),"cos θ = "+i(Math.cos(t*P)),"민트는 법선, 주황은 광원 쪽 방향이에요.",S(4,[b([c(-4,0),c(4,0)],g),y(p,c(0,3)),y(p,q(3,90-t),d)]))}},90:{intro:"빛이 물과 공기 경계에서 갈라져요. 어떤 조건에서는 물 밖으로 나가는 빛이 사라져요.",controls:[["입사각","°",0,85,30,5],["입사 굴절률","",1,1.6,1,.01],["통과 굴절률","",1,1.6,1.33,.01]],concept:"반사는 법선에서 잰 두 각도가 같아요. 굴절은 스넬 법칙을 따라 매질의 굴절률 비로 방향이 달라져요. 계산한 사인 값이 1보다 크면 굴절각이 없어 전반사가 일어나요.",worked:"입사각 30°, 굴절률 1에서 1.33으로 들어가면 sin θ₂=0.5/1.33이에요. 역사인을 취하면 약 22.1°로 법선에 가까워져요.",task:"굴절률을 1.5에서 1로 바꾸고 입사각을 45°까지 늘려 전반사를 보세요.",quiz:["두 매질의 굴절률이 같다면 굴절각은?",["무조건 0°","입사각과 같음","무조건 90°"],1,"사인 값이 그대로 보존돼요. 여기서 각도는 0~90°예요."],code:`// a = 입사각(°), b = 입사 굴절률, c = 통과 굴절률
static object Calculate(float a, float b, float c)
{
    float k=b/c*Mathf.Sin(a*Mathf.Deg2Rad); return k>1 ? float.NaN : Mathf.Asin(k)*Mathf.Rad2Deg;
}`,note:"화살표는 방향만 나타내요. 빛의 실제 에너지 비율은 프레넬 효과 등을 추가해 계산해요.",run:(t,n,a)=>{const e=n/a*Math.sin(t*P),o=Math.asin(Math.min(1,e))/P;return m(e>1?"전반사":i(o)+"°","사인 후보 "+i(e),"주황은 입사, 보라는 반사, 민트는 굴절 방향이에요.",S(4,[b([c(-4,0),c(4,0)],"var(--muted)"),b([c(0,-4),c(0,4)],g,!0),y(q(3,90+t),p,d),y(p,q(3,90-t),g),...e>1?[]:[y(p,q(3,o-90))]]))}},91:{intro:"8×8 타일 시트에서 커서 아래의 한 칸을 선택해요. 정규화 좌표 1에서 왜 배열 밖으로 나갈까요?",controls:[["U","",0,1,.25,.05],["V","",0,1,.5,.05]],concept:"U와 V는 이미지 위 가로와 세로 위치를 나타내는 좌표예요. 여기서는 왼쪽 아래를 (0,0)으로 하고 범위를 0~1로 제한해요. 각 칸 번호는 0부터 시작해요.",worked:"u=0.25, v=0.5이면 8을 곱해 (2,4)예요. u=1이면 8이 나오지만 마지막 칸은 7이라서 더 작은 값을 택해요.",task:"u를 1까지 밀고 v를 0으로 내려요. 모서리 칸이 선택되는지 확인하세요.",quiz:["너비 4에서 u=0.6은 몇 번 칸인가요?",["3","1","2"],2,"0.6×4=2.4를 내림해요. 반올림이 아니에요."],code:`// a = U, b = V
static object Calculate(float a, float b)
{
    return new Vector2Int(Mathf.Min(7,Mathf.FloorToInt(a*8)),Mathf.Min(7,Mathf.FloorToInt(b*8)));
}`,note:"실제 샘플러는 반복과 경계 고정, 필터링을 지원해요. 이미지의 원점이 위에 있다면 v를 뒤집어 맞춰요.",run:(t,n)=>Jt(t,n)},92:{intro:"검정과 흰색 빛을 반씩 섞을 때 화면 값 0.5가 빛의 절반일까요?",controls:[["회색 A","",0,1,0,.05],["회색 B","",0,1,1,.05],["감마","",1,3,2.2,.1]],concept:"저장된 색 채널 값과 빛의 세기는 일반적으로 비례하지 않아요. 실습에서는 감마 γ를 지수로 쓰는 단순 모델로 두 회색을 비교해요.",worked:"감마 2.2에서 표시값 0.5는 선형으로 약 0.218이에요. 검정과 흰색의 선형 평균 0.5를 다시 표시값으로 바꾸면 약 0.73이에요.",task:"감마를 1로 두거나 두 색을 같게 맞추고 두 평균을 비교하세요.",quiz:["감마 2에서 표시값 0.5를 선형으로 바꾸면?",["0.5","0.25","1"],1,"0.5를 제곱하므로 0.25예요."],code:`// a = 회색 A, b = 회색 B, c = 감마
static object Calculate(float a, float b, float c)
{
    return Mathf.Pow((Mathf.Pow(a,c)+Mathf.Pow(b,c))*0.5f,1f/c);
}`,note:"정확한 sRGB 변환은 어두운 구간에 별도 선형식이 있어요. 엔진이 자동 변환하는 입력에 중복 적용하지 마세요.",run:(t,n,a)=>{const e=((t**a+n**a)/2)**(1/a);return m(i(e),"표시값 직접 평균 "+i((t+n)/2),"같은 밝기 단위로 되돌린 뒤 두 결과를 비교해요.",_("",1,["직접 평균",(t+n)/2],["선형 혼합 후",e]))}}},sn={93:{intro:"같은 시드로 던전 문 세 개의 위치를 다시 생성해요. 순서를 바꾸면 어떻게 될까요?",controls:[["시드","",0,99,3],["뽑는 순번","회",1,12,3]],concept:"의사난수는 내부 상태를 정해진 규칙으로 갱신해요. 첫 상태인 시드와 호출 순서가 같으면 결과도 같아요. mod는 나눗셈의 나머지예요.",worked:"시드 3이면 3×21+1=64예요. 다음은 64×21+1=1345의 마지막 두 자리 45예요. 한 번 더 부르면 46이에요.",task:"시드를 4로 바꿨다가 3으로 되돌려요. 뽑는 순번을 1씩 높이며 결과를 읽어요.",quiz:["시드 0에서 첫 결과는?",["0","21","1"],2,"0×21+1의 나머지는 1이에요."],code:`// a = 시드, b = 뽑는 순번(회)
static object Calculate(float a, float b)
{
    int x=(int)a; for(int i=0;i<b;i++) x=(21*x+1)%100; return x;
}`,note:"손으로 계산할 수 있도록 작은 예시 수열을 썼어요. 실제 게임에서는 엔진 난수기를 사용하고 지형과 전투의 난수 상태를 분리하세요.",run:(t,n)=>{let a=t;const e=Array.from({length:12},()=>a=(21*a+1)%100);return m(String(e[n-1]),"첫 세 값 "+e.slice(0,3).join(", "),"주황 점은 선택한 순번의 값이에요. 선은 뽑힌 순서를 이어요.",k([0,12,0,100],"호출 순서 · 값",[b(e.map((o,s)=>c(s+1,o))),f(c(n,e[n-1]),d)]))}},94:{intro:"원 안의 임의 지점에 몬스터를 뿌리면 왜 중심에 너무 많이 모일까요?",controls:[["균등 표본","",0,1,.25,.01],["각도","°",0,360,45,5],["반지름","m",1,5,4]],concept:"반지름이 두 배면 원 넓이는 네 배예요. 같은 두께의 고리라도 바깥 고리가 더 넓어요. 넓이에 비례해 뽑으려면 반지름 비율의 제곱이 균등해야 해요. 각도도 독립적으로 균등하게 뽑아요.",worked:"R=4, u=0.25이면 반지름은 2예요. 전체 면적의 1/4 안에 드는 경계예요. u를 그대로 곱하면 1이라 지나치게 가까워져요.",task:"같은 각도에서 u를 0.25와 0.5로 바꾸면서 두 점의 차이를 보세요.",quiz:["균일한 원판에서 안쪽 절반 반지름에 들어갈 확률은?",["25%","50%","75%"],0,"넓이 비율은 0.5²이에요."],code:`// a = 균등 표본, b = 각도(°), c = 반지름(m)
static object Calculate(float a, float b, float c)
{
    float t=b*Mathf.Deg2Rad; return new Vector2(Mathf.Cos(t),Mathf.Sin(t))*c*Mathf.Sqrt(a);
}`,note:"장애물 위에 생성되면 다시 뽑거나 이동 가능 지점을 따로 관리해요. 재시도 횟수에는 상한을 두세요.",run:(t,n,a)=>{const e=q(a*Math.sqrt(t),n);return m(C(e),"반지름 "+i(a*Math.sqrt(t))+" m","민트는 면적 기준, 주황은 반지름을 그대로 뽑은 점이에요.",S(6,[U(0,0,a,g),f(q(a*t,n),d),f(e)]))}},95:{intro:"매 칸 높이를 따로 뽑으면 톱니처럼 튀어요. 한 구간의 경사를 이어서 부드러운 언덕을 만들어요.",controls:[["왼쪽 기울기","",-1,1,1,2],["오른쪽 기울기","",-1,1,-1,2],["구간 위치","",0,1,.5,.01]],concept:"1차원 기울기 잡음의 한 셀을 확대해요. 양 끝에 기울기 g₀와 g₁을 배정하고 각 끝에서 떨어진 부호 있는 거리를 곱해요. 개선형 Perlin의 완화 함수 F는 6t⁵−15t⁴+10t³이에요.",worked:"왼쪽 +1, 오른쪽 −1이면 가운데에서 두 기여도 모두 0.5예요. 두 값을 절반씩 섞어도 0.5예요. 양 끝의 높이는 0으로 돌아와요.",task:"두 기울기 부호를 같게 놓아 보세요. 구간 중앙이 0이 되는 이유를 찾아요.",quiz:["오른쪽 격자점에서 오른쪽 기여도는?",["1","0","−1"],1,"거리 t−1이 0이므로 기울기와 무관하게 0이에요."],code:`// a = 왼쪽 기울기, b = 오른쪽 기울기, c = 구간 위치
static object Calculate(float a, float b, float c)
{
    float t=c*c*c*(c*(6*c-15)+10); return Mathf.Lerp(a*c,b*(c-1),t);
}`,note:"여러 셀을 붙일 때 공유하는 격자점은 같은 기울기를 써요. 이 그림은 알고리즘의 한 구간을 보여 줘요.",run:(t,n,a)=>{const e=o=>Ct(o,t,n);return m(i(e(a)),"완화 비율 "+i(st(a)),"민트가 합친 높이, 주황이 표본이에요.",k([0,1,-.6,.6],"구간 위치 · 높이",[N(1,o=>c(o,e(o))),f(c(a,e(a)),d)]))}},96:{intro:"큰 산의 윤곽을 유지하면서 작은 요철을 더해요. 몇 층부터 거칠어질까요?",controls:[["층수","개",1,5,3],["감쇠율","",0,.8,.5,.1],["위치","",0,3,.5,.05]],concept:"각 주파수 층을 옥타브라고 해요. 주파수가 크면 같은 구간에 더 많은 봉우리가 생겨요. 진폭 감쇠율 p가 작을수록 높은 주파수의 영향이 줄어요.",worked:"p=0.5이면 세 층의 진폭은 1, 0.5, 0.25예요. x=0.5에서 첫 층은 0.5, 나머지 두 층은 격자 경계여서 0이에요.",task:"층수를 1부터 5까지 올리고 p를 0.8로 바꿔요. 점선의 기본 형태와 차이를 보세요.",quiz:["p=0.5일 때 네 번째 층의 진폭은?",["0.125","0.25","0.0625"],0,"첫 층 지수가 0이에요. 네 번째는 0.5³이에요."],code:`// a = 층수(개), b = 감쇠율, c = 위치
static object Calculate(float a, float b, float c)
{
    float sum=0,amp=1; for(int i=0;i<a;i++){
        int k=Mathf.FloorToInt(c); float t=c-k; float w=t*t*t*(t*(6*t-15)+10);
        sum+=amp*(k%2==0?1:-1)*Mathf.Lerp(t,1-t,w); amp*=b; c*=2;
    } return sum;
}`,note:"원리 비교를 위해 격자 기울기가 번갈아 바뀌는 주기적 잡음을 사용했어요. 실제 지형은 시드로 격자별 기울기를 다르게 정해요.",run:(t,n,a)=>Yt(t,n,a)},97:{intro:"두 마을과 한 성 중 가까운 곳이 각 타일의 주인이 돼요. 거점을 옮기면 국경이 바뀌어요.",controls:[["선택 x","칸",0,8,2],["선택 y","칸",0,8,2],["C의 x","칸",1,7,4]],concept:"보로노이 영역은 한 거점에 가장 가까운 점들의 모임이에요. 두 거점과 거리가 같은 선은 둘을 잇는 선분의 수직이등분선이에요. 거리 제곱만 비교해도 순서가 같아요.",worked:"거점 A(1,1), B(7,1), C(4,7)에서 점 (2,2)의 거리 제곱은 2,26,29예요. 가장 작은 A가 주인이 돼요.",task:"선택점을 (4,1)로 옮긴 뒤 C를 좌우로 움직여 세 영역의 경계를 살펴봐요.",quiz:["A와 B만 있다면 (4,1)은?",["A 쪽으로 1 더 가까움","같은 거리","B 쪽으로 1 더 가까움"],1,"가로 차이가 양쪽 모두 3이에요. 동점 규칙이 필요해요."],code:`// a = 선택 x(칸), b = 선택 y(칸), c = C의 x(칸)
static object Calculate(float a, float b, float c)
{
    var p=new Vector2(a,b); var sites=new[]{new Vector2(1,1),new Vector2(7,1),new Vector2(c,7)};
    int best=0; for(int i=1;i<3;i++) if((p-sites[i]).sqrMagnitude<(p-sites[best]).sqrMagnitude) best=i; return best;
}`,note:"실습은 정수 격자만 색칠하고 동점이면 먼저 등록된 거점을 택해요. 산을 넘는 비용을 반영하려면 경로 비용을 써요.",run:(t,n,a)=>tn(t,n,a)},98:{intro:"장비 다섯 개를 한 번씩 강화해요. 정확히 두 개만 성공할 확률과 하나 이상 성공할 확률은 달라요.",controls:[["성공률","%",0,100,50,5],["원하는 성공","회",0,5,2]],concept:"각 시도가 독립이고 성공률이 일정하면 성공 개수 X는 이항분포를 따라요. C(n,k)는 n자리 중 성공할 k자리를 고르는 방법 수예요.",worked:"다섯 번 중 두 번의 자리를 고르는 방법은 5×4÷2=10개예요. 성공률 50%면 각 배열 확률은 1/32라서 정확히 두 번은 10/32=31.25%예요.",task:"원하는 성공 수를 0부터 5까지 바꾸고 가장 높은 막대가 몇 개인지 찾아요.",quiz:["두 번 중 정확히 한 번 성공할 확률은? 매번 50%예요.",["25%","75%","50%"],2,"성공·실패와 실패·성공 두 순서가 각각 25%예요."],code:`// a = 성공률(%), b = 원하는 성공(회)
static object Calculate(float a, float b)
{
    double p=a/100.0; int k=(int)b; return new int[]{1,5,10,10,5,1}[k]*System.Math.Pow(p,k)*System.Math.Pow(1-p,5-k);
}`,note:"첫 성공에서 멈추거나 실패 후 확률이 바뀌면 이 모형의 전제가 달라져요.",run:(t,n)=>{const a=t/100,e=[1,5,10,10,5,1].map((o,s)=>100*o*a**s*(1-a)**(5-s));return m(i(e[n])+"%","5회 중 정확히 "+n+"회","여섯 경우의 확률 합은 반올림 전 100%예요.",_("%",Math.max(...e),...e.map((o,s)=>[s+"회",o])))}},99:{intro:"첫 희귀 아이템이 딱 다섯 번째에 뜰 확률을 구해요. 다섯 번 이내에 뜰 확률과 비교하세요.",controls:[["성공률","%",5,100,20,5],["첫 성공 시도","회",1,20,5]],concept:"첫 성공 시도 번호를 T라고 해요. 순서가 실패 여러 번 다음 성공으로 고정되므로 성공 자리를 고를 필요가 없어요. 매회 독립이고 성공률은 같아요.",worked:"성공률 20%에서 다섯 번째가 처음이면 0.8⁴ × 0.2 = 8.192%예요. 다섯 번째까지 한 번이라도 얻을 확률은 1−0.8⁵ ≈ 67.23%예요.",task:"시도 번호를 키워요. 정확히 그때 처음 나올 확률과 그때까지 나올 확률이 반대로 움직여요.",quiz:["50% 확률에서 세 번째에 처음 성공할 확률은?",["12.5%","25%","87.5%"],0,"실패, 실패, 성공의 확률을 곱해요. 87.5%는 세 번 이내예요."],code:`// a = 성공률(%), b = 첫 성공 시도(회)
static object Calculate(float a, float b)
{
    double p=a/100.0; return System.Math.Pow(1-p,b-1)*p;
}`,note:"앞에서 계속 실패했어도 다음 한 번의 조건부 성공률은 p예요. 확률 보정 규칙이 있다면 다시 계산해요.",run:(t,n)=>{const a=t/100,e=100*(1-a)**(n-1)*a,o=100*(1-(1-a)**n);return m(i(e)+"%","평균 대기 "+i(1/a)+"회","누적과 특정 시점의 확률을 구별해요.",_("%",100,["정확히 이번",e],["이번까지",o]))}},100:{intro:"세 번의 공격 중 두 번 이상 치명타가 나면 이기는 전투를 반복해요. 이론 승률과 표본 승률은 얼마나 다를까요?",controls:[["치명타","%",5,95,50,5],["전투 수","회",10,1e3,100,10],["시드","",1,99,7]],concept:"무작위 표본을 많이 뽑아 평균이나 확률을 추정하는 방법이 몬테카를로예요. 실험 수가 늘면 보통 흔들림은 작아지지만 한 번 늘릴 때마다 오차가 반드시 줄지는 않아요.",worked:"치명타 확률 0.5라면 정확히 두 번은 3/8, 세 번은 1/8이라 승률은 50%예요. 전투 10회에서 6승이라면 추정치는 60%예요.",task:"시드를 고정하고 10회에서 1,000회까지 늘려요. 시드도 바꾸면서 이론값과 차이를 비교해요.",quiz:["200번 중 120승이면 관측 승률은?",["40%","120%","60%"],2,"120을 시행 수 200으로 나누고 100을 곱해요."],code:`// a = 치명타(%), b = 전투 수(회), c = 시드
static object Calculate(float a, float b, float c)
{
    var rng=new System.Random((int)c); int wins=0;
    for(int i=0;i<b;i++){int crit=0; for(int j=0;j<3;j++) if(rng.NextDouble()<a/100.0) crit++; if(crit>=2) wins++;}
    return wins/b;
}`,note:"실습은 재현 가능한 표본을 쓰고 엔진 예제는 각 엔진 난수기를 써요. 같은 시드여도 서로 다른 엔진의 표본은 다를 수 있어요.",run:(t,n,a)=>nn(t,n,a)},101:{intro:"0단계부터 시작해 두 번 연속 성공하면 완성되는 장비예요. 중간에 실패하면 0으로 돌아가요.",controls:[["회당 성공률","%",0,100,50,5],["시도","회",0,20,2]],concept:"현재 단계만으로 다음 단계 확률을 정할 수 있으면 마르코프 체인이에요. 완성 단계에서는 계속 완성 상태에 남도록 정해요. 확률을 사람 수 비율로 생각하면 쉬워요.",worked:"성공률 50%로 1회 후 분포는 (50%,50%,0%)예요. 2회 후는 (50%,25%,25%)예요. 0과 1에서 실패한 몫이 모두 0으로 모여요.",task:"시도 횟수를 3으로 바꾸고 이미 완성된 25%가 사라지지 않는지 확인해요.",quiz:["첫 상태가 0이면 한 번만에 완성할 확률은?",["0%","25%","50%"],0,"0에서 1로, 1에서 2로 가야 해서 최소 두 번이 필요해요."],code:`// a = 회당 성공률(%), b = 시도(회)
static object Calculate(float a, float b)
{
    double p=a/100.0,x=1,y=0,z=0; for(int i=0;i<b;i++) (x,y,z)=((x+y)*(1-p),x*p,z+y*p); return z;
}`,note:"실패 누적 보너스가 있다면 단계만으로는 부족해요. 보너스 횟수도 상태에 포함하세요.",run:(t,n)=>{let a=1,e=0,o=0;const s=t/100;for(let l=0;l<n;l++)[a,e,o]=[(a+e)*(1-s),a*s,o+e*s];return m(i(100*o)+"% 완성","총합 "+i(100*(a+e+o))+"%","각 막대가 현재 단계에 머무는 사람의 비율이에요.",_("%",100,["0단계",100*a],["1단계",100*e],["완성",100*o]))}},102:{intro:"편의점에서 음료 가격을 올리면 손님은 덜 사요. 매출과 판매 이익이 같은 방향으로 바뀔까요?",controls:[["가격","골드",80,200,200,10],["탄력성","",0,3,1,.25],["원가","골드",10,80,60,5]],concept:"수요의 가격 탄력성은 가격이 조금 바뀔 때 수요량이 몇 퍼센트 반응하는지 나타내요. 여기서는 크기 ε가 일정한 게임 규칙을 가정해요. 기준 가격 100골드에 하루 100개가 팔려요.",worked:"탄력성 1에서 가격을 200으로 올리면 50개가 팔려 매출은 그대로 10,000골드예요. 원가가 60이면 판매 이익은 4,000에서 7,000골드로 늘어요.",task:"가격을 200으로 두고 탄력성을 2로 올리세요. 매출이 절반으로 줄어드는 과정을 확인해요.",quiz:["가격 150, 원가 50, 판매 40개일 때 판매 이익은?",["6,000골드","4,000골드","2,000골드"],1,"개당 100골드에 40개를 곱해요. 6,000골드는 매출이에요."],code:`// a = 가격(골드), b = 탄력성, c = 원가(골드)
static object Calculate(float a, float b, float c)
{
    double q=100*System.Math.Pow(a/100.0,-b); return (a-c)*q;
}`,note:"재고 제한, 임대료와 폐기 비용은 제외한 가상 모형이에요. 소수점 수량은 여러 날을 평균한 수요로 읽어요.",run:(t,n,a)=>{const e=100*(t/100)**-n,o=t*e;return m(i(e)+"개","판매 이익 "+i((t-a)*e)+"골드","가격을 바꾸기 전후의 하루 결과예요.",_(" G",Math.max(o,1e4),["기준 매출",1e4],["변경 매출",o],["기준 이익",100*(100-a)],["변경 이익",(t-a)*e]))}}},ln={103:{intro:"게임 타이머에 소수를 더하고 정확히 같은지 검사했는데 예상과 달라요. 64비트 실수로 확인해요.",controls:[["첫 정수","",1,9,1],["둘째 정수","",1,9,2]],concept:"십진수에서 1/3이 끝없이 이어지듯 0.1은 이진 소수로 끝나지 않아요. 저장 공간이 한정되어 반올림되고 덧셈에서도 반올림이 생길 수 있어요.",worked:"64비트 실수에서 0.1+0.2는 흔히 0.30000000000000004로 보여요. 정수 1과 2를 더한 뒤 10으로 나눈 0.3과 약 5.55×10⁻¹⁷ 차이가 나요.",task:"입력 정수를 5와 5로 바꿔요. 0.5는 이진수로 정확히 표현돼요.",quiz:["이진수로 정확하게 표현 가능한 수는?",["0.1","0.3","0.5"],2,"0.5는 1/2이에요. 분모가 2의 거듭제곱이므로 유한하게 쓸 수 있어요."],code:`// a = 첫 정수, b = 둘째 정수
static object Calculate(float a, float b)
{
    double x=a/10.0+b/10.0; return x-(a+b)/10.0;
}`,note:"Unity의 일반 float는 32비트예요. 아래 코드는 실습과 맞추려고 double을 사용해요. Godot의 GDScript 스칼라 float는 64비트예요.",run:(t,n)=>{const a=t/10+n/10,e=(t+n)/10,o=a-e;return m(o?"차이 있음":"같은 값","각각 나눠 더함 "+a+" / 합을 나눔 "+e,"막대 단위는 10⁻¹⁷이에요. 부호를 포함한 오차는 "+o.toExponential(3)+"예요.",_("",25,["오차 크기",Math.abs(o)*1e17]))}},104:{intro:"0 근처와 1,000 근처에서 같은 실수 비교 기준을 써도 괜찮을까요?",controls:[["기준값","",0,1e3,100,10],["추가 차이","",0,.2,.05,.005],["상대 허용","%",0,.5,.1,.05]],concept:"절대 오차는 단위 그대로의 차이예요. 상대 오차는 값의 크기에 비해 얼마나 다른지를 봐요. 여기서는 절대 허용량 0.01과 상대 허용 비율을 같이 사용해요.",worked:"100과 100.05, 상대 허용 0.1%라면 허용량은 약 0.10005예요. 차이 0.05는 통과해요. 0과 0.05를 같은 설정으로 비교하면 허용량 0.01이라 실패해요.",task:"차이를 유지하고 기준값을 100에서 0으로 내려요. 상대 기준이 작아질 때 절대 기준이 역할을 해요.",quiz:["절대 허용량 0.01, 상대 허용 0에서 차이 0.009는?",["거부","허용","판정 불가"],1,"차이가 허용량 이하예요."],code:`// a = 기준값, b = 추가 차이, c = 상대 허용(%)
static object Calculate(float a, float b, float c)
{
    double tolerance=System.Math.Max(0.01,c*(a+b)/100.0); return b<=tolerance;
}`,note:"물리적인 도착 거리는 캐릭터 크기를 보고 정해요. 월드 좌표가 커졌다고 허용 반경까지 커져야 하는 것은 아니에요.",run:(t,n,a)=>{const e=Math.max(.01,a/100*(t+n));return m(n<=e?"허용":"거부","허용량 "+Number(e.toPrecision(6)),"작은 값을 읽기 쉽게 1,000배로 표시해요.",_("",1e3*Math.max(n,e),["차이 ×1000",n*1e3],["한계 ×1000",e*1e3]))}},105:{intro:"프레임마다 같은 시간을 더하는 타이머가 오래 지나면 얼마나 틀어질까요?",controls:[["틱 수","회",1e3,6e4,6e3,1e3],["주파수","Hz",30,120,60,30]],concept:"작은 오차는 매번 같은 방향으로만 나지 않아요. 누적값이 커지면 저장 가능한 숫자 사이의 간격도 커져요. 같은 고정 틱에서는 정수 개수를 따로 세는 편이 간단해요.",worked:"60 Hz에서 6,000틱은 정확히 100초예요. 실습은 1/60을 매번 32비트로 저장해 더한 시간과 마지막에 한 번 나눈 시간을 비교해요.",task:"틱 수를 60,000으로 늘리고 30 Hz와 60 Hz의 오차를 밀리초로 비교해요.",quiz:["50 Hz에서 1,000틱은?",["50초","0.05초","20초"],2,"1초에 50틱이므로 1,000 ÷ 50 = 20초예요."],code:`// a = 틱 수(회), b = 주파수(Hz)
static object Calculate(float a, float b)
{
    float t=0,h=1f/b; for(int i=0;i<a;i++) t+=h; return (t-a/(double)b)*1000;
}`,note:"가변 프레임에서 화면 프레임 수를 그대로 쓰면 실제 시간이 달라져요. 고정 물리 틱과 렌더 프레임을 구분해요.",run:(t,n)=>{let a=0;const e=Math.fround(1/n);for(let s=0;s<t;s++)a=Math.fround(a+e);const o=(a-t/n)*1e3;return m(i(o)+" ms","기준 시간 "+i(t/n)+"초","양수면 누적 시계가 앞서 있어요. 그래프는 오차의 절댓값이에요.",_(" ms",Math.max(1,Math.abs(o)),["누적 오차",Math.abs(o)],["정수 틱 기준",0]))}},106:{intro:"멀리 여행한 뒤 캐릭터가 한 발씩 움직이지 않고 순간이동해요. 작은 이동이 숫자 사이에 끼어 사라지는 현상을 봐요.",controls:[["거리 지수","",10,26,24],["원하는 이동","m",.125,2,.25,.125]],concept:"32비트 실수는 멀리 갈수록 표현 간격이 넓어져요. 플레이어 주변을 새 원점으로 삼아 가까운 물체를 작은 좌표로 표현하면 세밀한 움직임이 남아요.",worked:"2²⁴인 16,777,216 m에서 다음 큰 32비트 실수는 2 m 뒤예요. 0.25 m를 더해도 같은 값으로 반올림돼요. 원점을 먼저 빼면 0.25가 보존돼요.",task:"지수를 16에서 24로 높이고 작은 움직임이 사라지는 시점을 확인해요.",quiz:["이미 작은 차이가 사라진 두 좌표를 나중에 빼면 복원될까요?",["복원 불가","항상 복원","차이가 두 배"],0,"사라진 하위 정보는 뺄셈으로 되찾을 수 없어요. 변환 순서가 중요해요."],code:`// a = 거리 지수, b = 원하는 이동(m)
static object Calculate(float a, float b)
{
    double origin=System.Math.Pow(2,a); double world=origin+b; return (float)(world-origin);
}`,note:"원점을 옮길 때 카메라, 충돌체, 이전 프레임 위치와 궤적도 같은 기준으로 맞춰야 해요.",run:(t,n)=>{const a=2**t,e=Math.fround(a+n)-a;return m(i(e)+" m","원점 "+a+" m · 다음 간격 "+(2**(t-23)).toPrecision(3)+" m","밀리미터 단위로 이동량을 비교해요.",_(" mm",Math.max(2e3,e*1e3),["큰 좌표",1e3*e],["근처 원점",1e3*n]))}},107:{intro:"같은 입력을 다시 재생할 때 이동 거리를 정수 눈금으로 저장해 봐요.",controls:[["틱당 이동","mm",1,200,126],["소수 자릿수","",1,3,2],["틱 수","회",1,100,10]],concept:"고정소수점은 한 눈금의 크기를 고정해요. 예를 들어 S=100이면 1 m를 100칸으로 나눠요. 매 틱 움직임을 가장 가까운 정수 칸으로 바꾸고 정수끼리 합해요.",worked:"0.126 m를 100배 하면 12.6칸이라 13칸을 써요. 10틱이면 130칸, 즉 1.3 m예요. 원하는 1.26 m와 0.04 m 차이가 남아요.",task:"소수 자릿수를 2에서 3으로 늘려요. 일정한 결과가 항상 정확한 결과를 의미하는지 생각해 보세요.",quiz:["배율 1000에서 정수 125를 실제값으로 바꾸면?",["1.25","0.125","125000"],1,"125를 1000으로 나눠요."],code:`// a = 틱당 이동(mm), b = 소수 자릿수, c = 틱 수(회)
static object Calculate(float a, float b, float c)
{
    int s=(int)Mathf.Pow(10,b); int step=((int)a*s+500)/1000; return step*(int)c/(double)s;
}`,note:"정수 범위 초과, 나눗셈 반올림, 업데이트 순서까지 같아야 결정론을 기대할 수 있어요. 예제는 양수에서 절반을 위로 올려요.",run:(t,n,a)=>{const e=10**n,o=Math.floor((t*e+500)/1e3),s=o*a/e;return m(Number(s.toFixed(3))+" m","한 틱 "+o+"칸 · 배율 "+e,"누적값을 밀리미터로 비교해요.",_(" mm",Math.max(t*a,s*1e3),["목표",t*a],["정수 누적",s*1e3]))}},108:{intro:"브레이크를 강하게 걸었는데 차가 앞뒤로 튀며 빨라져요. 감속 강도와 시간 간격을 함께 조절해 원인을 찾아요.",controls:[["감쇠 강도","1/s",1,15,12],["단계 길이","초",.02,.2,.2,.01],["단계 수","회",2,10,6]],concept:"저항 가속도를 −kv로 정하고 명시적 오일러를 쓰면 한 단계의 배율은 1−kh예요. 절댓값이 1보다 작으면 크기는 줄어요. 음수면 부호가 뒤집히고 −1보다 작으면 진동하며 커져요.",worked:"k=12, h=0.2라면 배율은 −1.4예요. 속도 1에서 −1.4, 1.96으로 커져요. 같은 0.2초를 네 번으로 나누면 배율은 0.4가 되어 매번 줄어요.",task:"시간 간격을 0.05로 낮추고 연속 해와 비교하세요. 다음에는 강도 10, 간격 0.2로 정확히 −1인 경계도 보세요.",quiz:["배율 −0.5로 두 번 갱신한 뒤 처음 속도 8은?",["2","−2","4"],0,"8에서 −4, 다시 2예요. 크기는 줄지만 중간에 방향이 뒤집혀요."],code:`// a = 감쇠 강도(1/s), b = 단계 길이(초), c = 단계 수(회)
static object Calculate(float a, float b, float c)
{
    float v=1; for(int i=0;i<c;i++) v-=a*v*b; return v;
}`,note:"이 판정은 선형 감쇠 하나에 대한 결과예요. 복잡한 물리계에서는 시간 간격을 나누거나 더 적합한 적분기를 선택해요.",run:(t,n,a)=>{const e=1-t*n,o=Math.max(1,Math.abs(e)**a);return m(e<-1?"발산":e===-1?"진폭 유지":e<0?"진동 감쇠":"감속","한 단계 배율 "+i(e),"주황은 오일러 근사, 민트는 정확한 지수 감쇠예요.",k([0,a,-o,o],"단계 · 속도(m/s)",[b(Array.from({length:a+1},(s,l)=>c(l,e**l)),d),N(a,s=>c(s,Math.exp(-t*n*s)))]))}}},mn={...an,...en,...on,...rn,...cn,...sn,...ln},gt=["경과 시간","초",0,4,2,.1],un=["방향","°",-180,180,60,5],Nt={...mn,2:{intro:"공격력 100에 20% 버프를 받고 방어력 30인 적을 쳐요. 버프와 방어력 중 무엇부터 계산하는지에 따라 피해가 달라질까요?",controls:[["공격력","",50,200,100,5],["버프","%",0,100,20,5],["고정 방어력","",0,100,30,5]],run:(t,n,a)=>{const e=1+n/100,o=Math.max(0,t*e-a),s=Math.max(0,(t-a)*e);return m(i(o)+" 피해",t+" × "+i(e)+" − "+a+" → "+i(o),"두 규칙 모두 최종 피해의 최솟값은 0이에요.",_(" 피해",400,["버프 먼저",o],["방어 먼저",s]))},concept:"%는 100개 중 몇 개인지 나타내요. 20%는 20 ÷ 100 = 0.2예요. 원래 값 1배에 0.2배를 더하므로 20% 증가한 값은 원래 값의 1.2배예요.",worked:"버프부터 적용하면 100 × 1.2 − 30 = 90이에요. 방어력을 먼저 빼면 (100 − 30) × 1.2 = 84예요. 괄호 안을 먼저 계산하니 버프가 붙을 대상이 30만큼 줄고 보너스가 6 줄어요.",task:"방어력을 0으로 바꿔 두 막대를 맞춰 보세요. 이어서 공격력 50, 버프 0%, 방어력 100으로 설정하고 왜 음수가 안 되는지 확인해요.",quiz:["공격력 80에 25%를 먼저 더한 뒤 방어력 10을 빼면?",["70","90","100"],1,"80의 4분의 1은 20이에요. 80 + 20 − 10 = 90이에요. 100은 방어력을 빼기 전이에요."],code:`// percent에는 0.2 대신 20을 전달해요.
float scale = 1f + percent / 100f;
float damage = Mathf.Max(0f, power * scale - armor);`,note:"100f는 실수 나눗셈을 보장해요. 정수끼리 20 / 100을 계산하면 소수 부분이 사라져 0이 돼요."},3:{intro:"적은 12 m 앞에서 초당 2 m씩 도망가요. 초당 5 m인 플레이어가 같은 방향으로 달리면 몇 초 만에 따라잡을까요?",controls:[["처음 간격","m",3,20,12],["플레이어","m/s",1,8,5],["적","m/s",0,6,2]],run:(t,n,a)=>{const e=n>a?t/(n-a):0,o=n>a?Math.max(4,e*1.25):6;return m(n>a?i(e)+"초":"추격 불가","초당 줄어드는 간격 = "+n+" − "+a+" = "+(n-a)+" m","민트 실선은 플레이어, 주황 점선은 적이에요. 만나는 점의 가로좌표를 읽어 보세요.",k([0,o,0,Math.max(n*o,t+a*o)*1.1],"시간(초) · 위치(m)",[b([p,c(o,o*n)]),b([c(0,t),c(o,t+a*o)],d,!0),...n>a?[f(c(e,n*e),g)]:[]]))},concept:"아직 모르는 시간에 t라는 이름을 붙여요. 일정한 속력으로 달리면 위치는 처음 위치 + 속력 × 시간이에요. 두 위치가 같아지는 순간을 등호로 쓰면 일차방정식이 돼요.",worked:"플레이어는 5t, 적은 12 + 2t에 있어요. 5t = 12 + 2t의 양쪽에서 2t를 빼면 3t = 12예요. 양쪽을 3으로 나누면 t = 4초, 만나는 위치는 20 m예요.",task:"두 속력을 5로 맞춰 보세요. 평행한 두 선은 만나지 않아요. 적의 속력을 4로 내리면 몇 초가 걸릴까요?",quiz:["간격 10 m, 내 속력 6 m/s, 적의 속력 4 m/s라면?",["1초","2초","5초"],2,"매초 6 − 4 = 2 m씩 좁혀져요. 10 ÷ 2 = 5초예요. 속력을 더하는 건 서로 마주 달릴 때예요."],code:`// 양수 간격, 같은 방향, 일정한 속력을 가정해요.
float closing = mySpeed - enemySpeed;
float seconds = closing > 0f ? gap / closing : float.PositiveInfinity;`,note:"두 캐릭터의 중심이 만나는 시간이에요. 사거리에 들어가기만 하면 된다면 처음 간격에서 사거리를 빼고 0 이상으로 제한해요."},4:{intro:"레벨이 오를 때마다 체력이 10씩 늘 때와 10%씩 늘 때를 비교해 봐요. 처음 체력은 둘 다 100이에요.",controls:[["레벨","",1,20,10],["매 레벨 증가율","%",5,20,10]],run:(t,n)=>{const a=1+n/100,e=o=>100*a**(o-1);return m(i(e(t))+" HP","100 × "+i(a)+"^"+(t-1)+" ≈ "+i(e(t)),"민트 곡선은 매번 같은 비율, 주황 점선은 매번 "+n+" HP씩 더해요. 점은 선택한 레벨이에요.",k([1,20,0,e(20)*1.07],"레벨 · 체력(HP)",[N(19,o=>c(o+1,e(o+1))),b([c(1,100),c(20,100+19*n)],d,!0),f(c(t,e(t)),g)]))},concept:"입력을 넣으면 결과 하나를 돌려주는 규칙이 함수예요. 여기서는 레벨을 넣으면 체력이 나와요. 같은 수를 여러 번 곱할 때 횟수를 지수로 써요. 여기서 ^는 거듭제곱을 나타내요. 1.1^3은 1.1을 세 번 곱한다는 뜻이에요.",worked:"1레벨에서 시작하므로 3레벨까지 두 번 성장해요. 100 → 110 → 121이에요. 거꾸로 121 ÷ 100 = 1.21이 되려면 1.1을 몇 번 곱해야 하는지 묻는 게 로그예요. 밑이 1.1인 로그의 답은 2예요.",task:"레벨 2에서 두 규칙이 만나는 이유를 찾아보세요. 레벨 20으로 바꿔 증가율 5%와 20%의 차이도 비교해요.",quiz:["첫 체력 100, 레벨마다 20%씩 증가하면 3레벨 체력은?",["144","140","120"],0,"100 × 1.2 × 1.2 = 144예요. 두 번째 보너스는 120의 20%라서 24예요."],code:`// 중간에 반올림하지 않고 최종 표시만 반올림해요.
float k = 1f + percent / 100f;
float hp = 100f * Mathf.Pow(k, level - 1);
float steps = Mathf.Log(hp / 100f, k);`,note:"이 예제는 증가율이 양수예요. 증가율이 0이면 밑이 1이 되어 성장 횟수를 역산할 수 없어요."},5:{intro:"높은 발판에서 위로 던진 돌이 땅에 닿는 순간을 찾아봐요. 여기서는 중력이 매초 위쪽 속도를 10 m/s씩 줄여요.",controls:[["발판 높이","m",0,15,5],["처음 위쪽 속도","m/s",2,15,10]],run:(t,n)=>{const a=Math.sqrt(n*n+20*t),e=(n+a)/10,o=s=>t+n*s-5*s*s;return m(i(e)+"초","높이 = "+t+" + "+n+"t − 5t²","민트 곡선이 바닥으로 돌아오는 주황 점이 착지예요. 보라 점은 최고점이에요.",k([0,4,0,28],"시간(초) · 높이(m)",[N(e,s=>c(s,o(s))),f(c(e,0),d),f(c(n/10,o(n/10)),g)]))},concept:"t²처럼 미지수를 두 번 곱한 항이 있는 이차방정식은 답이 두 개일 수 있어요. 높이에서 빼는 5t²은 중력 때문에 원래의 직선 운동보다 아래로 내려간 거리예요. 5는 중력 크기 10의 절반이에요.",worked:"처음 높이가 5라면 5 + 10t − 5t² = 0이에요. −5로 나누고 정리하면 t² − 2t = 1이에요. 양쪽에 1을 더하면 (t − 1)² = 2, 따라서 t = 1 ± √2예요. 음수 시각은 던지기 전이므로 약 2.41초를 골라요.",task:"높이를 0으로 낮춰 보세요. 0초와 2초 모두 지면에 있지만, 던진 뒤 착지하는 시각은 2초예요.",quiz:["높이 식이 10t − 5t²일 때 1초 후 높이는?",["0 m","5 m","10 m"],1,"t 자리에 1을 넣으면 10 × 1 − 5 × 1² = 5 m예요."],code:`// g는 아래로 당기는 가속도의 양의 크기예요.
float g = 10f;
float landTime = (vy + Mathf.Sqrt(vy * vy + 2f * g * height)) / g;`,note:"바닥 높이는 0, 공기 저항은 없다고 정했어요. 실제 맵에서 다른 발판을 먼저 만나면 그 충돌 시점을 써야 해요."},6:{intro:"미니맵에서 적은 동쪽 3 m, 북쪽 4 m 위치에 있어요. 적이 공중으로 떠오르면 사거리 6 m인 공격이 계속 닿을까요?",controls:[["동쪽 x","m",0,6,3],["북쪽 z","m",0,6,4],["높이 y","m",0,8,4]],run:(t,n,a)=>{const e=Math.hypot(t,n),o=Math.hypot(e,a);return m(o<=6?"사거리 안":"사거리 밖","√("+t+"² + "+n+"² + "+a+"²) ≈ "+i(o)+" m","먼저 바닥에서 거리를 재고, 높이를 포함한 실제 거리와 비교해요.",_(" m",12,["바닥 거리",e],["실제 거리",o],["사거리",6]))},concept:"좌표는 기준점에서 각 축을 따라 얼마나 떨어졌는지 적은 주소예요. 여기서는 x가 동쪽, y가 위쪽, z가 북쪽이에요. 위에서 본 지도에는 높이가 빠져서 x와 z만 남아요.",worked:"1강처럼 바닥 거리는 √(3² + 4²) = 5 m예요. 이번에는 5 m를 밑변으로 두고 높이 4 m를 세워요. 직선거리는 √(25 + 16) = √41 ≈ 6.40 m예요.",task:"높이만 3 m와 4 m 사이에서 바꿔 보세요. 지도상 거리는 같은데 실제 공격 결과가 달라져요.",quiz:["두 캐릭터가 같은 지도 위치에 있고 높이 차이만 7 m라면 실제 거리는?",["0 m","49 m","7 m"],2,"바닥 거리가 0이므로 √(0 + 7²) = 7 m예요."],code:`// Unity의 y축을 높이로 쓰는 월드 좌표예요.
Vector3 delta = target - player;
float ground = new Vector2(delta.x, delta.z).magnitude;
float direct = delta.magnitude;`,note:"게임 규칙에 따라 바닥에 그려진 원기둥 범위 공격에는 바닥 거리를, 구형 폭발에는 실제 거리를 쓸 수 있어요."},7:{intro:"(2, 1)에 있는 몬스터가 깃발을 향해 남은 길의 절반을 움직여요. 깃발 좌표를 그대로 더하면 왜 지나칠까요?",controls:[["깃발 x","",-4,5,5],["깃발 y","",-4,5,3],["이동 비율","%",0,100,50,5]],run:(t,n,a)=>{const e=c(2,1),o=c(t,n),s=c(t-2,n-1),l=c(2+s[0]*a/100,1+s[1]*a/100);return m(C(l),"목표 − 출발 = "+C(s),"보라 점에서 주황 깃발까지의 경로 중 민트 화살표만큼 이동해요.",S(6,[b([e,o],d,!0),f(e,g),f(o,d),y(e,l),f(l)]))},concept:"위치는 장소를 가리키고, 변위 벡터는 한 장소에서 다른 장소까지 얼마나 어느 방향으로 움직일지를 알려 줘요. 두 좌표를 뺄 때는 x끼리, y끼리 계산해요.",worked:"깃발 (5, 3)에서 출발점 (2, 1)을 빼면 (3, 2)예요. 여기에 0.5를 곱하면 (1.5, 1)이에요. 출발점에 더하면 다음 위치 (3.5, 2)가 나와요.",task:"깃발을 (−2, 1)로 옮겨 보세요. y가 그대로면 가로 성분만 남고, 음수는 왼쪽 이동을 뜻해요.",quiz:["(4, 3)에서 (1, 5)로 가는 변위는?",["(−3, 2)","(3, −2)","(5, 8)"],0,"도착에서 출발을 빼요. (1 − 4, 5 − 3) = (−3, 2)예요. 출발에 다시 더해 검산할 수 있어요."],code:`// 이번 이동을 시작한 지점을 기준으로 계산해요.
Vector2 offset = flag - start;
Vector2 next = start + offset * (percent / 100f);`,note:"매 프레임 현재 위치를 출발점으로 바꾸면 매번 남은 거리의 일부만 줄어들어 점점 느려져요."},8:{intro:"방향키 두 개를 누르면 1초 동안 더 멀리 가는 문제가 생겨요. 입력 벡터의 길이를 맞춰서 해결해 봐요.",controls:[["좌우 키","",-1,1,1],["상하 키","",-1,1,1],["속력","m/s",1,7,5]],run:(t,n,a)=>{const e=Math.hypot(t,n),o=a/(e||1),s=c(t*o,n*o);return m(i(e?a:0)+" m","입력 길이 = "+i(e)+" → 이동 "+C(s),"주황 점선은 보정 전, 민트 화살표는 보정 후예요. 보라 원은 1초 동안 갈 수 있는 거리예요.",S(8,[N(360,l=>q(a,l),g,!0),b([p,c(t*a,n*a)],d,!0),f(c(t*a,n*a),d),y(p,s),f(s)]))},concept:"화살표가 가리키는 방향은 유지하고 길이를 1로 맞추는 연산이 정규화예요. 길이가 0이 아니라면 각 성분을 원래 길이로 나눠요.",worked:"입력 (1, 1)의 길이는 √2예요. 두 성분을 √2로 나누면 각각 약 0.707이에요. 여기에 5를 곱하면 각 축으로 약 3.54 m, 직선으로는 5 m를 이동해요.",task:"상하 키만 0으로 바꿔 두 끝점을 비교하세요. 양쪽 모두 0으로 바꾸면 방향이 없으니 그대로 멈춰요.",quiz:["입력 (3, 4)를 정규화하면?",["(1, 1)","(0.6, 0.8)","(0.3, 0.4)"],1,"길이 5로 나눠요. 0.6² + 0.8² = 1이라서 길이가 1이에요."],code:`// 키보드는 방향만, 스틱은 기울인 정도도 사용해요.
Vector2 keysVelocity = input.normalized * speed;
Vector2 stickVelocity = Vector2.ClampMagnitude(input, 1f) * speed;`,note:"스틱을 살짝 밀었을 때도 정규화하면 최고 속력이 돼요. 길이가 1을 넘는 경우에만 제한하면 작은 입력이 보존돼요."},9:{intro:"보스가 같은 간격으로 총알을 발사해요. 첫 탄의 방향과 탄 수를 바꾸면서 원 위의 위치를 확인해요.",controls:[["총알 수","개",3,16,8],["첫 탄 각도","°",0,360,30,5],["반지름","m",1,5,4]],run:(t,n,a)=>{const e=Array.from({length:t},(o,s)=>q(a,n+360*s/t));return m(i(360/t)+"° 간격","첫 탄 = "+C(e[0]),"오른쪽이 0°, 위쪽이 90°예요. 주황 화살표가 첫 탄이에요.",S(6,[N(360,o=>q(a,o),g,!0),...e.map((o,s)=>y(p,o,s?Z:d))]))},concept:"반지름을 가로와 세로로 나눠 봐요. 코사인(cos)은 가로 성분을 반지름으로 나눈 값이고 사인(sin)은 세로 성분을 반지름으로 나눈 값이에요. 라디안은 원호 길이를 반지름으로 나눈 각도 단위예요. 한 바퀴는 360° = 2π 라디안이에요.",worked:"8발이면 360° ÷ 8 = 45° 간격이에요. 첫 탄이 30°이고 반지름이 4라면 x = 4 × cos(30°) ≈ 3.46, y = 4 × sin(30°) = 2예요.",task:"첫 탄을 0°, 90°, 180°로 옮기며 가로와 세로 중 어느 값이 0이 되는지 보세요.",quiz:["한 바퀴에 12발을 균등하게 배치하면 간격은?",["12°","15°","30°"],2,"360 ÷ 12 = 30이에요. 0°부터 330°까지 놓으면 360°는 첫 탄과 겹쳐서 필요 없어요."],code:`// i는 0부터 count - 1까지예요.
float a = (startDeg + 360f * i / count) * Mathf.Deg2Rad;
Vector2 direction = new Vector2(Mathf.Cos(a), Mathf.Sin(a));
Vector2 position = center + radius * direction;`,note:"스프라이트가 위를 보고 그려졌다면 스프라이트의 기준 방향과 수학의 0°가 다르다는 점을 고려해요."},10:{intro:"마우스의 월드 좌표를 알고 있을 때 포탑을 몇 도 돌려야 할까요? 같은 기울기라도 반대편을 조준할 수 있어야 해요.",controls:[["마우스 x","",-5,5,-4],["마우스 y","",-5,5,3]],run:(t,n)=>m(t||n?i(Math.atan2(n,t)/P)+"°":"방향 없음","Atan2("+n+", "+t+")","민트 화살표가 조준선이에요. 주황 점선은 가로와 세로 차이예요.",S(6,[b([p,c(t,0),c(t,n)],d,!0),y(p,c(t,n)),f(c(t,n))])),concept:"탄젠트(tan)는 세로 차이 ÷ 가로 차이예요. (−4, 3)과 (4, −3)은 비율이 똑같아도 방향은 반대예요. Atan2는 나누기 전에 두 수를 따로 받아 부호를 모두 확인해요.",worked:"(−4, 3)은 왼쪽 위에 있으니 90°와 180° 사이예요. Atan2(3, −4)는 약 2.50 라디안이고 180 ÷ π를 곱하면 약 143.13°예요.",task:"x를 0으로 놓고 y를 위아래로 바꿔 보세요. 0으로 직접 나누지 않아도 위와 아래를 구분해요.",quiz:["오른쪽을 0°로 할 때 (0, −3)은?",["−90°","0°","90°"],0,"아래로 향하므로 시계 방향으로 90°예요. −90°와 270°는 같은 방향이에요."],code:`// 마우스와 포탑은 같은 좌표계에 있어야 해요.
Vector2 d = mouseWorld - turret;
if (d.sqrMagnitude > 0f)
    aimDeg = Mathf.Atan2(d.y, d.x) * Mathf.Rad2Deg;`,note:"인수 순서는 y, x예요. 마우스가 중심과 겹쳤다면 기존 각도를 유지해요."},11:{intro:"경비병이 오른쪽을 바라보고 있어요. 시야각이 90°라면 정면에서 60° 벗어난 플레이어가 보일까요?",controls:[un,["전체 시야각","°",20,180,90,10],["대상 거리","m",1,7,4]],run:(t,n,a)=>{const e=Math.cos(t*P),o=Math.cos(n*P/2);return m(e>=o&&a<=5?"발견":"미발견","내적 "+i(e)+" / 기준 "+i(o),"보라색 부채꼴은 거리 5 m 안의 시야예요. 주황 점의 거리와 각도를 모두 검사해요.",S(8,[b([p,...Array.from({length:61},(s,l)=>q(5,n*(l/60-.5))),p],g),y(p,c(5,0)),f(q(a,t),d)]))},concept:"내적은 같은 축끼리 곱해서 더한 숫자예요. 두 방향의 길이를 1로 만들면 내적은 사이각의 cos가 돼요. 정면은 1, 직각은 0, 정반대는 −1이에요.",worked:"전체 90°는 정면에서 좌우로 45°씩이에요. 경계의 cos(45°)는 약 0.71이에요. 60°면 cos(60°) = 0.5로 기준보다 작아 시야 밖이에요.",task:"방향을 45°로 놓고 거리만 5에서 6으로 바꿔 보세요. 각도 판정을 통과해도 거리에서 탈락해요.",quiz:["시야각 120°이고 대상이 정면에서 50° 떨어진 3 m 앞에 있다면?",["각도 밖","발견","거리 밖"],1,"반각은 60°이고 거리는 5 m 이내예요. 여기서는 벽에 가려지는 경우를 제외했어요."],code:`// forward는 0이 아닌 방향이에요.
float limit = Mathf.Cos(fov * 0.5f * Mathf.Deg2Rad);
float dot = Vector3.Dot(forward.normalized, delta.normalized);
bool seen = delta.sqrMagnitude <= 25f && dot >= limit;`,note:"두 위치가 정확히 겹치면 방향이 없어요. 그때의 감지 여부는 별도로 정해요. 벽을 고려하려면 시야 검사 뒤에 광선 검사도 필요해요."},12:{intro:"자동차가 목표를 향해 어느 쪽으로 회전해야 할까요? 위가 +y인 2D 평면에서 두 방향이 이루는 넓이에 부호를 붙여 봐요.",controls:[["현재 방향","°",-180,180,30,5],["목표 방향","°",-180,180,120,5]],run:(t,n)=>{const[a,e]=q(1,t),[o,s]=q(1,n),l=a*s-e*o;return m(Math.abs(l)<1e-6?a*o+e*s>0?"같은 방향":"정반대":l>0?"반시계 방향":"시계 방향","외적 z = "+i(l),"민트가 현재 방향, 주황이 목표예요. 점선으로 완성한 평행사변형의 넓이는 외적 크기에 비례해요.",S(7,[b([q(3,t),c(3*(a+o),3*(e+s)),q(3,n)],g,!0),y(p,q(3,t)),y(p,q(3,n),d)]))},concept:"3D 외적은 두 벡터에 모두 수직인 벡터를 만들어요. 두 벡터가 xy 평면에 있으면 결과는 z축 방향만 남아요. 순서를 바꾸면 부호도 바뀌어요.",worked:"현재 방향 a = (1, 0), 목표 b = (0, 1)이면 z = a.x × b.y − a.y × b.x = 1이에요. 오른쪽에서 위쪽으로 도는 반시계 방향이에요. 3D 삼각형의 두 변을 외적하고 정규화하면 면에 수직인 단위 법선을 얻어요.",task:"현재 0°에서 목표를 180°로 바꿔 보세요. 외적은 0이라 어느 쪽으로 돌아도 같아요. 내적이 −1이라 같은 방향과 구별돼요.",quiz:["현재 (1, 0), 목표 (0, −1)이면 외적 z는?",["1","0","−1"],2,"1 × (−1) − 0 × 0 = −1이에요. 화면에서 y축이 아래로 증가하면 시각적인 회전 방향은 바뀌어요."],code:`// a와 b는 xy 평면의 단위 방향이에요.
float turn = a.x * b.y - a.y * b.x;
// 삼각형의 세 점은 Vector3예요.
Vector3 normal = Vector3.Cross(p1 - p0, p2 - p0).normalized;`,note:"한 직선 위의 세 점으로는 면의 방향을 정할 수 없어요. 외적의 크기가 거의 0인 경우를 먼저 걸러요."},13:{intro:"오른쪽으로 달리는 캐릭터가 비탈길을 만났어요. 속도 중에서 비탈을 따라가는 부분만 남기려면 어떻게 할까요?",controls:[["경사","°",-60,60,30,5],["입력 방향","°",-90,90,0,5],["속력","m/s",1,6,5]],run:(t,n,a)=>{const e=q(a,n),o=a*Math.cos((t-n)*P),s=q(o,t);return m(i(Math.abs(o))+" m/s","경사 방향 성분 = "+i(o),"주황 입력의 끝에서 경사선에 수직으로 내린 발까지가 민트 투영 벡터의 끝이에요.",S(7,[b([q(-7,t),q(7,t)],g),y(p,e,d),b([e,s],d,!0),y(p,s),f(s)]))},concept:"투영은 한 방향으로 드리운 그림자예요. 경사 방향의 길이를 1로 만들고 원래 속도와 내적하면 그 방향의 길이가 나와요. 그 숫자를 다시 단위 방향에 곱하면 벡터가 돼요.",worked:"수평 속력 5에 경사 30°라면 5 × cos(30°) ≈ 4.33 m/s예요. 벡터로는 (3.75, 2.17) 정도예요. 경사면을 뚫고 들어가는 성분은 사라져요.",task:"경사를 30°, 입력을 −60°로 놓아 보세요. 두 방향이 직각이면 경사를 따라가는 속도는 0이에요.",quiz:["평평한 땅에 속도 (3, −4)를 투영하면?",["(3, 0)","(0, −4)","(3, −4)"],0,"수평 방향은 (1, 0)이에요. 내적 3에 이 방향을 곱하면 (3, 0)이 남아요."],code:`// slope는 경사를 따라가는 0이 아닌 벡터예요.
Vector2 u = slope.normalized;
Vector2 along = Vector2.Dot(velocity, u) * u;
Vector2 removed = velocity - along;`,note:"3D에서 한 평면 위로 투영하려면 면의 단위 법선 방향 성분을 원래 속도에서 빼면 돼요."},14:{intro:"보스 체력이 100에서 20으로 줄었어요. 게이지가 일정한 속도로 내려가면서 정확히 2초에 멈추게 해 봐요.",controls:[["목표 체력","HP",0,100,20,5],["소요 시간","초",1,4,2,.5],["경과 시간","초",0,4,1,.1]],run:(t,n,a)=>{const e=Math.min(1,a/n),o=100+(t-100)*e;return m(i(o)+" HP","100 + ("+t+" − 100) × "+i(e),"보라 점선은 목표 체력, 민트 점은 지금 표시할 값이에요.",k([0,4,0,100],"시간(초) · 표시 체력(HP)",[b([c(0,t),c(4,t)],g,!0),b([c(0,100),c(n,t),c(4,t)]),f(c(a,o),d)]))},concept:"선형 보간(Lerp)은 시작값과 끝값 사이의 위치를 비율로 고르는 방법이에요. 진행률 0이면 시작, 1이면 끝이에요. 내려갈 때는 끝값에서 시작값을 뺀 변화량이 음수예요.",worked:"1초가 지나면 진행률은 1 ÷ 2 = 0.5예요. 전체 변화량은 20 − 100 = −80, 절반인 −40을 시작값에 더하면 60이에요.",task:"소요 시간을 3초로 늘리고 경과 시간을 1.5초와 4초로 바꿔 보세요. 3초 이후에는 진행률이 1에 고정돼요.",quiz:["40에서 80까지 25% 진행한 값은?",["20","50","60"],1,"차이 40의 25%는 10이에요. 시작값 40에 10을 더해요."],code:`// 피격 시점의 체력을 start에 고정해요.
elapsed += Time.deltaTime;
float ratio = Mathf.Clamp01(elapsed / duration);
float shown = Mathf.Lerp(start, target, ratio);`,note:"duration이 0이면 즉시 목표값을 쓰세요. 실제 체력과 표시용 체력을 나눠 두면 사망 판정이 늦어지지 않아요."},15:{intro:"같은 캐릭터가 120 FPS 컴퓨터에서 두 배 빠르게 달린다는 제보가 왔어요. 1초 동안 이동하는 거리를 비교해 봐요.",controls:[["초당 프레임","FPS",30,180,120,30],["목표 속력","m/s",1,10,6]],run:(t,n)=>m(i(n/t*100)+" cm/프레임",n+" m/s × (1 ÷ "+t+")초","60 FPS에 맞춰 프레임당 거리를 고정한 경우와, 실제 경과 시간을 곱한 경우예요.",_(" m",30,["고정 거리",n*t/60],["시간 반영",n])),concept:"FPS는 1초에 그리는 화면 수예요. 프레임 간 시간이 일정하다면 1프레임의 시간은 1 ÷ FPS초예요. 속력(m/s)에 시간(s)을 곱하면 초 단위가 사라지고 거리(m)가 남아요.",worked:"초당 6 m라면 60 FPS에서 한 번에 0.1 m예요. 이를 120번 그대로 더하면 12 m가 돼요. 120 FPS에서는 한 번에 6 ÷ 120 = 0.05 m씩 더해야 6 m예요.",task:"FPS를 30과 180 사이에서 바꿔 보세요. 두 막대 중 어떤 값이 그대로인지, 프레임당 거리는 어떻게 달라지는지 확인해요.",quiz:["초당 8 m로 움직일 때 한 프레임이 0.025초 걸렸다면?",["0.025 m","8 m","0.2 m"],2,"8 × 0.025 = 0.2 m예요. 시간이 두 배 걸린 프레임에는 거리도 두 배가 돼요."],code:`// Update에서 프레임 사이의 실제 게임 시간을 써요.
float dt = Time.deltaTime;
position += direction.normalized * speed * dt;`,note:"이 예제는 위치를 직접 갱신해요. 물리 엔진에 초당 속도를 전달할 때는 그 속도에 시간을 다시 곱하지 않아요."},16:{intro:"자동차가 일정하게 가속해요. 2초 뒤 계기판에 보이는 속력을 처음부터 유지한 것처럼 계산해도 될까요?",controls:[["초기 속력","m/s",0,5,2],["가속도","m/s²",0,5,3],gt],run:(t,n,a)=>{const e=t+n*a,o=(t+e)*a/2;return m(i(o)+" m","끝 속력 = "+t+" + "+n+" × "+a+" = "+i(e)+" m/s","민트 선 아래에서 주황 세로선까지의 넓이가 이동 거리예요.",k([0,4,0,26],"시간(초) · 속력(m/s)",[...Array.from({length:25},(s,l)=>b([c(l*a/25,0),c(l*a/25,t+n*l*a/25)],"var(--tint)")),b([c(0,t),c(4,t+4*n)]),b([c(a,0),c(a,e)],d,!0),f(c(a,e),d)]))},concept:"가속도 3 m/s²는 1초마다 속도가 3 m/s씩 변한다는 뜻이에요. 한 방향으로 일정하게 가속할 때 평균 속력은 시작과 끝 속력의 중간값이에요.",worked:"2 m/s에서 출발해 2초 동안 가속하면 8 m/s가 돼요. 평균은 (2 + 8) ÷ 2 = 5 m/s, 이동 거리는 5 × 2 = 10 m예요. 그래프에서 직사각형 4와 삼각형 6을 더해도 같아요.",task:"초기 속력을 0으로 두고 시간을 1초에서 2초로 바꿔 보세요. 속력은 두 배지만 이동 거리는 네 배가 돼요.",quiz:["정지 상태에서 2 m/s²로 3초간 가속한 거리라면?",["9 m","6 m","18 m"],0,"끝 속력은 6 m/s, 평균 속력은 3 m/s예요. 3초를 곱하면 9 m예요."],code:`// 한 구간에서 가속도가 일정할 때의 정확한 계산이에요.
float next = speed + acceleration * dt;
position += (speed + next) * 0.5f * dt;
speed = next;`,note:"방향이 바뀌면 부호를 가진 속도를 써야 해요. 그때 그래프의 부호 있는 넓이는 출발점에서 얼마나 옮겨 갔는지 알려 줘요."},17:{intro:"높이 2 m의 장애물을 넘고 0.8초 만에 착지하는 점프를 만들어요. 중력과 처음 속도를 직접 추측하는 대신 원하는 움직임에서 거꾸로 구해 봐요.",controls:[["최고 높이","m",1,5,2,.5],["총 체공 시간","초",.4,2,.8,.1],["진행률","%",0,100,50,5]],run:(t,n,a)=>{const e=8*t/n**2,o=4*t/n,s=u=>o*u-e*u*u/2,l=n*a/100;return m(i(s(l))+" m","초기 속력 "+i(o)+" m/s · 중력 "+i(e)+" m/s²","주황 점은 "+i(l)+"초에 있어요. 보라 점선은 올라가는 시간과 내려오는 시간의 경계예요.",k([0,2,0,5.5],"시간(초) · 높이(m)",[N(n,u=>c(u,s(u))),b([c(n/2,0),c(n/2,t)],g,!0),f(c(l,s(l)),d)]))},concept:"출발과 착지 높이가 같고 중력이 일정하면 체공 시간의 절반 동안 올라가요. 최고점에서 위쪽 속도는 0이에요. 올라가는 동안의 평균 속력은 처음 속력의 절반이에요.",worked:"올라가는 0.4초에 2 m를 가므로 평균은 5 m/s, 처음은 10 m/s예요. 0.4초 동안 10을 0으로 줄여야 하니 중력 크기는 10 ÷ 0.4 = 25 m/s²예요.",task:"최고 높이를 유지하고 시간을 0.8초에서 1.6초로 늘려요. 처음 속력은 절반, 중력 크기는 4분의 1이 돼요.",quiz:["최고 높이 3 m, 총 체공 시간 2초라면 처음 속력은?",["3 m/s","6 m/s","12 m/s"],1,"1초 만에 3 m를 올라가므로 평균은 3 m/s예요. 처음 속력은 그 두 배예요."],code:`// 위를 +y로 두고, seconds는 양수예요.
float rise = seconds * 0.5f;
float launch = 2f * height / rise;
float gravityY = -launch / rise;`,note:"장애물의 윗면과 최고점이 같으면 여유가 없어요. 실제 통과 여부에는 충돌체 모양과 수평 위치도 중요해요."},18:{intro:"수류탄을 같은 힘으로 던져도 각도에 따라 체공 시간이 달라져요. 수평 이동과 수직 운동을 따로 계산해 합쳐 봐요.",controls:[["발사 속력","m/s",6,20,15],["발사 각도","°",5,85,30,5],["비행 진행률","%",0,100,50,5]],run:(t,n,a)=>{const[e,o]=q(t,n),s=2*o/10,l=u=>c(e*u,o*u-5*u*u);return m(i(e*s)+" m 비행","가로 "+i(e)+" · 위 "+i(o)+" m/s","총 "+i(s)+"초 동안 날아가요. 주황 점은 현재 위치, 보라 점은 착지점이에요.",k([0,40,0,21],"수평 거리(m) · 높이(m)",[N(s,l),f(l(s),g),f(l(s*a/100),d)],!0))},concept:"9강에서 각도를 두 성분으로 나눴어요. 가로 속도는 그대로 두고 위쪽 속도만 매초 10 m/s씩 줄여요. 같은 시각에 계산한 x와 y를 한 점으로 찍으면 포물선이 돼요.",worked:"15 m/s, 30°라면 위쪽은 7.5 m/s, 가로는 약 12.99 m/s예요. 0.75초에 최고점을 지나 1.5초에 착지해요. 따라서 가로로 약 19.49 m를 가요.",task:"30°와 60°를 비교해요. 도착 거리는 같아도 담장을 넘는 높이가 달라요. 45°도 시험해 보세요.",quiz:["가로 속도 8 m/s, 위쪽 속도 10 m/s, 중력 크기 10 m/s²일 때 같은 높이에 착지하는 거리는?",["8 m","10 m","16 m"],2,"1초 상승하고 1초 하강해요. 가로로 8 × 2 = 16 m를 가요."],code:`// 발사 후 t초의 예상 위치를 미리 그려요.
float a = degrees * Mathf.Deg2Rad;
Vector2 v = new Vector2(Mathf.Cos(a), Mathf.Sin(a)) * speed;
Vector2 pos = start + v * t + Vector2.down * (5f * t * t);`,note:"45°에서 사거리가 가장 긴 결론은 출발과 도착 높이가 같고 저항이 없을 때예요."},19:{intro:"같은 힘으로 상자를 밀 때 얼음 바닥과 거친 바닥의 차이를 만들어 봐요. 처음에는 상자가 멈춰 있어요.",controls:[["미는 힘","N",0,100,60,5],["질량","kg",1,10,5],["마찰계수","",0,1,.4,.1]],run:(t,n,a)=>{const e=Math.min(t,a*n*10),o=t-e;return m(i(o/n)+" m/s²","("+t+" − "+i(e)+") ÷ "+n,"수평 힘만 비교해요. 마찰은 미는 힘을 상쇄하는 만큼만 작용하다 한계에 도달해요.",_(" N",100,["미는 힘",t],["마찰 크기",e],["남은 힘",o]))},concept:"힘의 단위 N은 뉴턴이라고 읽어요. 1 kg에 1 m/s²의 가속도를 주는 힘이 1 N이에요. 뉴턴의 두 번째 법칙은 모든 힘을 방향까지 고려해 더한 값이 질량 × 가속도라는 뜻이에요.",worked:"수평 바닥에서 중력 크기 10, 질량 5 kg이면 바닥이 떠받치는 힘은 50 N이에요. 마찰계수 0.4를 곱하면 마찰 한계는 20 N이에요. 60 N으로 밀면 (60 − 20) ÷ 5 = 8 m/s²예요.",task:"미는 힘을 10 N까지 줄여 보세요. 정지 마찰이 정확히 10 N만큼 버텨서 상자가 뒤로 가지 않아요.",quiz:["마찰이 없는 곳에서 20 N으로 4 kg을 밀면?",["5 m/s²","16 m/s²","80 m/s²"],0,"가속도는 힘을 질량으로 나눈 값이에요. 20 ÷ 4 = 5예요."],code:`// 정지 상태에서 한쪽으로 밀기 시작할 때예요.
float limit = mu * mass * 10f;
float friction = Mathf.Min(push, limit);
float accel = (push - friction) / mass;`,note:"실습은 최대 정지 마찰계수와 운동 마찰계수를 같게 뒀어요. 이미 미끄러지는 중에는 운동 방향의 반대로 마찰을 적용해요."},20:{intro:"방패로 적을 한 번 밀쳐요. 달려오는 적을 멈추게 하려면 얼마나 큰 충격이 필요할까요?",controls:[["질량","kg",1,10,4],["기존 속도","m/s",-5,5,-3],["충격량","N·s",0,30,20]],run:(t,n,a)=>{const e=t*n,o=(e+a)/t;return m(i(o)+" m/s","("+e+" + "+a+") ÷ "+t,"주황은 피격 전, 민트는 피격 후 속도예요. 왼쪽이 음수예요.",k([-Math.max(6,Math.abs(o)+1),Math.max(6,Math.abs(o)+1),0,3],"속도(m/s) · 아래는 피격 전, 위는 피격 후",[y(c(0,1),c(n,1),d),y(c(0,2),c(o,2)),f(c(o,2))]))},concept:"질량과 속도를 곱한 값이 운동량이에요. 힘이 작용한 동안 운동량이 얼마나 바뀌었는지를 충격량이라고 해요. 일정한 힘이라면 힘 × 시간으로 구해요. 오른쪽을 양수로 정했어요.",worked:"4 kg인 적이 왼쪽으로 3 m/s면 운동량은 −12 kg·m/s예요. 오른쪽으로 20 N·s를 더하면 +8이 돼요. 질량으로 나누면 오른쪽으로 2 m/s예요.",task:"충격량을 12로 맞춰 보세요. 적이 멈춰요. 그 상태에서 질량만 두 배로 늘리면 여전히 다가와요.",quiz:["정지한 2 kg 물체에 6 N·s를 가하면 속도 변화는?",["12 m/s","3 m/s","6 m/s"],1,"충격량 ÷ 질량 = 6 ÷ 2 = 3 m/s예요."],code:`// 한 번의 타격에 한 번만 적용해요.
float momentum = mass * velocity;
velocity = (momentum + impulse) / mass;`,note:"충격량에는 이미 시간이 반영돼 있어요. 같은 타격을 매 프레임 적용하면 프레임 수에 따라 넉백이 달라져요."},21:{intro:"동그란 슬라임 두 마리의 모서리 쪽에서 충돌이 너무 일찍 발생해요. 원과 원을 감싸는 사각형을 동시에 비교해요.",controls:[["중심 차이 x","m",0,5,3.5,.5],["중심 차이 y","m",0,5,3.5,.5],["각 반지름","m",1,2.5,2,.5]],run:(t,n,a)=>{const e=t<=2*a&&n<=2*a,o=t*t+n*n<=4*a*a,s=(l,u,h)=>[N(360,x=>c(l+a*Math.cos(x*P),u+a*Math.sin(x*P)),h),b([c(l-a,u-a),c(l+a,u-a),c(l+a,u+a),c(l-a,u+a),c(l-a,u-a)],h,!0)];return m(o?"둘 다 충돌":e?"사각형만 충돌":"둘 다 분리","중심 거리 "+i(Math.hypot(t,n))+" m · 반지름 합 "+2*a+" m","실선은 원, 점선은 축에 나란한 경계 상자(AABB)예요. 닿는 순간부터 충돌로 정했어요.",k([-3,8,-3,8],"가로(m) · 세로(m)",[...s(0,0,Z),...s(t,n,d)],!0))},concept:"원은 중심 거리와 반지름의 합을 비교해요. AABB는 회전하지 않는 직사각형이에요. 두 사각형이 겹치려면 가로 구간과 세로 구간이 모두 겹쳐야 해요.",worked:"반지름이 각각 2 m라면 가로와 세로 차이가 각각 4 m 이하면 사각형은 겹쳐요. 하지만 (3.5, 3.5)에서는 중심 거리가 약 4.95 m라서 실제 원은 떨어져 있어요.",task:"x를 4, y를 0으로 두고 반지름을 2로 맞춰요. 이제 y를 0.5씩 늘리면서 두 판정이 갈리는 첫 순간을 찾아보세요.",quiz:["반지름이 1과 2인 두 원의 중심 거리가 3이라면?",["겹쳐서 한쪽이 다른 쪽 안에 있음","분리","경계에서 접촉"],2,"반지름의 합과 중심 거리가 3으로 같아 외부에서 한 점으로 만나요."],code:`// r은 두 원 반지름의 합이에요. 각 원을 감싸는 정사각형도 비교해요.
float r = r1 + r2;
bool circles = delta.sqrMagnitude <= r * r;
bool boxes = Mathf.Abs(delta.x) <= r && Mathf.Abs(delta.y) <= r;`,note:"단순한 상자로 후보를 빠르게 좁힌 다음 진짜 모양으로 한 번 더 검사할 수 있어요. 일반 직사각형은 축마다 절반 너비와 절반 높이의 합을 따로 써요."},22:{intro:"레이저를 쏘기 전에 길이 6 m인 광선이 수직 벽에 닿는지 검사해요. 벽은 위아래로 끝없이 이어진다고 가정해요.",controls:[["조준 각도","°",-90,90,30,5],["벽 위치 x","m",1,7,4],["최대 길이","m",1,8,6]],run:(t,n,a)=>{const e=Math.cos(t*P),o=e>1e-6?n/e:1/0,s=o<=a+1e-9,l=q(Math.min(o,a),t);return m(s?"명중":"빗나감",isFinite(o)?"벽까지 "+i(o)+" m · 최대 "+a+" m":"벽과 평행해요","주황 벽과 민트 광선을 비교해요. 보라 점은 광선이 실제로 끝나는 곳이에요.",k([-1,9,-9,9],"가로(m) · 세로(m)",[b([c(n,-9),c(n,9)],d),y(p,l),f(l,g)],!0))},concept:"광선은 시작점에서 한쪽으로 뻗는 선이에요. 시작점 + 단위 방향 × 거리로 선 위의 점을 구해요. 벽의 x좌표를 이미 알고 있으니 필요한 거리만 역으로 구하면 돼요.",worked:"30° 방향으로 1 m 가면 오른쪽으로 약 0.866 m 이동해요. x = 4 m인 벽까지는 4 ÷ 0.866 ≈ 4.62 m가 필요해요. 최대 길이가 6 m이므로 명중이에요.",task:"각도를 90°로 올려 보세요. 가로로 전혀 이동하지 않으니 길이를 아무리 늘려도 벽에 닿지 않아요.",quiz:["오른쪽으로 수평 발사할 때 x = 5 m 벽, 최대 길이 4 m라면?",["1 m 부족","정확히 닿음","1 m 초과"],0,"방향의 x 성분이 1이어서 필요한 거리는 5 m예요."],code:`// 원점에서 출발하고 벽은 오른쪽에 있어요.
float dx = direction.normalized.x;
float d = dx > 0.000001f ? wallX / dx : float.PositiveInfinity;
bool hit = d <= maxLength + 0.000001f;`,note:"실제 벽이 짧다면 교점의 y좌표도 벽의 범위 안인지 확인해요. 여러 벽이 있을 땐 앞쪽 교점 중 가장 가까운 것을 골라요."},23:{intro:"비스듬히 날아오는 공이 평평한 바닥에 튀어요. 수평 속도는 유지하고 위로 튀는 정도만 바꿔 봐요.",controls:[["가로 속도","m/s",-5,5,3],["아래쪽 속력","m/s",1,6,4],["반발계수","",0,1,.75,.05]],run:(t,n,a)=>m(C(c(t,n*a))+" m/s","세로 성분 = "+n+" × "+a,"주황은 입사, 민트는 반사 방향이에요. 보라 점선은 바닥에 수직인 법선이에요.",k([-7,7,-1,7],"가로 속도 · 세로 속도 (m/s)",[b([c(-7,0),c(7,0)],g),b([p,c(0,7)],g,!0),y(c(-t,n),p,d),y(p,c(t,n*a))],!0)),concept:"법선은 표면에 수직인 방향이에요. 속도를 표면을 따라가는 성분과 법선 성분으로 나눠요. 마찰이 없다면 법선 성분만 반대로 뒤집고 반발계수만큼 남겨요.",worked:"속도 (3, −4)에서 아래쪽 성분의 크기는 4예요. 반발계수 0.75이면 위쪽으로 4 × 0.75 = 3이 남아서 새 속도는 (3, 3)이에요.",task:"계수를 0과 1로 바꿔요. 0이어도 수평 움직임은 남을 수 있어요. 1일 때는 충돌 전후 속력이 같아요.",quiz:["속도 (2, −6), 반발계수 0.5라면?",["(1, 3)","(2, 3)","(2, −3)"],1,"마찰이 없으므로 가로 2는 그대로예요. 세로는 부호가 바뀌고 크기가 절반이 돼요."],code:`// n은 바닥에서 공 쪽을 향하는 단위 법선이에요.
float vn = Vector2.Dot(velocity, n);
if (vn < 0f)
    velocity -= (1f + restitution) * vn * n;`,note:"이미 벽에서 멀어지는 순간까지 반사를 적용하면 방향이 다시 뒤집혀요. 그래서 내적으로 접근 중인지 먼저 확인해요."},24:{intro:"카메라가 멈춘 플레이어를 따라잡은 뒤 계속 흔들려요. 목표로 당기는 힘과 움직임을 줄이는 힘을 따로 조절해 봐요.",controls:[["용수철 강도","",4,36,16],["감쇠 계수","",0,20,3],gt],run:(t,n,a)=>{let e=0,o=0;const s=[c(0,0)];for(let u=1;u<=400;u++)o+=(t*(1-e)-n*o)*.01,e+=o*.01,s.push(c(u/100,e));const l=s[Math.round(a*100)];return m(i(l[1])+" m","임계 감쇠 계수 ≈ "+i(2*Math.sqrt(t)),"주황 점선은 고정된 목표 1 m예요. 민트 선이 그 위로 넘어가면 지나친 거예요.",k([0,4,-.2,2.2],"시간(초) · 카메라 위치(m)",[b([c(0,1),c(4,1)],d,!0),b(s),f(l,g)]))},concept:"용수철은 목표와 멀수록 세게 당기고, 감쇠는 현재 속도에 반대되는 힘을 줘요. 질량을 1로 두면 가속도 = 강도 × 남은 거리 − 감쇠 계수 × 속도예요.",worked:"목표 1, 현재 0, 속도 0이면 강도 16에서 처음 가속도는 16이에요. 움직이면 감쇠가 제동을 걸어요. 이상적인 연속 운동에서 진동을 막는 경계인 임계 감쇠 계수는 2 × √16 = 8이에요.",task:"강도 16을 유지하고 감쇠를 0, 8, 20으로 바꿔요. 흔들림과 목표에 가까워지는 시간을 함께 비교해요.",quiz:["목표 위치에 도착했지만 오른쪽 속도가 남았다면 양의 감쇠는 어느 방향일까요?",["오른쪽","힘이 없음","왼쪽"],2,"거리 차이가 0이라 용수철 힘은 없지만 속도가 양수라 감쇠는 왼쪽으로 작용해요."],code:`// 질량 1, 짧고 일정한 시간 간격으로 반복해요.
float a = stiffness * (target - x) - damping * v;
v += a * dt;
x += v * dt;`,note:"그림은 0.01초 간격의 근사값이에요. 강도가 크거나 시간 간격이 길면 계산이 불안정해질 수 있어요."},25:{intro:"캐릭터가 몸을 돌릴 때 손에 든 횃불도 같이 돌아야 해요. 캐릭터 기준 위치를 월드 지도 위의 위치로 바꿔 봐요.",controls:[["캐릭터 x","m",-3,3,2],["캐릭터 y","m",-3,3,1],["몸 회전","°",-180,180,90,15]],run:(t,n,a)=>{const[e,o]=q(2,a),s=c(t+e,n+o),l=c(t,n),[u,h]=q(1,a+90);return m(C(s),"월드 = "+C(l)+" + "+C(c(e,o)),"민트가 캐릭터의 오른쪽, 보라가 위쪽이에요. 주황 횃불은 항상 캐릭터 오른쪽 2 m에 있어요.",S(6,[b([p,l],g,!0),y(l,c(t+u,n+h),g),y(l,s),f(s,d)]))},concept:"월드 좌표는 맵의 원점과 축을 기준으로 해요. 로컬 좌표는 캐릭터를 원점으로 놓고 몸과 함께 회전하는 축을 써요. 위치를 옮길 때는 로컬 방향을 먼저 회전하고 캐릭터 위치를 더해요.",worked:"몸이 (2, 1)에 있고 90° 돌아 있으면 로컬 (2, 0)은 월드에서 위로 2 m예요. 횃불 위치는 (2, 3)이에요. 거꾸로 몸 위치를 빼고 −90° 돌리면 다시 (2, 0)이 돼요. 이게 역변환이에요.",task:"회전을 180°로 바꾸고 캐릭터를 왼쪽으로 옮겨요. 횃불과 몸의 월드 좌표는 달라져도 로컬 위치는 그대로예요.",quiz:["몸 (3, 1), 회전 0°, 로컬 (2, 0)이면 월드 좌표는?",["(5, 1)","(1, 1)","(2, 0)"],0,"회전이 없으므로 두 위치를 성분별로 더해요."],code:`// xy 평면에서 z축을 중심으로 회전해요.
Vector3 local = new Vector3(2f, 0f, 0f);
Vector3 world = body.TransformPoint(local);
Vector3 back = body.InverseTransformPoint(world);`,note:"실습은 배율이 1이에요. TransformPoint에는 배율도 들어가요. 위치와 크기를 무시하고 방향만 바꿀 때는 TransformDirection을 사용해요."},26:{intro:"같은 화살표를 가로로 늘리고 회전해요. 두 연산의 순서를 바꿔도 끝점이 같을까요?",controls:[["가로 배율","배",1,3,2,.5],["회전","°",0,180,90,15]],run:(t,n)=>{const a=Math.cos(n*P),e=Math.sin(n*P),o=c(2*t*a-e,2*t*e+a),s=c(t*(2*a-e),2*e+a);return m(C(o),"확대 먼저 "+C(o)+" · 회전 먼저 "+C(s),"시작은 보라 점 (2, 1)이에요. 민트는 확대 후 회전, 주황은 회전 후 확대예요.",S(8,[f(c(2,1),g),y(p,o),y(p,s,d)]))},concept:"행렬은 여러 숫자를 표처럼 배열한 변환 규칙이에요. 가로만 2배로 늘리는 두 행은 [2, 0]과 [0, 1]이에요. 각 행을 (x, y)와 내적하면 (2x, y)가 돼요. 반시계 90° 회전은 [0, −1]과 [1, 0]으로 (−y, x)를 만들어요.",worked:"(2, 1)을 먼저 늘리면 (4, 1), 그 뒤 돌리면 (−1, 4)예요. 먼저 돌리면 (−1, 2), 그 뒤 늘리면 (−2, 2)예요. 확대할 때의 가로축이 다르기 때문이에요.",task:"배율을 1로 맞추거나 회전을 0°로 맞춰 보세요. 두 변환의 순서가 중요하지 않은 경우도 있어요.",quiz:["(1, 0)을 반시계 90° 돌린 뒤 가로만 3배로 늘리면?",["(0, 3)","(0, 1)","(3, 0)"],1,"회전 결과의 가로 성분이 0이라서 가로로 아무리 늘려도 그대로예요."],code:`// 점에 가까운 오른쪽 변환부터 적용돼요.
var s = Matrix4x4.Scale(new Vector3(k, 1f, 1f));
var r = Matrix4x4.Rotate(Quaternion.Euler(0f, 0f, angle));
var p = new Vector3(2f, 1f, 0f);
var result = (r * s).MultiplyPoint3x4(p);`,note:"3D 게임에서는 이동까지 한 번에 담기 위해 4×4 행렬을 많이 써요. T × R × S의 역변환은 이동을 먼저 취소하고 회전, 배율 순으로 되돌려요. 배율 0인 축은 복원할 수 없어요."},27:{intro:"비행기 기수를 수직으로 세우면 좌우로 도는 조작과 몸을 기울이는 조작이 비슷해져요. 세 회전축 중 두 축이 겹치는 순간을 살펴봐요.",controls:[["기수 올리기","°",0,90,60,5],["기체 길이","m",1,4,3]],run:(t,n)=>{const a=q(n,t);return m(i(Math.cos(t*P)*100)+"%","축 사이각 = "+(90-t)+"°","주황은 고정된 수직축, 민트는 기체의 앞뒤 축이에요. 보라 점선은 앞뒤 축의 수평 성분이에요. 숫자는 수평 성분의 비율이에요.",k([-1,5,-1,5],"옆에서 본 수평(m) · 높이(m)",[y(p,c(0,4.6),d),b([p,c(a[0],0),a],g,!0),y(p,a)],!0))},concept:"오일러 각은 세 개의 각도로 자세를 표현해요. 여기서는 수직축으로 선회하고, 기수를 올리고, 기체 앞뒤 축으로 구르는 순서예요. 이런 조작을 요, 피치, 롤이라고 불러요.",worked:"기수를 60° 들면 기체 앞뒤 축은 수직축과 30° 차이가 나요. 90°까지 들면 두 축이 나란해져서 두 회전 조작이 같은 축을 돌려요. 이 각도 표현에서 독립적인 회전 방향 하나를 잃는 현상이 짐벌락이에요.",task:"기수를 90°에 둔 채 길이만 바꿔 보세요. 두 축의 길이가 달라도 축이 겹치는 문제는 그대로예요.",quiz:["짐벌락이 생겼을 때 실제로 달라진 것은?",["3D 공간의 차원","비행기 무게","각도 조작의 독립성"],2,"물체는 여전히 3D에서 회전할 수 있어요. 세 각도 중 두 조작이 같은 방향에 영향을 주는 상황이에요."],code:`// 기체의 로컬 앞축과 월드 위축이 얼마나 겹치는지 봐요.
Vector3 nose = attitude * Vector3.forward;
float alignment = Mathf.Abs(Vector3.Dot(nose, Vector3.up));
bool nearVertical = alignment > 0.999f;`,note:"이 판정은 위 순서에서 수직에 가까운 자세를 알려 줘요. 어떤 각도에서 문제가 생기는지는 축 순서에 따라 달라요. 회전을 계속 누적할 때는 다음 강의의 쿼터니언을 활용해요."},28:{intro:"포탑 방향이 350°에서 10°로 바뀌어요. 숫자 두 개의 평균을 내면 반대편을 보게 돼요. 짧은 쪽으로 돌아가게 해 봐요.",controls:[["시작","°",0,360,350,10],["목표","°",0,360,10,10],["진행률","%",0,100,50,5]],run:(t,n,a)=>{const e=(n-t+540)%360-180,o=a/100,s=t+e*o;return m(i((s+360)%360)+"°","짧은 변화량 "+e+"° · 단순 보간 "+i(t+(n-t)*o)+"°","민트는 짧은 회전, 주황은 각도 숫자의 선형 보간이에요. 보라 호는 선택한 경로예요.",S(6,[N(360,l=>q(4,l),"var(--line)"),N(1,l=>q(4,t+e*l),g),f(q(4,t),g),f(q(4,n),g),y(p,q(3,t+(n-t)*o),d),y(p,q(4,s))]))},concept:"단위 쿼터니언은 회전을 네 숫자로 나타내요. 회전축에 각도 절반의 사인 값을 곱한 세 성분과, 각도 절반의 코사인 값 하나예요. 구면 선형 보간(Slerp)은 회전 사이를 같은 시간에 같은 각도만큼 진행해요.",worked:"350°와 10°의 단순 평균은 180°예요. 하지만 10°는 370°와 같은 방향이에요. 350°에서 20°만 더 가는 경로의 중간은 360°, 즉 0°예요. 그림은 3D 회전을 한 축에 한정한 예예요.",task:"진행률을 0부터 올려 두 화살표를 비교해요. 시작과 끝이 정확히 180° 차이면 두 경로가 같은 길이라 그림에서는 음의 방향을 선택해요.",quiz:["시작 10°에서 목표 350°로 가는 짧은 변화량은?",["−20°","+340°","+180°"],0,"10°에서 0°를 지나 −10°까지 가면 20°만 돌아요."],code:`// 시작과 목표 자세를 보간 시작 시 고정해요.
var a = Quaternion.AngleAxis(startDeg, Vector3.forward);
var b = Quaternion.AngleAxis(endDeg, Vector3.forward);
transform.rotation = Quaternion.Slerp(a, b, elapsed / duration);`,note:"같은 자세를 나타내는 쿼터니언은 두 가지 부호를 가질 수 있어요. 원하는 연출이 여러 바퀴 회전이라면 누적 각도도 따로 관리해요."},29:{intro:"같은 크기의 적 두 마리 중 더 먼 적이 화면에서 작게 보여요. 카메라를 오른쪽으로 옮길 때 두 적은 얼마나 움직일까요?",controls:[["카메라 x","m",-2,2,0,.5],["적 x","m",-2,2,1,.5],["깊이","m",2,10,4]],run:(t,n,a)=>{const e=100*(n-t)/a,o=100/a;return m(i(e)+" px","화면 너비 "+i(o)+" px · 두 배 깊이 "+i(o/2)+" px","화면 중앙이 0이에요. 위 민트 선은 가까운 적의 폭, 아래 주황 선은 두 배 먼 적의 폭이에요.",k([-240,240,0,3],"화면 중심 기준 가로 위치(px) · 두 깊이 비교",[b([c(e-o/2,2),c(e+o/2,2)]),f(c(e,2)),b([c(e/2-o/4,1),c(e/2+o/4,1)],d),f(c(e/2,1),d)]))},concept:"뷰 변환은 세상을 카메라 기준으로 다시 표현하는 과정이에요. 카메라가 회전하지 않았다면 위치를 빼면 돼요. 원근 투영은 멀수록 작게 보이도록 가로와 세로 성분을 깊이로 나눠요.",worked:"초점거리가 100픽셀인 간단한 카메라에서 오른쪽 1 m, 앞쪽 4 m인 적의 중심은 100 × 1 ÷ 4 = 25픽셀 오른쪽이에요. 깊이 8 m에서는 12.5픽셀로 절반이에요. 폭 1 m도 같은 비율로 줄어요.",task:"카메라 x를 적 x와 같게 맞춰 보세요. 두 적의 중심이 화면 중앙에 와도 보이는 폭은 달라요.",quiz:["깊이만 3배로 늘리면 화면에 보이는 폭은?",["3배","3분의 1","그대로"],1,"폭에 깊이가 나눗셈으로 들어가요. 가까이 올수록 커지는 원리예요."],code:`// 카메라 로컬 +z가 앞인 간단한 핀홀 모델이에요.
Vector3 p = cameraTransform.InverseTransformPoint(world);
if (p.z > 0f)
    offsetPixels = 100f * p.x / p.z;`,note:"실제 화면 좌표에는 해상도와 시야각도 반영해요. 엔진의 월드 좌표를 화면으로 바꾸는 함수로 확인하고, 카메라 뒤의 점은 별도로 걸러요."},30:{intro:"마법탄이 출발점과 목표 사이에서 살짝 휘게 해요. 점 세 개와 14강에서 배운 선형 보간만으로 경로를 만들 수 있어요.",controls:[["제어점 x","",0,10,3],["제어점 높이","",-4,8,6],["진행률","%",0,100,50,5]],run:(t,n,a)=>{const e=a/100,o=c(t,n),s=c(10,0),l=c(t*e,n*e),u=c(t+(10-t)*e,n*(1-e)),h=x=>c(2*(1-x)*x*t+10*x*x,2*(1-x)*x*n);return m(C(h(e)),"두 중간점 "+C(l)+" / "+C(u),"주황 제어점을 향한 두 선 위에서 보라 점을 찾고, 두 보라 점 사이에서 민트 위치를 찾아요.",k([-1,11,-5,9],"가로 위치 · 세로 위치",[b([p,o,s],d,!0),f(o,d),N(1,h),b([l,u],g),f(l,g),f(u,g),f(h(e))],!0))},concept:"2차 베지어 곡선은 시작 A, 제어점 B, 끝 C를 사용해요. A와 B 사이에서 진행률만큼 이동한 점, B와 C 사이에서 같은 비율로 이동한 점을 구해요. 그 두 점을 한 번 더 같은 비율로 보간해요.",worked:"A=(0, 0), B=(3, 6), C=(10, 0)에서 절반을 진행하면 두 중간점은 (1.5, 3)과 (6.5, 3)이에요. 둘의 중간인 (4, 3)이 마법탄의 위치예요. 제어점을 직접 지나지 않아도 돼요.",task:"제어점을 왼쪽 끝에 두고 진행률을 10%씩 올려요. 같은 비율씩 진행해도 실제로 이동한 길이가 달라요.",quiz:["시작과 끝 높이가 0, 제어점 높이가 8이면 진행률 50%의 높이는?",["8","2","4"],2,"두 중간점 높이가 모두 4라서 마지막으로 보간해도 4예요."],code:`// 세 번의 선형 보간으로 2차 곡선을 만들어요.
Vector2 u = Vector2.Lerp(a, b, t);
Vector2 v = Vector2.Lerp(b, c, t);
Vector2 projectile = Vector2.Lerp(u, v, t);`,note:"일정한 속력이 중요하다면 곡선을 여러 구간으로 나누어 누적 길이를 기록하고, 이동한 거리에서 진행률을 역으로 찾아요."},31:{intro:"리플레이에 위치만 저장돼 있어요. 2초 시점에 캐릭터가 얼마나 빠르게 달렸는지 주변 위치로 추정해 봐요.",controls:[["관찰 시각","초",0,3,2,.1],["측정 간격","초",.05,1,1,.05]],run:(t,n)=>{const a=c(t,t*t),e=c(t+n,(t+n)**2);return m(i(2*t+n)+" m/s","평균 "+i(2*t+n)+" · 순간 "+i(2*t)+" m/s","위치는 시간의 제곱이에요. 주황 선의 기울기가 두 시점 사이 평균 속도, 보라 점선은 첫 시점의 순간 기울기예요.",k([0,4,0,16],"시간(초) · 위치(m)",[N(4,o=>c(o,o*o)),b([c(t/2,0),c(t+1,t*t+2*t)],g,!0),b([a,e],d),f(a,d),f(e,d)]))},concept:"위치가 얼마나 바뀌었는지 걸린 시간으로 나누면 평균 속도예요. 두 시점 사이의 간격을 0에 가깝게 줄일 때 다가가는 값이 순간 속도예요. 이런 순간 변화율을 구하는 것이 미분이에요.",worked:"위치가 t²이면 2초에 4 m, 3초에 9 m예요. 1초간 평균은 5 m/s예요. 2.1초에는 4.41 m이므로 0.1초간 평균은 4.1 m/s예요. 간격 h에 대해 ((t+h)² − t²) ÷ h = 2t + h이므로 순간 속도는 2t예요.",task:"관찰 시각을 2초로 두고 측정 간격을 최소로 줄여요. 4에 가까워지지만 실제로 0으로 나누지는 않아요.",quiz:["위치가 t²일 때 3초 시점의 순간 속도는?",["6 m/s","9 m/s","3 m/s"],0,"순간 속도는 2t예요. 9는 3초에 있던 위치예요."],code:`// 저장된 두 표본 사이의 평균 속도로 추정해요.
if (laterTime > time)
    estimate = (laterPos - pos) / (laterTime - time);`,note:"실제 위치에 작은 측정 오차가 있으면 지나치게 짧은 간격에서 오차가 커져요. 한 프레임의 값과 여러 프레임 평균을 비교해 보세요."},32:{intro:"이번에는 속도만 저장돼 있어요. 4초간 매초 2 m/s씩 빨라졌다면 얼마나 이동했을까요? 그래프 아래를 직사각형으로 채워 봐요.",controls:[["나눈 구간 수","개",1,24,4],["가속도","m/s²",1,5,2]],run:(t,n)=>{const a=4/t,e=8*n;return m(i(e*(1-1/t))+" m","정확한 거리 "+e+" m · 부족 "+i(e/t)+" m","민트 직사각형은 매 구간 시작 속도로 계산한 거리예요. 주황 선과의 틈이 빠진 거리예요.",k([0,4,0,4*n],"시간(초) · 속도(m/s)",[...Array.from({length:t},(o,s)=>b([c(s*a,0),c(s*a,s*a*n),c((s+1)*a,s*a*n),c((s+1)*a,0)])),b([p,c(4,4*n)],d)]))},concept:"속도에 작은 시간 조각을 곱하면 그동안의 이동량을 어림할 수 있어요. 조각을 전부 더하는 계산이 수치적분이에요. 구간을 계속 잘게 나눠 다가가는 넓이가 정적분이에요.",worked:"정지 상태에서 매초 2 m/s씩 빨라지면 첫 네 구간의 시작 속도는 0, 2, 4, 6이에요. 각각 1초를 곱해 더하면 12 m예요. 실제로는 밑변 4, 높이 8인 삼각형이라 4 × 8 ÷ 2 = 16 m예요.",task:"구간 수를 1, 4, 8, 16으로 늘려 보세요. 구간 수를 두 배로 바꿀 때 빠진 넓이가 어떻게 변하는지 확인해요.",quiz:["속도 3 m/s가 4초간 일정하면 구간을 2개로 나눴을 때 이동량은?",["6 m","12 m","24 m"],1,"두 구간은 각각 2초예요. 3 × 2 + 3 × 2 = 12 m로, 일정한 속도에서는 오차가 없어요."],code:`// 각 구간의 시작 속도를 써서 넓이를 더해요.
float dt = 4f / count;
float distance = 0f;
for (int i = 0; i < count; i++)
    distance += acceleration * (i * dt) * dt;`,note:"16강의 시작과 끝 속도 평균을 쓰면 이 직선 그래프는 한 번에도 정확해요. 복잡한 힘이 작용하면 간격과 계산 방법 모두 중요해져요."},33:{intro:"드롭률이 10%인 아이템을 얻으려고 보스를 10번 잡았어요. 하나도 안 나오는 사람이 얼마나 될까요?",controls:[["한 번의 드롭률","%",1,100,10],["시도 횟수","회",1,50,10]],run:(t,n)=>{const a=(1-t/100)**n;return m(i(100*(1-a))+"%","모두 실패 = (1 − "+t+"/100)^"+n,"큰 숫자는 한 번 이상 얻을 확률이에요. 두 경우를 합치면 100%예요.",_("%",100,["1개 이상",100*(1-a)],["0개",100*a]))},concept:"한 번 이상 성공에는 한 번, 두 번, 그 이상 성공하는 경우가 모두 들어가요. 반대 사건인 한 번도 안 나오는 경우가 계산하기 쉬워요. 매번 서로 독립이고 확률이 고정돼 있으면 실패 확률을 연속해서 곱해요.",worked:"한 번 실패할 확률은 0.9예요. 두 번 연속 실패는 0.9 × 0.9 = 0.81이에요. 열 번 실패는 0.9^10 ≈ 0.3487이므로 하나 이상 얻을 확률은 약 65.13%예요.",task:"드롭률 10%에서 90% 이상이 하나라도 얻는 최소 횟수를 찾아보세요. 21회와 22회를 비교하면 돼요.",quiz:["매번 독립적으로 50% 확률인 상자를 두 번 열어 하나 이상 얻을 확률은?",["50%","100%","75%"],2,"두 번 다 실패할 확률은 0.5 × 0.5 = 0.25예요. 1 − 0.25 = 0.75예요."],code:`// p는 0과 1 사이의 확률, n은 독립 시도 횟수예요.
double none = System.Math.Pow(1.0 - p, n);
double atLeastOne = 1.0 - none;`,note:"앞선 실패 횟수에 따라 성공률이 달라지는 천장 규칙에서는 각 회차의 조건부 실패 확률을 따로 곱해요. 표시가 반올림돼 100%여도 보장이라는 뜻은 아니에요."},34:{intro:"보상 상자에서 일반, 희귀, 전설 아이템 중 하나가 나와요. 희귀 가중치를 올리면 전설의 수치는 그대로여도 전설 확률이 바뀔까요?",controls:[["희귀 가중치","",0,60,20],["전설 가중치","",0,40,10],["추첨 위치","%",0,99,85]],run:(t,n,a)=>{const e=70+t+n,o=Math.floor(e*a/100);return m(o<70?"일반":o<70+t?"희귀":"전설","추첨 번호 "+o+" / 범위 0 ~ "+(e-1),"일반은 70으로 고정해요. 추첨 위치는 전체 구간 중 어느 지점을 살펴볼지 정해요.",_("%",100,["일반",7e3/e],["희귀",100*t/e],["전설",100*n/e]))},concept:"가중치는 확률을 정하는 상대적인 몫이에요. 항목의 가중치를 전체 합으로 나누면 확률이 돼요. 번호표를 차례로 나눠 주고 무작위로 한 장을 뽑는다고 생각해요.",worked:"70, 20, 10이면 번호 0~69는 일반, 70~89는 희귀, 90~99는 전설이에요. 희귀를 40으로 바꾸면 합이 120이 되어 전설 확률은 10 ÷ 120 ≈ 8.33%로 줄어요.",task:"처음 설정에서 추첨 위치를 89%와 90%로 바꿔 보세요. 이어서 전설 가중치를 0으로 놓고 전설 구간이 사라지는지 확인해요.",quiz:["가중치 2, 3, 5를 모두 두 배로 늘리면 마지막 항목 확률은?",["50%","100%","25%"],0,"처음에는 5 ÷ 10, 나중에는 10 ÷ 20이에요. 비율이 같아요."],code:`// 모든 가중치는 음이 아닌 정수, 합은 양수예요.
int roll = UnityEngine.Random.Range(0, common + rare + legend);
string item = roll < common ? "일반"
    : roll < common + rare ? "희귀" : "전설";`,note:"정수 추첨의 상한은 제외해요. 실습의 퍼센트 슬라이더는 위치를 살펴보는 도구예요. 실제 추첨은 합 전체에서 균일하게 정수 한 개를 골라요."},35:{intro:"검 강화가 실패하면 재료만 소모되고 같은 단계에서 다시 도전해요. 한 번 성공할 때까지 평균 몇 골드를 쓸까요?",controls:[["성공률","%",5,100,25,5],["한 번 비용","골드",10,200,50,10],["가진 예산","골드",100,1e3,200,50]],run:(t,n,a)=>{const e=t/100,o=Math.floor(a/n),s=n/e;return m(i(s)+" 골드","평균 "+i(1/e)+"회 · 예산으로 "+o+"회","예산 안에서 한 번이라도 성공할 확률은 약 "+i(100*(1-(1-e)**o))+"%예요.",_(" G",Math.max(s,a),["평균 비용",s],["내 예산",a]))},concept:"기댓값은 같은 조건을 아주 많이 반복했을 때 가까워지는 평균이에요. 평균 비용을 E라고 할게요. 한 번 비용을 내고 성공하면 끝나요. 실패하면 다시 처음 조건이라 평균 E만큼 더 써요.",worked:"한 번에 50골드, 실패율 75%이면 E = 50 + 0.75E예요. 양변에서 0.75E를 빼면 0.25E = 50, 따라서 E = 200골드예요. 33강처럼 4번 안에 성공할 확률은 약 68.36%예요.",task:"성공률과 비용을 고정하고 예산만 바꿔요. 평균 비용은 그대로지만 예산 안에서 성공할 가능성이 달라져요.",quiz:["한 번에 30골드, 성공 확률 20%일 때 첫 성공까지 평균 비용은?",["60골드","150골드","600골드"],1,"평균 1 ÷ 0.2 = 5회가 필요해요. 30 × 5 = 150골드예요."],code:`// 성공률은 양수이고 실패 후 확률과 비용이 같아요.
double p = percent / 100.0;
double meanAttempts = 1.0 / p;
double meanGold = cost * meanAttempts;`,note:"예산을 다 써도 실패할 수 있어요. 실패 시 단계 하락, 장비 파괴 또는 확정 성공 규칙이 있으면 단계별 비용을 다시 계산해야 해요."},36:{intro:"평균 공격력이 50으로 같은 두 아이템도 하나는 수치가 비슷하고 다른 하나는 편차가 클 수 있어요. 종 모양의 분포를 직접 조절해 봐요.",controls:[["평균","",40,60,50],["표준편차","",2,12,8],["관찰할 공격력","",10,90,62]],run:(t,n,a)=>{const e=s=>Math.exp(-.5*((s-t)/n)**2)/(n*Math.sqrt(2*Math.PI)),o=(a-t)/n;return m(i(o)+" σ","("+a+" − "+t+") ÷ "+n,"보라 점선은 평균에서 표준편차 한 개씩 떨어진 경계예요. 주황 점은 선택한 공격력의 위치예요.",k([0,100,0,e(t)*1.15],"공격력 · 확률밀도",[N(100,s=>c(s,e(s))),...[t-n,t+n].map(s=>b([c(s,0),c(s,e(s))],g,!0)),f(c(a,e(a)),d)]))},concept:"평균은 값을 모두 더해 개수로 나눈 중심이에요. 표준편차 σ(시그마)는 값들이 중심에서 얼마나 퍼졌는지 나타내요. 정규분포는 평균 근처가 가장 높고 양쪽 꼬리가 대칭인 연속 분포예요.",worked:"전체 값이 40과 60 두 개라면 평균은 50이에요. 차이 −10과 +10을 제곱해 평균을 내면 100, 루트를 씌우면 표준편차 10이에요. 실습에서 평균 50, 표준편차 8일 때 공격력 62는 평균보다 표준편차 1.5개 높아요.",task:"평균을 50에 두고 표준편차를 4에서 12로 늘려요. 보라 선 사이가 넓어져도 정규분포에서는 그 사이에 약 68%가 들어가요. 세로축 눈금도 확인하세요.",quiz:["평균 50, 표준편차 5일 때 공격력 60은 평균보다 얼마나 높을까요?",["0.5σ","1σ","2σ"],2,"평균과의 차이 10을 표준편차 5로 나누면 2예요."],code:`// 전체 모집단의 분산은 편차 제곱의 평균이에요.
float sum = 0f;
foreach (float value in values) sum += value;
float mean = sum / values.Length;
float sq = 0f;
foreach (float value in values) sq += (value - mean) * (value - mean);
float sigma = Mathf.Sqrt(sq / values.Length);`,note:"비어 있지 않은 전체 데이터를 사용한 예예요. 그래프의 한 점 높이는 확률이 아니에요. 구간 아래의 넓이가 확률이에요. 실제 아이템 수치를 반올림하거나 상하한을 두면 분포도 달라져요."}},rt=["공식 사전","기호 사전","파트 복습","비교 실습","종합 실습"],fn={61:["고정 시간 간격 해설 · Glenn Fiedler","https://gafferongames.com/post/fix_your_timestep/"],76:["자율 캐릭터 조향 · Craig Reynolds","https://www.red3d.com/cwr/steer/gdc99/"],81:["상호 충돌 회피 · ORCA 연구팀","https://gamma-web.iacs.umd.edu/ORCA/"],95:["개선형 노이즈 구현 · Ken Perlin","https://cs.nyu.edu/~perlin/noise/"]};function _t({chapter:t,unity:n}){const[a,e]=lt(Mt.engine,"unity"),o=a==="godot",s=fn[t.no];return r.jsxs(r.Fragment,{children:[r.jsx("div",{className:"gm-actions",role:"group","aria-label":"코드 엔진 선택",children:["Unity C#","Godot 4 GDScript"].map((l,u)=>r.jsx(I,{size:"sm",variant:u===Number(o)?"secondary":"outline","aria-pressed":u===Number(o),onClick:()=>e(u?"godot":"unity"),children:l},l))}),r.jsx("small",{className:"muted",children:"같은 계정으로 로그인하면 다른 기기에서도 선택한 엔진으로 열려요."}),r.jsx("p",{className:"muted",children:o?"Godot 4 · 아래 함수는 수학 좌표를 써요. 화면에서 위가 양수인 그림을 2D 캔버스로 옮길 때는 y축 방향을 확인해요.":"Unity C# · UnityEngine을 사용하는 스크립트에서 계산 부분을 살펴보세요."}),r.jsx("pre",{"aria-label":"엔진 예제",children:r.jsx("code",{children:o?Gt[t.no]:n})}),s&&r.jsx("p",{children:r.jsxs("a",{className:"text-link",href:s[1],target:"_blank",rel:"noreferrer",children:[s[0]," ↗"]})})]})}function ut({ids:t}){const n=it();return r.jsx("div",{className:"gm-actions",children:t.map(a=>r.jsxs(Q,{to:n($[a-1].to),children:[a,"강 · ",$[a-1].title]},a))})}function dn({chapter:t,symbol:n}){const a=it(),[e,o]=E.useState(""),s=h=>h.toLowerCase().replace(/\s+/g,""),u=(n?Ot.map(([h,x,w,V])=>({key:h,name:x,description:w,n:V})):$.map(h=>({key:h.formula,name:h.title,description:h.reading,n:h.no}))).filter(h=>s([h.key,h.name,h.description,h.n+"강",$[h.n-1].title].join(" ")).includes(s(e))).sort((h,x)=>+(x.n===t.no)-+(h.n===t.no));return r.jsxs(r.Fragment,{children:[r.jsxs("label",{className:"gm-search",children:[r.jsx(Ft,{size:16}),r.jsx("input",{type:"search",value:e,"aria-label":n?"기호 검색":"공식 검색",placeholder:n?"예) 델타, ∫, 시그마":"예) 점프, 사거리, 51강",onChange:h=>o(h.target.value)}),r.jsxs("small",{children:[u.length,"개"]})]}),r.jsxs("div",{className:"gm-dictionary",children:[u.map(({key:h,name:x,description:w,n:V})=>r.jsxs("div",{children:[r.jsx("b",{children:h}),r.jsx("strong",{children:x}),r.jsx("p",{children:w}),r.jsxs(Q,{to:a($[V-1].to),children:[V,"강 · ",n?$[V-1].title:"활용 예제 보기"," →"]})]},h+V)),!u.length&&r.jsx("p",{children:"일치하는 항목이 없어요. 기호 이름이나 짧은 단어로 찾아보세요."})]})]})}const bn=["가로 6 m, 세로 8 m인 적과의 직선거리는?",["14 m","10 m","100 m"],1,"6² + 8² = 100이에요. 거리는 √100 = 10 m예요."];function hn({chapter:t,workshop:n}){const a=$.filter(v=>v.index===t.index).map(v=>({id:v.id,name:v.no+"강",quiz:v.no===1?bn:Nt[v.no].quiz,links:[v.no]}));a.push({id:"part-"+t.index,name:"종합 문제",quiz:n.quiz,links:n.refs});const[e,o]=lt(Mt.review,{}),[s,l]=E.useState(null),[u,h]=E.useState(0),x=s?a.filter(v=>s.includes(v.id)):a,w=x[u]??x[0],V=e?.[w.id],[R,T,M,D]=w.quiz,z=a.filter(v=>e?.[v.id]!==void 0&&e[v.id]!==v.quiz[2]),j=a.filter(v=>e?.[v.id]===v.quiz[2]).length;function F(v){const H=v?z:a,O={...e};for(const L of H)delete O[L.id];o(O),l(v?H.map(L=>L.id):null),h(0)}return r.jsxs(r.Fragment,{children:[r.jsxs("div",{className:"gm-row",children:[r.jsxs("strong",{children:[t.part," · 정답 ",j,"/",a.length]}),r.jsxs("div",{className:"gm-actions",children:[r.jsxs(I,{variant:"outline",size:"sm",disabled:!z.length,onClick:()=>F(!0),children:["오답 다시 풀기 (",z.length,")"]}),r.jsx(I,{variant:"ghost",size:"sm",onClick:()=>F(!1),children:"이 파트 다시 풀기"})]})]}),r.jsx("div",{className:"gm-actions",children:x.map((v,H)=>r.jsxs(I,{variant:w.id===v.id?"secondary":"outline",size:"sm","aria-pressed":v.id===w.id,onClick:()=>h(H),children:[v.name,e?.[v.id]===void 0?"":e[v.id]===v.quiz[2]?" ✓":" ×"]},v.id))}),r.jsx("p",{children:R}),r.jsx("div",{className:"gm-choices",children:T.map((v,H)=>r.jsx(I,{variant:V===H?"secondary":"outline","aria-pressed":V===H,onClick:()=>o(O=>({...O,[w.id]:H})),children:v},H))}),r.jsx("div",{role:"status",children:V!==void 0&&r.jsxs(r.Fragment,{children:[r.jsx("b",{children:V===M?"정답이에요. ":"정답은 "+T[M]+"예요. "}),D,r.jsx(ut,{ids:w.links})]})}),r.jsxs("div",{className:"gm-row",children:[r.jsx("small",{children:"복습 답안은 기기에 저장되고, 로그인하면 계정과 동기화돼요."}),u<x.length-1?r.jsx(I,{size:"sm",onClick:()=>h(u+1),children:"다음 문제 →"}):s&&r.jsx(I,{size:"sm",onClick:()=>{l(null),h(0)},children:"전체 문제"})]})]})}function xn({data:t,compare:n}){const a=()=>t.controls.map(w=>w[4]),[e,o]=E.useState(a),[s,l,u,h,x]=t.run(e[0],e[1],e[2]??0);return r.jsxs(r.Fragment,{children:[r.jsxs("div",{className:"gm-row",children:[r.jsx("h3",{children:t.name}),r.jsxs(I,{variant:"ghost",size:"sm",onClick:()=>o(a()),children:[r.jsx(mt,{}),"실습 초기화"]})]}),r.jsx("p",{children:n?t.comparison:t.goal}),r.jsxs("div",{className:"gm-duo","aria-live":"polite",children:[r.jsxs("div",{children:[r.jsxs("small",{children:["A · ",s]}),r.jsx("strong",{children:l})]}),r.jsxs("div",{children:[r.jsxs("small",{children:["B · ",u]}),r.jsx("strong",{children:h})]})]}),t.controls.map(([w,V,R,T,,M=1],D)=>r.jsxs("label",{className:"gm-param",children:[r.jsxs("span",{className:"gm-row",children:[w,r.jsxs("b",{children:[e[D]," ",V]})]}),r.jsx("input",{"aria-label":w,type:"range",min:R,max:T,value:e[D],step:M,onChange:z=>{const j=z.target.valueAsNumber;o(e.map((F,v)=>D===v?j:F))}})]},w)),!n&&r.jsxs(r.Fragment,{children:[r.jsx("p",{children:t.comparison}),r.jsx("div",{className:"gm-row",role:"status",children:r.jsx("b",{children:x?r.jsxs(r.Fragment,{children:[r.jsx(wt,{size:15})," 목표 달성"]}):"아직 조건을 모두 만족하지 않았어요."})}),r.jsxs("details",{children:[r.jsx("summary",{children:"풀이와 예시 설정 보기"}),r.jsx("p",{children:t.solution})]})]}),r.jsx(ut,{ids:t.refs})]})}function pn({chapter:t}){const[n,a]=E.useState(-1),e=Ut[t.index];return r.jsxs(r.Fragment,{children:[r.jsx("div",{className:"gm-actions gm-toolbar",role:"group","aria-label":"학습 도구",children:rt.map((o,s)=>r.jsx(I,{type:"button",size:"sm",variant:n===s?"secondary":"outline","aria-expanded":n===s,onClick:()=>a(n===s?-1:s),children:o},o))}),n>=0&&r.jsxs("aside",{className:"gm-tool","aria-label":rt[n],children:[r.jsxs("div",{className:"gm-row",children:[r.jsxs("b",{children:[rt[n],n>=2?" · "+t.part:""]}),r.jsx(I,{variant:"ghost",size:"sm",onClick:()=>a(-1),children:"닫기"})]}),n<2?r.jsx(dn,{chapter:t,symbol:n===1}):n===2?r.jsx(hn,{chapter:t,workshop:e}):r.jsx(xn,{data:e,compare:n===3})]},n),t.requires.length>0&&r.jsxs("details",{className:"gm-prereq",children:[r.jsxs("summary",{children:[r.jsx(Dt,{size:14})," 먼저 알아두면 좋은 강의 · ",t.requires.map(o=>o+"강").join(", ")]}),r.jsx(ut,{ids:t.requires})]})]})}function At({children:t}){const[n,a]=E.useState(!1);return r.jsxs(r.Fragment,{children:[r.jsxs("div",{className:"gm-row gm-compare-bar",children:[r.jsx("small",{children:n?"A와 B의 입력을 따로 바꿔 결과를 비교하세요.":"같은 실험을 두 설정으로 비교할 수 있어요."}),r.jsx(I,{variant:"outline",size:"sm","aria-pressed":n,onClick:()=>a(!n),children:n?"한 화면으로":"두 설정 비교"})]}),r.jsxs("div",{className:n?"gm-two":"",children:[r.jsxs("div",{children:[n&&r.jsx("b",{children:"설정 A"}),t]}),n&&r.jsxs("div",{children:[r.jsx("b",{children:"설정 B"}),t]})]})]})}const X=t=>+t.toFixed(2);function gn({drawing:t,summary:n}){if(t.kind==="bars")return r.jsx("div",{className:"gm-bars",role:"img","aria-label":t.rows.map(([j,F])=>j+" "+X(F)+t.unit).join(", "),children:t.rows.map(([j,F])=>r.jsxs("div",{children:[r.jsxs("div",{className:"gm-row",children:[r.jsx("span",{children:j}),r.jsxs("b",{children:[X(F),t.unit]})]}),r.jsx("div",{className:"gm-track",children:r.jsx("div",{style:{width:100*F/t.max+"%"}})})]},j))});const[a,e,o,s]=t.bounds,l=Math.min(298/(e-a),246/(s-o)),u=t.equal?l*(e-a):298,h=t.equal?l*(s-o):246,x=48+(298-u)/2,w=15+(246-h)/2,V=j=>x+u*(j-a)/(e-a),R=j=>w+h*(s-j)/(s-o),T=([j,F])=>[V(j),R(F)],M=(j,F,v)=>Array.from({length:v+1},(H,O)=>j+(F-j)*O/v),D=M(a,e,u<180?2:4),z=M(o,s,h<180?2:4);return r.jsxs("figure",{className:"gm-chart",children:[r.jsxs("svg",{role:"img","aria-label":n+" · "+t.axes,viewBox:"0 0 376 298",children:[D.map(j=>r.jsxs("g",{children:[r.jsx("line",{x1:V(j),x2:V(j),y1:w,y2:w+h,stroke:"var(--line)"}),r.jsx("text",{x:V(j),y:w+h+22,textAnchor:"middle",children:X(j)})]},j)),z.map(j=>r.jsxs("g",{children:[r.jsx("line",{x1:x,x2:x+u,y1:R(j),y2:R(j),stroke:"var(--line)"}),r.jsx("text",{x:x-8,y:R(j)+5,textAnchor:"end",children:X(j)})]},j)),a<=0&&e>=0&&r.jsx("line",{x1:V(0),x2:V(0),y1:w,y2:w+h,stroke:"var(--muted)"}),o<=0&&s>=0&&r.jsx("line",{y1:R(0),y2:R(0),x1:x,x2:x+u,stroke:"var(--muted)"}),t.lines.map(({points:j,color:F,dash:v,arrow:H},O)=>{const L=j.map(T),[K,tt]=L[L.length-1];if(L.length===1)return r.jsx("circle",{cx:K,cy:tt,r:"5.2",stroke:"var(--code)",strokeWidth:"1.6",fill:F},O);const[dt,bt]=L[L.length-2],Pt=Math.atan2(tt-bt,K-dt)*180/Math.PI;return r.jsxs("g",{children:[r.jsx("polyline",{points:L.map(St=>St.map(X).join(",")).join(" "),fill:"none",stroke:F,strokeWidth:v?2:2.6,strokeLinejoin:"round",strokeDasharray:v?"5 5":void 0}),H&&Math.hypot(K-dt,tt-bt)>5&&r.jsx("path",{d:"M1 0 L-10 -5 L-10 5 Z",transform:`translate(${K} ${tt}) rotate(${Pt})`,fill:F})]},O)})]}),r.jsx("figcaption",{children:t.axes})]})}function jn({lesson:t}){const{controls:n,run:a}=t,e=()=>n.map(M=>M[4]),[o,s]=E.useState(e),[l,u]=E.useState(!1),h=n.findIndex(([M])=>["경과 시간","진행률","비행 진행률"].includes(M)),{drawing:x,value:w,formula:V,caption:R}=a(o[0],o[1],o[2]??0);E.useEffect(()=>{if(!l||h<0)return;const[,,M,D,,z=1]=n[h],j=window.setInterval(()=>{s(F=>F.map((v,H)=>H===h?Math.min(D,X(v+z)):v))},4e3*z/(D-M));return()=>window.clearInterval(j)},[l,h,n]),E.useEffect(()=>{l&&o[h]>=n[h][3]&&u(!1)},[l,o,h,n]);function T(){!l&&o[h]>=n[h][3]&&s(o.map((M,D)=>D===h?n[D][2]:M)),u(!l)}return r.jsxs("section",{className:"gm-lab","aria-label":"수학 시뮬레이션",children:[r.jsxs("div",{className:"gm-field",children:[r.jsx(gn,{drawing:x,summary:w+" · "+R}),r.jsx("p",{children:R})]}),r.jsxs("div",{className:"gm-controls",children:[r.jsxs("div",{className:"gm-row",children:[r.jsxs("h2",{children:[r.jsx(Rt,{size:17})," 실험하기"]}),r.jsxs(I,{variant:"ghost",size:"sm",onClick:()=>{u(!1),s(e())},children:[r.jsx(mt,{}),"초기화"]})]}),r.jsxs("div",{className:"gm-row gm-reading",children:[r.jsx("strong",{"aria-live":l?"off":"polite",children:w}),h>=0&&r.jsx(I,{variant:"secondary",size:"sm",onClick:T,children:l?"일시정지":"과정 재생"})]}),n.map(([M,D,z,j,,F=1],v)=>r.jsxs("label",{children:[r.jsxs("span",{className:"gm-row",children:[M,r.jsxs("b",{children:[o[v]," ",D]})]}),r.jsx("input",{type:"range",min:z,max:j,step:F,"aria-label":M,value:o[v],"aria-valuetext":o[v]+" "+D,onChange:H=>{u(!1);const O=H.target.valueAsNumber;s(o.map((L,K)=>v===K?O:L))}})]},M)),r.jsxs("div",{className:"gm-equation",children:[r.jsx("div",{children:"지금 설정으로 계산한 값"}),r.jsx("strong",{children:V})]}),r.jsx("p",{children:"표시값은 필요할 때 소수 둘째 자리까지 반올림해요."})]})]})}function kn({quiz:t,seed:n}){const[a,e,o,s]=t,[l,u]=E.useState(),h=[0,1,2].map(x=>(x+Math.floor(n*n/5))%3);return r.jsxs("section",{children:[r.jsx("h2",{children:"직접 풀어 보기"}),r.jsx("p",{children:a}),r.jsx("div",{className:"gm-choices",children:h.map(x=>r.jsx(I,{"aria-pressed":l===x,variant:l===x?"secondary":"outline",onClick:()=>u(x),children:e[x]},x))}),r.jsx("p",{role:"status",children:l!==void 0&&r.jsxs(r.Fragment,{children:[r.jsx("b",{children:l===o?"맞았어요! ":"다시 생각해 봐요. "}),s]})})]})}function vn({chapter:t}){const n=Nt[t.no];return r.jsxs(r.Fragment,{children:[r.jsxs("header",{children:[r.jsxs("div",{className:"gm-kicker",children:[r.jsxs("span",{children:[t.part,"　/　",t.label,"강"]}),r.jsx(zt,{size:14})," 약 ",t.no>36?"10~15":"10","분"]}),r.jsx("h1",{children:t.title}),r.jsx("p",{children:n.intro})]}),r.jsx(At,{children:r.jsx(jn,{lesson:n})}),r.jsxs("div",{className:"gm-notes",children:[r.jsxs("section",{children:[r.jsx("h2",{children:"원리부터 살펴보기"}),r.jsx("p",{children:n.concept}),r.jsxs("details",{className:"gm-derivation",children:[r.jsx("summary",{children:"공식 읽기와 계산 원리"}),r.jsx("b",{children:t.formula}),r.jsx("p",{children:t.reading}),r.jsx("p",{children:n.note})]}),r.jsxs("p",{children:[r.jsx("b",{children:"숫자로 풀어 보면"}),"　",n.worked]}),r.jsxs("p",{className:"gm-tip",children:[r.jsx("b",{children:"직접 바꿔 보기"}),"　",n.task]})]}),r.jsx(kn,{quiz:n.quiz,seed:t.no}),r.jsxs("section",{children:[r.jsx("h2",{children:"게임 코드에서 찾아보기"}),r.jsx(_t,{chapter:t,unity:n.code})]})]})]})}const jt={x:3,y:4,range:5},ft=7,B=44,nt=42,J=338,Mn=Array.from({length:ft+1},(t,n)=>n),kt=t=>Math.max(0,Math.min(ft,Math.round(t)));function wn(){const[t,n]=E.useState(jt),{x:a,y:e,range:o}=t,{squared:s,distance:l,hit:u}=Lt(a,e,o),h=nt+a*B,x=J-e*B,w=Number.isInteger(l),V=w?String(l):l.toFixed(2),R=u?l===o?"공격 가능 · 경계선":"공격 가능":"사거리 밖";function T(M){const D=M.currentTarget.getScreenCTM();if(!D)return;const z=new DOMPoint(M.clientX,M.clientY).matrixTransform(D.inverse());n(j=>({...j,x:kt((z.x-nt)/B),y:kt((J-z.y)/B)}))}return r.jsxs("section",{className:"gm-lab","aria-label":"공격 거리 시뮬레이션",children:[r.jsxs("div",{className:"gm-field",children:[r.jsxs("div",{className:"gm-legend",children:[r.jsx("span",{children:"플레이어"}),r.jsx("span",{children:"몬스터"}),r.jsxs("span",{children:["사거리 ",o," m"]})]}),r.jsxs("svg",{className:"gm-map",viewBox:"0 0 384 382",role:"img","aria-label":`플레이어 (0, 0), 몬스터 (${a}, ${e}), 거리 ${V} m, ${R}`,onPointerDown:M=>{M.isPrimary&&(M.currentTarget.setPointerCapture(M.pointerId),T(M))},onPointerMove:M=>{M.currentTarget.hasPointerCapture(M.pointerId)&&T(M)},children:[r.jsx("path",{d:`M42 338 v-${o*B} a${o*B} ${o*B} 0 0 1 ${o*B} ${o*B} Z`,fill:"var(--accent)",fillOpacity:".09"}),Mn.map(M=>r.jsxs("g",{children:[r.jsx("path",{d:`M${nt+M*B} 30 V338 M42 ${J-M*B} H350`,stroke:"var(--line)"}),r.jsx("text",{x:nt+M*B,y:"369",children:M}),M>0&&r.jsx("text",{x:"15",y:J-M*B+5,children:M})]},M)),r.jsx("path",{d:`M42 ${J-o*B} a${o*B} ${o*B} 0 0 1 ${o*B} ${o*B}`,fill:"none",stroke:"var(--accent)",strokeWidth:"2"}),a>0&&e>0&&r.jsxs("g",{fill:"none",stroke:"var(--muted)",strokeWidth:"2",children:[r.jsx("path",{d:`M42 338 H${h} V${x}`,strokeDasharray:"6 5"}),r.jsx("path",{d:`M${h-11} 338 v-11 h11`})]}),r.jsx("line",{x1:"42",y1:"338",x2:h,y2:x,stroke:u?"var(--mint)":"var(--coral)",strokeWidth:"3"}),r.jsxs("g",{transform:"translate(42 338)",fill:"var(--mint)",children:[r.jsx("circle",{r:"16",fill:"var(--code)",stroke:"currentColor",strokeWidth:"2"}),r.jsx("path",{d:"M-9 7V-4H-6V-8H6V-4H9V7H4V4H-4V7Z"}),r.jsx("path",{d:"M-5-3H6V1H-5Z",fill:"var(--code)"})]}),r.jsxs("g",{transform:`translate(${h} ${x})`,fill:"var(--coral)",children:[r.jsx("path",{d:"M-13 9V-3H-9V-11L-4-6H4L9-11V-3H13V9H6V6H-6V9Z",stroke:"var(--code)",strokeWidth:"2"}),r.jsx("path",{d:"M-8-2L-3 0V3H-8ZM8-2L3 0V3H8Z",fill:"var(--code)"})]})]}),r.jsx("p",{children:"한 칸은 1 m예요. 격자를 누르거나 몬스터를 끌어 보세요."})]}),r.jsxs("div",{className:"gm-controls",children:[r.jsxs("div",{className:"gm-row",children:[r.jsxs("h2",{children:[r.jsx($t,{size:17})," 공격 판정"]}),r.jsxs(I,{variant:"ghost",size:"sm",onClick:()=>n(jt),children:[r.jsx(mt,{}),"초기화"]})]}),r.jsxs("div",{className:"gm-row gm-reading",role:"status",children:[r.jsxs("strong",{children:[!w&&"약 ",V," m"]}),r.jsx("span",{"data-hit":u,children:R})]}),[["x","가로 거리"],["y","세로 거리"],["range","공격 사거리"]].map(([M,D])=>r.jsxs("label",{children:[r.jsxs("span",{className:"gm-row",children:[D,r.jsxs("b",{children:[t[M]," m"]})]}),r.jsx("input",{type:"range","aria-label":D,min:M==="range"?1:0,max:ft,step:"1",value:t[M],onChange:z=>n({...t,[M]:z.target.valueAsNumber})})]},M)),r.jsxs("div",{className:"gm-equation",children:[r.jsx("div",{children:"가로² + 세로² = 직선거리²"}),r.jsxs("strong",{children:[a,"² + ",e,"² = ",a*a," + ",e*e," = ",s]}),r.jsxs("strong",{children:["√",s," ",w?"=":"≈"," ",V," m"]})]}),r.jsx("p",{children:a===0&&e===0?"두 캐릭터가 같은 자리에 있어요.":l===o?"경계에 닿아도 명중으로 처리해요.":u?"몬스터가 보라색 원 안에 있어요.":`사거리를 ${(l-o).toFixed(2)} m 정도 더 늘려야 해요.`})]})]})}function yn(){const[t,n]=E.useState(),a=[[7,"7은 4 + 3이에요. 두 축을 따라 꺾어서 걸었을 때의 거리예요."],[5,"맞았어요! 4² + 3² = 16 + 9 = 25이고 √25는 5예요. 사거리 5 m에 딱 닿아요."],[25,"25는 거리의 제곱이에요. 어떤 수를 두 번 곱하면 25가 되는지 생각해 보세요."]];return r.jsxs("section",{children:[r.jsx("h2",{children:"직접 풀어 보기"}),r.jsx("p",{children:"플레이어는 (2, 1), 몬스터는 (6, 4)에 있어요. 가로 차이는 6 − 2 = 4 m, 세로 차이는 4 − 1 = 3 m예요. 두 캐릭터 사이의 직선거리는 얼마일까요?"}),r.jsx("div",{className:"gm-choices",children:a.map(([e])=>r.jsxs(I,{variant:t===e?"secondary":"outline","aria-pressed":t===e,onClick:()=>n(e),children:[e," m"]},e))}),r.jsx("p",{role:"status",children:a.find(([e])=>e===t)?.[1]})]})}const zn=`// Unity C# · 2D에서 두 캐릭터의 중심을 기준으로 판정합니다.
bool CanHit(Vector2 player, Vector2 enemy, float range)
{
    float dx = enemy.x - player.x;  // 가로 좌표의 차이
    float dy = enemy.y - player.y;  // 세로 좌표의 차이
    float distance = Mathf.Sqrt(dx * dx + dy * dy);
    return distance <= range;       // 경계에 있어도 명중
}`;function Vn({chapter:t}){const n=Bt(),a=it(),e=$.filter(z=>z.level===t.level),o=e.indexOf(t),s=e[o-1],l=e[o+1],u=t.key,[h,x]=lt(Et.reading,{}),w=It(h),V=!!w[u],R=e.filter(z=>w[z.key]).length,T=e.find(z=>!w[z.key]),[M,D]=E.useState(!1);return r.jsxs("article",{className:"page gm-lesson",children:[r.jsxs("div",{className:"gm-course",children:[r.jsx("nav",{className:"gm-levels","aria-label":"수학 과정 선택",children:["기초","응용"].map(z=>{const j=$.filter(v=>v.level===z),F=j.find(v=>!w[v.key])??j[0];return r.jsxs(Q,{"aria-current":z===t.level?"page":void 0,to:a(F.to),children:[r.jsxs("strong",{children:[z," 과정"]}),r.jsxs("span",{children:[j[0].no,"~",j[j.length-1].no,"강"]}),r.jsxs("small",{children:[j.filter(v=>w[v.key]).length," / ",j.length," 완료"]})]},z)})}),r.jsxs("div",{className:"gm-row",children:[r.jsxs("label",{htmlFor:"gm-skip",children:[t.level," 과정　",R," / ",e.length," 완료"]}),T&&T.no!==t.no&&r.jsxs(Q,{to:a(T.to),children:["이어 공부하기 · ",T.label,"강 →"]})]}),r.jsx("progress",{value:R,max:e.length,"aria-label":"게임 수학 진도"}),r.jsx("select",{id:"gm-skip","aria-label":"강의 바로가기",value:t.to,onChange:z=>n(a(z.target.value)),children:Tt.filter(z=>e.some(j=>j.part===z)).map(z=>r.jsx("optgroup",{label:z,children:$.filter(j=>j.part===z).map(j=>r.jsxs("option",{value:j.to,children:[w[j.key]?"✓ ":"",j.label,"강 · ",j.title]},j.id))},z))})]}),r.jsx(pn,{chapter:t}),t.no===1?r.jsxs(r.Fragment,{children:[r.jsxs("header",{children:[r.jsxs("div",{className:"gm-kicker",children:[r.jsx("span",{children:"기초 수학　/　01강"}),r.jsx(zt,{size:14})," 약 10분"]}),r.jsx("h1",{children:Ht.title}),r.jsxs("p",{children:["사거리가 ",r.jsx("b",{children:"5 m"}),"인 활을 들고 있어요. 오른쪽으로 3 m, 위로 4 m 떨어진 몬스터에게 화살이 닿을까요?"]}),r.jsx("p",{children:"길을 따라 걸으면 3 + 4 = 7 m예요. 화살은 장애물 없이 두 캐릭터의 중심을 잇는 직선으로 날아가요."})]}),r.jsx(At,{children:r.jsx(wn,{})}),r.jsxs("div",{className:"gm-notes",children:[r.jsxs("section",{children:[r.jsx("h2",{children:"직선거리 5 m는 어떻게 나올까요?"}),r.jsxs("p",{children:["처음 그림에서 가로와 세로 점선은 직각(90°)으로 만나요. 두 점선과 화살의 경로가 만든 직각삼각형에서 직각 맞은편의 긴 변을 ",r.jsx("b",{children:"빗변"}),"이라고 해요."]}),r.jsxs("p",{children:["피타고라스의 정리에 따르면 ",r.jsx("b",{children:"두 짧은 변을 각각 제곱해서 더하면 빗변의 제곱"}),"이 돼요. 세 변에 각각 정사각형을 그려서 넓이를 비교해 볼게요."]}),r.jsx("figure",{className:"gm-squares","aria-label":"9칸과 16칸을 합하면 25칸",children:[3,4,5].map((z,j)=>r.jsxs("div",{children:[r.jsx("span",{style:{width:z*17,height:z*17}}),z,"² = ",z*z,j<2&&r.jsx("i",{children:j===0?"+":"="})]},z))}),r.jsxs("ol",{children:[r.jsxs("li",{children:[r.jsx("b",{children:"제곱"}),"은 같은 수를 두 번 곱하는 거예요. 3²은 ‘3의 제곱’으로 읽고 3 × 3 = 9예요. 4²은 16이에요."]}),r.jsx("li",{children:"두 넓이를 더하면 9 m² + 16 m² = 25 m²예요. m²는 넓이를 나타내는 ‘제곱미터’예요. 이제 넓이가 25 m²인 정사각형의 한 변을 찾으면 돼요."}),r.jsxs("li",{children:[r.jsx("b",{children:"√25"}),"는 ‘루트 25’라고 읽어요. 제곱하면 25가 되는 0 이상의 수를 뜻해요. 5 × 5 = 25이므로 빗변은 ",r.jsx("b",{children:"5 m"}),"예요."]})]}),r.jsxs("p",{className:"gm-tip",children:[r.jsx("b",{children:"한 칸 더 이동하면?"})," 초기화한 뒤 가로 거리를 4 m로 바꿔 보세요. √32 ≈ 5.66 m라서 화살이 짧아요. ≈는 ‘거의 같다’는 뜻이에요."]})]}),r.jsx(yn,{}),r.jsxs("section",{children:[r.jsx("h2",{children:"게임 코드에서 찾아보기"}),r.jsxs("p",{children:["각 좌표를 빼고 제곱한 다음 더해요. 루트 계산은 ",r.jsx("code",{children:"Mathf.Sqrt"}),"가 해 줘요. 사거리는 0 이상이라고 가정해요."]}),r.jsx(_t,{chapter:t,unity:zn}),r.jsxs("details",{children:[r.jsx("summary",{children:"거리 표시 없이 공격 가능 여부만 필요하다면?"}),r.jsx("p",{children:"거리와 사거리는 둘 다 0 이상이라 제곱해도 대소 관계가 유지돼요. 그래서 양쪽을 제곱한 값끼리 비교할 수 있어요."}),r.jsx("p",{children:"두 좌표 차이의 제곱합 ≤ 사거리²"}),r.jsx("p",{children:"위 실습에서도 판정에는 제곱값을 쓰고, 화면에 보여 줄 때만 거리를 소수 둘째 자리까지 반올림해요."})]})]})]})]}):r.jsx(vn,{chapter:t}),r.jsx("div",{className:"gm-notes",children:r.jsxs("footer",{children:[r.jsxs(I,{variant:V?"secondary":"default","aria-pressed":V,onClick:()=>{D(!x(z=>({...z,[u]:!z?.[u]})))},children:[r.jsx(wt,{}),V?"학습 완료 취소":t.no+"강 학습 완료"]}),M&&r.jsx("p",{role:"alert",children:"기록을 저장하지 못했어요. 브라우저의 저장 설정을 확인해 주세요."}),R===e.length&&r.jsxs("p",{role:"status",children:[t.level," 과정 ",e.length,"강을 모두 마쳤어요. 강의 목록에서 다시 실험할 주제를 골라 보세요."]}),r.jsxs("nav",{"aria-label":"강의 이동",className:"gm-pager",children:[s&&r.jsxs(Q,{to:a(s.to),children:[r.jsxs("b",{children:["← 이전 강의 · ",s.label]}),r.jsx("span",{children:s.title})]}),l&&r.jsxs(Q,{to:a(l.to),children:[r.jsxs("b",{children:["다음 강의 · ",l.label," →"]}),r.jsx("span",{children:l.title})]})]}),t.no===36&&r.jsx(Q,{className:"text-link",to:a($[36].to),children:"응용 과정 시작 · 37강으로 →"}),t.no===37&&r.jsx(Q,{className:"text-link",to:a($[35].to),children:"← 기초 과정 마지막 강의"})]})})]})}export{Vn as default};
