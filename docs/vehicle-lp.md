# 車種別買取LP 共通テンプレート

`https://bimport.jp/<slug>/` の車種別買取LP（例：`/defender/`）は、
**共通テンプレート ＋ 車種データ（JSON） ＋ 車種画像** から自動生成されます。
新しい車種を追加するときに、HTML／Nunjucks を書く必要はありません。

この文書は**技術仕様**（ファイル構成・車種データの項目・テンプレートの動き）です。
制作の進め方・確認項目・公開手順は [docs/vehicle-lp-workflow.md](vehicle-lp-workflow.md)（制作・公開運用ガイド）を参照してください。

## ファイル構成

```
src/
├── vehicle-lp.njk                    ← 車種データ1件につき1ページ（/<slug>/）を生成する入口
├── sitemap.njk                       ← sitemap.xml（トップ＋公開中の車種LPを自動掲載）
├── robots.njk                        ← robots.txt（サイトマップURL入り）
├── _data/
│   ├── site.json                     ← 共通設定（LINE URL・Google口コミURL・サイトURL・GAS送信先・店舗情報など）
│   ├── vehiclePages.js               ← 車種データの読み込み・必須項目チェック・下書き(draft)の除外
│   ├── vehicles/
│   │   ├── defender.json             ← 車種データ（1車種1ファイル。ファイル名は slug と同じにする）
│   │   └── porsche-911.json
│   ├── reviews.json                  ← Google口コミ3件（全車種共通）
│   └── estimateForm.json             ← フォーム共通の選択肢（走行距離・都道府県）
├── _includes/vehicle-lp/
│   ├── page.njk                      ← ページ全体（head・SEO・OGP・各セクションの読み込み）
│   ├── macros.njk                    ← アイコン・LINEマーク
│   └── sections/                     ← セクションごとの部品
│       ├── header.njk                    ヘッダー・スマホメニュー
│       ├── hero.njk                      ファーストビュー
│       ├── estimate-form.njk             3STEP概算査定フォーム（確認画面・完了画面・ハニーポット含む）
│       ├── reasons.njk                   Bimportが選ばれる理由（共通）
│       ├── reviews.njk                   お客様の声（共通・reviews.json）
│       ├── cases.njk                     買取実績（casesEmpty指定時は未掲載の案内を表示）
│       ├── line.njk                      LINE写真査定
│       ├── points.njk                    車種の査定ポイント
│       ├── flow.njk                      買取の流れ（共通）
│       ├── faq.njk                       FAQ（共通5問 ＋ 車種固有FAQ）
│       ├── final.njk                     最終CTA
│       └── footer.njk                    フッター・スマホ固定CTA（共通）
└── assets/
    ├── css/vehicle-lp.css            ← 全車種共通のCSS（レスポンシブ含む）
    ├── css/themes/<theme>.css        ← 車種専用の配色・装飾（車種データの "theme" で読み込む。例：porsche.css）
    ├── js/estimate-form.js           ← フォーム（STEP切り替え・入力チェック・GAS送信・GA4イベント）
    ├── js/vehicle-lp.js              ← スマホメニュー・固定CTA
    └── images/<slug>/                ← 車種ごとの画像（新しい車種はこの形で置く）
docs/
├── vehicle-lp.md                     ← この説明書（技術仕様）
├── vehicle-lp-workflow.md            ← 制作・公開運用ガイド
└── vehicle-template.json             ← 車種データのひな形（ビルド対象外）
```

## 新しい車種LPを追加する手順

（技術的な最小手順です。コピー・SEO・写真・確認項目・公開手順のルールは [vehicle-lp-workflow.md](vehicle-lp-workflow.md) に従います）

1. **車種データを作る**
   `docs/vehicle-template.json` をコピーして `src/_data/vehicles/<slug>.json` を作ります（例：`porsche-911.json`）。
   最初は `"draft": true` のままにしておくと、本番には公開されません。
2. **画像を置く**
   `src/assets/images/<slug>/` に画像を置き、車種データの `images` にパスを書きます。
   画像がなくてもページは崩れません（下の「画像がない場合」を参照）。
