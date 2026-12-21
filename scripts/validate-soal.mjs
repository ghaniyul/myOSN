// Validasi bank soal myOSN: node scripts/validate-soal.mjs src/data/soal/04a.json [...]
// Aturan: 50 soal (20 OSK, 20 OSP, 10 OSN), minimal 4 tipe kompleks dan 4 tipe sebab.
import fs from "node:fs";
import path from "node:path";

const root = path.dirname(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1")));
const kur = JSON.parse(fs.readFileSync(path.join(root, "src/data/kurikulum.json"), "utf8"));
const ids = new Set(kur.course.map((c) => c.id));
const TARGET = { OSK: 20, OSP: 20, OSN: 10 };
const TOTAL = 50;
const MIN_TIPE = { kompleks: 4, sebab: 4 };
const TERLARANG = [/[\u2013\u2014]/, /semua (jawaban|pilihan)/i, /\b(pilihan|jawaban|opsi) (a|b|c|d)\b/i,
  /\b[ABCD] (dan|atau) [ABCD]\b/, /di atas (benar|salah)/i, /tidak ada (yang benar|jawaban)/i, /\$|\\\(|\\frac|\*\*/];
let gagal = 0;
const files = process.argv.slice(2);
if (!files.length) { console.error("pakai: node scripts/validate-soal.mjs <file.json>..."); process.exit(2); }
for (const f of files) {
  const err = [];
  let d;
  try { d = JSON.parse(fs.readFileSync(f, "utf8")); } catch (e) { console.log(`GAGAL ${f}: JSON tidak valid (${e.message})`); gagal++; continue; }
  const nama = path.basename(f, ".json");
  if (d.id !== nama) err.push(`id "${d.id}" tidak sama dengan nama file`);
  if (!ids.has(d.id)) err.push(`id ${d.id} tidak ada di kurikulum.json`);
  if (!Array.isArray(d.soal) || d.soal.length !== TOTAL) err.push(`harus ${TOTAL} soal, ada ${d.soal?.length}`);
  const hitungLevel = { OSK: 0, OSP: 0, OSN: 0 };
  const hitungTipe = { pg: 0, kompleks: 0, sebab: 0 };
  const teksSet = new Set();
  (d.soal || []).forEach((q, i) => {
    const t = `no ${i + 1}`;
    if (q.id !== `${d.id}-${String(i + 1).padStart(2, "0")}`) err.push(`${t}: id harus ${d.id}-${String(i + 1).padStart(2, "0")}`);
    if (!(q.level in TARGET)) err.push(`${t}: level harus OSK, OSP, atau OSN`); else hitungLevel[q.level]++;
    const tipe = q.tipe ?? "pg";
    if (!(tipe in hitungTipe)) err.push(`${t}: tipe harus pg, kompleks, atau sebab`); else hitungTipe[tipe]++;
    if (typeof q.teks !== "string" || q.teks.trim().length < 15) err.push(`${t}: teks terlalu pendek`);
    if (teksSet.has(q.teks)) err.push(`${t}: teks kembar`); teksSet.add(q.teks);
    if (tipe === "kompleks") {
      if (q.opsi) err.push(`${t}: tipe kompleks tidak memakai opsi (opsi baku ada di aplikasi)`);
      if (!Array.isArray(q.pernyataan) || q.pernyataan.length !== 4 || q.pernyataan.some((x) => typeof x !== "string" || x.trim().length < 8)) err.push(`${t}: kompleks perlu 4 pernyataan`);
      else if (q.pernyataan.some((x) => /^\(?[1-4][).]/.test(x.trim()))) err.push(`${t}: pernyataan jangan diawali nomor`);
    } else if (tipe === "sebab") {
      if (q.opsi) err.push(`${t}: tipe sebab tidak memakai opsi (opsi baku ada di aplikasi)`);
      if (typeof q.alasan !== "string" || q.alasan.trim().length < 10) err.push(`${t}: sebab perlu alasan`);
      if (/\bsebab\b/i.test(q.teks.slice(-12))) err.push(`${t}: jangan tulis kata SEBAB di teks, aplikasi menampilkannya`);
    } else if (!Array.isArray(q.opsi) || q.opsi.length !== 4) err.push(`${t}: opsi harus 4`);
    else {
      if (new Set(q.opsi.map((o) => String(o).trim().toLowerCase())).size !== 4) err.push(`${t}: opsi kembar`);
      q.opsi.forEach((o, j) => {
        if (typeof o !== "string" || !o.trim()) err.push(`${t}: opsi ${j} kosong`);
        if (/^[A-Da-d][.)]\s/.test(o)) err.push(`${t}: opsi ${j} jangan diawali huruf`);
      });
    }
    const maks = tipe === "pg" ? 3 : 4;
    if (!Number.isInteger(q.kunci) || q.kunci < 0 || q.kunci > maks) err.push(`${t}: kunci harus indeks 0-${maks}`);
    if (typeof q.pembahasan !== "string" || q.pembahasan.trim().length < 30) err.push(`${t}: pembahasan terlalu pendek`);
    if (q.gambar) {
      if (typeof q.gambar.file !== "string" || typeof q.gambar.alt !== "string" || !q.gambar.alt.trim()) err.push(`${t}: gambar perlu file dan alt`);
      else if (!fs.existsSync(path.join(root, "public/soal/gambar", q.gambar.file))) err.push(`${t}: file gambar ${q.gambar.file} tidak ada`);
    }
    const semua = [q.teks, ...(q.opsi || []), ...(q.pernyataan || []), q.alasan || "", q.pembahasan, q.gambar?.alt || ""].join("\n");
    for (const r of TERLARANG) if (r.test(semua)) err.push(`${t}: memuat pola terlarang ${r}`);
  });
  for (const [lv, n] of Object.entries(TARGET)) if (hitungLevel[lv] !== n) err.push(`level ${lv} harus ${n} soal, ada ${hitungLevel[lv]}`);
  for (const [tp, n] of Object.entries(MIN_TIPE)) if (hitungTipe[tp] < n) err.push(`tipe ${tp} minimal ${n} soal, ada ${hitungTipe[tp]}`);
  if (err.length) { gagal++; console.log(`GAGAL ${f}`); err.forEach((e) => console.log("   - " + e)); }
  else console.log(`OK    ${f}`);
}
process.exit(gagal ? 1 : 0);
