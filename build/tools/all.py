import os,threading,http.server
from playwright.sync_api import sync_playwright
os.chdir('/root/w/t')
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
sv=http.server.ThreadingHTTPServer(('127.0.0.1',0),H);threading.Thread(target=sv.serve_forever,daemon=True).start()
import re
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    for w,h,tag in((1300,820,'d'),(390,844,'m')):
      for s in __import__("sys").argv[1:]:
        pg=b.new_page(viewport={'width':w,'height':h});pg.on('pageerror',lambda e:print('ERR',s,e))
        pg.goto(f'http://127.0.0.1:{sv.server_port}/index.html#{s}',wait_until='domcontentloaded');pg.wait_for_function('window.atlasDebug&&document.querySelector("#card").innerText.length>20')
        ids=pg.evaluate('window.atlasDebug.list()');bad=[]
        for e in ids:
            pg.evaluate('e=>window.atlasDebug.go(e)',e);pg.wait_for_timeout(25)
            t=pg.inner_text('#card')
            if len(t)<60 or 'undefined' in t: bad.append(e)
        print(tag,s,len(ids),'bad',bad,'overflow',pg.evaluate('document.documentElement.scrollWidth>innerWidth'));pg.close()
    b.close()
