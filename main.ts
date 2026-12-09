// Scene-Locked: The Milo Animation Formula — make.fun entry by xxstealz
// Writes the formula text to /output/entry.txt (no network, no input).

const ENTRY =
  "MILO LOCK (paste verbatim into every scene): Milo, small ginger tabby, round face, big green eyes, cream belly, red scarf, Pixar 3D, same proportions always. TEMPLATE: [LOCK] + scene + camera + light + sound. S1 RAINY STREET: Milo under a shop awning, rain streaks, neon on wet cobblestones. S2 LANTERN SHOP: Milo finds a paper lantern, warm amber glow, on a wooden shelf. S3 THE WALK: Milo carries the lantern through rain, amber pooling on stone. S4 THE GLOW: lantern raised high, rain turns gold, Milo smiles. CAMERA: 35mm, eye-level, slow push-in, 24fps, 5s shots. LIGHT: cool blue rain vs warm amber lantern, same ratio every scene. SOUND (every scene): rain loop -18 LUFS, lantern hum 220Hz, music-box theme D major 80bpm, no dialogue. WORKFLOW: seed 7 fixed; stills first, approve; Kling 2.1 image-to-video motion 5 CFG 7; upscale + teal-amber grade; mix stems to the lock. Reject any shot where scarf, eyes or glow drift; no extra limbs, no text.";

// Gate (RULES.txt): UTF-8 text, 1-1000 characters, not only whitespace.
function validate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 1000) {
    throw new Error(`entry must be 1-1000 characters, got ${chars}`);
  }
  if (!text.trim()) throw new Error("entry must not be only whitespace");
}

// Script dir resolved without relying on process.cwd() alone.
const scriptDir =
  import.meta.dirname ?? process.env.MAKEFUN_BOT_DIR ?? process.cwd();

const outDir = process.env.OUTPUT_DIR ?? "/output";
const { mkdirSync, writeFileSync, readFileSync } = await import("node:fs");
const { join } = await import("node:path");

validate(ENTRY);
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

// Self-check: read back and confirm the file holds exactly the entry.
const back = readFileSync(outPath, "utf8");
if (back !== ENTRY) throw new Error("round-trip mismatch");
console.log(`wrote ${[...ENTRY].length} characters to ${outPath} (from ${scriptDir})`);
