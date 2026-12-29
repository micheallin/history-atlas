# 歷史互動網站

用地圖一幕一幕看歷史的互動網站，中英雙語。故事分成歐洲、中東兩河流域、亞洲、東南亞、南亞、非洲、美洲、大洋洲八區，另有可對照同一年各地大事的世界編年史。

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
| `build/` | 原稿，以及產生與檢查 `data/`、`geo/` 的腳本，開網站時用不到 |
| `doc/` | 專案文件 |

## 文件

- [更新紀錄與開發紀錄](doc/changelog.md)
- [採坑紀錄](doc/pitfalls.md)
- [歷史清單（按年份對照）](doc/history-list.md)
- [系統架構](doc/architecture.md)

## 新增故事

1. 在 `data/` 加一個故事檔，可以拿現有的檔案當範本。
2. 需要新的地圖範圍時，在 `geo/` 加海岸線檔與區域檔。
3. 在 `index.html` 的 `ATLASES` 加一行；亞洲、東南亞、非洲、美洲、大洋洲的故事還要填 `country`（可用的值見 `ATLAS_REGIONS`）。

## 關於 build/

各資料夾的用途與重跑前的注意事項見 [build/README.md](build/README.md)。
