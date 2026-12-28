/**
 * 書いた人の名前と、XとYouTube（単一ソース）
 *
 * 全ページのヘッダーとフッター・「書いた人」の枠・検索向けの構造化データで使う。
 * 増やす・変えるときは、ここと components/SnsIcon.astro（アイコン）を直す。
 */
export const authorName = '一留底辺';

export const eiyuSensoShiUrl = 'https://www.youtube.com/channel/UC24Dzcs424GIQw_e-7OpLUQ';

/** 『英雄戦争史』の再生リスト。第1話から順に再生される */
export const eiyuSensoShiPlaylistUrl = 'https://www.youtube.com/watch?v=jY2sWz8j7I8&list=PLfNQr_gLqtuI';

/**
 * service: アイコンの種類と、読み上げ用のサービス名
 * button : 「書いた人」の枠のボタンの文字（左にアイコンが付く）。
 *          YouTube は公式の決まりで「アイコン / @ハンドル名」の形にし、チャンネル名は後ろに添える
 * text   : フッターの文字と、ヘッダーのアイコンの名前（読み上げと、マウスを乗せた時）
 */
export const snsLinks = [
  { service: 'X', button: '@ichiryuteihen', text: 'X（@ichiryuteihen）', url: 'https://x.com/ichiryuteihen' },
  { service: 'YouTube', button: '/ @isekai-senshi 異世界戦史チャンネル', text: 'YouTube（異世界戦史チャンネル）', url: eiyuSensoShiUrl },
] as const;
