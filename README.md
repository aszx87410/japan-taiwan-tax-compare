# 台日稅務比較計算器

![台日稅務比較計算器截圖](assets/screenshot.png)

一個簡單的台灣 / 日本薪資稅務比較工具，估算兩地的稅後收入、所得稅和社會保險。

網站主版本是繁體中文，另外提供英文與日文頁面：

- `index.html`：繁體中文
- `en.html`：英文
- `ja.html`：日文

## 功能

- 比較台灣與日本薪資所得的稅後收入。
- 支援三種身份情境：單身、結婚沒小孩、結婚有小孩。
- 支援比較幣值切換：台幣、日幣、不換算。
- 台灣計算包含所得稅、健保、勞保、就業保險。
- 日本計算包含所得稅、復興特別所得稅、東京住民稅、健康保險、子育支援金、厚生年金、雇用保險。
- 稅務結果可開啟詳細計算過程。
- 遇到所得稅、投保金額、標準報酬月額等級距資料時，可另外查看級距表並 highlight 目前套用的級距。
- 內建官方資料來源清單。
- 產出 SEO 與 AI crawler 輔助檔案：`sitemap.xml`、`robots.txt`、`llms.txt`、`zh-TW.md`、`en.md`、`ja.md`。

## 使用方式

直接打開 `index.html` 就能使用。若要用本地 server：

```bash
npm run dev
```

預設會開在：

```text
http://localhost:8000/
```

建置三語 HTML 與 SEO/AI 摘要檔：

```bash
npm run build
```

## 專案結構

- `src/template.html`：三語頁面的 HTML template。
- `translations.json`：繁體中文、英文、日文翻譯文字。
- `tax-rules.js`：台灣與日本稅務、保險、年金公式與官方來源。
- `script.js`：UI 互動、圖表、modal、幣值切換與計算渲染。
- `styles.css`：頁面樣式。
- `build.js`：產出 `index.html`、`en.html`、`ja.html`、Markdown 摘要、`sitemap.xml`、`robots.txt`、`llms.txt`。
- `dev.js`：簡單本地開發 server，會 watch template、翻譯、公式與 build 腳本。

## 主要假設

採台灣 114 年度、日本令和 7 年分（2025 年）所得稅與東京 23 區 2026 年度住民稅。兩地保費以 2026 年 4 月制度年化，並以這筆年化金額估算日本社會保險料控除。這是固定條件的薪資比較。實際申報須使用所得年度的實繳保費，不能直接套用此處結果。

- 假設一般成年居民全年受僱、無獎金，按年薪除以 12 判定月薪級距。零收入視為未投保。正薪資假設符合加保條件，低薪時全年保費可能高於薪資，差額會呈現負值。
- 台灣採標準扣除額，所得稅捨去未滿 1 元的尾數。子女情境為 1 名 3 歲子女。低於最低工資時套用部分工時勞保級距，表中以「–」標示。健保、勞保與就業保險各自按月四捨五入到元。
- 以最後輸入的幣別為準，台幣、日圓都取整到元。換算使用 ExchangeRate-API 的日圓報價，無法取得時標示預設匯率 0.22。各列獨立換算後四捨五入，換算後的分項總和可能和合計相差幾元。

