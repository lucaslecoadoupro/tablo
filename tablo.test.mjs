// node tablo.test.mjs
import assert from 'node:assert/strict';
import { parseClasses, mergeClasses, parseNames, draw, makeGroups, fmtTime, cleanBoard } from './logic.js';

const cp = { version: '1', entries: { 'sc-classes': JSON.stringify([{ id: 'a', name: '3A', eleves: [{ id: '1', nom: 'DUPONT Léa' }, { id: '2', nom: 'MARTIN Yanis' }] }]) } };
const cl = parseClasses(cp);
assert.deepEqual(cl[0].eleves.map((e) => e.nom), ['DUPONT Léa', 'MARTIN Yanis']);
assert.throws(() => parseClasses({ rien: 1 }));
assert.throws(() => parseClasses([]));

// Réimporter garde les identifiants (donc les rappels) et les autres classes
const m = mergeClasses([...cl, { id: 'b', name: '4A', eleves: [] }], [{ id: 'zz', name: '3a', eleves: [{ id: '9', nom: 'DUPONT Léa' }, { id: '8', nom: 'NEUF Zoé' }] }]);
assert.equal(m.length, 2);
assert.deepEqual(m[0].eleves.map((e) => e.id), ['1', '8']);

const n = parseNames('MARTIN Yanis\n\n Homonyme A \nHomonyme A', cl[0].eleves);
assert.equal(n[0].id, '2');
assert.notEqual(n[1].id, n[2].id);

// Sans remise : chacun passe exactement une fois, puis plus personne
const passes = [];
for (let e; (e = draw(cl[0].eleves, passes, false));) passes.push(e.id);
assert.deepEqual([...passes].sort(), ['1', '2']);
assert.ok(draw(cl[0].eleves, passes, true));

for (const [k, size, want] of [[7, 4, '4,3'], [13, 4, '4,3,3,3'], [5, 2, '3,2'], [3, 2, '3'], [5, 4, '3,2'], [24, 6, '6,6,6,6'], [1, 4, '1']]) {
  const g = makeGroups([...Array(k).keys()], size);
  assert.equal(new Set(g.flat()).size, k);
  assert.equal(g.map((x) => x.length).join(), want);
}
assert.equal(fmtTime(61000), '01:01');
assert.equal(fmtTime(3600000), '1:00:00');
assert.equal(fmtTime(-5), '00:00');

const b = cleanBoard({ widgets: [{ type: 'x' }, { type: 'constructor' }, { type: 'a', x: 'oups', w: 9e9 }] }, { a: { d: { q: 1 } } });
assert.equal(b.widgets.length, 1);
assert.deepEqual([b.widgets[0].x, b.widgets[0].w, b.widgets[0].d.q], [100, 1920, 1]);
console.log('OK');
