"""shot.py story out ev1 ev2 ... : screenshots of scenes; prints console errors. Uses local copy with the story registered."""
import sys,threading,http.server,functools,os
from playwright.sync_api import sync_playwright
story,out,*evs=sys.argv[1:]
os.chdir(os.path.expanduser('~/w/t'))
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
sv=http.server.ThreadingHTTPServer(('127.0.0.1',0),H);threading.Thread(target=sv.serve_forever,daemon=True).start()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=b.new_page(viewport={'width':1300,'height':820});pg.on('console',lambda m:m.type in('error','warning') and print('CONSOLE',m.text[:200]));pg.on('pageerror',lambda e:print('ERR',e))
    pg.goto(f'http://127.0.0.1:{sv.server_port}/index.html#{story}',wait_until='domcontentloaded');pg.wait_for_function('window.atlasDebug&&document.querySelector("#card").innerText.length>20')
    for e in evs:
        pg.evaluate('e=>window.atlasDebug.go(e)',e);pg.wait_for_timeout(900);pg.screenshot(path=f'{out}-{e}.jpg',type='jpeg',quality=70)
    b.close()
