# 系統架構

這是純靜態網站：沒有後端、資料庫，也不需要編譯。`index.html` 是所有故事共用的畫面，每個故事只是一份資料檔。

目錄：[資料夾](#資料夾)｜[畫面怎麼載入](#畫面怎麼載入)｜[程式分工](#程式分工)｜[故事資料格式](#故事資料格式)｜[逐年條目](#逐年條目)｜[世界地圖怎麼上色](#世界地圖怎麼上色)｜[新增或修改故事](#新增或修改故事)｜[檢查](#檢查)｜[發佈](#發佈)

```mermaid
flowchart LR
  subgraph build["製作（build/）"]
    SRC["故事原稿與草稿"] --> GEN["產生資料的腳本"]
    NE["Natural Earth 地圖"] --> GEN
  end
  GEN --> DATA["data/ 故事與逐年條目"]
  GEN --> GEO["geo/ 海岸線與區域"]
  subgraph site["網站（瀏覽器）"]
    HTML["index.html 故事頁"]
    WORLD["js/world.js 世界頁與整區頁"]
    GROUND["js/ground.js 誰占哪塊地"]
  end
  DATA --> HTML
  GEO --> HTML
  DATA --> WORLD
  GEO --> WORLD
  GROUND --> WORLD
  GROUND --> HTML
```

## 資料夾

| 位置 | 內容 | 開網站時用得到嗎 |
| --- | --- | --- |
| `index.html` | 畫面、樣式、故事清單、故事頁程式 | 是 |
| `js/` | 世界頁與上色程式 | 是 |
| `data/` | 故事、逐年條目、首都、現代國家（約 15 MB） | 是 |
| `geo/` | 海岸線、河湖、各故事的區域形狀（約 13 MB） | 是 |
| `build/` | 原稿、草稿、產生與檢查用的腳本，說明見 [build/README.md](../build/README.md) | 否 |
| `doc/` | 這些文件 | 否 |

`index.html`、`data/`、`geo/`、`js/` 的位置不要搬動，公開網址和程式都直接使用這些路徑。

## 畫面怎麼載入

網址 `#` 後面的部分決定打開哪一頁：

| 網址 | 打開 |
| --- | --- |
| 沒有 `#` | 三國 |
| `#three-kingdoms` | 單一故事，`#` 後面是故事代號 |
| `#world` | 世界編年史頁 |
| `#world/asia` | 整區頁，後面是地區代號 |

打開故事的順序：

1. 從 `index.html` 的 `ATLASES` 找到故事，得到三個檔案位置：`geo`、`data`、`regions`。
2. 依序載入海岸線、故事資料、區域形狀。用到時才下載，載過就不再下載，30 秒沒回應會顯示錯誤。
3. 畫出底圖、事件列表和圖例。
4. 換幕時，把開場版圖 `control0` 加上到這一幕為止的所有 `set`，算出每一區是誰的，再重畫。

瀏覽器會記住語言、配色、圖例收合和世界地圖大小，都存在讀者自己的電腦上（`localStorage`，名稱以 `atlas-` 開頭），不會傳到別處。

## 程式分工

| 檔案 | 負責 |
| --- | --- |
| `index.html` | `ATLAS_REGIONS`（地區與國家）、`ATLASES`（故事清單）、故事頁、選單、語言、配色 |
| `js/world.js` | 世界頁與整區頁：時間軸、同年對照、背景載入故事和逐年條目 |
| `js/ground.js` | 計算某一年哪個勢力占哪塊地，也提供故事頁上鄰國的淡色版圖 |
| `data/world.js` | 世界頁用的故事年代範圍等設定 |
| `data/annals.js` | 逐年條目檔的清單，檔頭有完整格式說明 |
| `data/states.js` | 現代國家的顏色、範圍與首都，以及哪一年起用真實國界 |
| `data/capitals.js` | 各勢力的歷代首都 |
| `data/before.js` | 故事開始以前的版圖 |
| `geo/countries.js` | 現代真實國界 |

資料檔都是一般的 `<script>`，把內容放進全域物件：故事在 `ATLAS_DATA[代號]`，海岸線在 `GEO[底圖]`，區域在 `REGIONS[代號]`，逐年條目在 `ANNALS[代號]`。這樣不架伺服器、直接打開檔案也能用。

## 故事資料格式

每個故事一個檔，`data/<代號>.js`。所有文字都寫成 `[英文, 中文]`。

| 欄位 | 內容 |
| --- | --- |
| `meta` | 標題、副標、主色 |
| `map` | 底圖、範圍、鏡頭、開場版圖 `control0` |
| `factions` | 勢力：名稱、顏色、旗號 |
| `people` | 人物與所屬勢力 |
| `places` | 地點與區域 |
| `phases` | 時期分段 |
| `events` | 每一幕 |
| `sources` | 出處 |
| `intro`、`caveats` | 開場說明、資料限制 |
| `groups`、`traditions`、`power` | 分組、史料來源類型、勢力強弱（視故事需要） |

`map` 的選用設定：`frame` 是一定要留在畫面裡的範圍，`focusSpan` 控制鏡頭最近可以拉到多近，`over` 列出要蓋過的其他故事。

一幕的主要欄位：

| 欄位 | 意思 |
| --- | --- |
| `id`、`ph` | 代號、所屬時期 |
| `date` | `{y, y2, m, d, approx, note, label}`；西元前用負數，沒有 0 年 |
| `at` | 發生地點 |
| `side`、`who` | 相關勢力、人物 |
| `t`、`d` | 標題、內文 |
| `src` | 出處代號 |
| `r` | 路線：`p` 經過地點、`f` 勢力、`by` 帶領者 |
| `set` | 這一幕換手的區域：`{區域代號: '勢力代號'}` |
| `works` | 相關名著與引文 |
| `unc` | 有疑問或爭議的說明 |

地點另外有兩個常用設定：`world:false` 表示不在世界頁上色；`as:{勢力代號: [英文, 中文]}` 表示那個勢力占領時改用這個名字。

## 逐年條目

故事沒講到的年份，由 `data/annals-*.js` 補一句話和出處，顯示在世界頁。

- `items`：有年份可考的事。
- `none`：查過但沒有可考紀錄的年份和原因。
- 兩者都沒有、也沒有故事的年份，網站會顯示「尚未收錄」。

每個檔要在 `data/annals.js` 登記一行，寫明地區和起訖年。單檔不超過約 400 KB。

## 世界地圖怎麼上色

同一年可能有好幾份資料提到同一塊地。由下往上依序疊：

1. **現代國家**（`data/states.js`）：只補沒有故事的空處。
2. **故事開始以前的版圖**（`data/before.js`）。
3. **已結束的故事**：沿用最後版圖，最多 165 年，用淡色和虛線，只補前兩步沒畫到的地方。
4. **當年正在進行的故事**：同時有好幾個時，開始年份較晚的在上面；自己國家的故事又優先於別人順帶畫到的。

最後一步：約 1946 年起再改用真實國界：每個國家由占它最多的故事決定顏色。更早的是近似區塊，邊界只供參考。

黑暗模式會自動調亮太暗的勢力色。

## 新增或修改故事

1. 在 `build/` 對應的地區資料夾寫或改原稿。做法見 [build/README.md](../build/README.md)。
2. 產生 `data/<代號>.js`。需要新底圖或區域時，再產生 `geo/` 的檔案。
3. 新故事在 `index.html` 的 `ATLASES` 加一行，並依 `ATLAS_REGIONS` 填 `region` 和 `country`。
4. 重跑 `build/today/caps.js` 更新首都（要先準備它的工作資料夾，見 `build/today/README.md`）。
5. 到世界頁看故事開始前、進行中、結束後三個時間點的地圖。
6. 跑下面的檢查。
7. 跑 `node build/history_list.js`，並在[更新紀錄](changelog.md)加一段。

`reviewed:true` 只有在網站主人看過內容後才加。

## 檢查

在存放庫最外層執行，需要 Node.js；全站檢查另外需要 Playwright。

| 指令 | 檢查什麼 |
| --- | --- |
| `node build/validate.js data/<代號>.js <代號>` | 地點、人物、勢力代號有沒有寫錯 |
| `node build/validate_annals.js data/annals-<名稱>.js` | 逐年條目的格式 |
| `node build/sets.js <代號>` | 列出每次版圖換手，方便檢查原因有沒有交代 |
| `node build/check.js .` | 用瀏覽器打開每個故事和世界頁，有錯誤就列出來 |
| `node build/check.js https://micheallin.github.io/history-atlas/` | 對公開網站做同樣的檢查 |

## 發佈

網站有兩個地方：

- **Claude Artifact**：平常製作時更新的版本。
- **GitHub Pages**：<https://micheallin.github.io/history-atlas/>，由這個存放庫的 `main` 自動部署。

內容先更新到 Artifact，再把有變動的檔案同步到 `main`，部署後對公開網址跑一次 `build/check.js`。`README.md`、`build/`、`doc/` 只放在存放庫，不在 Artifact 裡。

網站主要資料都在自己的檔案裡，唯一的外部資源是 Google Fonts 字型；連不上時改用電腦內建字型。
