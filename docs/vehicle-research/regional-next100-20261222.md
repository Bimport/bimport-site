# 地域別買取LP 下書き100車種（2026-12-22）

PR #100までの公開済み192車種を除外。全国版の買取実績、国内仕様の確認状況、輸入車の査定で確認する付属品や装備を考慮した候補。掲載順は保有台数の統計順位ではない。ローバー ミニとBMW製MINIは別に案内する。

- 47都道府県ごとに100件、計4,700件。全国版と同じ写真と実績を使用。11車種は全国版の実績を地域名付きで表示、89車種は実績未掲載。
- 県ごとに保管・道路環境や引渡しに関する質問を用意。各車種ごとにキャッチコピー、撮影箇所、撮り方を変更。連携店舗・訪問日程は個別相談。
- 下書きはすべて draft:true。公開時は [Cloudflareの制限](https://developers.cloudflare.com/workers/platform/limits/) に注意。PR #100の17,278ファイルにHTMLだけを4,700件追加した場合は21,978件（配信用追加ファイルを除く）。1つの無料Workerへの一括配信には収まらない。

## 車種と写真査定の確認箇所

|番号|全国版|撮影箇所|
|---|---|---|
|1|[rover-mini](../../src/_data/vehicles/rover-mini.json)|ドア下の継ぎ目と足元|
|2|[dodge-challenger](../../src/_data/vehicles/dodge-challenger.json)|ボンネットと後輪の周囲|
|3|[dodge-charger](../../src/_data/vehicles/dodge-charger.json)|側面全体とテールランプ|
|4|[saab-9-3](../../src/_data/vehicles/saab-9-3.json)|後ろ姿とセンターの操作パネル|
|5|[maserati-grancabrio](../../src/_data/vehicles/maserati-grancabrio.json)|幌の折り目と後席の座面|
|6|[bmw-alpina-b3](../../src/_data/vehicles/bmw-alpina-b3.json)|ホイールとサイドのライン|
|7|[lotus-elise](../../src/_data/vehicles/lotus-elise.json)|乗り込み口と前端の下面|
|8|[mercedes-benz-gl-class](../../src/_data/vehicles/mercedes-benz-gl-class.json)|最後列の座席と荷室の床|
|9|[smart-forfour](../../src/_data/vehicles/smart-forfour.json)|後席の乗り込み口とドアの縁|
|10|[chrysler-300](../../src/_data/vehicles/chrysler-300.json)|グリルと前後のホイール|
|11|[mercedes-benz-eqe-suv](../../src/_data/vehicles/mercedes-benz-eqe-suv.json)|充電口と荷室の収納部|
|12|[audi-e-tron-sportback](../../src/_data/vehicles/audi-e-tron-sportback.json)|斜め後ろの全景と充電口|
|13|[mercedes-benz-eqs](../../src/_data/vehicles/mercedes-benz-eqs.json)|ダッシュボードと後席の操作部|
|14|[mercedes-benz-eqe](../../src/_data/vehicles/mercedes-benz-eqe.json)|車内のディスプレイと充電用品|
|15|[mercedes-benz-glk](../../src/_data/vehicles/mercedes-benz-glk.json)|バンパー四隅とルーフレール|
|16|[audi-rs6](../../src/_data/vehicles/audi-rs6.json)|荷室の縁と前輪のブレーキ|
|17|[audi-rs4](../../src/_data/vehicles/audi-rs4.json)|前席の背もたれとフェンダー|
|18|[audi-rs-q8](../../src/_data/vehicles/audi-rs-q8.json)|四輪のリムと足回り|
|19|[aston-martin-dbx](../../src/_data/vehicles/aston-martin-dbx.json)|シートの縫い目と荷室の仕上げ|
|20|[rolls-royce-cullinan](../../src/_data/vehicles/rolls-royce-cullinan.json)|後席の中央部と荷室の装備|
|21|[peugeot-508](../../src/_data/vehicles/peugeot-508.json)|側面と荷室の奥行き|
|22|[fiat-500e](../../src/_data/vehicles/fiat-500e.json)|ルーフと充電ケーブル|
|23|[audi-e-tron-gt](../../src/_data/vehicles/audi-e-tron-gt.json)|ノーズの下端と充電ポート|
|24|[volkswagen-id-buzz](../../src/_data/vehicles/volkswagen-id-buzz.json)|スライドドアの開口部と座席の並び|
|25|[citroen-c4-picasso](../../src/_data/vehicles/citroen-c4-picasso.json)|フロントガラス上部と後席|
|26|[ds-7-crossback](../../src/_data/vehicles/ds-7-crossback.json)|ドアの内張りとシートの模様|
|27|[alfa-romeo-junior](../../src/_data/vehicles/alfa-romeo-junior.json)|フロントの意匠と前席|
|28|[jeep-avenger](../../src/_data/vehicles/jeep-avenger.json)|車体下部の樹脂パネルと後ろ姿|
|29|[mercedes-benz-eqs-suv](../../src/_data/vehicles/mercedes-benz-eqs-suv.json)|座席の列数と荷室の収納|
|30|[mercedes-benz-clk](../../src/_data/vehicles/mercedes-benz-clk.json)|窓の縁とルーフの境目|
|31|[volvo-v50](../../src/_data/vehicles/volvo-v50.json)|荷室の床と後席の背面|
|32|[volvo-xc70](../../src/_data/vehicles/volvo-xc70.json)|樹脂の外装と荷室のマット|
|33|[chevrolet-astro](../../src/_data/vehicles/chevrolet-astro.json)|室内の天井とシート配置|
|34|[cadillac-xt5](../../src/_data/vehicles/cadillac-xt5.json)|後席の座面と荷室のレール|
|35|[audi-sq2](../../src/_data/vehicles/audi-sq2.json)|ミラーカバーとアルミホイール|
|36|[audi-s6](../../src/_data/vehicles/audi-s6.json)|メーターとシートの外側|
|37|[audi-s8](../../src/_data/vehicles/audi-s8.json)|前席の操作部と後席中央の装備|
|38|[audi-tt-rs](../../src/_data/vehicles/audi-tt-rs.json)|後ろのスポイラーと排気口|
|39|[audi-tts](../../src/_data/vehicles/audi-tts.json)|前席の表皮とルーフライン|
|40|[audi-s1](../../src/_data/vehicles/audi-s1.json)|シフトノブとペダル周辺|
|41|[ferrari-f430](../../src/_data/vehicles/ferrari-f430.json)|ステアリング裏とシフト周辺|
|42|[ferrari-f355](../../src/_data/vehicles/ferrari-f355.json)|スイッチの表面とシートの縁|
|43|[ferrari-296](../../src/_data/vehicles/ferrari-296.json)|充電用品と車体前端|
|44|[ferrari-f8-tributo](../../src/_data/vehicles/ferrari-f8-tributo.json)|エンジンカバーと後部のフィン|
|45|[ferrari-portofino](../../src/_data/vehicles/ferrari-portofino.json)|ルーフ接合部とトランクの仕切り|
|46|[lamborghini-aventador](../../src/_data/vehicles/lamborghini-aventador.json)|フロントの角とドア下部|
|47|[ferrari-812](../../src/_data/vehicles/ferrari-812.json)|ボンネット前端と前輪の後ろ|
|48|[bentley-flying-spur](../../src/_data/vehicles/bentley-flying-spur.json)|後席の革と木目パネル|
|49|[rolls-royce-phantom](../../src/_data/vehicles/rolls-royce-phantom.json)|後席の天井とテーブル周辺|
|50|[mclaren-720s](../../src/_data/vehicles/mclaren-720s.json)|サイドシルと前部の下端|
|51|[bmw-alpina-d3](../../src/_data/vehicles/bmw-alpina-d3.json)|走行距離の表示とホイール|
|52|[bmw-alpina-b4](../../src/_data/vehicles/bmw-alpina-b4.json)|ドアのラインと前後のリム|
|53|[bmw-alpina-d5](../../src/_data/vehicles/bmw-alpina-d5.json)|運転席の座面とタイヤの側面|
|54|[bmw-alpina-xd4](../../src/_data/vehicles/bmw-alpina-xd4.json)|リアゲートとホイールの中央部|
|55|[bmw-alpina-b7](../../src/_data/vehicles/bmw-alpina-b7.json)|後席の足元とステアリング|
|56|[audi-rs7](../../src/_data/vehicles/audi-rs7.json)|テールゲートとブレーキ周辺|
|57|[audi-s7](../../src/_data/vehicles/audi-s7.json)|後ろの窓と荷室の開口部|
|58|[audi-sq7](../../src/_data/vehicles/audi-sq7.json)|最後列の足元と前輪のリム|
|59|[audi-sq8](../../src/_data/vehicles/audi-sq8.json)|ドア下のパネルと後輪周辺|
|60|[audi-q8-e-tron](../../src/_data/vehicles/audi-q8-e-tron.json)|充電端子と荷室の収納箇所|
|61|[volvo-s90](../../src/_data/vehicles/volvo-s90.json)|ダッシュボードの加飾と後席|
|62|[volvo-c40](../../src/_data/vehicles/volvo-c40.json)|屋根から後端の全景と充電口|
|63|[volvo-ex40](../../src/_data/vehicles/volvo-ex40.json)|充電ケーブルの収納とメーター|
|64|[volvo-c30](../../src/_data/vehicles/volvo-c30.json)|リアガラスの縁と後席|
|65|[volkswagen-scirocco](../../src/_data/vehicles/volkswagen-scirocco.json)|後輪の張り出しと窓の縁|
|66|[volkswagen-jetta](../../src/_data/vehicles/volkswagen-jetta.json)|トランクの床と後ろのバンパー|
|67|[volkswagen-eos](../../src/_data/vehicles/volkswagen-eos.json)|屋根のガラス周辺と窓枠|
|68|[mercedes-benz-r-class](../../src/_data/vehicles/mercedes-benz-r-class.json)|二列目から後ろの座席|
|69|[mercedes-benz-cl](../../src/_data/vehicles/mercedes-benz-cl.json)|左右のドアの端と窓枠|
|70|[mercedes-benz-190-class](../../src/_data/vehicles/mercedes-benz-190-class.json)|ダッシュボードと窓のゴム部分|
|71|[peugeot-rcz](../../src/_data/vehicles/peugeot-rcz.json)|ルーフアーチとリアガラス|
|72|[peugeot-206](../../src/_data/vehicles/peugeot-206.json)|後方全体とルーフの状態|
|73|[peugeot-207](../../src/_data/vehicles/peugeot-207.json)|ボンネットと屋根の塗装|
|74|[citroen-c5-x](../../src/_data/vehicles/citroen-c5-x.json)|前席の座面と荷室の奥|
|75|[citroen-ds3](../../src/_data/vehicles/citroen-ds3.json)|屋根とドアミラーの配色|
|76|[ds-3-crossback](../../src/_data/vehicles/ds-3-crossback.json)|ドアハンドル周辺と内張り|
|77|[ds-4](../../src/_data/vehicles/ds-4.json)|中央の操作部とシートの模様|
|78|[fiat-ducato](../../src/_data/vehicles/fiat-ducato.json)|車体の側面と架装した室内|
|79|[volvo-c70](../../src/_data/vehicles/volvo-c70.json)|ルーフの外側とトランク内|
|80|[fiat-600e](../../src/_data/vehicles/fiat-600e.json)|前後の車名ロゴとケーブル|
|81|[alfa-romeo-147](../../src/_data/vehicles/alfa-romeo-147.json)|前後のドアと内装の取っ手|
|82|[alfa-romeo-156](../../src/_data/vehicles/alfa-romeo-156.json)|後方の全景とシフト周辺|
|83|[alfa-romeo-4c](../../src/_data/vehicles/alfa-romeo-4c.json)|敷居部分とフロント下端|
|84|[jaguar-xk](../../src/_data/vehicles/jaguar-xk.json)|ボンネットとシートの縁|
|85|[jaguar-i-pace](../../src/_data/vehicles/jaguar-i-pace.json)|充電口と収納ケース|
|86|[jaguar-s-type](../../src/_data/vehicles/jaguar-s-type.json)|左右のライトと木目パネル|
|87|[land-rover-freelander](../../src/_data/vehicles/land-rover-freelander.json)|タイヤハウスと荷室の床面|
|88|[lotus-exige](../../src/_data/vehicles/lotus-exige.json)|前部のリップと後部のウイング|
|89|[lotus-evora](../../src/_data/vehicles/lotus-evora.json)|シート後方とサイドシル|
|90|[smart-roadster](../../src/_data/vehicles/smart-roadster.json)|閉じた屋根と窓の境目|
|91|[byd-sealion-7](../../src/_data/vehicles/byd-sealion-7.json)|後ろ姿と充電用の付属品|
|92|[hyundai-ioniq-5](../../src/_data/vehicles/hyundai-ioniq-5.json)|充電口と車外給電用品|
|93|[cadillac-xt6](../../src/_data/vehicles/cadillac-xt6.json)|後席への通路と最後列の座面|
|94|[opel-astra](../../src/_data/vehicles/opel-astra.json)|側面の全体と運転席の操作部|
|95|[audi-q6-e-tron](../../src/_data/vehicles/audi-q6-e-tron.json)|充電ポートと室内の画面配置|
|96|[jaguar-x-type](../../src/_data/vehicles/jaguar-x-type.json)|運転席の革とドアパネル|
|97|[ferrari-599](../../src/_data/vehicles/ferrari-599.json)|前輪の後方とフロントの先端|
|98|[ferrari-sf90](../../src/_data/vehicles/ferrari-sf90.json)|フロントの下端と専用ケーブル|
|99|[rolls-royce-wraith](../../src/_data/vehicles/rolls-royce-wraith.json)|ドア内側の加飾と後席への入口|
|100|[rolls-royce-dawn](../../src/_data/vehicles/rolls-royce-dawn.json)|閉じた幌と後席の上端|

## 型式とグレードの補足資料

全国版の型式別選択肢を基本とし、共通の「限定車・特別仕様車」を除外。不明な仕様は「その他・わからない」で受け付ける。ダッジは[米国車両コード LA・LD](https://static.nhtsa.gov/odi/tsbs/2019/MC-10168433-9999.pdf#page=1)等の表示のみで、国内未確認のグレードは追加しない。EX40は表示を「XE400R…」に短縮して値はXE400RXCEを保持。

- dodge-challenger（LC、LA） [資料1](https://lx.bigbruin.com/2010-Challenger-Parts.pdf#page=120)
- dodge-charger（LX、LD） [資料1](https://store.shopping.yahoo.co.jp/510supply2/ni682db.html)
- maserati-grancabrio（MGCS、M189） [資料1](https://www.goo-net.com/catalog/MASERATI/GRANCABRIO/10075120/) [資料2](https://www.goo-net.com/catalog/MASERATI/GRANCABRIO/10159489/)
- bmw-alpina-b3（3V30、3R30、3E50） [資料1](https://www.goo-net.com/catalog/BMW_ALPINA/B3/10128571/) [資料2](https://www.goo-net.com/catalog/BMW_ALPINA/B3/type.html) [資料3](https://www.goo-net.com/car/BMW_ALPINA/B3/GH-3E50.html)
- lotus-elise（111、1117、1120） [資料1](https://www.goo-net.com/catalog/LOTUS/ELISE/type.html) [資料2](https://www.goo-net.com/catalog/LOTUS/ELISE/10028900/) [資料3](https://www.goo-net.com/catalog/LOTUS/ELISE/10016535/)
- mercedes-benz-gl-class（166873） [資料1](https://www.goo-net.com/car/MERCEDES_BENZ/GLCLASS/CBA-166873.html) [資料2](https://www.goo-net.com/kaitori/satei/maker_guide/show/2025/20252506/10082605/)
- smart-forfour（453062、454031） [資料1](https://www.goo-net.com/car/MCC_SMART/SMART_FOR_FOUR/GH-454031.html) [資料2](https://www.goo-net.com/car/MCC_SMART/SMART_FOR_FOUR/ABA-453062.html)
- chrysler-300（LX36） [資料1](https://www.goo-net.com/car/CHRYSLER/CHRYSLER_300/LX36.html)
- mercedes-benz-eqe-suv（294612） [資料1](https://www.goo-net.com/catalog/MERCEDES_BENZ/EQE_SUV/10152061/)
- audi-e-tron-sportback（GEEAS、GEEASB） [資料1](https://www.goo-net.com/catalog/AUDI/ETRON_SPORTBACK/10140921/) [資料2](https://www.goo-net.com/catalog/AUDI/ETRON_SPORTBACK/10134440/)
- jeep-avenger（FH1JE、FH1JEMA） [資料1](https://www.goo-net.com/catalog/CHRYSLER_JEEP/JEEP_AVENGER/10161603/) [資料2](https://www.goo-net.com/catalog/CHRYSLER_JEEP/JEEP_AVENGER_4XE_HYBRID/10163797/)
- volvo-ex40（XE400RXCE） [資料1](https://www.goo-net.com/catalog/VOLVO/EX40/10160288/)
- land-rover-freelander（LF32、LF2B） [資料1](https://www.goo-net.com/catalog/LAND_ROVER/FREELANDER_2/10051864/) [資料2](https://www.goo-net.com/car/LAND_ROVER/FREELANDER_2/CBA-LF2B.html)

## 検証記録

全4,700件の画像参照、実績、地域、タイトル、noindex、申込導線を検査。100車種について各1地域を選び、Chromeの320・375・1440pxで計300通りを確認。EX40のボタン表示を修正後、再検査でエラーなし。通常ビルドのHTMLパスとサイトマップはPR #100の出力と一致。実送信なし。
