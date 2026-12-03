/**
 * A basic wording check against the NMC advertising notice of 06 Oct 2026. Runs before `npm run build`.
 * It catches common phrases only. It is not a legal review.
 */
import fs from "node:fs";
import path from "node:path";

const dir = path.join(process.cwd(), "src/content");
const banned = [
  [/\bbest\b/i, "superiority claim"],
  [/\bno\.?\s?1\b|number one|\btop[- ](doctor|clinic|hospital|specialist)/i, "ranking claim"],
  [/100\s?%/, "absolute claim"],
  [/success rate|success stor/i, "success rate or story"],
  [/painless|miracle|exclusive cure|guaranteed/i, "guarantee or exaggeration"],
  [/state[- ]of[- ]the[- ]art|world[- ]class|highest quality/i, "unverifiable claim"],
  [/\bfirst (dedicated|ever|and only|fetal)/i, "unverified 'first' claim"],
  [/testimonial|google review|patient review/i, "testimonial or review"],
  [/discount|limited[- ]time|free (consultation|check|scan)|cashback/i, "inducement"],
  [/सर्वोत्तम|सर्वोत्कृष्ट|क्रमांक एक|वेदनारहित|खात्रीशीर|मोफत|सवलत|यशाचे प्रमाण/, "restricted Marathi claim"],
  [/ಅತ್ಯುತ್ತಮ|ಶ್ರೇಷ್ಠ|ನಂಬರ್ ಒನ್|ನಂ\. ?೧|ನೋವಿಲ್ಲದ|ನೋವುರಹಿತ|ಖಾತರಿ|ಗ್ಯಾರಂಟಿ|ಉಚಿತ|ರಿಯಾಯಿತಿ|ಯಶಸ್ಸಿನ ಪ್ರಮಾಣ|ಯಶಸ್ವಿ ಪ್ರಮಾಣ/, "restricted Kannada claim"],
];

const errors = [];
for (const file of fs.readdirSync(dir).filter((f) => f.endsWith(".ts"))) {
  fs.readFileSync(path.join(dir, file), "utf8").split("\n").forEach((line, i) => {
    if (/^\s*(\/\/|\/?\*)/.test(line)) return;
    for (const [pattern, reason] of banned) {
      const match = line.match(pattern);
      if (match) errors.push(`src/content/${file}:${i + 1}  "${match[0]}" (${reason})`);
    }
  });
}

const read = (f) => fs.readFileSync(path.join(dir, f), "utf8");
const missing = [];
if (/registrationNo: ""/.test(read("doctors.ts"))) missing.push("Doctor registration number(s), required by the NMC notice: src/content/doctors.ts");
if (/pcpndtRegNo: ""/.test(read("site.ts"))) missing.push("PC-PNDT registration number: src/content/site.ts");
if (/by: "", date: ""/.test(read("site.ts"))) missing.push("Medical review name and date: src/content/site.ts");
if (missing.length) console.warn(`\n⚠ Complete before going live:\n- ${missing.join("\n- ")}\n`);

if (errors.length) {
  console.error(`✖ Wording to remove or verify:\n- ${errors.join("\n- ")}`);
  process.exit(1);
}
console.log("✔ No restricted phrases found.");
