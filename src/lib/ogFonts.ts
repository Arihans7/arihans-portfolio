import { readFile } from "node:fs/promises";
import { join } from "node:path";

// Geist (OFL-1.1) for generated images: next/og only bundles a regular weight.
export async function loadOgFonts() {
  const dir = join(process.cwd(), "src/app/_fonts");
  const [black, regular] = await Promise.all([
    readFile(join(dir, "Geist-Black.ttf")),
    readFile(join(dir, "Geist-Regular.ttf")),
  ]);
  return [
    { name: "Geist", data: black, weight: 900 as const, style: "normal" as const },
    { name: "Geist", data: regular, weight: 400 as const, style: "normal" as const },
  ];
}
