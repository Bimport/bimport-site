# Cloudflare 配信の分割

本番のビルドコマンドは `npm run build:workers`。共通ページとサイトマップは Eleventy、車種LPは同じ Nunjucks テンプレートを別プロセスで順次出力する。全車種の HTML を同時に保持しない。通常のプレビューは従来どおり。

- bimport-site は wrangler.jsonc と dist-workers を使用する。既存の bimport.jp/* を維持する。
- bimport-regions は wrangler.regions.jsonc と dist-regions を使用する。lib/worker-partition.cjs の各 prefix について bimport.jp/<prefix>-* を設定する。ブラウザの URL は変えない。
- bimport-images は既存の bimport.jp/assets/images/* のまま。画像変更時は docs/cloudflare-image-split.md に従う。

移行中は BIMPORT_REGIONAL_ROUTES 未設定で本体にも全ページを残す。2つのページ配信先に同じ main のビルドを適用し、全ルートの X-Bimport-Assets が regions であることと本文の一致を確認する。その後のみ BIMPORT_REGIONAL_ROUTES=active で本体の重複分を除外する。各出力が制御ファイル込みで20,000を超えた場合は配信前に停止する。

切戻し時は、まず本体を全件を含む直前版へ復元する。該当する地域が本体にあることを確認してから追加したルートだけを外す。本体に収まらない規模ではルートを維持し、両Workerを同じ直前の正常なコミットに戻す。
