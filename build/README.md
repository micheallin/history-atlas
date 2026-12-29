# build/：製作網站的原稿與腳本

開網站時用不到這個資料夾。整體架構見 [doc/architecture.md](../doc/architecture.md)。

## 隨時可以用

在存放庫最外層執行：

| 腳本 | 用途 |
| --- | --- |
| `check.js` | 用瀏覽器檢查全站，需要 Playwright |
| `history_list.js` | 產生 `doc/history-list.md` |
| `validate.js` | 檢查單一故事的代號 |
| `validate_annals.js` | 檢查逐年條目檔 |
| `sets.js` | 列出故事的版圖換手 |
| `before.js` | 產生 `data/before.js` 的下半部 |

## 各地區的原稿

| 資料夾 | 內容 |
| --- | --- |
| `src/` | 中國等早期故事的精簡原稿，由 `build.js` 轉成 `data/` |
| `three-kingdoms/`、`sengoku/`、`odyssey/`、`meiji/`、`koxinga/`、`korea/` | 三國、日本戰國、奧德賽、明治維新、明鄭、韓國 |
| `annals/` | 亞洲逐年條目 |
| `europe/`、`crusades/`、`siberia/` | 歐洲、十字軍東征、俄羅斯東進 |
| `mideast/`、`persia/` | 中東、波斯帝國 |
| `seasia/`、`southasia/`、`africa/`、`oceania/` | 東南亞、南亞、非洲、大洋洲 |
| `americas/`、`annals-americas/` | 美洲故事、美洲逐年條目 |
| `today/` | 現代國界與首都 |
| `tools/`、`verify/` | 下載維基文庫與維基百科、核對文字 |

地區資料夾裡的 `annals/` 或 `ann/` 是那一區逐年條目的草稿。

## 放在外層的共用腳本

- 產生資料：`build.js`、`mk.sh`、`edit_events.py`、`setseeds.py`、`jslit.py`
- 地圖與區域：`geo.py`、`geo2.py`、`geo_jp.py`、`geo_pac.py`、`world_geo.js`、`regions.py`、`persia_regions.py`
- 核對引文與出處：`q.py`、`quotes.py`、`ctx.py`、`title.py`、`wsidx.py`、`books.json`
- 截圖：`shot.py`、`sheet.py`

## 重跑以前要知道

- 許多腳本寫死當時的工作路徑（`/tmp/w`、`/root/w`、`/home/...`），要先改成自己的路徑。
- 地圖腳本需要 Python 的 `shapely`，以及自行下載的 Natural Earth GeoJSON。
- 名稱像 `fix*.py` 的是套用過的一次性修正，不要再跑。
- 新腳本請用相對路徑，並放進對應的地區資料夾。