3. **買取実績を入れる（ある場合のみ）**
   実在する実績だけを `cases` に入れます。架空の実績は入れません。空なら買取実績セクションは表示されません。
4. **確認用にビルドする**
   `npm run build:preview` で、下書きを含めてビルドします（`dist/<slug>/index.html`）。
   `npm run serve` で表示確認する場合は `LP_PREVIEW=1 npm run serve` とします。
5. **公開する**
   確認できたら `"draft": false` にして、main にマージします（GitHub Actions が自動でデプロイ）。

通常の `npm run build`（本番デプロイ）では、`draft: true` の車種は出力されません。

### 実績未掲載版（2026-11-02追加）

- 実績カードを掲載しない場合は `cases: []`。`casesEmpty: { title, message }` を指定すると、実績欄に案内文を表示する（2026-11-03のユーザー指定で実績欄の相談文・ボタンは削除）。指定しない既存LPの出力は変わらない。
- `casesEmpty` は「このページでの実績が未掲載」の意味。買取履歴そのものがないと断定しない。実績の価格やサンプル車両を作らない。
- 確認済みの実績を `cases` に追加すると実績カードが優先され、未掲載の案内は自動で消える。URLやテンプレートを切り替える必要はない。2件以上では従来どおり横スライド。
- 実車の実績写真がない段階では `images.line` を空にできる。別車種の写真や生成した架空の実績写真で埋めない。写真素材がない下書きは `images: {}` とし、写真なしのFV・LINE導線・最終CTAで表示する。
- 今回の写真なしジープ下書きは `theme: "jeep-no-cases"`。実績追加時もこのテーマでカードは表示できる。専用FVが揃ったら画像と表示位置を設定し、3つの画面幅で確認する。

## 車種データの項目

| 項目 | 必須 | 内容 |
|---|---|---|
| `slug` | ○ | URL（`/<slug>/`）。半角小文字・数字・ハイフンのみ |
| `draft` | | `true` の間は本番に出力しない |
| `maker` | ○ | 英字メーカー名（ファーストビュー・フォーム・通知メールに使用） |
| `makerJa` | ○ | 日本語メーカー名 |
| `model` | ○ | 英字車種名（ファーストビュー・見出し・フォーム・通知メールに使用）。11文字以上は自動で一段小さく表示 |
| `modelShort` | | セクション見出し用の短い英字表記（長い車種名のとき） |
| `nameJa` | ○ | 日本語車種名（「今の〇〇、いくらになる？」などに使用） |
| `seo.title` / `seo.description` | ○ | title・meta description（OGPにも使用）。canonical・og:url は slug から自動 |
| `seo.ogTitle` / `seo.ogDescription` | | OGPだけ変えたい場合 |
| `images.hero` | | ファーストビュー画像 `{src, alt, width, height}`。OGP画像（`images.og` 未指定時）にも使用 |
| `images.og` | | OGP画像を別にする場合のパス |
| `images.line` | | LINE写真査定の画像 `{webp:[{src,width}], fallback, alt, width, height}` |
| `images.final` | | 最終CTAの背景画像 `{src}`（未指定ならファーストビュー画像） |
| `hero.label` / `hero.catch` / `hero.lead` / `hero.buy` | | ファーストビューの文言（未指定なら共通の文言） |
| `form.bodyTypes` | | ボディタイプ（型式など）とグレード一覧。未指定ならボディタイプ欄は出さない |
| `form.bodyTypeLabel` | | ボディタイプ欄の見出し（例：「世代」「型式」）。既定は「ボディタイプ」。通知メールの項目名にも使われる（20文字まで） |
| `form.grades` | | ボディタイプがない車種のグレード一覧 |
| `form.detailsOptional` | | 明示trueの対象だけ詳細入力を任意にする。未入力は既存unknown選択肢を使い、車種を引き継ぎ、名前/電話を必須とする。GAS v3の5秒〜24時間の実経過時間を守って送信。既定は従来どおり。未知の選択肢がない車種へ一括で有効化しない |
| `form.gradeFallback` | ○ | グレードの最後の選択肢（例：「その他・わからない」） |
| `form.yearFrom` / `form.yearOlderLabel` | ○ / | 年式の選択肢（今年〜yearFrom、＋それ以前、＋わからない） |
| `form.extendedEraLabels` | | `true`で旧車向けの昭和・大正の年号表示補正を読み込む。新規第29弾で採用。未指定の公開済みLPのHTMLと共通フォーム処理は変更しない。 |
| `form.mileageOptions` | | 走行距離の選択肢（未指定なら共通の選択肢） |
| `cases` | | 買取実績（実在のもののみ）。`image` がなければ代わりのタイルを表示。2件以上あると横にスライドするパネル（ドットと前後ボタン付き）になり、1件のときは従来どおりの表示 |
| `points.lead` / `points.items` / `points.more` / `points.close` | | 査定ポイント。`items` は `{key, title, text, image, icon, tone, placeholderLabel}` |
| `faq` | | 車種固有FAQ `[{q, a}]`（共通5問の後に表示） |
| `line.title` / `line.lead` / `line.ctaText` | | LINE写真査定の文言 |
| `final.label` / `final.title` / `final.lead` / `final.lineText` | | 最終CTAの文言 |
| `theme` | | 車種専用の配色・装飾。`src/assets/css/themes/<theme>.css` を読み込み、`<body class="lp-theme-<theme>">` になる（例：`"porsche"`）。未指定なら共通デザイン |
| `hero.cta` | | ファーストビュー内にCTAボタンを出す場合の文言（例：「60秒で概算査定」） |
| `hero.areaLabel` | | 対応範囲のバッジに使う任意の文言（`<br>`で2行）。未指定時は従来の「全国／対応」のまま。出張可否・費用の条件は本文やFAQと一致させる |
| `final.formText` | | 最終CTAのフォームボタンの任意の文言。未指定時は従来の「60秒で概算査定」のまま。送信先・フォーム構造・計測イベントは変えない |
| `images.hero.position` / `positionPc` | | テーマ側でファーストビュー写真を切り抜く場合の `object-position`（スマホ／PC） |
| `images.hero.webp` | | ファーストビュー画像のWebP版 `[{src, width}]`。指定すると `<picture>` で配信し、`src` はフォールバックになる |
| `images.line.position` / `positionPc` | | LINE写真査定の画像の `object-position`（スマホ／PC）。未指定なら共通の位置 |
| `cases[].compare` | | 実在の比較結果がある場合の表示（例：「2位の会社より15万円高く買取」） |
| `sitemap.lastmod` | | サイトマップの最終更新日（例：`"2026-10-05"`）。内容を大きく更新したときだけ書く。未指定なら出力しない |