- 此工具用於一般薪資所得比較，不涵蓋租金、投資、海外所得、長照、身障、醫療、保險列舉扣除等個人特殊條件。
- 假設配偶未滿 70 歲、同一生計且無收入。
- 身份情境只用於稅務條件，例如免稅額、標準扣除、幼兒扣除、基本生活費或配偶控除。
- 台灣健保只計算本人保費，不把眷屬加保費算進比較，避免和日本本人薪資扣款比較時失衡。
- 日本地區固定使用東京；住民稅與健康保險不提供其他都道府縣選項。
- 給与所得沿用令和 7 年分（2025 年）的規則。年薪未滿 660 萬日圓時，依[國稅廳令和 7 年分計算表（所得稅法別表第五）](https://www.nta.go.jp/taxes/shiraberu/shinkoku/tebiki/2025/03/order2/3-2_06.htm)換算。年薪 190 萬以上、未滿 660 萬的部分每 4,000 日圓一級。
- 令和 8 年度（2026 年度）東京 23 區住民稅按前一年所得估算。調整控除及限額減免後，所得割按都民稅 4%、區民稅 6% 的比例分攤，各自捨去未滿 100 日圓的尾數，再加上均等割與森林環境稅。參見[地方稅法第 20 條之 4 之 2 及附則第 3 條之 3](https://laws.e-gov.go.jp/law/325AC0000000226)。
- 健保假設由雇主按月代扣且無特約。依[協會健保東京支部保險料額表](https://www.kyoukaikenpo.or.jp/assets/R8_13tokyo.pdf)，每月個人負擔額的尾數在 0.5 日圓以下捨去，超過才進位，再乘以 12 估算全年保費。
- 日本納稅人假設未滿 40 歲，因此不計介護保險。
- 日本以 2026 年 4 月短工時薪資條件估算健保及厚生年金，假設其他條件均符合。月薪未滿 88,000 日圓時不計這兩項。此薪資條件於 2026 年 10 月撤除，不能用本模型判斷之後的投保資格。
- 健保合併東京一般費率 9.85% 與子育支援金率 0.23% 後折半取整。明細分為單計健保時的金額及合併計算後增加的扣款。另假設參加一般事業的雇用保險，將年薪均分成 12 筆整數日圓，餘數按每月 1 日圓分配，每次發薪按 0.5% 代扣，尾數 0.5 日圓以下捨去。
- 日本所得稅採申報書第一表扣抵源泉扣繳前的所得稅及復興特別所得稅合計。復興稅取本稅 2.1% 並捨去未滿 1 日圓的部分。年末調整、申報補退稅及其尾數處理不在計算範圍內。
- 實際稅額仍以主管機關、公司投保方式與個人申報條件為準，本工具不是稅務、法律、財務或移民建議。

## 資料來源

### 台灣

- [財政部：114 年度綜合所得稅免稅額、扣除額與課稅級距](https://www.mof.gov.tw/singlehtml/384fb3077bb349ea973e7fc6f13b6974?cntId=e6bfc90ed42e42ccbcd83be96e331afc)
- [財政部｜稅款解繳作業辦法第 5 條（角以下免收）](https://law-out.mof.gov.tw/LawContent.aspx?id=FL051526)
- [所得稅法第 17 條（幼兒學前特別扣除）](https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0340003)
- [財政部：114 年度每人基本生活所需費用](https://www.dot.gov.tw/singlehtml/ch26?cntId=7e174aba28b34a4b8df93cadadef6ec9)
- [衛生福利部中央健康保險署：一般保險費計算公式](https://www.nhi.gov.tw/ch/cp-3277-6c895-2588-1.html)
- [健保署｜115 年一般受僱者健保費負擔金額表](https://www.nhi.gov.tw/ch/cp-19418-9eefb-2576-1.html)
- [健保署｜在學工讀生健保加保說明](https://www.nhi.gov.tw/ch/cp-7678-9b5bd-3255-1.html)
- [衛生福利部中央健康保險署：115 年 1 月 1 日起投保金額分級表](https://www.nhi.gov.tw/ch/cp-19421-f9533-2569-1.html)
- [勞動部勞工保險局：勞工保險保險費率與負擔比例](https://www.bli.gov.tw/0005478.htm)
- [勞保局｜115 年勞工保險投保薪資分級表](https://www.bli.gov.tw/Files/25661)
- [勞保局｜115 年一般受僱者勞保及就保分擔金額表](https://www.bli.gov.tw/Files/25696)
- [勞動部勞工保險局：部分工時勞工投保薪資與加保說明](https://www.bli.gov.tw/0006920.html)
- [勞動部勞工保險局：就業保險保險費](https://www.bli.gov.tw/0006443.html)

### 日本

- [國稅廳：所得稅稅率速算表](https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/2260.htm)
- [國稅廳｜復興特別所得稅](https://www.nta.go.jp/taxes/shiraberu/shinkoku/tebiki/2025/03/order4/3-4_45.htm)
- [國稅廳｜所得稅及復興特別所得稅合計](https://www.nta.go.jp/taxes/shiraberu/shinkoku/tebiki/2025/03/order4/3-4_41_1.htm)
- [國稅廳｜社會保險料控除](https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1130.htm)
- [國稅廳｜配偶控除](https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1191.htm)
- [國稅廳：基礎控除](https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1199.htm)
- [國稅廳｜令和 7 年分給与所得計算表](https://www.nta.go.jp/taxes/shiraberu/shinkoku/tebiki/2025/03/order2/3-2_06.htm)
- [國稅廳：所得金額調整控除](https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1411.htm)
- [東京都主税局：個人住民税](https://www.tax.metro.tokyo.lg.jp/kazei/life/kojin_ju)
- [地方稅法｜第 20 條之 4 之 2、第 34、37、314 條之 2、314 條之 6 及附則第 3 條之 3](https://laws.e-gov.go.jp/law/325AC0000000226)
- [全國健康保險協會：令和 8 年度都道府縣保險料率](https://www.kyoukaikenpo.or.jp/about/business/insurance_rate/rate_prefectures/r08/index.html)
- [協會健保｜令和 8 年度東京保險料額表](https://www.kyoukaikenpo.or.jp/assets/R8_13tokyo.pdf)
- [兒童家庭廳｜子育支援金制度](https://www.cfa.go.jp/policies/kodomokosodateshienkinseido)
- [健康保險法第 156、161 條（費率合計與分擔）](https://laws.e-gov.go.jp/law/211AC0000000070)
- [厚生勞動省：短時間勞工社會保險適用擴大 Q&A](https://www.mhlw.go.jp/tekiyoukakudai/qa/)
- [厚生勞動省：令和 8 年短時間勞工社會保險賃金要件說明](https://www.mhlw.go.jp/content/12500000/001633788.pdf)
- [日本年金機構：厚生年金保險料額表](https://www.nenkin.go.jp/service/kounen/hokenryo/hoshu/20150515-01.html)
- [厚生勞動省：令和 8 年度雇用保險料率](https://www.mhlw.go.jp/content/001692566.pdf)
- [勞動保險費徵收法施行規則第 60 條（逐次代扣）](https://laws.e-gov.go.jp/law/347M50002000008)
- [厚生勞動省｜雇用保險費薪資代扣與尾數處理](https://www.mhlw.go.jp/new-info/kobetu/roudou/gyousei/hoken/kakikata/dl/keizoku-20.pdf)

## 驗證

目前建議的基本檢查：

```bash
node --check script.js
node --check build.js
node --check dev.js
node --check tax-rules.js
npm test
npm run build
```
