import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const catalog = JSON.parse(readFileSync(path.join(root, 'site/data/certifications.json'), 'utf8'));
const ids = new Set();
const pdfs = new Set();
let references = 0;

function checkCredit(item, label) {
  if (!item.credit?.name || !item.credit?.note || !/^https:\/\//.test(item.credit?.url || '')) {
    throw new Error(`Missing author/source credit: ${label}`);
  }
}

function checkPath(relativePath, directory = false) {
  if (typeof relativePath !== 'string' || !relativePath || relativePath.includes('\\') ||
      path.isAbsolute(relativePath) || relativePath.split('/').some(part => part === '..' || part === '.')) {
    throw new Error(`Invalid repository path: ${relativePath}`);
  }
  const absolutePath = path.resolve(root, relativePath);
  if (!absolutePath.startsWith(root) || !existsSync(absolutePath) ||
      (directory ? !statSync(absolutePath).isDirectory() : !statSync(absolutePath).isFile())) {
    throw new Error(`Missing ${directory ? 'directory' : 'file'}: ${relativePath}`);
  }
  references++;
}

for (const cert of catalog.certifications) {
  if (!cert.id || ids.has(cert.id)) throw new Error(`Missing or duplicate certification ID: ${cert.id}`);
  ids.add(cert.id);
  checkPath(cert.path, true);
  for (const item of [...(cert.domains || []), ...(cert.studyNotes || []), ...(cert.practiceTests || [])]) {
    checkCredit(item, item.file || item.name || item.title);
    if (item.file) checkPath(item.file);
  }
  for (const pdf of cert.pdfs || []) {
    checkCredit(pdf, pdf.relPath);
    checkPath(pdf.relPath);
    if (path.basename(pdf.relPath) !== pdf.filename || !pdf.relPath.endsWith('.pdf')) {
      throw new Error(`PDF filename does not match its path: ${pdf.relPath}`);
    }
    pdfs.add(pdf.relPath);
  }
}

console.log(`Validated ${ids.size} tracks, ${references} local references, and ${pdfs.size} PDFs.`);

if (!process.argv.includes('--check')) {
  // Verify the resolved output before recursively removing the previous build.
  const output = path.resolve(root, 'dist');
  if (path.dirname(output) !== path.resolve(root) || path.basename(output) !== 'dist') {
    throw new Error('Build output must be the repository dist directory');
  }
  rmSync(output, { recursive: true, force: true });
  cpSync(path.join(root, 'site'), output, { recursive: true });
  cpSync(path.join(root, 'ATTRIBUTION.md'), path.join(output, 'ATTRIBUTION.md'));
  cpSync(path.join(root, 'licenses'), path.join(output, 'licenses'), { recursive: true });
  for (const relativePath of pdfs) {
    const destination = path.join(output, relativePath);
    mkdirSync(path.dirname(destination), { recursive: true });
    cpSync(path.join(root, relativePath), destination);
  }
  console.log('Built showcase in dist/.');
}