- 査定ポイントの `icon` に使えるもの：`car` `seat` `wheel` `badge` `search` `star` `chart` `map` `form` `chat` `check` `camera` `yen` `truck` `doc`。
  `tone: "dark"` で黒いタイルになります。
- `<br>` を使える項目：`hero.catch`、`hero.lead`、`points.lead`、`points.close`、`line.title`、`line.lead`、`final.title`、`final.lead`、`faq[].a`。

## サイトマップ・robots.txt（手作業での編集は不要）

- `npm run build` で `dist/sitemap.xml` と `dist/robots.txt` が自動で作られます（`src/sitemap.njk`・`src/robots.njk`）。
- サイトマップには、トップページ（`https://bimport.jp/`）と、`draft: false` の車種LPが自動で載ります。
  車種LPのURLは canonical と同じ式（`site.siteUrl` ＋ `/<slug>/`）で作るので、必ず一致します。
- `draft: true` の車種は、確認用ビルド（`npm run build:preview`）でもサイトマップに載りません。
  確認用ビルドで出力される下書きページには `noindex` が付きます。
- プライバシーポリシーは検索流入を狙わないページのため、サイトマップには載せていません（リンクからは通常どおり辿れます）。
- robots.txt にはサイトマップのURL（`https://bimport.jp/sitemap.xml`）が自動で入ります。

## 共通設定（車種データに書かないもの）

車種一覧の無効既定・確認フラグ・footer/sitemapへの条件付き追加は[vehicle-catalog.md](vehicle-catalog.md)を参照。`site.catalogEnabled=false`では既存LPの出力を変えず、確認/有効化時だけ一覧への通常リンクを追加する。車種データ・画像・フォームを複製しない。

