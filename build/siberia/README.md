俄羅斯東進（id siberia）
1. python3 geo_siberia.py <ne geojson 目錄> geo/siberia.js geo/regions-siberia.js（Natural Earth：ne_50m_land、ne_50m_rivers_lake_centerlines、ne_50m_lakes、ne_10m_admin_1_states_provinces，來源 nvkelso/natural-earth-vector）
2. python3 siberia.py data/siberia.js；node ../validate.js data/siberia.js siberia
3. 首都：build/today/caps.js（規則結尾 @siberia）
經度超過 180 往右延伸（阿拉斯加 190–220），js/ground.js 與 js/world.js 會在對照頁自動減 360。
