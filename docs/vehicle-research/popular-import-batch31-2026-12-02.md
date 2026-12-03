# 買取LP下書き 第31弾（200車種・公開検証済み）

2026-12-02。最新main 03b8333fから作成。全件実績未掲載版。ユーザーの条件付き公開承認に基づきdraft:falseへ変更。2026-12-03の公開前検証完了、本番デプロイ結果は別途報告。

## 制作方針

並行輸入モデルを含む。資料のモデル掲載だけを根拠に国内正規販売とは断定しない。今回200件の型式・グレードは国内資料による裏付け未取得のため具体的な選択肢は設けず、「わからない」「その他・わからない」で受け付ける。買取実績や査定価格の架空データは入れない。

別名・派生仕様候補を除外して制作。生成画像400枚を目視確認し、指摘画像を修正済み。年式入力は幅広い登録年を受けるための範囲であり発売年を表すものではない。

| 車種 | 下書きパス | 画像 | 車種名の照合資料 | 型式・グレード資料 |
|---|---|---|---|---|
| フォード Excursion | `/ford-excursion/` | 2/2 | [確認資料](https://xr793.com/wp-content/uploads/2016/10/2005-Ford-Excursion.pdf#page=1) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| シボレー SS | `/chevrolet-ss/` | 2/2 | [確認資料](https://news.gm.com/home.detail.html/Pages/topic/us/en/2025/apr/0422-history-chevy-ss.html) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| ダッジ Aspen | `/dodge-aspen/` | 2/2 | [確認資料](https://xr793.com/wp-content/uploads/2017/01/1980-Dodge-Aspen.pdf#page=6) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| クライスラー 200 | `/chrysler-200/` | 2/2 | [確認資料](https://www.chrysler.com/200.html) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| プリムス Acclaim | `/plymouth-acclaim/` | 2/2 | [確認資料](https://www.auto-brochures.com/makes/plymouth/acclaim/Plymouth_US-Acclaim_1991.pdf#page=12) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| マーキュリー Capri | `/mercury-capri/` | 2/2 | [確認資料](https://xr793.com/wp-content/uploads/2016/10/1982-Mercury-Capri.pdf#page=2) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| オールズモビル 88 | `/oldsmobile-88/` | 2/2 | [確認資料](https://xr793.com/wp-content/uploads/2025/09/1963-Oldsmobile-Full-Line-Cdn.pdf#page=2) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| ポンティアック 6000 | `/pontiac-6000/` | 2/2 | [確認資料](https://xr793.com/wp-content/uploads/2017/02/1982-Pontiac-Full-Line.pdf#page=3) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| ビュイック Apollo | `/buick-apollo/` | 2/2 | [確認資料](https://oldcarbrochures.com/static/NA/Buick/1973_Buick/1973_Buick_Apollo_Brochure-Cdn/1973%20Buick%20Apollo%20%20Cdn%20-01.html) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| サターン L-Series | `/saturn-l-series/` | 2/2 | [確認資料](https://xr793.com/wp-content/uploads/2017/02/2003-Saturn-L.pdf#page=6) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| フォード Econoline | `/ford-econoline/` | 2/2 | [確認資料](https://xr793.com/wp-content/uploads/2016/11/1976-Ford-Econoline.pdf#page=2) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| シボレー Cavalier | `/chevrolet-cavalier/` | 2/2 | [確認資料](https://www.gm.com/content/dam/company/no_search/heritage-archive-docs/vehicle-information-kits/chevrolet/2000-Chevrolet-Cavalier.pdf#page=31) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| ダッジ Aries | `/dodge-aries/` | 2/2 | [確認資料](https://xr793.com/wp-content/uploads/2017/01/1981-Dodge-Aries-R.pdf#page=2) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| クライスラー E-Class | `/chrysler-e-class/` | 2/2 | [確認資料](https://www.oldcarbrochures.org/March%202023/1983%20Chrysler%20E%20Class%20Canada/slides/1983%20Chrysler%20E%20Class%20Brochure%20Canada%2001.html) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| プリムス Arrow | `/plymouth-arrow/` | 2/2 | [確認資料](https://www.oldcarbrochures.org/United%20States/Plymouth/1978_Plymouth/index.html) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| マーキュリー Comet | `/mercury-comet/` | 2/2 | [確認資料](https://www.oldcarbrochures.org/June%202025/1973%20Mercury%20Comet%20-%20Canada/slides/1973%20Mercury%20Comet%20brochure%20%28Cdn%29%2004-05.html) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| オールズモビル 98 | `/oldsmobile-98/` | 2/2 | [確認資料](https://xr793.com/wp-content/uploads/2017/02/1946-Oldsmobile.pdf#page=18) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| ポンティアック Acadian | `/pontiac-acadian/` | 2/2 | [確認資料](https://www.oldcarbrochures.org/Canada/GM-Canada/Pontiac/) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| ビュイック Centurion | `/buick-centurion/` | 2/2 | [確認資料](https://xr793.org/wp-content/uploads/2017/02/1971-Buick.pdf#page=16) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| サターン Ion | `/saturn-ion/` | 2/2 | [確認資料](https://www.auto-brochures.com/makes/Saturn/Ion/Saturn_US%20Ion_2003.pdf#page=3) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| フォード Explorer Sport Trac | `/ford-explorer-sport-trac/` | 2/2 | [確認資料](https://www.fordservicecontent.com/ford_content/catalog/owner_guides/04p27qg2e.pdf#page=1) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| シボレー Corsica | `/chevrolet-corsica/` | 2/2 | [確認資料](https://xr793.com/wp-content/uploads/2023/11/1988-Chevrolet-Family-Cars-CN.pdf#page=4) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| ダッジ Omni | `/dodge-omni/` | 2/2 | [確認資料](https://xr793.com/wp-content/uploads/2018/11/1979-Dodge-Omni.pdf#page=12) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| クライスラー Aspen | `/chrysler-aspen/` | 2/2 | [確認資料](https://xr793.com/wp-content/uploads/2016/11/2007-Chrysler-Aspen.pdf#page=5) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| プリムス Belvedere | `/plymouth-belvedere/` | 2/2 | [確認資料](https://oldcarbrochures.org/Canada/Chrysler-Canada/Plymouth/index.html) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| オールズモビル Aurora | `/oldsmobile-aurora/` | 2/2 | [確認資料](https://xr793.com/wp-content/uploads/2018/12/2002-Oldsmobile-Aurora.pdf#page=34) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| ポンティアック Astre | `/pontiac-astre/` | 2/2 | [確認資料](https://oldcarbrochures.org/Canada/GM-Canada/Pontiac/1973%20Pontiac%20Astre%20Brochure/index.html) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| ビュイック Estate Wagon | `/buick-estate-wagon/` | 2/2 | [確認資料](https://www.gm.com/heritage/collection/buick/1976-buick-station-wagon) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| サターン Aura | `/saturn-aura/` | 2/2 | [確認資料](https://www.auto-brochures.com/makes/Saturn/Aura/Saturn_US%20Aura_2008.pdf#page=1) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| フォード EXP | `/ford-exp/` | 2/2 | [確認資料](https://xr793.com/wp-content/uploads/2016/10/1983-Ford-EXP.pdf#page=2) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| シボレー Corvair | `/chevrolet-corvair/` | 2/2 | [確認資料](https://www.gm.com/content/dam/company/no_search/heritage-archive-docs/vehicle-information-kits/chevrolet/1963-Chevrolet-Corvair.pdf#page=54) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| ダッジ Coronet | `/dodge-coronet/` | 2/2 | [確認資料](https://xr793.com/wp-content/uploads/2017/01/1974-Dodge-Coronet.pdf#page=2) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| クライスラー Imperial | `/chrysler-imperial/` | 2/2 | [確認資料](https://xr793.com/wp-content/uploads/2019/11/1973-Chrysler-and-Imperial-CN.pdf#page=3) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| プリムス Breeze | `/plymouth-breeze/` | 2/2 | [確認資料](https://www.auto-brochures.com/makes/plymouth/Plymouth_US-FullLine_1998.pdf#page=7) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| マーキュリー Montego | `/mercury-montego/` | 2/2 | [確認資料](https://www.fordservicecontent.com/Ford_Content/catalog/owner_guides/06mgoqg1e.pdf#page=2) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| オールズモビル Alero | `/oldsmobile-alero/` | 2/2 | [確認資料](https://experience.gm.com/ownercenter/content/dam/gmownercenter/gmna/dynamic/manuals/2000/oldsmobile/alero/2000_oldsmobile_alero_owners.pdf#page=1) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| ポンティアック Chieftain | `/pontiac-chieftain/` | 2/2 | [確認資料](https://xr793.com/wp-content/uploads/2017/02/1954-Pontiac.pdf#page=4) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| ビュイック Invicta | `/buick-invicta/` | 2/2 | [確認資料](https://xr793.com/wp-content/uploads/2017/02/1959-Buick.pdf#page=8) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| サターン Outlook | `/saturn-outlook/` | 2/2 | [確認資料](https://xr793.com/wp-content/uploads/2017/02/2007-Saturn-Outlook.pdf#page=11) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| フォード LTD | `/ford-ltd/` | 2/2 | [確認資料](https://xr793.com/wp-content/uploads/2016/11/1978-Ford-LTD.pdf#page=2) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| シボレー Citation | `/chevrolet-citation/` | 2/2 | [確認資料](https://oldcarbrochures.org/United%20States/Chevrolet/1980-Chevrolet/index.html) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| ダッジ St. Regis | `/dodge-st-regis/` | 2/2 | [確認資料](https://www.oldcarbrochures.org/United%20States/Dodge/1979_Dodge/1979%20Dodge%20St%20Regis/index.html) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| クライスラー Executive | `/chrysler-executive/` | 2/2 | [確認資料](https://www.oldcarbrochures.org/United%20States/Chrysler_and_Imperial/1984_Chrysler/index.html) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| プリムス Caravelle | `/plymouth-caravelle/` | 2/2 | [確認資料](https://oldcarbrochures.org/Canada/Chrysler-Canada/Plymouth/index.html) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| マーキュリー Monterey | `/mercury-monterey/` | 2/2 | [確認資料](https://xr793.com/wp-content/uploads/2018/08/1962-Mercury-Full-Line.pdf#page=11) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| オールズモビル Achieva | `/oldsmobile-achieva/` | 2/2 | [確認資料](https://xr793.com/wp-content/uploads/2020/02/1992-Oldsmobile-Full-Line.pdf#page=14) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| ポンティアック Executive | `/pontiac-executive/` | 2/2 | [確認資料](https://xr793.com/wp-content/uploads/2017/02/1969-Pontiac.pdf#page=5) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| ビュイック Rendezvous | `/buick-rendezvous/` | 2/2 | [確認資料](https://contentdelivery.ext.gm.com/content/dam/cope/en_us/public/pdf_assets/active/owners_manuals_browse/2004/2k04rendez.pdf#page=2) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| サターン Relay | `/saturn-relay/` | 2/2 | [確認資料](https://www.auto-brochures.com/makes/Saturn/Saturn_US%20Full%20Line_2007.pdf#page=8) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| フォード LTD II | `/ford-ltd-ii/` | 2/2 | [確認資料](https://xr793.com/wp-content/uploads/2016/11/1977-Ford-LTD-II.pdf#page=2) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| シボレー Chevette | `/chevrolet-chevette/` | 2/2 | [確認資料](https://www.gm.com/heritage/collection/chevrolet/1976-chevrolet-chevette) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| ダッジ Dynasty | `/dodge-dynasty/` | 2/2 | [確認資料](https://xr793.com/wp-content/uploads/2019/04/1993-Dodge-Family.pdf#page=16) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| クライスラー Cordoba | `/chrysler-cordoba/` | 2/2 | [確認資料](https://xr793.com/wp-content/uploads/2016/11/1982-Chrysler-Cordoba.pdf#page=3) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| マーキュリー Montclair | `/mercury-montclair/` | 2/2 | [確認資料](https://xr793.com/wp-content/uploads/2016/11/1959-Mercury-.pdf#page=6) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| オールズモビル Bravada | `/oldsmobile-bravada/` | 2/2 | [確認資料](https://xr793.com/wp-content/uploads/2025/01/2001-Oldsmobile-Bravada.pdf#page=29) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| ポンティアック Firefly | `/pontiac-firefly/` | 2/2 | [確認資料](https://xr793.com/wp-content/uploads/2023/11/1988-Pontiac-Compacts-CN.pdf#page=5) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| ビュイック Skyhawk | `/buick-skyhawk/` | 2/2 | [確認資料](https://xr793.us/wp-content/uploads/2017/02/1978-Buick.pdf#page=9) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| サターン Vue | `/saturn-vue/` | 2/2 | [確認資料](https://xr793.com/wp-content/uploads/2017/02/2002-Saturn-Vue.pdf#page=3) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| フォード Telstar | `/ford-telstar/` | 2/2 | [確認資料](https://xr793.com/wp-content/uploads/2024/10/1987-Ford-AT-Telstar-AUS.pdf#page=7) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| シボレー Celebrity | `/chevrolet-celebrity/` | 2/2 | [確認資料](https://www.gm.com/content/dam/company/no_search/heritage-archive-docs/vehicle-information-kits/chevrolet/1989-Chevrolet-Celebrity.pdf#page=21) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| ダッジ Diplomat | `/dodge-diplomat/` | 2/2 | [確認資料](https://www.oldcarbrochures.org/United%20States/Dodge/1978_Dodge/index.html) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| クライスラー Saratoga | `/chrysler-saratoga/` | 2/2 | [確認資料](https://www.oldcarbrochures.org/United%20States/Chrysler_and_Imperial/1950_Chrysler/1950%20Chrysler%20Saratoga%20and%20New%20Yorker/slides/1950%20Chrysler%20Saratoga%20and%20New%20Yorker%20%28TP%29.pdf-2023-11-26%2012.2.19_Page_07.html) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| プリムス Colt | `/plymouth-colt/` | 2/2 | [確認資料](https://oldcarbrochures.org/Canada/Chrysler-Canada/Plymouth/1984%20Plymouth%20Colt%20-%20Canada/index.html) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| マーキュリー Medalist | `/mercury-medalist/` | 2/2 | [確認資料](https://xr793.com/mercury-1950-1959) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| オールズモビル Custom Cruiser | `/oldsmobile-custom-cruiser/` | 2/2 | [確認資料](https://xr793.com/wp-content/uploads/2025/10/1972-Oldsmobile-Full-Line-CN.pdf#page=20) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| ポンティアック G3 | `/pontiac-g3/` | 2/2 | [確認資料](https://xr793.com/wp-content/uploads/2020/03/2009-GM-Fleet-Guide-V2.pdf#page=37) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| ビュイック Somerset | `/buick-somerset/` | 2/2 | [確認資料](https://xr793.com/wp-content/uploads/2023/04/1986-Buick-Book.pdf#page=17) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| サターン Astra | `/saturn-astra/` | 2/2 | [確認資料](https://xr793.com/wp-content/uploads/2017/02/2008-Saturn-Astra.pdf#page=1) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| フォード Tempo | `/ford-tempo/` | 2/2 | [確認資料](https://www.oldcarbrochures.org/June%202024/1986%20Ford%20Tempo/slides/1986%20Ford%20Tempo%20Brochure%2001.html) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| シボレー Fleetline | `/chevrolet-fleetline/` | 2/2 | [確認資料](https://www.gm.com/content/dam/company/no_search/heritage-archive-docs/vehicle-information-kits/chevrolet/1941-Chevrolet.pdf#page=80) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| ダッジ Daytona | `/dodge-daytona/` | 2/2 | [確認資料](https://www.oldcarbrochures.org/United%20States/Dodge/1984_Dodge/1984%20Dodge%20Daytona/slides/1984%20Dodge%20Daytona%20Brochure%2020.html) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| プリムス Conquest | `/plymouth-conquest/` | 2/2 | [確認資料](https://s3.amazonaws.com/s3-absupply-net/pdf/ASP-Inc_Product_Catalog.pdf#page=103) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| マーキュリー Park Lane | `/mercury-park-lane/` | 2/2 | [確認資料](https://xr793.com/wp-content/uploads/2016/11/1959-Mercury-.pdf#page=10) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| オールズモビル Firenza | `/oldsmobile-firenza/` | 2/2 | [確認資料](https://xr793.com/wp-content/uploads/2017/02/1982-Oldsmobile-Firenza.pdf#page=6) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| ポンティアック G5 | `/pontiac-g5/` | 2/2 | [確認資料](https://xr793.com/wp-content/uploads/2020/03/2007-GM-Fleet-Guide.pdf#page=33) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| ビュイック Special | `/buick-special/` | 2/2 | [確認資料](https://xr793.com/wp-content/uploads/2017/02/1953-Buick.pdf#page=8) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| フォード Torino | `/ford-torino/` | 2/2 | [確認資料](https://xr793.com/wp-content/uploads/2025/11/1972-Ford-Torino-Rev.pdf#page=1) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| シボレー Vega | `/chevrolet-vega/` | 2/2 | [確認資料](http://www.auto-brochures.com/makes/Chevrolet/Vega/Chevrolet_US-Vega_1975.pdf) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| ダッジ Polara | `/dodge-polara/` | 2/2 | [確認資料](https://xr793.com/wp-content/uploads/2016/11/1964-Dodge-Polara.pdf#page=2) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| クライスラー Newport | `/chrysler-newport/` | 2/2 | [確認資料](https://xr793.com/wp-content/uploads/2021/12/1969-Chrysler-Data-Book.pdf#page=46) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| プリムス Gran Fury | `/plymouth-gran-fury/` | 2/2 | [確認資料](https://xr793.com/wp-content/uploads/2018/11/1984-Plymouth-Full-Line.pdf#page=5) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| オールズモビル Intrigue | `/oldsmobile-intrigue/` | 2/2 | [確認資料](https://experience.gm.com/ownercenter/content/dam/gmownercenter/gmna/dynamic/manuals/1998/oldsmobile/intrigue/1998_oldsmobile_intrigue_owners.pdf#page=4) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| ポンティアック Laurentian | `/pontiac-laurentian/` | 2/2 | [確認資料](https://oldcarbrochures.org/Australia/Pontiac/1962-Pontiac-Laurentian-Brochure/index.html) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| ビュイック Super | `/buick-super/` | 2/2 | [確認資料](https://xr793.com/wp-content/uploads/2017/02/1953-Buick.pdf#page=5) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| フォード Pinto | `/ford-pinto/` | 2/2 | [確認資料](https://xr793.com/wp-content/uploads/2016/11/1973-Ford-Pinto.pdf#page=2) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| シボレー Beretta | `/chevrolet-beretta/` | 2/2 | [確認資料](https://xr793.com/wp-content/uploads/2026/02/1994-Chevrolet-Full-Line-Cdn.pdf#page=19) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| ダッジ Mirada | `/dodge-mirada/` | 2/2 | [確認資料](https://www.auto-brochures.com/makes/Dodge/Dodge_US%20Full%20Line_1981.pdf#page=10) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| プリムス Horizon | `/plymouth-horizon/` | 2/2 | [確認資料](https://www.thehenryford.org/collections/explore/artifact/365077) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| マーキュリー Marauder | `/mercury-marauder/` | 2/2 | [確認資料](https://www.auto-brochures.com/makes/Mercury/Marauder/Mercury_US%20Marauder_2004.pdf#page=2) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| オールズモビル Omega | `/oldsmobile-omega/` | 2/2 | [確認資料](https://www.oldcarbrochures.org/United%20States/Oldsmobile/1980%20Oldsmobile/index.html) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| ポンティアック Montana | `/pontiac-montana/` | 2/2 | [確認資料](https://xr793.org/wp-content/uploads/2020/05/2005-Pontiac-Montana-SV6-CN.pdf#page=26) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| ビュイック Terraza | `/buick-terraza/` | 2/2 | [確認資料](https://xr793.com/wp-content/uploads/2020/04/2006-Buick-Terraza-Spec-Sheet.pdf#page=1) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| フォード Five Hundred | `/ford-five-hundred/` | 2/2 | [確認資料](https://www.auto-brochures.com/makes/Ford/500/Ford_US%20500_2006.pdf#page=1) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| シボレー Lumina | `/chevrolet-lumina/` | 2/2 | [確認資料](https://xr793.com/wp-content/uploads/2026/02/1994-Chevrolet-Full-Line-Cdn.pdf#page=21) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| ダッジ Monaco | `/dodge-monaco/` | 2/2 | [確認資料](https://xr793.com/wp-content/uploads/2017/01/1969-Dodge-Monaco.pdf#page=5) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| クライスラー Laser | `/chrysler-laser/` | 2/2 | [確認資料](https://www.oldcarbrochures.org/November%202025/1985%20Chrysler%20Laser/slides/1985%20Chrysler%20Laser%20Brochure%2002-03.html) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| プリムス Laser | `/plymouth-laser/` | 2/2 | [確認資料](https://xr793.com/wp-content/uploads/2019/03/1994-Plymouth-Laser.pdf#page=5) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| マーキュリー Marquis | `/mercury-marquis/` | 2/2 | [確認資料](https://xr793.com/wp-content/uploads/2024/02/1979-Mercury-Marquis-CN.pdf#page=2) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| オールズモビル Silhouette | `/oldsmobile-silhouette/` | 2/2 | [確認資料](https://oldcarbrochures.org/United%20States/Oldsmobile/1990-Oldsmobile/index.html) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| ポンティアック Parisienne | `/pontiac-parisienne/` | 2/2 | [確認資料](https://oldcarbrochures.org/Australia/Pontiac/1964-Pontiac-Parisienne-Brochure/index.html) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| ビュイック Wildcat | `/buick-wildcat/` | 2/2 | [確認資料](https://www.xr793.com/wp-content/uploads/2021/11/1965-Buick-Full-Line-Prestige-R.pdf#page=10) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| フォード Falcon | `/ford-falcon/` | 2/2 | [確認資料](https://www.oldcarbrochures.org/Australia/Ford/Falcon/index.html) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| シボレー Lumina APV | `/chevrolet-lumina-apv/` | 2/2 | [確認資料](http://www.auto-brochures.com/makes/Chevrolet/Lumina Van/Chevrolet_US LuminaVan_1995.pdf) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| ダッジ Lancer | `/dodge-lancer/` | 2/2 | [確認資料](https://www.oldcarbrochures.org/November%202024/1989%20Dodge%20Lancer%20-%20Canada%2C%20French/slides/1989%20Dodge%20Lancer%20Brochure%20%28Cdn-Fr%29%2010.html) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| クライスラー LHS | `/chrysler-lhs/` | 2/2 | [確認資料](https://www.auto-brochures.com/makes/Chrysler/LHS/Chrysler_US%20LHS_1994.pdf#page=5) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| プリムス Neon | `/plymouth-neon/` | 2/2 | [確認資料](https://xr793.com/wp-content/uploads/2018/12/1997-Plymouth-Neon.pdf#page=2) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| マーキュリー Lynx | `/mercury-lynx/` | 2/2 | [確認資料](https://xr793.com/wp-content/uploads/2022/09/1986-Mercury-Cars.pdf#page=13) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| オールズモビル Starfire | `/oldsmobile-starfire/` | 2/2 | [確認資料](https://xr793.com/wp-content/uploads/2018/10/1962-Oldsmobile-Starfire.pdf#page=2) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| ポンティアック Phoenix | `/pontiac-phoenix/` | 2/2 | [確認資料](https://xr793.com/wp-content/uploads/2017/02/1982-Pontiac-Phoenix.pdf#page=6) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| フォード Fairmont | `/ford-fairmont/` | 2/2 | [確認資料](https://xr793.com/wp-content/uploads/2016/11/1978-Ford-Fairmont.pdf#page=3) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| シボレー Venture | `/chevrolet-venture/` | 2/2 | [確認資料](http://www.auto-brochures.com/makes/Chevrolet/Venture/Chevrolet_US Venture_2003.pdf) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| ダッジ Spirit | `/dodge-spirit/` | 2/2 | [確認資料](https://xr793.com/wp-content/uploads/2025/09/1989-Dodge-Spirit.pdf#page=2) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| クライスラー Concorde | `/chrysler-concorde/` | 2/2 | [確認資料](https://www.chrysler.com/history.html) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| プリムス Reliant | `/plymouth-reliant/` | 2/2 | [確認資料](https://xr793.com/wp-content/uploads/2016/11/1984-Plymouth-Reliant.pdf#page=14) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| マーキュリー LN7 | `/mercury-ln7/` | 2/2 | [確認資料](https://xr793.com/wp-content/uploads/2022/10/1982-Ford-EXP-Mercury-LN7.pdf#page=10) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| オールズモビル Vista Cruiser | `/oldsmobile-vista-cruiser/` | 2/2 | [確認資料](https://xr793.com/wp-content/uploads/2020/03/1976-GM-Full-Line.pdf#page=33) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| ポンティアック Safari | `/pontiac-safari/` | 2/2 | [確認資料](https://xr793.com/wp-content/uploads/2017/02/1958-Pontiac-Full-Line-Large.pdf#page=12) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| フォード Fairlane | `/ford-fairlane/` | 2/2 | [確認資料](https://media.ford.com/content/dam/fordmedia/history/heritage-vault/brochures/1966_ford_fairlane_brochure_ar_96_212010_8009.pdf#page=16) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| シボレー Uplander | `/chevrolet-uplander/` | 2/2 | [確認資料](https://xr793.org/wp-content/uploads/2017/07/2006-Chevrolet-Uplander-CN.pdf#page=25) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| ダッジ Shadow | `/dodge-shadow/` | 2/2 | [確認資料](https://www.auto-brochures.com/makes/Dodge/Dodge_US%20Cars_1993.pdf#page=9) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| クライスラー Cirrus | `/chrysler-cirrus/` | 2/2 | [確認資料](https://www.auto-brochures.com/makes/Chrysler/Chrysler_US%20Full%20Line_1998.pdf#page=9) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| プリムス Satellite | `/plymouth-satellite/` | 2/2 | [確認資料](https://xr793.com/wp-content/uploads/2017/01/1972-Plymouth-Satellite.pdf#page=12) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| マーキュリー Topaz | `/mercury-topaz/` | 2/2 | [確認資料](https://xr793.com/wp-content/uploads/2016/10/1984-Mercury-Topaz.pdf#page=3) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| フォード Festiva | `/ford-festiva/` | 2/2 | [確認資料](https://xr793.com/wp-content/uploads/2019/03/1992-Ford-Festiva.pdf#page=2) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| シボレー Spark | `/chevrolet-spark/` | 2/2 | [確認資料](https://xr793.com/wp-content/uploads/2021/03/2018-GM-Fleet-Guide.pdf#page=26) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| ダッジ Stratus | `/dodge-stratus/` | 2/2 | [確認資料](https://xr793.com/wp-content/uploads/2018/09/2001-Dodge-Stratus.pdf#page=3) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| クライスラー TC by Maserati | `/chrysler-tc-by-maserati/` | 2/2 | [確認資料](https://assets.ctfassets.net/x8mrk904j4k6/7386nlJrXm5jQoGBfWQzqF/c43c1fa1a69059f0e3ea3b58d737730a/1989_Chrysler_TC_by_Maserati_2025-06-18.pdf#page=1) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| マーキュリー Tracer | `/mercury-tracer/` | 2/2 | [確認資料](https://xr793.com/wp-content/uploads/2022/11/1993-Mercury-Tracer.pdf#page=2) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| ポンティアック Star Chief | `/pontiac-star-chief/` | 2/2 | [確認資料](https://xr793.com/wp-content/uploads/2018/10/1954-Pontiac-Foldout.pdf#page=2) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| フォード Freestyle | `/ford-freestyle/` | 2/2 | [確認資料](https://xr793.com/ford-2006) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| ダッジ Neon | `/dodge-neon/` | 2/2 | [確認資料](https://xr793.com/wp-content/uploads/2021/11/2004-Dodge-Neon.pdf#page=1) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| クライスラー Windsor | `/chrysler-windsor/` | 2/2 | [確認資料](https://xr793.com/wp-content/uploads/2016/11/1959-Chrysler-.pdf#page=7) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| プリムス Sundance | `/plymouth-sundance/` | 2/2 | [確認資料](https://www.oldcarbrochures.org/June%202024/1987%20Plymouth%20Sundance/slides/1987%20Plymouth%20Sundance%20Brochure%2001.html) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| マーキュリー Mystique | `/mercury-mystique/` | 2/2 | [確認資料](https://www.auto-brochures.com/makes/Mercury/Mystique/Mercury_US%20Mystique_1997.pdf#page=10) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| ポンティアック T1000 | `/pontiac-t1000/` | 2/2 | [確認資料](https://xr793.com/wp-content/uploads/2017/02/1982-Pontiac-Full-Line.pdf#page=10) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| フォード Freestar | `/ford-freestar/` | 2/2 | [確認資料](https://xr793.com/wp-content/uploads/2024/02/2004-Ford-Freestar.pdf#page=15) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| シボレー Orlando | `/chevrolet-orlando/` | 2/2 | [確認資料](https://gsi.ext.gm.com/dealerworld/vincards/pdf/vincard14%20LDT%2008-13-14%20r1.4.pdf#page=16) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| ダッジ Attitude | `/dodge-attitude/` | 2/2 | [確認資料](https://www.dodge.com/content/dam/cross-regional/nafta/dodge/es_mx/Modelos/2024/Attitude-2024/inicio/documentos-tecnicos/catalogo-dodge-attitude-2024.pdf#page=5) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| クライスラー Royal | `/chrysler-royal/` | 2/2 | [確認資料](https://oldcarbrochures.org/Australia/Chrysler/Chrysler/1960-Chrysler-AP3-Royal-6-V8-Brochure/index.html) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| プリムス Trailduster | `/plymouth-trailduster/` | 2/2 | [確認資料](https://dmaindustries.com/2023-Atlas-Catalog.pdf#page=104) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| マーキュリー Sable | `/mercury-sable/` | 2/2 | [確認資料](https://www.auto-brochures.com/makes/Mercury/Sable/Mercury_US%20Sable_1986.pdf#page=2) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| ポンティアック Ventura | `/pontiac-ventura/` | 2/2 | [確認資料](https://oldcarbrochures.org/Canada/GM-Canada/Pontiac/1977-Pontiac-Ventura-Brochure/index.html) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| フォード Freda | `/ford-freda/` | 2/2 | [確認資料](https://www.gspglobal.com/SITEDATA/CATALOG/GSP%20SHOCK%20ABSORBER%20CATALOGUE%202026.pdf#page=440) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| シボレー Epica | `/chevrolet-epica/` | 2/2 | [確認資料](https://xr793.com/wp-content/uploads/2020/05/2006-Chevrolet-Epica-CN.pdf#page=11) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| ダッジ Vision | `/dodge-vision/` | 2/2 | [確認資料](https://www.diputados.gob.mx/LeyesBiblio/ref/lfisan/LFISAN_cant15_13ene16.pdf#page=16) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| クライスラー Valiant | `/chrysler-valiant/` | 2/2 | [確認資料](https://oldcarbrochures.org/Australia/Chrysler/Chrysler/1970-Chrysler-VG-Valiant-Prestige-Brochure/index.html) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| プリムス Turismo | `/plymouth-turismo/` | 2/2 | [確認資料](https://www.oldcarbrochures.org/June%202024/1987%20Plymouth%20Turismo/slides/1987%20Plymouth%20Turismo%20Brochure%2002-03.html) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| マーキュリー Milan | `/mercury-milan/` | 2/2 | [確認資料](http://www.auto-brochures.com/makes/Mercury/Milan/Mercury_US Milan_2011.pdf) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| フォード Probe | `/ford-probe/` | 2/2 | [確認資料](https://xr793.com/wp-content/uploads/2022/01/1996-Ford-Probe-AUS.pdf#page=9) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| シボレー Tacuma | `/chevrolet-tacuma/` | 2/2 | [確認資料](https://media.gm.com/product/public/fr/fr/takata_recall/home.html) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| ダッジ Verna | `/dodge-verna/` | 2/2 | [確認資料](https://diariooficial.gob.mx/abrirPDF.php?anio=2013&archivo=03012013-MAT.pdf&repo=repositorio%2F#page=143) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| クライスラー Centura | `/chrysler-centura/` | 2/2 | [確認資料](https://www.oldcarbrochures.org/Australia/Chrysler/Imports/1975%20Chrysler%20Centura%20KB%20-%20Australia/index.html) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| プリムス Valiant | `/plymouth-valiant/` | 2/2 | [確認資料](https://www.thehenryford.org/collections/explore/artifact/369042) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| マーキュリー Villager | `/mercury-villager/` | 2/2 | [確認資料](https://xr793.com/wp-content/uploads/2018/08/1993-Mercury-Villager.pdf#page=2) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| フォード Model A | `/ford-model-a/` | 2/2 | [確認資料](https://corporate.ford.com/corporate/corporate/articles/history/the-1928-ford-model-a/) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| ダッジ Forza | `/dodge-forza/` | 2/2 | [確認資料](https://queautocompro.tv/venezuela-dodge-lanza-el-forza/) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| プリムス Volare | `/plymouth-volare/` | 2/2 | [確認資料](https://xr793.com/wp-content/uploads/2016/11/1978-Chrysler-Plymouth.pdf#page=6) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| マーキュリー Mariner | `/mercury-mariner/` | 2/2 | [確認資料](https://xr793.com/wp-content/uploads/2024/12/2009-Mercury-Mariner.pdf#page=9) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| フォード Model T | `/ford-model-t/` | 2/2 | [確認資料](https://corporate.ford.com//articles/history/the-model-t/) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| ダッジ Hornet | `/dodge-hornet/` | 2/2 | [確認資料](https://www.dodge.com/hornet.html) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| クライスラー Hunter | `/chrysler-hunter/` | 2/2 | [確認資料](https://storm.oldcarmanualproject.com/chrysler/hunter/Chrysler%20Hunter.pdf) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| プリムス Voyager | `/plymouth-voyager/` | 2/2 | [確認資料](https://xr793.com/wp-content/uploads/2017/01/1984-Plymouth-Voyager.pdf#page=5) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| マーキュリー Mountaineer | `/mercury-mountaineer/` | 2/2 | [確認資料](http://www.auto-brochures.com/makes/Mercury/Mountaineer/Mercury_US Mountaineer_2010.pdf) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| フォード Laser | `/ford-laser/` | 2/2 | [確認資料](https://xr793.org/wp-content/uploads/2022/01/1992-Ford-KH-Laser-AUS.pdf#page=2) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| シボレー Niva | `/chevrolet-niva/` | 2/2 | [確認資料](https://investor.gm.com/static-files/f3dca4a5-58ca-4310-a847-44cf7a97142a#page=4) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| ダッジ Rampage | `/dodge-rampage/` | 2/2 | [確認資料](https://www.oldcarbrochures.org/United%20States/Chrysler%20Trucks%20and%20Vans/1982%20Trucks%20and%20Vans/1982%20Dodge%20Rampage/slides/1982%20Dodge%20Rampage%20Brochure%2008.html) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| プリムス Cambridge | `/plymouth-cambridge/` | 2/2 | [確認資料](https://xr793.com/wp-content/uploads/2024/01/1951-Plymouth-Export-Foldout.pdf#page=3) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| マーキュリー Bobcat | `/mercury-bobcat/` | 2/2 | [確認資料](https://xr793.com/wp-content/uploads/2018/08/1978-Mercury-Bobcat.pdf#page=2) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| フォード Ikon | `/ford-ikon/` | 2/2 | [確認資料](https://media.ford.com/content/dam/fordmedia/fmea/South-Africa/2024/11/29NOV24FWF10thanniversary.pdf#page=1) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| シボレー Agile | `/chevrolet-agile/` | 2/2 | [確認資料](https://media.gm.com/dld/content/media/br/pt/chevrolet/vehicles/Chevrolet/carros/agile/2013/_jcr_content/rightpar/sectioncontainer/par/download/file.res/FT%20Chevrolet%20Agile.pdf#page=4) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| ダッジ Raider | `/dodge-raider/` | 2/2 | [確認資料](https://gabriel.com/sites/default/files/Gabriel_Medium_Duty_Catalog_2025.pdf#page=111) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| プリムス Cranbrook | `/plymouth-cranbrook/` | 2/2 | [確認資料](https://www.autopaper.com/1953-plymouth-cranbrook-cambridge-dealer-sales-brochure-original.php) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| マーキュリー Meteor | `/mercury-meteor/` | 2/2 | [確認資料](https://xr793.com/wp-content/uploads/2016/11/1962-Mercury-Meteor.pdf) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| フォード Bantam | `/ford-bantam/` | 2/2 | [確認資料](https://www.fordservicecontent.com/Ford_Content/Catalog/owner_information/Bantam_OG.pdf#page=4) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| シボレー Celta | `/chevrolet-celta/` | 2/2 | [確認資料](https://media.gm.com/product/public/br/pt/takata_recall/home.html) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| ダッジ Ramcharger | `/dodge-ramcharger/` | 2/2 | [確認資料](https://www.oldcarbrochures.org/December%202023/1978%20Dodge%20Ramcharger%20-%20Revised/slides/1978%20Dodge%20Ramcharger%20Brochure%20%28Rev%29%2006-07.html) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| プリムス Savoy | `/plymouth-savoy/` | 2/2 | [確認資料](https://xr793.com/wp-content/uploads/2024/01/1961-Plymouth-CN.pdf#page=6) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| マーキュリー Zephyr | `/mercury-zephyr/` | 2/2 | [確認資料](https://xr793.com/wp-content/uploads/2021/12/1978-Mercury-Zephyr-V1.pdf#page=2) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| シボレー Corsa | `/chevrolet-corsa/` | 2/2 | [確認資料](https://autolivraria.com.br/bc/auto-livraria/al-chevrolet/chevrolet-corsa-hatch-sedan-wagon-pickup-catalogos-folders/) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| ダッジ Royal | `/dodge-royal/` | 2/2 | [確認資料](https://over-drive-magazine.com/wp-content/uploads/2026/02/1955-Dodge-FO-Brochure-1-8A.pdf#page=3) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| プリムス Plaza | `/plymouth-plaza/` | 2/2 | [確認資料](https://xr793.com/wp-content/uploads/2018/11/1954-Plymouth-Foldout.pdf#page=5) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| フォード S-Max | `/ford-s-max/` | 2/2 | [確認資料](https://media.ford.com/content/dam/fordmedia/Europe/documents/productReleases/S-MAX/FordS-MAX_Overview_EU.pdf#page=1) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| シボレー Cobalt | `/chevrolet-cobalt/` | 2/2 | [確認資料](http://www.auto-brochures.com/makes/Chevrolet/Cobalt/Chevrolet_US Cobalt_2010.pdf) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| プリムス Suburban | `/plymouth-suburban/` | 2/2 | [確認資料](https://www.thehenryford.org/collections/explore/artifact/366727?AssetId=THF729624) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| フォード B-Max | `/ford-b-max/` | 2/2 | [確認資料](https://www.fordservicecontent.com/Ford_Content/catalog/owner_guides/DEDEU_CG3574_BMX_qg_201409.pdf#page=1) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| シボレー Onix | `/chevrolet-onix/` | 2/2 | [確認資料](https://xr793.com/wp-content/uploads/2024/01/2021-Chevrolet-Onix-MX.pdf#page=2) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| ダッジ Meadowbrook | `/dodge-meadowbrook/` | 2/2 | [確認資料](https://www.oldcarbrochures.org/January%202026/1954%20Dodge%20Meadowbrook/slides/1954%20Dodge%20Meadowbrook_Page_2.html) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| フォード Territory | `/ford-territory/` | 2/2 | [確認資料](https://xr793.com/wp-content/uploads/2024/01/2024-Ford-Territory-MX.pdf#page=2) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| フォード Aerostar | `/ford-aerostar/` | 2/2 | [確認資料](https://xr793.com/wp-content/uploads/2022/11/1993-Ford-Commercial-Vans.pdf#page=7) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| フォード Windstar | `/ford-windstar/` | 2/2 | [確認資料](https://xr793.com/wp-content/uploads/2022/12/1998-Ford-Windstar.pdf#page=10) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| フォード Crestline | `/ford-crestline/` | 2/2 | [確認資料](https://xr793.com/wp-content/uploads/2016/11/1954-Ford-.pdf#page=14) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| フォード Mainline | `/ford-mainline/` | 2/2 | [確認資料](https://xr793.com/wp-content/uploads/2016/11/1953-Ford.pdf#page=4) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| フォード Customline | `/ford-customline/` | 2/2 | [確認資料](https://xr793.com/wp-content/uploads/2016/11/1954-Ford-.pdf#page=6) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| フォード Galaxie | `/ford-galaxie/` | 2/2 | [確認資料](https://xr793.com/wp-content/uploads/2016/11/1972-Ford.pdf#page=7) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| フォード Del Rio | `/ford-del-rio/` | 2/2 | [確認資料](https://over-drive-magazine.com/wp-content/uploads/2025/05/1957-Ford-Station-Wagons-Brochure-Rev-1-16C.pdf) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| フォード Ranchero | `/ford-ranchero/` | 2/2 | [確認資料](https://www.htsoftware.com/RancheroBrochures/RancheroBrochures.htm) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| シボレー Spin | `/chevrolet-spin/` | 2/2 | [確認資料](https://www.primarca.com.br/uploads/65be8846-1dc1-4d23-b053-be550b6d46dd/2025_Spin.pdf#page=1) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| シボレー Montana | `/chevrolet-montana/` | 2/2 | [確認資料](https://cimag.org.br/gerenciamento/pages/Editais/0212024-9088ebb255903ef94bfbd4002ebd0d98_8.4_-_documentos_empresa_companhia_mineira_de_automoveis_ltda.pdf#page=170) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| シボレー Tracker | `/chevrolet-tracker/` | 2/2 | [確認資料](https://www.chevroletramos.com.mx/content/dam/chevrolet/na/mx/es/index/crossovers-suvs/2025-tracker/mov/02-pdf/Catalogo-Tracker-2025-TLD.pdf#page=1) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |
| シボレー Sail | `/chevrolet-sail/` | 2/2 | [確認資料](https://www.chevrolet.co.in/cars/sail) | 国内型式・グレードの裏付け未取得。選択肢は不明のみ。 |

## 公開前検証（2026-12-03）

- 200件の模擬フォーム送信・電話/LINE導線検証：合格（実送信なし）。
- 1440/375/320pxの600画面：横幅超過・画像読み込み不良なし。
- 既存テスト195件合格。
- 本番ビルド：676,427,384 bytes。上限1,000,000,000 bytesまで323,572,616 bytes。
- 既存車種LP・プライバシー・robotsは同一。トップはフォーム車種選択肢200件の追加だけ。車種一覧とサイトマップは自動追加。共通ソース変更なし。
- iPhone実機・Safariは未確認。
- 切戻し：今回の追加コミットをrevertし、通常のActionsで再公開する。
