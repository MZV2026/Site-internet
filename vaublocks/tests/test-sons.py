# Test des sons du mode Scène (Blockly simulé) : python3 vaublocks/tests/test-sons.py vaublocks/index.html
# nécessite tests/test-scene.py pour le Blockly simulé
import sys, pathlib
from playwright.sync_api import sync_playwright
STUB=open(pathlib.Path(__file__).with_name('test-scene.py')).read().split('STUB = """')[1].split('"""')[0]
pp=pathlib.Path(sys.argv[1]).resolve()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox","--autoplay-policy=no-user-gesture-required"]);pg=b.new_page(viewport={"width":1400,"height":1200});err=[]
    pg.on("pageerror",lambda e:err.append(str(e)))
    pg.route("**/*",lambda r:r.fulfill(body=STUB,content_type="text/javascript") if "blockly.min.js" in r.request.url else (r.fulfill(body="") if any(h in r.request.url for h in ["unpkg","googleapis","gstatic"]) else r.continue_()))
    pg.goto(pp.as_uri());pg.check('input[name="montageMode"][value="scene"]')
    print("catégories :",[c["name"] for c in pg.evaluate("window.__toolbox")["contents"]])
    print("sons de Vauby :",pg.evaluate("VBScene._test.project().sprites[0].sounds.map(s=>s.name)"))
    # ouvrir la bibliothèque et ajouter « Pièce » et « Explosion »
    pg.click('[data-tab="sounds"]');pg.click('[data-lib="sound"]');pg.locator('#spritesPanel').screenshot(path='/tmp/t0/lib-sons.png')
    pg.click('[data-add-snd="piece"]');pg.click('[data-lib="sound"]');pg.click('[data-add-snd="explosion"]');pg.click('[data-lib="sound"]');pg.click('[data-add-snd="piano"]')
    for k in ["sprites","backdrops","sounds"]:
        pg.click('[data-tab="%s"]'%k);pg.locator('#spritesPanel').screenshot(path='/tmp/t0/onglet-%s.png'%k)
    pg.click('[data-lib="sound"]');pg.locator('#spritesPanel').screenshot(path='/tmp/t0/lib-sons.png');pg.click('[data-close]')
    print("après ajout :",pg.evaluate("VBScene._test.project().sprites[0].sounds.map(s=>s.name)"))
    pg.evaluate("()=>{window.__t=performance.now();}")
    # programme : jouer « Pièce » jusqu'au bout puis avancer
    prog=[{"type":"sc_flag","id":"f","next":{"block":{"type":"sc_play_wait","id":"p","fields":{"SOUND":"Pièce"},"next":{"block":{"type":"sc_move","id":"m","inputs":{"STEPS":{"shadow":{"type":"math_number","fields":{"NUM":50}}}}}}}}}]
    pg.evaluate("p=>{window.__live={blocks:{blocks:p}};VBScene._test.dirty();VBScene._test.project().sprites[0].x=0;}",prog)
    pg.click('#scFlag');pg.wait_for_timeout(150);x1=pg.evaluate("Math.round(VBScene._test.project().sprites[0].x)")
    pg.wait_for_timeout(2200);x2=pg.evaluate("Math.round(VBScene._test.project().sprites[0].x)")
    print("jouer jusqu'au bout : x pendant le son =",x1,", x après =",x2)
    print("erreurs :",err);b.close()
