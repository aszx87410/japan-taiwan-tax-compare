# 台日稅務比較計算器

比較台灣與日本的稅後薪資，按 2025 年所得稅、東京 2026 年度住民稅及 2026 年 4 月保費試算。 它估算台灣所得稅、健保、勞保、就業保險，以及日本所得稅、復興特別所得稅、東京住民稅、健康保險、子育支援金、厚生年金與雇用保險。

## Canonical page

https://aszx87410.github.io/japan-taiwan-tax-compare/

## Supported scenarios

- 單身
- 結婚，沒有小孩
- 已婚，1 名 3 歲子女

## Calculations covered

- 所得稅
- 住民稅
- 健保費
- 勞保費
- 就業保險費
- 健康保險
- 子育支援金增加的扣款
- 厚生年金
- 雇用保險

## Assumptions

- 採台日 2025 年所得稅、東京 23 區 2026 年度住民稅及兩地 2026 年 4 月保費年化試算。假設一般成年居民全年受僱、無獎金，配偶未滿 70 歲、同一生計且無收入，僅計本人保費。日本所得稅與住民稅均用這筆年化保費估算扣除額。結果用於比較，實際申報須按當年實繳額及個人條件計算。
- 假設配偶未滿 70 歲、同一生計且無收入。
- 以 2026 年 4 月短工時情境估算。月薪未達 88,000 日圓時不計健保及厚生年金。這項薪資條件於 2026 年 10 月撤除。

## Official sources

- 財政部：114 年度綜合所得稅免稅額、扣除額與課稅級距: https://www.mof.gov.tw/singlehtml/384fb3077bb349ea973e7fc6f13b6974?cntId=e6bfc90ed42e42ccbcd83be96e331afc
- 財政部｜稅款解繳作業辦法第 5 條（角以下免收）: https://law-out.mof.gov.tw/LawContent.aspx?id=FL051526
- 所得稅法第 17 條（幼兒學前特別扣除）: https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0340003
- 財政部：114 年度每人基本生活所需費用: https://www.dot.gov.tw/singlehtml/ch26?cntId=7e174aba28b34a4b8df93cadadef6ec9
- 衛生福利部中央健康保險署：一般保險費計算公式: https://www.nhi.gov.tw/ch/cp-3277-6c895-2588-1.html
- 健保署｜115 年一般受僱者健保費負擔金額表: https://www.nhi.gov.tw/ch/cp-19418-9eefb-2576-1.html
- 健保署｜在學工讀生健保加保說明: https://www.nhi.gov.tw/ch/cp-7678-9b5bd-3255-1.html
- 衛生福利部中央健康保險署：115 年 1 月 1 日起投保金額分級表: https://www.nhi.gov.tw/ch/cp-19421-f9533-2569-1.html
- 勞動部勞工保險局：勞工保險保險費率與負擔比例: https://www.bli.gov.tw/0005478.htm
- 勞保局｜115 年勞工保險投保薪資分級表: https://www.bli.gov.tw/Files/25661
- 勞保局｜115 年一般受僱者勞保及就保分擔金額表: https://www.bli.gov.tw/Files/25696
- 勞動部勞工保險局：部分工時勞工投保薪資與加保說明: https://www.bli.gov.tw/0006920.html
- 勞動部勞工保險局：就業保險保險費: https://www.bli.gov.tw/0006443.html
- 國稅廳：所得稅稅率速算表: https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/2260.htm
- 國稅廳｜復興特別所得稅: https://www.nta.go.jp/taxes/shiraberu/shinkoku/tebiki/2025/03/order4/3-4_45.htm
- 國稅廳｜所得稅及復興特別所得稅合計: https://www.nta.go.jp/taxes/shiraberu/shinkoku/tebiki/2025/03/order4/3-4_41_1.htm
- 國稅廳｜社會保險料控除: https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1130.htm
- 國稅廳｜配偶控除: https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1191.htm
- 國稅廳：基礎控除: https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1199.htm
- 國稅廳｜令和 7 年分給与所得計算表: https://www.nta.go.jp/taxes/shiraberu/shinkoku/tebiki/2025/03/order2/3-2_06.htm
- 國稅廳：所得金額調整控除: https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1411.htm
- 東京都主税局：個人住民税: https://www.tax.metro.tokyo.lg.jp/kazei/life/kojin_ju
- 地方稅法｜第 20 條之 4 之 2、第 34、37、314 條之 2、314 條之 6 及附則第 3 條之 3: https://laws.e-gov.go.jp/law/325AC0000000226
- 全國健康保險協會：令和 8 年度都道府縣保險料率: https://www.kyoukaikenpo.or.jp/about/business/insurance_rate/rate_prefectures/r08/index.html
- 協會健保｜令和 8 年度東京保險料額表: https://www.kyoukaikenpo.or.jp/assets/R8_13tokyo.pdf
- 兒童家庭廳｜子育支援金制度: https://www.cfa.go.jp/policies/kodomokosodateshienkinseido
- 健康保險法第 156、161 條（費率合計與分擔）: https://laws.e-gov.go.jp/law/211AC0000000070
- 厚生勞動省：短時間勞工社會保險適用擴大 Q&A: https://www.mhlw.go.jp/tekiyoukakudai/qa/
- 厚生勞動省：令和 8 年短時間勞工社會保險賃金要件說明: https://www.mhlw.go.jp/content/12500000/001633788.pdf
- 日本年金機構：厚生年金保險料額表: https://www.nenkin.go.jp/service/kounen/hokenryo/hoshu/20150515-01.html
- 厚生勞動省：令和 8 年度雇用保險料率: https://www.mhlw.go.jp/content/001692566.pdf
- 勞動保險費徵收法施行規則第 60 條（逐次代扣）: https://laws.e-gov.go.jp/law/347M50002000008
- 厚生勞動省｜雇用保險費薪資代扣與尾數處理: https://www.mhlw.go.jp/new-info/kobetu/roudou/gyousei/hoken/kakikata/dl/keizoku-20.pdf
