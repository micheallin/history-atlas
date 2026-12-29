Oceania year-by-year entries. Edit <aus|nz|islands>1.txt, then:
exp.py (expands "=" to "YYYY in Australia/New Zealand") -> api.py titles.txt (downloads missing articles, obeys Retry-After)
-> chk4.py <g>2.txt (writes <g>.ok, lists year/date/wording mismatches; "!" before a day keeps a date checked by hand)
-> gen.py (writes pub/annals-oceania-<g>.js) -> build/validate_annals.js -> ann2.js (world page).
Paths are fixed to /home/user/oa and /tmp/w/wiki.
