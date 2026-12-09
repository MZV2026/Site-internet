# Test du câblage graphique dans Chrome sans connexion (Blockly simulé) : python3 vaublocks/tests/test-cablage.py vaublocks/index.html
import sys, pathlib
from playwright.sync_api import sync_playwright

page_path = pathlib.Path(sys.argv[1]).resolve()
STUB = """
window.Blockly={Msg:{},setLocale(){},Themes:{Zelos:{}},Theme:{defineTheme:()=>({})},
defineBlocksWithJsonArray(){},
inject(){window.__blocks=[];return {getTopBlocks:()=>[],getAllBlocks:()=>window.__blocks,addChangeListener(){},clear(){}};}};
"""
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
    pg = b.new_page(viewport={"width": 1280, "height": 900})
    errors = []
    pg.on("pageerror", lambda e: errors.append(str(e)))
    def route(r):
        if "blockly.min.js" in r.request.url:
            r.fulfill(body=STUB, content_type="text/javascript")
        elif "unpkg.com" in r.request.url:
            r.fulfill(body="", content_type="text/javascript")
        else:
            r.continue_()
    pg.route("**/*", route)
    pg.goto(page_path.as_uri())
    res = {}
    res["dessin"] = pg.locator("#wiring svg").count()
    res["code initial D4"] = "pinMode(4, OUTPUT)" in pg.locator("#code").inner_text()
    # DEL -> D7
    pg.click('[data-mod="led"]'); pg.click('[data-conn="D7"]')
    res["DEL sur D7 -> liste"] = pg.eval_on_selector("#ledPort", "e=>e.value")
    res["DEL sur D7 -> code"] = "pinMode(7, OUTPUT)" in pg.locator("#code").inner_text()
    # mauvais type
    pg.click('[data-mod="led"]'); pg.click('[data-conn="A2"]')
    res["DEL sur A2 refusée"] = pg.locator("#wiringMsg").inner_text()
    pg.click('[data-mod="led"]')  # désélection
    # I2C refusé
    pg.click('[data-mod="light"]'); pg.click('[data-conn="I2C1"]')
    res["luminosité sur I2C refusée"] = pg.locator("#wiringMsg").inner_text()
    pg.click('[data-conn="A3"]')
    res["luminosité sur A3 -> liste"] = pg.eval_on_selector("#lightPort", "e=>e.value")
    # liste -> schéma
    pg.select_option("#ledPort", "D2")
    res["liste D2 -> schéma"] = pg.locator('[data-mod="led"]').get_attribute("aria-label")
    # débrancher + bloc utilisé
    pg.evaluate("window.__blocks=[{type:'vb_led_on',setFieldValue(){}}]")
    pg.click('[data-unplug="led"]')
    res["débranché -> avertissement"] = "n'est branché sur aucun connecteur" in pg.locator("#code").inner_text()
    pg.click('[data-mod="light"]')
    pg.screenshot(path="cablage-test.png", clip={"x": 0, "y": 380, "width": 900, "height": 330})
    # règle : aucun câble ne doit en croiser un autre, pour toutes les combinaisons
    croisements = []
    for a_port in ["A0", "A1", "A2", "A3"]:
        for d_port in ["D2", "D3", "D4", "D5", "D6", "D7", "D8"]:
            pg.select_option("#lightPort", a_port); pg.select_option("#ledPort", d_port)
            n = pg.get_attribute("#wiring svg", "data-crossings")
            if n != "0": croisements.append(a_port + "+" + d_port)
    res["combinaisons avec croisement (sur 28)"] = croisements
    pg.select_option("#lightPort", "A3"); pg.select_option("#ledPort", "D2")
    pg.screenshot(path="cablage-test.png", clip={"x": 0, "y": 380, "width": 900, "height": 560})
    res["erreurs JS"] = errors
    for k, v in res.items():
        print(k, ":", v)
    b.close()
