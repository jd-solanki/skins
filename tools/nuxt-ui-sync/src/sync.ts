import { execFileSync } from "node:child_process";
import { app } from "./app.ts";
import { syncDocs } from "./docs.ts";
import { syncTemplates } from "./templates.ts";

await Promise.all([syncDocs(), syncTemplates()]);

const written = [
  "app/docs/navigation.ts",
  "app/pages/docs",
  "app/pages/blocks",
  "app/templates/blocks.ts",
];
// Twice: the first run moves some tags, and the formatter then wants their content laid out anew.
for (let run = 0; run < 2; run++) {
  execFileSync("vp", ["fmt", ...written], { cwd: app, stdio: "inherit" });
}
