# 第37弾：残り候補から25車種の下書き

2026-12-13。全件 draft:true。公開未承認。元候補の確認済み25車種のみ。既存の別作業は保全。

## フォーム・実績
国内型式とグレードを確認できたDS3以外は、型式「わからない」、グレード「その他・わからない」で受付。国内販売グレードを推測で追加しない。実績は未掲載。競技車は登録可否・公道走行を断定しない。

DS3確認資料：
- https://gazoo.com/catalog/maker/CITROEN/DS3/201003/10065744/
- https://gazoo.com/catalog/maker/CITROEN/DS3/201003/10083687/

## 対象と出典
| 車種 | slug | 参照資料 |
|---|---|---|
| BMWアルピナ C2 | bmw-alpina-c2 | https://www.alpina-archive.com/?p=21558 |
| BMWアルピナ ロードスターS | bmw-alpina-roadster-s | https://www.carsensor.net/catalog/bmw-alpina/roadster/ |
| アバルト シムカ1150 | abarth-simca-1150 | https://www.clubsimcafrance.fr/documentations/simca1000/simca1000.php |
| アバルト 1000TC／TCR | abarth-1000-tcr | https://gazoo.com/catalog/maker/ABARTH/ |
| アバルト 2000スポルト | abarth-2000-sport | https://www.abarth.com/history-stellantis-heritage |
| アバルト OT1000／OT2000 | abarth-ot | https://gazoo.com/catalog/maker/ABARTH/ |
| オペル 9HP | opel-9hp | https://gazoo.com/catalog/maker/OPEL/ |
| クライスラー プレミア | chrysler-premier | https://gazoo.com/catalog/maker/EAGLE/PUREMIA/198801/ |
| シトロエン DS3（初代） | citroen-ds3 | https://www.media.stellantis.com/uk-en/ds/press/introducing-new-ds-3-ds-3-cabrio |
| シトロエン スペースツアラー | citroen-spacetourer | https://www.carsensor.net/catalog/citroen/space_tourer/ |
| シボレー シェビーバン | chevrolet-chevy-van | https://www.carsensor.net/catalog/chevrolet/chevy/ |
| ジャガー 2.5／マークIV | jaguar-mark-iv | https://gazoo.com/catalog/maker/JAGUAR/ |
| フィアット 16-20HP／16-24HP | fiat-16-24hp | https://de.wikipedia.org/wiki/Fiat_16-24_HP |
| フィアット 500L | fiat-500l | https://www.carsensor.net/catalog/fiat/500l/ |
| フォルクスワーゲン ルータン | volkswagen-routan | https://www.carsensor.net/catalog/volkswagen/routan/ |
| フォード カスタム（1949年系） | ford-custom | https://gazoo.com/catalog/maker/FORD/ |
| フォード デラックス（1941年系） | ford-deluxe | https://gazoo.com/catalog/maker/FORD/ |
| メルセデス・ベンツ 230（戦前） | mercedes-benz-230-classic | https://gazoo.com/catalog/maker/MERCEDES_BENZ/ |
| メルセデス・ベンツ モデルK | mercedes-benz-model-k | https://de.wikipedia.org/wiki/Mercedes_24/100/140_PS |
| メルセデス・ベンツ 260D | mercedes-benz-260d | https://www.mercedes-benz.it/passengercars/brand/classic/auto-d-epoca/mercedes-benz-260d.html |
| ロータス セブン | lotus-seven | https://www.lotuscars.com/en-US/lotus-story/road-cars/seven |
| ヒョンデ キャスパー | hyundai-casper | https://www.hyundai.com/worldwide/en/newsroom/detail/0000000788 |
| ヒョンデ サントロ（2018年系） | hyundai-santro | https://timesofindia.indiatimes.com/auto/launches/all-new-hyundai-santro-launched-prices-start-at-rs-3-9-lakh/articleshow/66327658.cms |
| ヒョンデ グレース | hyundai-grace | https://www.denso-am.eu/catalog/pv/117567 |
| ジープ ジープスター（VJ） | jeep-jeepster-vj | https://www.jeep.com/history/1940s.html |

## 完了時の検証（2026-12-13）

- 全25件 draft:true、実績0件。内蔵imagegenで各2枚、計50枚を生成してWebPへ変換。
- 年式が1989年より前の車種は既存のextendedEraLabelsを有効化し、空括弧を解消。
- 既存テスト195件成功（HOME_PREVIEW_HTML/CONTACT_FIRST_HTML_ROOTをビルド出力に指定）。
- 全25件のフォーム模擬送信検証成功。電話・LINE代替導線、noindex、canonicalも確認。実送信なし。
- 全25件×1440/375/320pxの75画面検査で横スクロール・画像エラー・対象文字のはみ出しなし。代表4車種のスクリーンショット保存。
- 本番ビルドの既存HTML/XML/TXT 2,244ファイルのハッシュ一致。25下書きURLは本番非出力。
- 軽量化後本番出力835,178,204 bytes、1GBまで164,821,796 bytes。
- iPhone実機・Safari・実GAS通知は未確認。公開・実通知・インデックス申請は未実施。
- 確認URL: http://localhost:8107/batch37-review/
- 証跡・生成プロンプト: /Users/macbook/.codex/visualizations/2026/10/25/01a17240-82c0-7ae3-9e91-06b72265afe8/outputs/batch37-work
- アバルトOTの外観資料: https://www.abarth.jp/scorpion/abarth-classiche/11581

## 公開承認
2026-12-13 ユーザーが25件の公開とURL報告・インデックス申請タスク追加を承認。全25件をdraft:falseへ変更。
