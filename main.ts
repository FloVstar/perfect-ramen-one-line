import { mkdirSync, writeFileSync } from "node:fs";

const recipe =
  "Simmer kombu, garlic and 1 tbsp soy in 1 L water 10 min, whisk in 1 tbsp miso and a pat of cold butter off-heat, pour over 100g ramen boiled 90 sec, a 6:30 egg, scallions and nori for a glossy broth.";

const outputDir = "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, recipe, "utf8");
