#!/data/data/com.termux/files/usr/bin/bash
set -e
CUR=$(node -e 'console.log(require("./version.json").version)')
MAJ=$(echo "$CUR" | cut -d. -f1)
MIN=$(echo "$CUR" | cut -d. -f2)
if [ "$MIN" -ge 10 ]; then
  NEXT="$((MAJ + 1)).0"
else
  NEXT="${MAJ}.$((MIN + 1))"
fi
node -e "
const fs = require('fs');
fs.writeFileSync('version.json', JSON.stringify({ version: '$NEXT' }, null, 2) + '\n');
const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8'));
pkg.version = '$NEXT';
fs.writeFileSync('package.json', JSON.stringify(pkg, null, 2) + '\n');
let sw = fs.readFileSync('sw.js', 'utf8');
sw = sw.replace(/const CACHE_NAME = \"[^\"]+\";/, 'const CACHE_NAME = \"codeon-pwa-v47-$NEXT\";');
fs.writeFileSync('sw.js', sw);
let html = fs.readFileSync('index.html', 'utf8');
html = html.replace(/version-badge\.js(\?v=[^\"']+)?/, 'version-badge.js?v=$NEXT');
fs.writeFileSync('index.html', html);
"
echo "✅ Updated version: v$CUR -> v$NEXT"
