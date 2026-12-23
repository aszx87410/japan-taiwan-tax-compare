# 台日税務比較計算機

台湾と日本の手取りを2025年分の所得税、東京の2026年度住民税、2026年4月分の保険料で比較します。 台湾の所得税、健康保険、労工保険、就業保険と、日本の所得税、復興特別所得税、東京都住民税、健康保険、子ども・子育て支援金、厚生年金、雇用保険を概算します。

## Canonical page

https://aszx87410.github.io/japan-taiwan-tax-compare/ja.html

## Supported scenarios

- 独身
- 既婚、子どもなし
- 既婚、子ども1人（3歳）

## Calculations covered

- 所得税
- 住民税
- 健康保険
- 労工保険
- 就業保険
- 健康保険
- 子ども・子育て支援金による増額
- 厚生年金
- 雇用保険

## Assumptions

- 両国の2025年分の所得税、東京23区の2026年度住民税、両国の2026年4月分の保険料を年換算した比較です。成人の居住者で通年勤務、賞与なし、配偶者は70歳未満、同一生計で所得なし、本人分の保険料のみとします。日本の両税の社会保険料控除にもこの年換算額を使用します。申告時は対象年の実際の支払額と個別の条件を確認してください。
- 配偶者は70歳未満、同一生計で所得なしとします。
- 2026年4月の短時間労働者を想定し、月額88,000円未満では健保・厚生年金を計上しません。この賃金要件は2026年10月に撤廃されました。

## Official sources

- 財政部：114年度総合所得税の免税額、控除額、税率表: https://www.mof.gov.tw/singlehtml/384fb3077bb349ea973e7fc6f13b6974?cntId=e6bfc90ed42e42ccbcd83be96e331afc
- 財政部｜税金納付規則第5条（1台湾ドル未満切り捨て）: https://law-out.mof.gov.tw/LawContent.aspx?id=FL051526
- 所得税法第17条（就学前児童の控除）: https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0340003
- 財政部：114年度の1人あたり基本生活費: https://www.dot.gov.tw/singlehtml/ch26?cntId=7e174aba28b34a4b8df93cadadef6ec9
- 衛生福利部中央健康保険署：一般保険料の計算式: https://www.nhi.gov.tw/ch/cp-3277-6c895-2588-1.html
- 健保署｜2026年の被用者保険料負担額表: https://www.nhi.gov.tw/ch/cp-19418-9eefb-2576-1.html
- 健保署｜学生アルバイトの加入例: https://www.nhi.gov.tw/ch/cp-7678-9b5bd-3255-1.html
- 衛生福利部中央健康保険署：115年1月1日以降の保険料算定等級表: https://www.nhi.gov.tw/ch/cp-19421-f9533-2569-1.html
- 労働部労工保険局：労工保険料率と負担割合: https://www.bli.gov.tw/0005478.htm
- 労保局｜2026年労工保険の等級表: https://www.bli.gov.tw/Files/25661
- 労保局｜2026年労工・就業保険料分担表: https://www.bli.gov.tw/Files/25696
- 労働部労工保険局：部分工時労働者の加入給与と加入説明: https://www.bli.gov.tw/0006920.html
- 労働部労工保険局：就業保険料: https://www.bli.gov.tw/0006443.html
- 国税庁：所得税の速算表: https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/2260.htm
- 国税庁｜復興特別所得税額: https://www.nta.go.jp/taxes/shiraberu/shinkoku/tebiki/2025/03/order4/3-4_45.htm
- 国税庁｜所得税及び復興特別所得税の額: https://www.nta.go.jp/taxes/shiraberu/shinkoku/tebiki/2025/03/order4/3-4_41_1.htm
- 国税庁｜社会保険料控除: https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1130.htm
- 国税庁｜配偶者控除: https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1191.htm
- 国税庁：基礎控除: https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1199.htm
- 国税庁｜令和7年分の給与所得の計算: https://www.nta.go.jp/taxes/shiraberu/shinkoku/tebiki/2025/03/order2/3-2_06.htm
- 国税庁：所得金額調整控除: https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1411.htm
- 東京都主税局：個人住民税: https://www.tax.metro.tokyo.lg.jp/kazei/life/kojin_ju
- 地方税法｜第20条の4の2、第34条、第37条、第314条の2、第314条の6、附則第3条の3: https://laws.e-gov.go.jp/law/325AC0000000226
- 全国健康保険協会：令和8年度都道府県別保険料率: https://www.kyoukaikenpo.or.jp/about/business/insurance_rate/rate_prefectures/r08/index.html
- 協会けんぽ｜令和8年度東京支部保険料額表: https://www.kyoukaikenpo.or.jp/assets/R8_13tokyo.pdf
- こども家庭庁｜子ども・子育て支援金制度: https://www.cfa.go.jp/policies/kodomokosodateshienkinseido
- 健康保険法第156条・第161条（保険料額と負担）: https://laws.e-gov.go.jp/law/211AC0000000070
- 厚生労働省：短時間労働者の社会保険適用拡大Q&A: https://www.mhlw.go.jp/tekiyoukakudai/qa/
- 厚生労働省：令和8年の短時間労働者社会保険の賃金要件説明: https://www.mhlw.go.jp/content/12500000/001633788.pdf
- 日本年金機構：厚生年金保険料額表: https://www.nenkin.go.jp/service/kounen/hokenryo/hoshu/20150515-01.html
- 厚生労働省：令和8年度雇用保険料率: https://www.mhlw.go.jp/content/001692566.pdf
- 労働保険徴収法施行規則第60条（賃金からの控除）: https://laws.e-gov.go.jp/law/347M50002000008
- 厚生労働省｜雇用保険被保険者からの雇用保険料の控除方法: https://www.mhlw.go.jp/new-info/kobetu/roudou/gyousei/hoken/kakikata/dl/keizoku-20.pdf
