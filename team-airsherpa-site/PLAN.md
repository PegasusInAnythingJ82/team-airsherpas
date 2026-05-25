# 構築方針（最終確定）

## アーキテクチャ
**「静的HTML + JSONデータ + JavaScript描画」のハイブリッド方式**

- ビルドプロセス不要（Netlifyビルドコマンドゼロ）
- index.htmlがCMSデータ(JSON)をフェッチして動的描画
- Decap CMSがMarkdown/JSONをGitHubにcommit
- Netlifyが即座に配信

## なぜEleventyを使わないか
- ビルド時間を消費（Netlify無料枠300分/月の節約）
- 依存関係の脆弱性管理が不要
- 編集→反映が早い（再ビルド不要）
- HTMLが分からない人でも構造を把握しやすい

## ディレクトリ
```
team-airsherpa-site/
├── index.html              # メインページ（テンプレ＋JS描画）
├── netlify.toml
├── _redirects
├── robots.txt
├── README.md
├── assets/
│   └── css/style.css       # 全CSS
├── content/                # CMSが書き込むデータ
│   ├── hero.json
│   ├── overview.json
│   ├── keywords/*.json
│   ├── members/*.json
│   ├── partners/*.json
│   └── news/*.json
└── admin/
    ├── index.html          # Decap CMSローダ
    └── config.yml          # フィールド定義
```
