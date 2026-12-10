# Test du câblage graphique dans Chrome sans connexion (Blockly simulé) : python3 vaublocks/tests/test-cablage.py vaublocks/index.html
import sys, pathlib, random, json
from playwright.sync_api import sync_playwright

page_path = pathlib.Path(sys.argv[1]).resolve()
STUB = """
window.Blockly={Msg:{},Blocks:{},setLocale(){},Themes:{Zelos:{}},Theme:{defineTheme:()=>({})},
FieldDropdown:class{constructor(o){this.o=o}},
defineBlocksWithJsonArray(){},
inject(){window.__blocks=[];return {getTopBlocks:()=>[],getAllBlocks:()=>window.__blocks,addChangeListener(){},clear(){},updateToolbox(t){window.__toolbox=t;}};}};
"""
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
    pg = b.new_page(viewport={"width": 1280, "height": 1100})
    errors = []
    pg.on("pageerror", lambda e: errors.append(str(e)))
    def route(r):
        if "blockly.min.js" in r.request.url: r.fulfill(body=STUB, content_type="text/javascript")
        elif "unpkg.com" in r.request.url: r.fulfill(body="", content_type="text/javascript")
        else: r.continue_()
    pg.route("**/*", route)
    pg.goto(page_path.as_uri())
    res = {}
    code = lambda: pg.locator("#code").inner_text()
    res["montage initial (2 modules)"] = pg.locator("[data-mod]").count()
    res["code initial DEL sur D4"] = "pinMode(4, OUTPUT)" in code()
    pg.click('[data-mod="m2"]'); pg.click('[data-conn="D7"]')
    res["DEL sur D7 -> liste"] = pg.eval_on_selector("#port_m2", "e=>e.value")
    pg.click('[data-mod="m2"]'); pg.click('[data-conn="A2"]')
    res["DEL sur A2 refusée"] = pg.locator("#wiringMsg").inner_text()
    pg.click('[data-mod="m2"]')
    pg.click('[data-mod="m1"]'); pg.click('[data-conn="I2C1"]')
    res["luminosité sur I2C refusée"] = "réservé aux modules I²C" in pg.locator("#wiringMsg").inner_text()
    pg.click('[data-conn="A3"]')
    res["luminosité sur A3 -> liste"] = pg.eval_on_selector("#port_m1", "e=>e.value")
    # mode libre : ajout de capteurs
    for t in ["button", "temp", "pir", "ultra"]:
        pg.click('[data-add="%s"]' % t)
    res["7e module refusé (6 max)"] = pg.locator('[data-add="led"]').is_disabled()
    res["modules après ajout"] = pg.locator("[data-mod]").count()
    tb = pg.evaluate("JSON.stringify(window.__toolbox)")
    res["blocs bleus proposés"] = sorted(set(x for x in ["vb_light_read","vb_temp_read","vb_button_pressed","vb_pir_detect","vb_ultra_cm","vb_led_on","vb_pot_read"] if x in tb))
    # règle : pas de croisement, sur des montages tirés au hasard
    random.seed(1); bad = []; ultra_top = 0
    A = ["A0","A1","A2","A3"]; D = ["D2","D3","D4","D5","D6","D7","D8"]
    for essai in range(40):
        a = random.sample(A, 2); d = random.sample(D, 4)
        ports = {"m1": a[0], "m4": a[1], "m3": d[0], "m5": d[1], "m6": d[2], "m2": d[3]}
        pg.evaluate("p=>{VB_TEST.insts().forEach(i=>i.port=p[i.uid]||null);VB_TEST.refreshAll();}", ports)
        if pg.get_attribute("#wiring svg", "data-crossings") != "0": bad.append(ports)
        if pg.evaluate("()=>{const r=document.querySelector('[data-mod=\"m6\"]').getBoundingClientRect(),s=document.querySelector('#wiring svg path').getBoundingClientRect();return r.bottom<s.top+5;}"): ultra_top += 1
    res["montages à 6 modules avec croisement (sur 40)"] = len(bad)
    res["télémètre placé au-dessus du shield (sur 40)"] = ultra_top
    pg.evaluate("p=>{VB_TEST.insts().forEach(i=>i.port=p[i.uid]||null);VB_TEST.refreshAll();}", {"m1":"A0","m4":"A2","m3":"D2","m5":"D4","m6":"D7","m2":"D6"})
    pg.locator("#wiring svg").screenshot(path="cablage-test.png")
    # retirer un module
    pg.click('[data-remove="m6"]')
    res["après retrait (5)"] = pg.locator("[data-mod]").count()
    pg.click('[data-add="led"]')
    res["deux DEL numérotées"] = pg.evaluate("VB_TEST.insts().filter(i=>i.type==='led').map(i=>i.label)")
    # mode maquette imposée
    pg.check('input[name="montageMode"][value="maquette"]')
    pg.select_option("#maquetteSel", "abribus")
    res["abribus : modules"] = pg.evaluate("VB_TEST.insts().map(i=>i.label)")
    res["abribus : message"] = pg.locator("#wiringMsg").inner_text()
    res["abribus : bouton Retirer absent"] = pg.locator("[data-remove]").count() == 0
    res["abribus : catalogue masqué"] = pg.locator("[data-add]").count() == 0
    res["erreurs JS"] = errors
    for k, v in res.items(): print(k, ":", v)
    b.close()
