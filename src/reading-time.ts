/** 日本語の黙読の目安（1分あたりの文字数） */
const CHARS_PER_MINUTE = 500;

/** 記事の Markdown から読了時間（分）を見積もる。コード・URL・記号は数えない */
export function readingMinutes(markdown: string): number {
  const text = markdown
    .replace(/^(```|~~~)[\s\S]*?^\1/gm, '')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/<[^>]+>/g, '')
    .replace(/https?:\/\/\S+/g, '')
    .replace(/[\s#*_`>|-]/g, '');
  return Math.max(1, Math.round(text.length / CHARS_PER_MINUTE));
}
