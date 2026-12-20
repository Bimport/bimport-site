# Bimport の Cloudflare 移行検証

2026-12-20、GitHub main a0df17e9 を基準に確認。現行の GitHub Pages と本番 DNS は維持する。GitHub が今後も制作データの正本。

## 再現手順

クリーンな作業場所で Node.js 22.12 以上を使い、npm ci、npm run build、node scripts/prepare-workers-preview.cjs の順に実行する。検証中の既存の出力先があれば事前に別名で退避する。出力は dist-workers-preview のみ。Wrangler 4.176.0 で wrangler deploy --dry-run --config wrangler.preview.jsonc を実行する。検証用の設定は外部公開用の URL を無効にし、検索除外ヘッダを付与する。検索除外はアクセス制限にはならない。プレビューを外から確認する場合は先にアクセス制限を準備する。

- GitHub Pages用の dist は 13,518 ファイル、931,352,212 バイト。Workers Free の 20,000 ファイル、個別 25 MiB 以内。最大 773,991 バイト。CLIの列挙数にはフォルダと制御ファイルも含まれる。
- Miniflare ローカル配信で全ファイルの本文一致、サイトマップ7,535件に漏れなし。代表5ページを320、375、1440pxで確認。実送信なし。macOSで全ディレクトリ監視が上限に達したため自動再読み込みは使っていない。
- privacy.html は内部転送で200を維持し、拡張子なしの /privacy は /privacy.html へ統一する。解析停止と再開のクエリも検証する。

## 本番切り替えと復旧

1. 会社のCloudflareアカウントで無料枠を確認。DNS管理元の全レコードを保全し、Cloudflareの自動検出結果と照合する。ルート、www、メール、確認用TXT、DKIM、DMARC、CAA、DNSSECや他サブドメインを含め、取得できないものは管理画面で確認する。
2. GitHub Pagesを配信元に残したまま、新旧のDNS設定が一致してからネームサーバーを切り替える。DNSSECの扱いは登録事業者とCloudflareの手順に従う。切り替え後にサイトとメールの名前解決、HTTPSを確認する。
3. 本番は検証用と別の配信設定を使う。最新mainから再ビルドし、cloudflare/_redirects のみを含める。preview-headers や noindex を本番に載せない。bimport.jp と www の転送、正規URL、404、画像、サイトマップ、計測、フォームを確認する。テスト送信は既定の個人宛て専用手順に限る。
4. 障害時はWorkersの割り当てを外し、Cloudflare上で退避済みのGitHub Pages向けレコードを復元する。旧Pagesと証明書を保持し、必要なら事前保存したネームサーバーとDNSSEC構成へ戻す。DNSキャッシュにより反映には時間がかかる。
5. 安定確認後に GitHub Actions の公開先をWorkersに一本化し、既存の1GB判定をWorkersのファイル数・単体サイズ検査へ置き換える。現段階で上限判定を解除しない。

## 本番の自動公開設定（2026-12-20）

- 本番は Workers の bimport-site。bimport.jp/* のルートは Cloudflare の管理画面で設定し、障害時は GitHub Pages へ退避する。www と確認用 TXT は変更しない。
- Workers Builds の接続対象は Bimport/bimport-site の main、ルートはリポジトリ直下。非本番ブランチとプレビューの自動配信は無効にする。GitHub Pages の従来のワークフローは予備用に残す。
- ビルドコマンドは `npm run build:workers`、デプロイは `npx --yes wrangler@4.176.0 deploy --config wrangler.jsonc`。Node.js 22.12 以上。依存パッケージはビルド前にインストールする。LP_PREVIEW は設定しない。
- 新しいチェックアウトでのみ実行する。GitHub Pages の 1 GB 判定は予備配信にのみ適用する。上限超過後は予備サイトが古くなるため、ロールバック時は Workers の直前の正常な版を優先する。
- 連携後、main のコミットと Workers のビルド結果・稼働バージョンを照合する。GitHub Actions の成功だけでは本番反映を判定できない。HTTPS、代表LP、画像、サイトマップ、robots.txt と /privacy.html を確認する。通知テストは自動化しない。
