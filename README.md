# ふたり日和

ふたりのおでかけを、ひとつの記録に。カップル向けのおでかけ記録アプリです。

Stitch (Google) で生成したデザイン（`stitch_futari_odekake_memory_log/`）を元に実装しています。

## 機能

- **ホーム** — ふたりの統計・次のおでかけ候補・クイックアクション
- **Wishリスト** — 行きたい場所の追加・カテゴリ分け・検索・写真付き
- **おでかけ記録** — スタンプ・写真（最大3枚）・メモ・タグで思い出を保存
- **コレクション** — 日本百名城・道の駅・ご当地ラーメン・名湯の制覇チャレンジ
- **AIプランナー** — Gemini API でデートプランを自動生成（APIキーはアプリ内で設定）
- **ペア共有** — 招待コードで2人のデータをリアルタイム同期（Firestore）
- **PWA対応** — ホーム画面に追加してアプリとして利用可能・オフラインキャッシュ

## 技術スタック

React 19 / Vite / TypeScript / Tailwind CSS v4 / Firebase (Auth + Firestore) / vite-plugin-pwa

## セットアップ

### 1. 依存パッケージのインストール

```bash
npm install
```

### 2. Firebase プロジェクトの作成

1. [Firebase コンソール](https://console.firebase.google.com/) でプロジェクトを作成し、ウェブアプリを追加
2. **Authentication** → ログイン方法で「**匿名**」を有効化
3. **Firestore Database** を作成
4. セキュリティルールに `firestore.rules` の内容を貼り付けて公開
   （Firebase CLI の場合: `npx firebase-tools deploy --only firestore:rules`）

### 3. 環境変数の設定

```bash
cp .env.example .env
```

`.env` に Firebase コンソールの「プロジェクトの設定 > マイアプリ」の値を記入します。

### 4. 起動

```bash
npm run dev
```

## 使い方

1. 初回起動時に「新しくペアをつくる」で名前を登録
2. 設定画面に表示される **招待コード** をパートナーに共有
3. パートナーは「招待コードで参加する」でペアに参加 → 以降データは自動同期
4. AIプランナーを使う場合は [Google AI Studio](https://aistudio.google.com/apikey) で取得した Gemini API キーをアプリ内（AIプランナー画面 or 設定画面）に入力

## ディレクトリ構成

```
src/
├── lib/         firebase.ts / gemini.ts / image.ts（写真圧縮）
├── types/       型定義
├── data/        コレクションのプリセットデータ
├── context/     認証・ペア管理
├── hooks/       Firestore リアルタイム購読フック
├── components/  layout / ui / wish / record / collection
└── pages/       各画面
```
