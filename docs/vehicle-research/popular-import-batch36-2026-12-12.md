# 第36弾 買取LP下書き（71車種）

2026-12-12着手、2026-12-13仕上げ。ユーザー指定により、残り676候補の範囲内で確認できた車種だけを制作。候補外モデルの追加なし。全件draft:true、買取実績未掲載。公開・実送信なし。

## 制作・確認

- 各車種2枚、計142枚のAI画像。FV屋外、LINE用は別の色・場所・角度。参考写真で形状を照合。AI注記あり。
- 型式フォーム。国内での型式・グレード裏付けがないため不明の選択肢のみ。年式入力の下限は発売年ではない。
- 正式な買取金額の提示まで無料。金額に納得できない場合は断れる旨を掲載。
- 検証記録はMac側 outputs/batch36-work。Chrome自動検証を使用。iPhone実機・Safari・実GAS通知は未確認。
- 公開済み2168LPの本番HTMLは変更前と一致。既存の未コミット変更は元フォルダに保持。
- 生成画像容量 11,483,202 bytes。本番形式ビルド 826,127,261 bytes（下書きページは出力されない）。

## 検証結果

- 71フォーム：実送信をモックした検証が全件通過。
- 1440px・375px・320pxの計213画面：横はみ出し・画像切れ（読み込み失敗）・ボタン等の文字はみ出し検査に問題なし。
- 既存195テスト：全件通過。
- 新規71ページの本番出力・サイトマップ混入なし。

## 制作一覧

