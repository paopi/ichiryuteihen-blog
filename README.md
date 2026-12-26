# ichiryuteihen-blog

ゲーム・ITの個人メモブログ（Astro + Cloudflare Pages）

https://ichiryuteihen.com/

## 開発環境

- Node.js 24（`.nvmrc`。Cloudflare Pages のビルドもこのファイルを参照する）
- Windows の PowerShell では `npm` を `npm.cmd` に読み替える

| コマンド | 内容 |
| --- | --- |
| `npm ci` | 依存パッケージを lockfile どおりに入れる |
| `npm run dev` | 開発サーバー（http://localhost:4321/）。アクセス解析と広告は読み込まない |
| `npm run check` | 型検査 |
| `npm run build` | 本番用ビルド（`dist/`） |

## 記事の追加

`src/content/posts/<slug>.md` を置くと `/posts/<slug>/` で公開される。
frontmatter の項目は `src/content.config.ts`、カテゴリは `src/categories.ts` で定義している。
サイト内リンクは転送を避けるため、末尾に `/` を付ける。
