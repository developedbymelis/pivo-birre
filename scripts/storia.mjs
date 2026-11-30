// «Passate da qui»: elenco di tutte le birre diverse passate alla spina (per la TV).
// Aggiunge a storia.json ogni birra nuova di taps.json (per id YHOP). "Sold Out" e nomi vuoti non contano.
import fs from 'fs';
const read = (f, d) => { try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch { return d; } };
const taps = read('taps.json', null);
if (!taps) { console.log('storia: taps.json mancante'); process.exit(0); }
const st = read('storia.json', { list: [] });
const list = Array.isArray(st.list) ? st.list : [];
const seen = new Set(list.map(x => String(x.id)));
const today = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Rome' }).format(new Date());
let added = 0;
for (const k of Object.keys(taps).sort((a, b) => a - b)) {
  const b = taps[k] || {}, id = String(b.id ?? ''), name = String(b.name || '').replace(/^[\/\s]+/, '').trim();
  if (!id || !name || /sold\s*out/i.test(name) || seen.has(id)) continue;
  seen.add(id); added++;
  list.push({ id, name, brewery: b.brewery || '', style: b.style || '', abv: String(b.abv ?? ''), tap: k, first: today });
  console.log(`storia: ${list.length}ª birra → ${name}`);
}
if (added || !fs.existsSync('storia.json')) fs.writeFileSync('storia.json', JSON.stringify({ updated: new Date().toISOString(), list }, null, 1));
console.log(`storia: ${list.length} birre diverse`);