LINE URL・Google口コミURL・サイトURL・GAS送信先（`estimateEndpoint`）・電話番号・店舗情報・GA4 は、
すべて `src/_data/site.json` から読み込みます。車種データに重複して書かないでください。
通知先メールアドレスなどの秘密情報は Google Apps Script のスクリプトプロパティで管理し、リポジトリには入れません。

## 画像がない場合

| 画像 | ない場合の表示 |
|---|---|
| ファーストビュー | 文字とバッジだけのファーストビュー |
| LINE写真査定 | ファーストビュー画像を使用。それもなければ黒背景 |
| 最終CTA | ファーストビュー画像を使用。それもなければ黒背景 |
| 買取実績 | 車のアイコンのタイル |
| 査定ポイント | アイコン（＋任意の英字ラベル）のタイル |

## 名前・電話から始める4車種の案

4車種の2段階相談案は[contact-first-review.md](contact-first-review.md)を参照。`form.contactFirst=true`と`form.detailsOptional=true`の両方があるときだけ名前/電話から始め、車両詳細は任意欄へ置く。未指定ページの3STEP/必須詳細を保持する。GAS/DBの重複・通知・正式案件連携を完成させる変更ではない。

## 問い合わせの流入LPの見分け方

通知メールには、メーカー・車種（件名と本文）と、送信元の「ページ」URL（例：`https://bimport.jp/defender/`）が入るので、
どのLPからの依頼かが分かります。UTM・gclid・fbclid も「流入元」として入ります。
ボディタイプ欄の項目名は `form.bodyTypeLabel`（未指定なら「ボディタイプ」）が LP の見出し・確認画面・通知メールで共通に使われます
（例：DEFENDER は「ボディタイプ：90」、911 は「世代：992」、型式で分ける車種は「型式：○○」）。
ボディタイプ欄がない車種では、「ボディタイプ：指定なし」として送信されます。

## 全買取LPのアニメーション（2026-11-25承認）

共通テンプレートで `lp-motion.css` と `lp-motion.js` を読み込み、`lp-motion-enabled` を付与する。承認済みのおすすめ案を全公開LPに適用。冒頭はゆっくりズーム、実績は写真を大きく、スマホでは金額を近接表示。口コミ・流れ等は控えめな個別登場。フォーム・CTA操作はアニメーション対象外。

カードは画面内に入ったときだけ演出し、スライドカード本体は変形させない。動きを停止でき、OSの動きを減らす設定を尊重。JavaScript無効・画像や実績なしでも本文が表示される。比較メニュー・プレビュー用送信停止は本番へ含めない。

### 岡山県版の確認用下書き（2026-12-13）
`okayama-mercedes-benz-c-class` は `draft:true`。`regionalLanding:true` のページだけに岡山拠点案内を挿入する。住所・電話はsite設定を参照し、来訪・現車確認は事前連絡と個別調整を案内する。`casesIntro` は実績欄の説明文（未指定時の出力は従来どおり）。県外事例を岡山実績として扱わない。画像・実績は既存Cクラスの公開データを再利用。型式・グレード選択の追加裏付けは公開前に確認し、現段階では「わからない」で受付。全国47都道府県への自動展開・公開は未実施。

## 都道府県版の名所とご当地イラスト

- `hero.regionalIllustration` が有効な地域版では、キャッチコピー右の名所と、最後の査定ボタン右のご当地イラストを別々に表示する。全国版には追加しない。
- 名所はAI生成の装飾用イメージ。岡山は専用の岡山城、他の46地域は `assets/images/regional-landmarks/<都道府県slug>.webp` を地域内で共用する。車種別に複製しない。透明背景の720×480pxを使い、テーマCSSで不透明度42％、横方向に画像幅の13％だけ右へずらす。
- 地域名はURL先頭の都道府県slugと一致させる。下部には従来の `region.art` を使用し、岡山には桃太郎を使用する。名所は地域対応や買取実績の証拠として扱わない。

2026年12月22日更新。買取LPは冒頭の停止・再開ボタンを設けず、画像のズームは4.8秒で終了。端末の視差効果を減らす設定は表示中の変更にも追従する。トップページの操作ボタンは別管理。
