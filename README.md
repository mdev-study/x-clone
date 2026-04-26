# X クローン - シンプルなツイート投稿アプリ

X（Twitter）風のシンプルなツイート投稿アプリケーションです。React + TypeScript + Vite で構築され、Supabase をバックエンドとして使用しています。

## 機能

- メールアドレスでのログイン・サインアップ
- ツイートの投稿
- タイムラインでのツイート表示
- 自分のツイート削除

## 技術スタック

- **フロントエンド**: React, TypeScript, Vite
- **バックエンド**: Supabase (PostgreSQL, Auth)
- **デプロイ**: Vercel

## ローカル開発

### セットアップ

```bash
npm install
```

### 環境変数設定

`.env.local` ファイルを作成し、以下の環境変数を設定します：

```
VITE_SUPABASE_URL=<your-supabase-url>
VITE_SUPABASE_ANON_KEY=<your-supabase-anon-key>
```

Supabase ダッシュボードから取得できます。

### 開発サーバー起動

```bash
npm run dev
```

ブラウザで `http://localhost:5173` にアクセスします。

### ビルド

```bash
npm run build
```

## デプロイ方法

### GitHub へプッシュ

```bash
git remote add origin <your-github-repo-url>
git push -u origin main
```

### Vercel へのデプロイ

1. [Vercel](https://vercel.com) にログイン
2. 「New Project」を選択
3. GitHub リポジトリを接続
4. 環境変数を設定：
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
5. デプロイ

## フォルダ構成

```
src/
├── components/
│   ├── Auth.tsx           # ログイン・サインアップ
│   ├── TweetForm.tsx      # ツイート投稿フォーム
│   ├── TweetList.tsx      # ツイート一覧
│   └── TweetItem.tsx      # 個別ツイート
├── lib/
│   └── supabase.ts        # Supabase クライアント設定
├── types/
│   └── index.ts           # 型定義
└── App.tsx               # メインアプリケーション
```

## セキュリティ

- 環境変数は `.env.local` で管理し、`.gitignore` に追加済み
- Supabase RLS ポリシーで データアクセスを制御

## ライセンス

MIT
