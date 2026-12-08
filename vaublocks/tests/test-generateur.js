// Vérification sans carte du générateur VAUBLOCKS : node vaublocks/tests/test-generateur.js vaublocks/index.html
const fs = require('fs');
const src = fs.readFileSync(process.argv[2], 'utf8');
const gen = src.slice(src.indexOf('// --- générateur'), src.indexOf('// --- fin générateur ---'));

function B(type, opt = {}) {
  const b = { type, fields: opt.f || {}, inputs: opt.i || {}, next: opt.next || null };
  b.getFieldValue = n => b.fields[n];
  b.getInput = n => (n in b.inputs ? {} : null);
  b.getInputTargetBlock = n => b.inputs[n] || null;
  b.getNextBlock = () => b.next;
  return b;
}
const seq = (...bs) => { for (let i = 0; i < bs.length - 1; i++) bs[i].next = bs[i + 1]; return bs[0]; };
const dom = { lightPort: { value: 'A0' }, ledPort: { value: 'D4' }, code: {}, status: {} };
let tops = [];
const env = new Function('$', 'ws', 'stmt', 'syncLabels', gen + '; return generate;');
const generate = env(id => dom[id], { getTopBlocks: () => tops, getAllBlocks: () => [] }, (b, n) => b && b.getInputTargetBlock(n), () => {});

const light = () => B('vb_light_read');
const num = v => B('math_number', { f: { NUM: v } });
const cmp = (op, a, z) => B('logic_compare', { f: { OP: op }, i: { A: a, B: z } });
const on = () => B('vb_led_on'), off = () => B('vb_led_off'), wait = ms => B('vb_delay', { f: { MS: ms } });
const loop = body => B('vb_loop', { i: { DO: body } });
const setup = body => B('vb_setup', { i: { DO: body } });

const cases = [
  ['1. Clignotement', [loop(seq(on(), wait(500), off(), wait(500)))],
   ['digitalWrite(4, HIGH);', 'delay(500);', 'digitalWrite(4, LOW);'], ['ATTENTION']],
  ['2. Seuil avec sinon', [loop(B('controls_if', { i: { IF0: cmp('LT', light(), num(500)), DO0: on(), ELSE: off() } }))],
   ['  if (analogRead(A0) < 500) {\n    digitalWrite(4, HIGH);\n  } else {\n    digitalWrite(4, LOW);\n  }'], ['ATTENTION']],
  ['3. Sinon si', [loop(B('controls_if', { i: { IF0: cmp('LT', light(), num(300)), DO0: on(), IF1: cmp('GT', light(), num(700)), DO1: off() } }))],
   ['} else if (analogRead(A0) > 700) {'], ['ATTENTION']],
  ['4. Booléen vrai', [loop(B('controls_if', { i: { IF0: B('logic_boolean', { f: { BOOL: 'TRUE' } }), DO0: on() } }))],
   ['if (true) {'], ['ATTENTION']],
  ['5. Si imbriqué', [loop(B('controls_if', { i: { IF0: cmp('GT', light(), num(100)), DO0: B('controls_if', { i: { IF0: cmp('LT', light(), num(900)), DO0: on() } }) } }))],
   ['  if (analogRead(A0) > 100) {\n    if (analogRead(A0) < 900) {\n      digitalWrite(4, HIGH);\n    }\n  }'], ['ATTENTION']],
  ['6. Démarrage + boucle', [setup(on()), loop(wait(100))],
   ['void setup() {\n  pinMode(4, OUTPUT);\n  digitalWrite(4, HIGH);\n}', 'delay(100);'], ['ATTENTION']],
  ['7. Condition vide signalée', [loop(B('controls_if', { i: { IF0: null, DO0: on() } }))],
   ['if (false) {', 'ATTENTION : Un bloc « si » n\'a pas de condition'], []],
  ['8. Bloc hors programme signalé', [loop(on()), off()],
   ['ATTENTION : Un bloc est posé en dehors du programme'], []],
  ['9. Case vide dans une comparaison', [loop(B('controls_if', { i: { IF0: cmp('LT', light(), null), DO0: on() } }))],
   ['if (analogRead(A0) < 0) {', 'ATTENTION : Une comparaison est incomplète'], []],
];
let ok = 0;
for (const [name, t, must, mustNot] of cases) {
  tops = t;
  const code = generate(false);
  const miss = must.filter(m => !code.includes(m)), bad = mustNot.filter(m => code.includes(m));
  const pass = !miss.length && !bad.length;
  if (pass) ok++;
  console.log((pass ? 'OK   ' : 'ÉCHEC') + ' ' + name + (pass ? '' : '\n' + code + '\nmanque: ' + JSON.stringify(miss) + ' interdit: ' + JSON.stringify(bad)));
}
console.log(ok + '/' + cases.length + ' cas conformes');
