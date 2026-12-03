/**
 * Translation guard. Runs before `npm run dev` and `npm run build`.
 *
 * Every text in src/ is written as { en: "...", mr: "...", kn: "..." } (English, Marathi, Kannada).
 * This script fails when
 *   1. a language is missing or empty,
 *   2. Marathi text has no Devanagari characters, or Kannada text has no Kannada characters,
 *   3. {placeholders} differ between the languages,
 *   4. English was changed but the Marathi or Kannada was left as before.
 *
 * Approved state is kept in translations.lock.json (commit it to git).
 * If an English edit truly needs no change in the other languages (e.g. a typo), run: npm run i18n:accept
 */
import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
import ts from "typescript";

const root = process.cwd();
const lockFile = path.join(root, "translations.lock.json");
const accept = process.argv.includes("--accept");

const walk = (dir) =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const full = path.join(dir, e.name);
    return e.isDirectory() ? walk(full) : /\.tsx?$/.test(e.name) ? [full] : [];
  });

const hash = (s) => createHash("sha1").update(s).digest("hex").slice(0, 12);
const literal = (node) =>
  node && (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) ? node.text : null;
const propName = (p) => (p.name && (ts.isIdentifier(p.name) || ts.isStringLiteral(p.name)) ? p.name.text : null);
const props = (obj) =>
  new Map(obj.properties.filter(ts.isPropertyAssignment).map((p) => [propName(p), p.initializer]));

const errors = [];
const current = {};

for (const file of walk(path.join(root, "src"))) {
  const rel = path.relative(root, file).split(path.sep).join("/");
  const source = ts.createSourceFile(file, fs.readFileSync(file, "utf8"), ts.ScriptTarget.Latest, true);

  const visit = (node, trail) => {
    if (ts.isVariableDeclaration(node) && ts.isIdentifier(node.name)) {
      trail = [...trail, node.name.text];
    } else if (ts.isPropertyAssignment(node)) {
      trail = [...trail, propName(node) ?? "?"];
    } else if (ts.isArrayLiteralExpression(node)) {
      node.elements.forEach((el, i) => {
        // Prefer a stable id/slug over the position, so reordering does not confuse the check.
        let key = String(i);
        if (ts.isObjectLiteralExpression(el)) {
          const m = props(el);
          key = literal(m.get("slug")) ?? literal(m.get("id")) ?? key;
        }
        visit(el, [...trail, key]);
      });
      return;
    }

    if (ts.isObjectLiteralExpression(node)) {
      const m = props(node);
      if (m.has("en") || m.has("mr") || m.has("kn")) {
        const en = literal(m.get("en"));
        const mr = literal(m.get("mr"));
        const kn = literal(m.get("kn"));
        const line = source.getLineAndCharacterOfPosition(node.getStart()).line + 1;
        const where = `${rel}:${line}  (${trail.join(".")})`;
        const bothEmpty = en === "" && mr === "" && kn === ""; // optional field not filled in yet
        // Pairs assembled in code from other (already checked) pairs have no literal text.
        const computed = [m.get("en"), m.get("mr"), m.get("kn")].every((n) => n && ts.isTemplateExpression(n));
        const absent = [["en", "English (en)"], ["mr", "Marathi (mr)"], ["kn", "Kannada (kn)"]].filter(([k]) => !m.has(k)).map(([, name]) => name);
        if (absent.length) errors.push(`${where}\n    Missing ${absent.join(" and ")}.`);
        else if (computed) {
          // nothing to compare
        } else if (en === null || mr === null || kn === null) errors.push(`${where}\n    en, mr and kn must be plain quoted strings.`);
        else if (!bothEmpty) {
          const holes = (s) => (s.match(/\{\w+\}/g) ?? []).sort().join();
          if (!en.trim() || !mr.trim() || !kn.trim()) errors.push(`${where}\n    One language is empty.`);
          else if (!/[ऀ-ॿ]/.test(mr)) errors.push(`${where}\n    Marathi text is not in Devanagari: "${mr}"`);
          else if (!/[\u0C80-\u0CFF]/.test(kn)) errors.push(`${where}\n    Kannada text is not in Kannada script: "${kn}"`);
          else if (holes(en) !== holes(mr) || holes(en) !== holes(kn)) errors.push(`${where}\n    {placeholders} do not match.`);
          current[`${rel}#${trail.join(".")}`] = { en: hash(en), mr: hash(mr), kn: hash(kn), line, text: en };
        }
      }
    }
    ts.forEachChild(node, (child) => visit(child, trail));
  };
  visit(source, []);
}

const locked = fs.existsSync(lockFile) ? JSON.parse(fs.readFileSync(lockFile, "utf8")) : {};
if (!accept) {
  for (const [key, now] of Object.entries(current)) {
    const old = locked[key];
    if (!old || old.en === now.en) continue;
    const stale = [];
    if (old.mr === now.mr) stale.push("Marathi");
    if (old.kn !== undefined && old.kn === now.kn) stale.push("Kannada"); // old locks written before Kannada have no kn hash
    if (stale.length) {
      errors.push(`${key.split("#")[0]}:${now.line}  (${key.split("#")[1]})\n    English changed to "${now.text}" but ${stale.join(" and ")} ${stale.length > 1 ? "were" : "was"} not updated.`);
    }
  }
}

if (errors.length) {
  console.error(`\n✖ Translation check failed (${errors.length}):\n\n- ${errors.join("\n- ")}\n`);
  console.error("Update the Marathi and Kannada text. If no change is needed, run: npm run i18n:accept\n");
  process.exit(1);
}

const next = Object.fromEntries(
  Object.keys(current).sort().map((k) => [k, { en: current[k].en, mr: current[k].mr, kn: current[k].kn }]),
);
const output = JSON.stringify(next, null, 1) + "\n";
if (!fs.existsSync(lockFile) || fs.readFileSync(lockFile, "utf8") !== output) fs.writeFileSync(lockFile, output);
console.log(`✔ Translations OK: ${Object.keys(current).length} English/Marathi/Kannada sets.`);
