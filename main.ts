import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const story = `Tambal Bulan

Setiap malam Pak Darma menambal ban di pinggir jalan sepi, ditemani lampu minyak dan bau karet. Malam itu terdengar desis panjang dari langit. Bulan turun perlahan, kempis seperti ban bocor, lalu tergeletak di aspal depan lapaknya — sebesar roda truk, redup dan berdebu.

Pak Darma tidak kaget. Ia mencelupkan bulan ke ember air; gelembung-gelembung kecil naik dari satu titik. 'Kena paku bintang,' gumamnya. Sinta, anaknya, terbangun di dipan belakang lapak dan memegang lampu minyak, menerangi tangan Bapaknya yang mengampelas, mengelem, menempel tambalan, lalu memompa sambil berkeringat. Bulan mengembang lagi; cahayanya menyapu jalan, sawah, dan wajah Sinta.

'Kenapa gratis, Pak?' tanya Sinta.

'Kamu selalu bilang bulan itu temanmu. Teman tidak dibiarkan bocor.'

Bulan naik, berputar pelan, kembali ke langit. Sampai sekarang, tiap purnama, Sinta menunjuk bercak gelap di wajah bulan dan berkata pada siapa pun yang mau dengar: 'Itu tambalan Bapakku.'`;

const chars = [...story].length;
if (chars < 1) {
  throw new Error("story must be at least 1 character");
}
if (chars > 1000) {
  throw new Error(`story must be at most 1000 characters, got ${chars}`);
}
if (story.trim().length === 0) {
  throw new Error("story must not be only white space");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), story, "utf8");
console.log(`wrote entry.txt (${chars} characters)`);
