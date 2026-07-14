import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');

const distDir = path.join(root, 'dist');
const assetsDir = path.join(distDir, 'assets');
const imagesDir = path.join(distDir, 'images');
const publicDir = path.join(root, 'public');

// 1. Ensure dist/ exists
if (!fs.existsSync(distDir)) {
  fs.mkdirSync(distDir, { recursive: true });
}

// 2. Create dist/images/ and copy from public/
if (!fs.existsSync(imagesDir)) {
  fs.mkdirSync(imagesDir, { recursive: true });
}

const imageExtensions = ['.png', '.jpg', '.jpeg', '.gif', '.svg', '.webp', '.ico', '.avif'];
const publicFiles = fs.existsSync(publicDir) ? fs.readdirSync(publicDir) : [];
publicFiles.forEach((file) => {
  const ext = path.extname(file).toLowerCase();
  if (imageExtensions.includes(ext)) {
    fs.copyFileSync(path.join(publicDir, file), path.join(imagesDir, file));
    console.log(`  Copied image: ${file}`);
  }
});

// 3. Rename index.static.html to index.html if it exists (from build:static)
const staticHtmlPath = path.join(distDir, 'index.static.html');
const indexHtmlPath = path.join(distDir, 'index.html');

if (fs.existsSync(staticHtmlPath)) {
  fs.renameSync(staticHtmlPath, indexHtmlPath);
  console.log('  Renamed index.static.html to index.html');
}

// 4. Remove dist/server/ (not needed for static deployment)
const serverDir = path.join(distDir, 'server');
if (fs.existsSync(serverDir)) {
  fs.rmSync(serverDir, { recursive: true, force: true });
  console.log('  Removed: dist/server/');
}

// 6. Remove other nitro-generated files not needed
const extraFiles = ['_headers', 'nitro.json', 'package.json', 'package-lock.json'];
extraFiles.forEach((file) => {
  const filePath = path.join(distDir, file);
  if (fs.existsSync(filePath)) {
    fs.rmSync(filePath);
  }
});

console.log('\n✅ Post-build complete:');
console.log(`   dist/index.html  (generated)`);
console.log(`   dist/assets/     (${fs.existsSync(assetsDir) ? fs.readdirSync(assetsDir).length : 0} files)`);
console.log(`   dist/images/     (${fs.readdirSync(imagesDir).length} files)\n`);
