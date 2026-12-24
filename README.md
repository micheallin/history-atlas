# 歷史地緣互動地圖

用地圖一幕一幕看歷史的互動網站，中英雙語。故事分成歐洲、中東兩河流域、亞洲、東南亞、美洲五區，另有可對照同一年各地大事的世界編年史。

## 怎麼開

純靜態網站，不需要安裝或編譯：

- 在自己電腦上：用瀏覽器打開 `index.html`。
- 放上網：把 `index.html`、`data/`、`geo/`、`js/` 放到任何靜態網站主機，例如 GitHub Pages。

字型從 Google Fonts 載入；沒有網路時會改用電腦內建字型，其他功能不受影響。

## 檔案

| 位置 | 內容 |
| --- | --- |
| `index.html` | 共用畫面與故事清單（`ATLASES`） |
| `js/world.js` | 世界編年史頁面 |
| `data/*.js` | 每個故事一個檔：事件、人物、勢力、路線、出處 |
| `data/annals*.js` | 世界編年史頁的逐年條目，格式寫在 `data/annals.js` 檔頭 |
| `geo/*.js` | 海岸線、河流、湖泊 |
| `geo/regions-*.js` | 各故事的區域多邊形 |
| `build/` | 產生與檢查 `data/`、`geo/` 的腳本，開網站時用不到 |

## 新增故事

1. 在 `data/` 加一個故事檔，可以拿現有的檔案當範本。
2. 需要新的地圖範圍時，在 `geo/` 加海岸線檔與區域檔。
3. 在 `index.html` 的 `ATLASES` 加一行；亞洲故事還要填 `country`（china、japan、korea、taiwan）。

## 關於 build/

這些腳本是製作過程留下的，路徑寫的是當時的工作環境（例如 `/tmp/w`、`/root/w`），要重跑得先改路徑，並自行下載 Natural Earth 的 10m GeoJSON 地圖資料。
