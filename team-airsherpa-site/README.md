# Team-AIRSherpa CMS対応サイトパッケージ

## 概要
このパッケージは Netlify + GitHub + Decap CMS を用いて、HTMLが分からなくてもブラウザ管理画面から更新できるようにした正式公開用サイトです。

## 想定URL
- 公開サイト: https://team-airsherpa.netlify.app
- 管理画面: https://team-airsherpa.netlify.app/admin/

## 公開手順
1. GitHub に新規リポジトリを作成
2. このZIPの中身をすべて GitHub にアップロード
3. Netlify で "Import an existing project" → GitHub を選択
4. 対象リポジトリを接続し、そのままデプロイ
5. Site configuration → Change site name → `team-airsherpa`

## CMS有効化手順
1. Netlify 管理画面 → Identity → Enable Identity
2. Identity settings → Registration preferences → Invite only
3. Services → Git Gateway → Enable Git Gateway
4. Identity → Invite users でご自身のメールアドレスを招待
5. 招待メールからパスワード設定
6. `/admin/` にアクセスしてログイン

## 編集できる項目
- ヒーロー掲載文
- プロジェクト概要
- キーワード
- メンバー一覧
- パートナー一覧
- ニュース・お知らせ

## 重要
- ロゴ画像はURL指定です。アップロード画像に切り替える場合は Decap CMS で画像をアップロードし、そのURLを貼り付けてください。
- GitHub / Netlify の無料プラン内で運用可能です。
