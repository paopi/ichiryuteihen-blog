/** 結合用の濁点（U+3099）。直前の文字に重なって「あ゙」のように見える */
export const DAKUTEN = '\u3099';

const HANDAKUTEN = '\u309a';
const HALF_DAKUTEN = '\uff9e';
const HALF_HANDAKUTEN = '\uff9f';

// 1: 濁点をつける文字（ひらがな・カタカナ・半角カタカナ・漢字） 2: 漢字の異体字の指定 3: もう付いている濁点・半濁点
const TARGET =
  /([\u3041-\u3096\u309d\u309e\u30a1-\u30fa\u30fd\u30fe\u31f0-\u31ff\uff66-\uff6f\uff71-\uff9d]|\p{Script=Han})([\ufe00-\ufe0f\u{e0100}-\u{e01ef}]*)([\u3099\u309a\u309b\u309c\uff9e\uff9f]?)/gu;

const isHalfKana = (char: string) => /[\uff66-\uff9d]/.test(char);
const isHandakuten = (mark: string) => /[\u309a\u309c\uff9f]/.test(mark);

/**
 * 文章の1文字ずつに濁点をつける。
 * - 「か」のように濁点つきの文字があるものは「が」にする
 * - もう濁点・半濁点がある文字はそのまま（二重につけない）
 * - 記号、「ー」、英数字、絵文字、空白、改行にはつけない
 */
export function addDakuten(text: string): string {
  return text.replace(TARGET, (_, base: string, variation: string, mark: string) => {
    if (isHalfKana(base)) return base + (isHandakuten(mark) ? HALF_HANDAKUTEN : HALF_DAKUTEN);
    if (/[\u3099\u309a]/.test(base.normalize('NFD'))) return base + mark;
    const added = isHandakuten(mark) ? HANDAKUTEN : DAKUTEN;
    // 漢字を normalize すると別の字体に変わることがあるので、かなだけにかける
    return /\p{Script=Han}/u.test(base) ? base + variation + added : (base + added).normalize('NFC');
  });
}

/** 「あ゙」→「あに濁点」。読み上げソフトは「あ゙」と「あ」を区別しないことがあるため */
export function spokenName(char: string): string {
  return `${char.normalize('NFD').replace(DAKUTEN, '')}に濁点`;
}
