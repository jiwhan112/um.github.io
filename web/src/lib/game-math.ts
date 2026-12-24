export const gameMath = {
  id: 'game-math',
  to: '/game-math/',
  category: '게임 수학·물리학',
  title: '피타고라스의 정리로 공격 거리 구하기',
  topic: '게임 수학·물리학 기초 수학 거리 계산 사거리 제곱 제곱근 루트 시뮬레이션',
  date: '2026-12-24'
};
export const mathReadingKey = gameMath.to.slice(1);

export function measure(x: number, y: number, range: number) {
  const squared = x * x + y * y;
  const distance = Math.sqrt(squared);
  return { squared, distance, hit: squared <= range * range };
}
