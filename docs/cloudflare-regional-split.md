# Cloudflare 配信の分割

本番のビルドコマンドは `npm run build:workers`。共通ページとサイトマップは Eleventy、車種LPは同じ Nunjucks テンプレートを別プロセスで順次出力する。全車種の HTML を同時に保持しない。通常のプレビューは従来どおり。

- bimport-site は wrangler.jsonc と dist-workers を使用する。既存の bimport.jp/* を維持する。
- bimport-regions は wrangler.regions.jsonc と dist-regions を使用する。lib/worker-partition.cjs の prefixes について bimport.jp/<prefix>-* を設定する。ブラウザの URL は変えない。
- bimport-images は既存の bimport.jp/assets/images/* のまま。画像変更時は docs/cloudflare-image-split.md に従う。

- bimport-regions2 は wrangler.regions2.jsonc と dist-regions2 を使い、prefixes2 の16地域を担当する。URLとDNSは維持する。

## 第3配信先への切り替え

2026-12-29 全47地域で配信先と代表LPを照合し、既定値を active に変更。ページ配信は本体14地域、regions 17地域、regions2 16地域。main 更新後は3つのビルドが順次完了するまで確認する。

1. BIMPORT_SECONDARY_ROUTES の既定値は移行中だけ mirror とする。以前の25地域への振り分けを維持しつつ、新しい16地域も出力する。以前の BIMPORT_REGIONAL_ROUTES は使わない。
2. 新しい Worker に先に配信する。既存と同じ GitHub Bimport/bimport-site の main のみを自動公開対象にし、ビルドは npm run build:workers、公開は npx --yes wrangler@4.176.0 deploy --config wrangler.regions2.jsonc を使用する。従来の地域側は wrangler.regions.jsonc、本体は wrangler.jsonc のまま。
3. bimport.jp/<prefix>-* のうち fromRegions の8地域を新しい Worker に変更し、fromSite の8地域を新規に登録する。全47地域の代表ページの本文、canonical、X-Bimport-Assets を確認する。
4. 確認後に既定値を active に変更する。各配信先の自動公開を確認する。切戻し時は、容量内なら先に mirror の旧コピーを復元し、正常応答を確認してからルートを戻す。容量が増えた後はルートを維持して各配信先を直前の正常版へ戻す。

## サイトマップ

dist/sitemap.xml は検証用の全件一覧。本番では同じ /sitemap.xml をインデックスとし、/sitemap-site.xml、/sitemap-regions.xml、/sitemap-regions2.xml に分ける。全XMLを本体に置き、移行中も最終配信先に従ってURLを一度だけ記載する。robots.txt の参照先は維持する。
