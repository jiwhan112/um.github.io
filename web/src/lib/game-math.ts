export const gameMath = {
  id: 'game-math',
  to: '/game-math/',
  category: '게임 수학·물리학',
  title: '피타고라스의 정리로 공격 거리 구하기',
  topic: '게임 수학·물리학 기초 수학 거리 계산 사거리 제곱 제곱근 루트 시뮬레이션',
  date: '2026-12-24'
};


export function measure(x: number, y: number, range: number) {
  const squared = x * x + y * y;
  const distance = Math.sqrt(squared);
  return { squared, distance, hit: squared <= range * range };
}

export const parts = ['기초 수학과 좌표','벡터와 방향','운동과 충돌','3D 변환과 곡선','미적분과 확률·통계'];
const titles = [
  gameMath.title,
  '공격력에 버프와 방어력 적용하기',
  '일차방정식으로 추격 시간 구하기',
  '지수와 로그로 레벨 성장 조절하기',
  '이차방정식으로 착지 시각 찾기',
  '2D 지도에서 3D 거리 읽기',
  '벡터로 목적지와 다음 위치 구하기',
  '정규화로 대각선 속력 맞추기',
  '사인과 코사인으로 원형 탄막 만들기',
  'Atan2로 마우스 조준하기',
  '내적으로 적의 시야 판정하기',
  '외적으로 회전 방향과 법선 구하기',
  '벡터 투영으로 경사면 따라가기',
  '선형 보간으로 체력바 움직이기',
  '프레임과 무관하게 이동하기',
  '가속도로 자동차 속력 바꾸기',
  '점프 높이와 체공 시간 설계하기',
  '포물선으로 수류탄 던지기',
  '힘과 마찰로 상자 밀기',
  '운동량과 충격량으로 넉백 만들기',
  '원과 AABB로 충돌 판정하기',
  '광선이 벽에 닿는 지점 찾기',
  '법선과 반발계수로 공 튕기기',
  '용수철과 감쇠로 카메라 흔들림 잡기',
  '로컬 좌표로 무기 부착하기',
  '행렬로 크기와 회전 순서 비교하기',
  '오일러 각과 짐벌락 이해하기',
  '쿼터니언과 Slerp로 최단 회전하기',
  '뷰 변환과 원근 투영으로 화면에 그리기',
  '베지어 곡선으로 마법탄 휘기',
  '미분으로 순간 속도 읽기',
  '수치적분으로 이동 거리 쌓기',
  '드롭 확률과 연속 실패 계산하기',
  '가중치로 보상 추첨하기',
  '기댓값으로 강화 비용 예측하기',
  '평균과 표준편차로 능력치 분포 읽기'
];
export const course = titles.map((title,i)=>{
  const no = i+1;
  const label = String(no).padStart(2,'0');
  const part = parts[[6,14,24,30,36].findIndex(end=>no<=end)];
  const to = i ? gameMath.to+label+'/' : gameMath.to;
  return {
    no, label, part, title, to, key:to.slice(1), category:gameMath.category,
    id:i?'game-math-'+label:gameMath.id, date:i?'2026-12-28':gameMath.date,
    topic:i?[gameMath.category,part,no+'강',title].join(' '):gameMath.topic
  };
});
export type Chapter = typeof course[number];

