// Guarantees exactly ONE "Request a Quote" control on the site (brief §4B).
// Counts interactive elements labelled "Request a Quote" and links to #/quote across src/.
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '../src');
const files: string[] = [];
const walk = (d: string) => fs.readdirSync(d, { withFileTypes: true }).forEach((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : /\.tsx$/.test(e.name) && files.push(path.join(d, e.name))));
walk(root);

let ctas = 0, quoteLinks = 0;
const where: string[] = [];
for (const f of files) {
  const src = fs.readFileSync(f, 'utf8');
  // Button/link text exactly "Request a Quote" (prose mentions in <strong> are allowed)
  const m = src.match(/<span[^>]*>\s*Request a Quote\s*<\/span>|>\s*Request a Quote\s*</g) || [];
  const strongMentions = (src.match(/<strong[^>]*>\s*Request a Quote\s*<\/strong>/g) || []).length;
  const n = m.length - strongMentions;
  const links = (src.match(/href=["']#\/quote["']/g) || []).length;
  if (n > 0 || links > 0) where.push(`${path.relative(root, f)} (labels: ${n}, links: ${links})`);
  ctas += n; quoteLinks += links;
}
if (ctas !== 1 || quoteLinks !== 1) {
  console.error(`✖ check-quote: expected exactly 1 "Request a Quote" control and 1 link to #/quote, found ${ctas} label(s) and ${quoteLinks} link(s):\n  ${where.join('\n  ')}`);
  process.exit(1);
}
console.log(`✔ check-quote: exactly one Request a Quote control (${where[0]})`);