| 車種 | 下書きパス | 車種資料 |
|---|---|---|
| アウディ F103（75・スーパー90） | `/audi-f103/` | [資料](https://en.wikipedia.org/wiki/Audi_F103) |
| アバルト プント | `/abarth-punto/` | [資料](https://en.wikipedia.org/wiki/Abarth_Grande_Punto) |
| アバルト 1300 スコルピオーネ | `/abarth-1300-scorpione/` | [資料](https://en.wikipedia.org/wiki/Lombardi_Grand_Prix) |
| アバルト 2200 | `/abarth-2200/` | [資料](https://rmsothebys.com/auctions/lf18/lots/r0093-1961-abarth-2200-coupe-by-allemano/) |
| アバルト 1000 GT | `/abarth-1000-gt/` | [資料](https://en.wikipedia.org/wiki/Fiat-Abarth_1000) |
| アバルト 1000 SP | `/abarth-1000-sp/` | [資料](https://www.media.stellantis.com/it-it/heritage-hub-italy/press/l-abarth-1000-sp-degli-anni-sessanta-ispira-una-one-off-evocativa) |
| アバルト シムカGT | `/abarth-simca-gt/` | [資料](https://en.wikipedia.org/wiki/Abarth_Simca_2000) |
| アルファロメオ 24 HP | `/alfa-romeo-24-hp/` | [資料](https://en.wikipedia.org/wiki/ALFA_24_HP) |
| アルファロメオ 40/60 HP | `/alfa-romeo-40-60-hp/` | [資料](https://en.wikipedia.org/wiki/ALFA_40/60_HP) |
| アルファロメオ グランスポルト・クアトロルオーテ | `/alfa-romeo-gran-sport-quattroruote/` | [資料](https://en.wikipedia.org/wiki/Alfa_Romeo_Gran_Sport_Quattroruote) |
| アルファロメオ ジュニアZ | `/alfa-romeo-junior-z/` | [資料](https://en.wikipedia.org/wiki/Alfa_Romeo_Junior_Z) |
| アルファロメオ TZ | `/alfa-romeo-tz/` | [資料](https://en.wikipedia.org/wiki/Alfa_Romeo_TZ) |
| オペル P4 | `/opel-p4/` | [資料](https://en.wikipedia.org/wiki/Opel_P4) |
| オペル スーパー6 | `/opel-super-6/` | [資料](https://en.wikipedia.org/wiki/Opel_Super_6) |
| オペル 1.8リッター | `/opel-1-8-liter/` | [資料](https://en.wikipedia.org/wiki/Opel_1.8_Liter) |
| オペル 4 PS（ラウプフロッシュ） | `/opel-4-ps/` | [資料](https://en.wikipedia.org/wiki/Opel_Laubfrosch) |
| シトロエン 5 HP（5CV） | `/citroen-5-hp/` | [資料](https://en.wikipedia.org/wiki/Citro%C3%ABn_Type_C) |
| シボレー コンフェデレート | `/chevrolet-series-ba-confederate/` | [資料](https://en.wikipedia.org/wiki/Chevrolet_Series_BA_Confederate) |
| シボレー マスター | `/chevrolet-master/` | [資料](https://en.wikipedia.org/wiki/Chevrolet_Master) |
| ジャガー Cタイプ | `/jaguar-c-type/` | [資料](https://en.wikipedia.org/wiki/Jaguar_C-Type) |
| ジャガー XKSS | `/jaguar-xkss/` | [資料](https://en.wikipedia.org/wiki/Jaguar_XKSS) |
| ダッジ 400 | `/dodge-400/` | [資料](https://en.wikipedia.org/wiki/Dodge_400) |
| ダッジ 600 | `/dodge-600/` | [資料](https://en.wikipedia.org/wiki/Dodge_600) |
| フィアット 3.5 HP | `/fiat-3-5-hp/` | [資料](https://en.wikipedia.org/wiki/Fiat_4_HP) |
| フィアット 12 HP | `/fiat-12-hp/` | [資料](https://en.wikipedia.org/wiki/Fiat_12_HP) |
| フィアット ゼーロ | `/fiat-zero/` | [資料](https://en.wikipedia.org/wiki/Fiat_Zero) |
| フィアット 24-32 HP | `/fiat-24-32-hp/` | [資料](https://en.wikipedia.org/wiki/Fiat_24-32_HP) |
| フィアット 501 | `/fiat-501/` | [資料](https://en.wikipedia.org/wiki/Fiat_501) |
| フィアット 503 | `/fiat-503/` | [資料](https://en.wikipedia.org/wiki/Fiat_503) |
| フィアット 515 | `/fiat-515/` | [資料](https://en.wikipedia.org/wiki/Fiat_515) |
| フィアット 522 | `/fiat-522/` | [資料](https://en.wikipedia.org/wiki/Fiat_522) |
| フィアット 524 | `/fiat-524/` | [資料](https://en.wikipedia.org/wiki/Fiat_524) |
| フェラーリ 212 | `/ferrari-212/` | [資料](https://en.wikipedia.org/wiki/Ferrari_212_Inter) |
| フェラーリ 340 | `/ferrari-340/` | [資料](https://en.wikipedia.org/wiki/Ferrari_340_America) |
| フェラーリ 500 スーパーファスト | `/ferrari-500-superfast/` | [資料](https://en.wikipedia.org/wiki/Ferrari_500_Superfast) |
| フェラーリ 400 スーパーアメリカ | `/ferrari-400-superamerica/` | [資料](https://en.wikipedia.org/wiki/Ferrari_400_Superamerica) |
| フォード GT40 | `/ford-gt40/` | [資料](https://en.wikipedia.org/wiki/Ford_GT40) |
| フォード イクシオン | `/ford-ixion/` | [資料](https://en.wikipedia.org/wiki/Mazda_Premacy) |
| フォード スペクトロン | `/ford-spectron/` | [資料](https://en.wikipedia.org/wiki/Mazda_Bongo) |
| フォード フィーゴ／アスパイア | `/ford-figo-aspire/` | [資料](https://en.wikipedia.org/wiki/Ford_Figo) |
| フォード クーリエ | `/ford-courier/` | [資料](https://en.wikipedia.org/wiki/Ford_Courier) |
| ボルボ PV51 | `/volvo-pv51/` | [資料](https://en.wikipedia.org/wiki/Volvo_PV51) |
| ボルボ 440／460 | `/volvo-440-460/` | [資料](https://en.wikipedia.org/wiki/Volvo_440/460) |
| ポルシェ 550 | `/porsche-550/` | [資料](https://en.wikipedia.org/wiki/Porsche_550) |
| ポルシェ 904 | `/porsche-904/` | [資料](https://en.wikipedia.org/wiki/Porsche_904) |
| マセラティ A6 | `/maserati-a6/` | [資料](https://en.wikipedia.org/wiki/Maserati_A6) |
| マセラティ 200S | `/maserati-200s/` | [資料](https://en.wikipedia.org/wiki/Maserati_200S) |
| マセラティ ティーポ60／61 | `/maserati-tipo-60-61/` | [資料](https://en.wikipedia.org/wiki/Maserati_Tipo_61) |
| メルセデス・ベンツ 130 H／170 H | `/mercedes-benz-130-h-170-h/` | [資料](https://en.wikipedia.org/wiki/Mercedes-Benz_130) |
| メルセデス・ベンツ 170（クラシック） | `/mercedes-benz-170-classic/` | [資料](https://en.wikipedia.org/wiki/Mercedes-Benz_W15) |
| メルセデス・ベンツ シュトゥットガルト200 | `/mercedes-benz-stuttgart-200/` | [資料](https://en.wikipedia.org/wiki/Mercedes-Benz_W02) |
| メルセデス・ベンツ 290 | `/mercedes-benz-290/` | [資料](https://en.wikipedia.org/wiki/Mercedes-Benz_W18) |
| メルセデス・ベンツ 320（クラシック） | `/mercedes-benz-320-classic/` | [資料](https://en.wikipedia.org/wiki/Mercedes-Benz_W142) |
| メルセデス・ベンツ マンハイム | `/mercedes-benz-mannheim/` | [資料](https://en.wikipedia.org/wiki/Mercedes-Benz_W10) |
| メルセデス・ベンツ ニュルブルク | `/mercedes-benz-nurburg/` | [資料](https://en.wikipedia.org/wiki/Mercedes-Benz_W08) |
| メルセデス・ベンツ S／SS／SSK | `/mercedes-benz-s-ss-ssk/` | [資料](https://en.wikipedia.org/wiki/Mercedes-Benz_S-Series) |
| メルセデス・ベンツ 500 K／540 K | `/mercedes-benz-500-k-540-k/` | [資料](https://en.wikipedia.org/wiki/Mercedes-Benz_500K) |
| メルセデス・ベンツ 600 | `/mercedes-benz-600/` | [資料](https://en.wikipedia.org/wiki/Mercedes-Benz_600) |
| メルセデス・ベンツ 770 グローサー | `/mercedes-benz-770/` | [資料](https://en.wikipedia.org/wiki/Mercedes-Benz_770) |
| メルセデス・ベンツ 300 アデナウアー | `/mercedes-benz-300-adenauer/` | [資料](https://en.wikipedia.org/wiki/Mercedes-Benz_W186) |
| メルセデス・ベンツ ウニモグ | `/mercedes-benz-unimog/` | [資料](https://en.wikipedia.org/wiki/Unimog) |
| メルセデス・ベンツ T1 | `/mercedes-benz-t1/` | [資料](https://en.wikipedia.org/wiki/Mercedes-Benz_T1) |
| メルセデス・マイバッハ Sクラス | `/mercedes-maybach-s-class/` | [資料](https://en.wikipedia.org/wiki/Mercedes-Benz_S-Class_%28W222%29) |
| マイバッハ 57／62 | `/maybach-57-62/` | [資料](https://en.wikipedia.org/wiki/Maybach_57_and_62) |
| ランボルギーニ チェンテナリオ | `/lamborghini-centenario/` | [資料](https://en.wikipedia.org/wiki/Lamborghini_Centenario) |
| ランボルギーニ レヴェントン | `/lamborghini-reventon/` | [資料](https://en.wikipedia.org/wiki/Lamborghini_Revent%C3%B3n) |
| MG Tタイプ | `/mg-t-type/` | [資料](https://en.wikipedia.org/wiki/MG_T-type) |
| キア EV2 | `/kia-ev2/` | [資料](https://en.wikipedia.org/wiki/Kia_EV2) |
| リンカーン ゼファー（クラシック） | `/lincoln-zephyr-classic/` | [資料](https://en.wikipedia.org/wiki/Lincoln-Zephyr) |
| オペル 2.0リッター | `/opel-2-0-liter/` | [資料](https://en.wikipedia.org/wiki/Opel_2.0_litre) |
| メルセデス・ベンツ 380（W22） | `/mercedes-benz-380-k/` | [資料](https://en.wikipedia.org/wiki/Mercedes-Benz_380_(1933)) |

## 除外・保留の記録

別名・グレードを独立車種として水増ししない。以下は一次選定後の除外・保留。残り全候補の独立車種数を確定した一覧ではない。

- `chevrolet-deluxe`：既存Fleetline/Bel Airを含むトリム系列のため重複除外
- `fiat-1200`：既存1100の上級派生仕様のため重複除外
- `ford-custom`：既存Ford車種のトリムとしての用法があり独立範囲を確認待ち
- `ford-de-luxe`：既存Ford V8等とのトリム・シリーズ重複を確認待ち
- `hyundai-casper`：既存Inster/Casper Electricと同系列のため別LP化保留
- `hyundai-grace`：既存H-100/Porterとの候補範囲を確認待ち
- `lincoln-custom`：既存Zephyr系列の長軸仕様との重複を確認待ち
- `mercedes-benz-k`：対象となるModel Kの出典を再照合中
- `fiat-16-24-hp`：モデル本文資料の確認待ち
- `fiat-24-40-hp`：モデル本文資料の確認待ち

## 公開承認

2026-12-13、ユーザーが今回71件の公開を承認。draft:falseへ変更。公開後はmainを正とする。
