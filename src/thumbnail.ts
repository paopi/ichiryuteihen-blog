/** 横長すぎる・正方形に近い画像は、3:2 の枠で切らずに全体を見せる */
export function shouldContain(image: { width: number; height: number }): boolean {
  const ratio = image.width / image.height;
  return ratio < 1.25 || ratio > 2;
}
