Oceania stories (2026-12-28). One .js per story: voyagers, pacific, ausold, ausmod, nzstory. Helpers in oc.js, lib.js, ocreg.js (shared Pacific regions).
Paths are fixed: put this folder at /home/user/oc, a clone of the site at /tmp/w/site, Natural Earth 10m geojson in /tmp/w/ne, article texts (api.py) in /tmp/w/wiki.
Build: bash mk.sh voyagers|pacific oceania .02 ; ausold|ausmod australia .02 ; nzstory newzealand .01  (writes data/ and geo/regions-, validates)
geo_oc.py makes the three base maps. chkstory.py compares numbers and dates with the articles. shot.js / ws2.js take screenshots.
site.py is the change once made to index.html and js/world.js (already live; do not run again). fix1.py likewise.
Capitals: rules are at the top of ../today/caps.txt.
