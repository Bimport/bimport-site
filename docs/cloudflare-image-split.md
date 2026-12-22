# bimport.jp の画像分離（2026-12-22）

- Cloudflareのルート bimport.jp/assets/images/* は bimport-images、bimport.jp/* は bimport-site。ルート管理はCloudflareダッシュボードで行う。DNSやメール設定は変更しない。
- npm run build:workers はクリーンな作業ディレクトリで実行する。dist-images は画像、dist-workers はページ・CSS・JS。各配信先で静的ファイル数を検査する。dist 全体を単一Workerへアップロードしない。
- 本文と既存画像の再利用だけなら、従来どおりmainから bimport-site が自動配信される。画像追加・変更時は、先に本番ビルドの dist-images を確認し、会社のWranglerで wrangler deploy --config wrangler.images.jsonc を実行する。旧ページから必要な画像は移行中も残す。配信先の変更が不要な場合にルートの削除を承認しない。
- 画像URLはそのまま。レスポンスの X-Bimport-Assets が images で、元画像と内容が一致することを確認する。画像側にはHTML、査定フォーム、トークン類を入れない。旧GitHub Pagesの単一サイト容量チェックは分割配信を判定しない。
- 切戻しは bimport-site の直前の正常なデプロイを復元し、ページ側に旧画像が含まれていることを確認してから必要に応じて画像ルートを外す。以後の分割運用で画像だけを戻す場合は bimport-images の直前版を復元する。ルートを外すだけでは画像が表示されなくなる。
