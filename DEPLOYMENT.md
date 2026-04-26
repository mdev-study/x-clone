# デプロイ手順

このプロジェクトを GitHub 経由で Vercel にデプロイする手順です。

## ステップ 1: GitHub にプッシュ

### 1.1 GitHub リポジトリを作成

GitHub で新しいリポジトリを作成します。

```bash
# GitHub CLI を使用する場合
gh repo create x-clone --public --source=. --remote=origin --push
```

または手動で作成：
- GitHub にアクセス
- 「New repository」をクリック
- リポジトリ名: `x-clone`
- 「Create repository」をクリック

### 1.2 リモートを設定してプッシュ

```bash
git remote add origin https://github.com/<your-username>/x-clone.git
git branch -M main
git push -u origin main
```

## ステップ 2: Vercel でデプロイ

### 2.1 Vercel にログイン

[Vercel](https://vercel.com) にアクセスしてログイン

### 2.2 新しいプロジェクトを作成

1. ダッシュボードで「New Project」をクリック
2. GitHub リポジトリから「x-clone」を選択
3. 「Import」をクリック

### 2.3 環境変数を設定

「Environment Variables」セクションで以下を追加：

```
VITE_SUPABASE_URL=https://ubqzrzizjmshhwnjkodh.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVicXpyeml6am1zaGh3bmprb2RoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzcxNDU2NjgsImV4cCI6MjA5MjcyMTY2OH0.WNABCDPOLXSDRBR0fF0zrsLiih2Qh0VbZadvYDcpZok
```

### 2.4 デプロイ

1. 環境変数を入力後、「Deploy」をクリック
2. デプロイが開始されます
3. 完了後、プロジェクト URL が表示されます

## セキュリティに関する注意

- `.env.local` は `.gitignore` に含まれているため、Git にコミットされません
- Vercel の環境変数は secure に保存されます
- 本番環境では環境変数を変更しないでください

## トラブルシューティング

### ビルドが失敗する場合

```bash
# ローカルでビルドをテスト
npm run build
npm run preview
```

### 環境変数が認識されない場合

1. Vercel ダッシュボードで環境変数が正しく設定されているか確認
2. デプロイを再実行

### Supabase 接続エラー

- Supabase プロジェクトが有効か確認
- URL と API キーが正しいか確認
- ブラウザコンソール（F12）でエラーを確認
