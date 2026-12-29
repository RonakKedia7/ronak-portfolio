import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

/**
 * Stops effects that depend on whatever is behind them. Switching one on makes
 * the browser put the whole screen together in another way, which can show as a
 * blink. Run by `npm run lint`, so also on GitHub.
 */
const banned = /mix-blend-|backdrop-(filter|blur|brightness|contrast|saturate)|mixBlendMode|backdropFilter/;

const problems = readdirSync("src", { recursive: true })
  .filter((file) => /\.(css|tsx?)$/.test(file))
  .flatMap((file) => {
    const path = join("src", file);
    // Comments may name the effects; line breaks stay, so the line numbers are right.
    const code = readFileSync(path, "utf8").replace(/\/\*[\s\S]*?\*\//g, (note) => note.replace(/[^\n]/g, ""));
    return code.split("\n").flatMap((line, i) => (banned.test(line) ? [`${path}:${i + 1}  ${line.trim()}`] : []));
  });

if (problems.length > 0) {
  console.error(`These effects can make the whole screen blink:\n${problems.join("\n")}`);
  process.exit(1);
}
