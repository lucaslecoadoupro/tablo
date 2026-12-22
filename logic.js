// Tablo — fonctions pures (testées par tablo.test.mjs)

export const uid = () => crypto.randomUUID().slice(0, 13);

/** Fichier importé → liste de classes. Accepte la sauvegarde ClassPro complète ou une liste de classes. */
export function parseClasses(json) {
  let list = json?.entries?.['sc-classes'] ?? json?.['sc-classes'] ?? json;
  if (typeof list === 'string') list = JSON.parse(list);
  if (!Array.isArray(list)) throw new Error('Aucune classe trouvée dans ce fichier.');
  const out = list
    .filter((c) => c && c.name && Array.isArray(c.eleves))
    .map((c) => ({
      id: String(c.id ?? c.name),
      name: String(c.name),
      eleves: c.eleves.filter((e) => e?.nom).map((e) => ({ id: String(e.id ?? e.nom), nom: String(e.nom).trim() })),
    }));
  if (!out.length) throw new Error('Aucune classe trouvée dans ce fichier.');
  return out;
}

/** Ajoute ou met à jour les classes (même nom = même classe) sans toucher aux autres ni aux rappels. */
export function mergeClasses(old, incoming) {
  const res = old.map((c) => ({ ...c }));
  for (const c of incoming) {
    const same = res.find((x) => x.name.toLowerCase() === c.name.toLowerCase());
    if (!same) { res.push(res.some((x) => x.id === c.id) ? { ...c, id: uid() } : c); continue; }
    const ids = new Map(same.eleves.map((e) => [e.nom, e.id]));
    same.eleves = c.eleves.map((e) => ({ ...e, id: ids.get(e.nom) ?? e.id }));
  }
  return res;
}

/** Liste saisie à la main (un nom par ligne) ; un élève déjà connu garde son identifiant. */
export function parseNames(text, old = []) {
  const left = [...old];
  return text.split('\n').map((n) => n.trim()).filter(Boolean).map((nom) => {
    const i = left.findIndex((e) => e.nom === nom);
    return i < 0 ? { id: uid(), nom } : left.splice(i, 1)[0];
  });
}

/** Tirage : parmi ceux qui ne sont pas encore passés, ou tout le monde si `remise`. */
export function draw(eleves, passes, remise, rnd = Math.random) {
  const pool = remise ? eleves : eleves.filter((e) => !passes.includes(e.id));
  return pool.length ? pool[Math.floor(rnd() * pool.length)] : null;
}

/** Groupes équilibrés d'au plus `size` élèves (7 par 4 → 4, 3) ; un de plus s'il le faut pour ne laisser personne seul (5 par 2 → 3, 2). */
export function makeGroups(names, size, rnd = Math.random) {
  const s = [...names];
  for (let i = s.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [s[i], s[j]] = [s[j], s[i]]; }
  let n = Math.max(1, Math.ceil(s.length / size));
  if (n > 1 && s.length < 2 * n) n = Math.floor(s.length / size);
  const out = Array.from({ length: n }, () => []);
  s.forEach((n, i) => out[i % out.length].push(n));
  return out;
}

export function fmtTime(ms) {
  const s = Math.max(0, Math.ceil(ms / 1000)), p = (n) => String(n).padStart(2, '0');
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60);
  return (h ? h + ':' : '') + p(m) + ':' + p(s % 60);
}

/** Tableau relu depuis un fichier : ne garde que des outils connus, avec une position valide. */
export function cleanBoard(b, types) {
  const n = (v, min, max, def) => (Number.isFinite(+v) ? Math.min(max, Math.max(min, +v)) : def);
  return {
    id: uid(), name: String(b?.name || 'Tableau'), bg: b?.bg && typeof b.bg === 'object' ? b.bg : { k: 'ciel' },
    widgets: (Array.isArray(b?.widgets) ? b.widgets : []).filter((w) => Object.hasOwn(types, w?.type)).map((w) => ({
      id: uid(), type: w.type, x: n(w.x, -1800, 1900, 100), y: n(w.y, -1000, 1060, 100), w: n(w.w, 120, 1920, 500), h: n(w.h, 60, 1080, 300), z: n(w.z, 0, 1e6, 1),
      d: { ...structuredClone(types[w.type].d), ...(w.d && typeof w.d === 'object' ? w.d : {}) },
    })),
  };
}
