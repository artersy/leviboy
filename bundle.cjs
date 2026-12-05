const fs = require('fs');
const path = require('path');

// Default folders and files to ignore
const DEFAULT_IGNORES = [
  'node_modules',
  '.git',
  'dist',
  'build',
  '.env',
  '.DS_Store',
  'package-lock.json',
  'yarn.lock',
  'pnpm-lock.yaml',
  'assets',
];

// Default file extensions to ignore (leading dot optional; matched case-insensitively)
const DEFAULT_IGNORE_EXTENSIONS = [
  '.log',
  '.map',
  '.md',
];

function normalizeExtensions(extensions = []) {
  return extensions
    .map(ext => ext.trim().toLowerCase())
    .filter(Boolean)
    .map(ext => (ext.startsWith('.') ? ext : `.${ext}`));
}

function shouldIgnorePath(relativePath, ignores) {
  const parts = relativePath.split(path.sep);
  return parts.some(part => ignores.includes(part));
}

function shouldIgnoreExtension(filePath, normalizedExtensions) {
  if (normalizedExtensions.length === 0) return false;
  const ext = path.extname(filePath).toLowerCase();
  return normalizedExtensions.includes(ext);
}

// --- PACK (Compress) ---
function pack(
  dir,
  outputFile,
  ignores = DEFAULT_IGNORES,
  ignoreExtensions = DEFAULT_IGNORE_EXTENSIONS
) {
  let output = '';
  const resolvedOutputFile = path.resolve(outputFile);
  const normalizedExts = normalizeExtensions(ignoreExtensions);

  function walk(currentDir) {
    const entries = fs.readdirSync(currentDir, { withFileTypes: true });
    for (const entry of entries) {
      const fullPath = path.join(currentDir, entry.name);
      const relativePath = path.relative(dir, fullPath);

      if (shouldIgnorePath(relativePath, ignores)) continue;

      if (entry.isDirectory()) {
        walk(fullPath);
      } else if (entry.isFile()) {
        // Skip the bundle file itself if it's inside the source directory
        if (path.resolve(fullPath) === resolvedOutputFile) continue;

        // Skip files with ignored extensions
        if (shouldIgnoreExtension(entry.name, normalizedExts)) continue;

        try {
          const content = fs.readFileSync(fullPath, 'utf8');
          // Normalize path separators to forward slashes for cross-platform consistency
          const normalizedPath = relativePath.split(path.sep).join('/');
          output += `==== ${normalizedPath} START ====\n\n${content}\n\n==== ${normalizedPath} END ====\n\n`;
        } catch (err) {
          console.warn(`Skipping binary or unreadable file: ${relativePath}`);
        }
      }
    }
  }

  console.log(`Packing directory: ${dir} ...`);
  walk(dir);
  fs.writeFileSync(outputFile, output, 'utf8');
  console.log(`Successfully packed project into: ${outputFile}`);
}

// --- UNPACK (Decompress) ---
function unpack(inputFile, targetDir) {
  if (!fs.existsSync(inputFile)) {
    console.error(`Error: Input file "${inputFile}" not found.`);
    return;
  }

  console.log(`Unpacking file: ${inputFile} into ${targetDir} ...`);
  const content = fs.readFileSync(inputFile, 'utf8');

  // Regex to match the custom block format
  const regex = /==== (.+?) START ====\r?\n([\s\S]*?)\r?\n==== \1 END ====/g;

  let match;
  let count = 0;
  while ((match = regex.exec(content)) !== null) {
    const filePath = match[1];
    const fileContent = match[2];
    const absolutePath = path.join(targetDir, filePath);

    // Create target directories if they don't exist
    fs.mkdirSync(path.dirname(absolutePath), { recursive: true });
    fs.writeFileSync(absolutePath, fileContent, 'utf8');
    console.log(`Extracted: ${filePath}`);
    count++;
  }

  console.log(`Successfully extracted ${count} files.`);
}

// --- CLI Argument Parsing ---
function parsePackArgs(rawArgs) {
  let sourceDir = '.';
  let outputFile = 'project-bundle.txt';
  let extraExtensions = [];
  const positional = [];

  for (let i = 0; i < rawArgs.length; i++) {
    const arg = rawArgs[i];
    if (arg === '--ignore-ext' || arg === '-e') {
      const next = rawArgs[i + 1];
      if (next && !next.startsWith('-')) {
        extraExtensions.push(...next.split(','));
        i++;
      }
    } else if (arg.startsWith('--ignore-ext=')) {
      const value = arg.slice('--ignore-ext='.length);
      extraExtensions.push(...value.split(','));
    } else if (arg.startsWith('-e=')) {
      const value = arg.slice('-e='.length);
      extraExtensions.push(...value.split(','));
    } else if (!arg.startsWith('-')) {
      positional.push(arg);
    }
  }

  if (positional[0]) sourceDir = positional[0];
  if (positional[1]) outputFile = positional[1];

  return {
    sourceDir,
    outputFile,
    ignoreExtensions: [...DEFAULT_IGNORE_EXTENSIONS, ...extraExtensions],
  };
}

// --- CLI Handler ---
const args = process.argv.slice(2);
const command = args[0];

if (command === 'pack') {
  const { sourceDir, outputFile, ignoreExtensions } = parsePackArgs(args.slice(1));
  pack(sourceDir, outputFile, DEFAULT_IGNORES, ignoreExtensions);
} else if (command === 'unpack') {
  const inputFile = args[1] || 'project-bundle.txt';
  const targetDir = args[2] || '.';
  unpack(inputFile, targetDir);
} else {
  console.log('Usage:');
  console.log('  node bundle.cjs pack [source_dir] [output_file] [--ignore-ext .ext1,.ext2]');
  console.log('  node bundle.cjs unpack [input_file] [target_dir]');
}