---
title: "The Escapists 2 日本語化の方法"
date: 2020-02-17
updated: 2026-12-27
category: "ゲーム"
description: "Steam版 The Escapists 2 を日本語化する方法。2026年12月17日の更新（1.1.10.1212099）に対応した有志のファイルを使い、Windows 11で日本語になることを確かめた手順です。"
tags: ["Steam", "日本語化", "The Escapists 2"]
thumbnail: "../../assets/escapists2-title-japanese.png"
writer:
  say: "ファイルを1つ入れ替えるだけで、ちゃんと日本語になったゾね。有志の人に感謝。"
  face: ../../assets/writer-face-talk.svg
thumb:
  motif: "localize"
---

Steam版の **The Escapists 2** は、公式では日本語に対応していません。
でも、有志が作った日本語化ファイルを1つ入れ替えるだけで、日本語で遊べます。

<div class="note-box">
✅ 2026年12月17日のゲームの更新で、それまでの日本語化ファイルは使えなくなりました。この記事は、更新後に出た新しいファイルの手順に書き直しています（2026年12月27日）。
</div>

## 確かめた環境

この手順で日本語になることを、自分のPCで確かめました。

- **確かめた日:** 2026年12月27日
- **OS:** Windows 11
- **ゲーム:** Steam版 The Escapists 2
- **日本語化ファイル:** Ver1.1.10.1212099_JP_Windows

このファイルはWindows専用です。Macの人は、下の「Macでもできますか？」を見てください。

## 日本語化の手順

### 1. 日本語化ファイルをダウンロードする

[配布ページ（GitHub）](https://github.com/MatMat2323/TheEscapists2_JP/releases/)を開いて、「Assets」の中にある **resources.assets** をダウンロードします。
下にある「Source code」は使いません。

![配布ページのAssetsにあるresources.assetsをダウンロードする](../../assets/escapists2-2026-1-release.png)

<div class="note-box">
⚠️ 有志の方が作った非公式のファイルです。使うのは自己責任でお願いします。
入れる前に、ダウンロードしたファイルを右クリックして「Microsoft Defender でスキャンする」で調べておくと安心です。
</div>

### 2. ゲームのフォルダを開く

Steamのライブラリで The Escapists 2 を右クリックして、「**管理**」→「**ローカルファイルを閲覧**」を選びます。

![Steamでゲームを右クリックして、管理からローカルファイルを閲覧を選ぶ](../../assets/escapists2-2026-2-local-files.png)

開いたフォルダの中の「**TheEscapists2_Data**」を開きます。

![TheEscapists2_Dataフォルダを開く](../../assets/escapists2-2026-3-data-folder.png)

### 3. 元のファイルを控えておく

中にある **resources.assets** を、デスクトップなど別の場所にコピーしておきます。
配布ページでは、セーブデータの控えも取るように書かれています。

![TheEscapists2_Dataの中にあるresources.assets](../../assets/escapists2-2026-4-resources-assets.png)

すぐ下に `resources.assets.resS` というよく似た名前のファイルがあります。こちらは触りません。

### 4. ダウンロードしたファイルに置き換える

ダウンロードした resources.assets を「TheEscapists2_Data」フォルダにドラッグ＆ドロップして、「**ファイルを置き換える**」を選びます。

![ファイルを置き換えるを選ぶ](../../assets/escapists2-2026-5-replace.png)

この確認が出なかったときは、置く場所かファイル名が違っています。
`resources (1).assets` のような名前になっていたら、`resources.assets` に直してください。

### 5. ゲームを起動して確かめる

ゲームを起動して、メニューが日本語になっていれば完了です。

![日本語になったThe Escapists 2のメニュー](../../assets/escapists2-2026-6-menu.png)

刑務所の説明文も日本語になっていました。

![日本語になった刑務所の説明文](../../assets/escapists2-2026-7-info.png)

## うまくいかないとき

### 日本語にならない、起動しない

ゲームと日本語化ファイルのバージョンが合っていないかもしれません。
配布ページに書いてある対応バージョンを確かめてください。
2022年ごろに配られていた古いファイルは、今のバージョンでは使えません。

### 元の英語に戻したい

控えておいた resources.assets を、同じ場所に上書きすれば戻ります。

控えがないときは、Steamでゲームを右クリックして「プロパティ」→「インストール済みファイル」→「ゲームファイルの整合性を確認」を選ぶと、Steamが元のファイルを入れ直してくれます。

### しばらくしたら英語に戻っていた

ゲームが更新されると、ファイルが元に戻ることがあります。
新しいバージョンに合った日本語化ファイルが出ていないか、配布ページを見てみてください。

## よくある質問

### Macでもできますか？

2026年12月27日の時点では、今のバージョンに合うMac用のファイルはありません。
下の参考に載せたレビューでは、ゲームを前のバージョン（1.1.10.666175）に戻して、そのころの日本語化ファイルを使う方法が紹介されています。私は試していません。

## 参考

この記事は、次のページを参考にしました。日本語化してくれた有志のみなさんに感謝します。

- [ztsk_mさんのSteamレビュー](https://steamcommunity.com/profiles/76561198340206684/recommended/641990/)（日本語化の手順、更新で古いファイルが使えなくなったこと、Macの状況）
- [TheEscapists2_JP](https://github.com/MatMat2323/TheEscapists2_JP/releases/)（日本語化ファイルの配布ページ）
