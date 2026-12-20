import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import autoprefixer from 'autoprefixer';
import postcss from 'postcss';
import tailwindcss from 'tailwindcss';
import { build } from 'vite';
import tailwindConfig from '../tailwind.config.js';

const root = fileURLToPath(new URL('../', import.meta.url));
const ui = new URL('../packages/ui/', import.meta.url);
const manifest = JSON.parse(await readFile(new URL('package.json', ui), 'utf8'));
const externals = [...Object.keys(manifest.peerDependencies), ...Object.keys(manifest.dependencies)];

await build({
  root,
  configFile: false,
  publicDir: false,
  oxc: { jsx: { runtime: 'automatic' } },
  build: {
    outDir: fileURLToPath(new URL('dist/', ui)),
    emptyOutDir: true,
    lib: {
      entry: fileURLToPath(new URL('index.js', ui)),
      formats: ['es'],
      fileName: () => 'index.js',
    },
    rolldownOptions: {
      external: (id) => externals.some((name) => id === name || id.startsWith(name + '/')),
    },
  },
});

const stylesheet = new URL('../src/library/styles.css', import.meta.url);
let sharedStyles = await readFile(stylesheet, 'utf8');
// Inline the library's local CSS imports before Tailwind emits its rules. The packed
// package intentionally ships only dist/index.js and dist/styles.css.
for (const statement of sharedStyles.matchAll(/@import\s+['"]([^'"]+)['"];?/g)) {
  if (!statement[1].startsWith('./')) throw new Error('Unexpected library stylesheet import: ' + statement[1]);
  const contents = await readFile(new URL(statement[1], stylesheet), 'utf8');
  sharedStyles = sharedStyles.replace(statement[0], contents);
}
const styles = await postcss([
  tailwindcss({
    ...tailwindConfig,
    corePlugins: { preflight: false },
    content: [root.replaceAll('\\', '/') + 'src/library/**/*.{js,jsx}', '!' + root.replaceAll('\\', '/') + 'src/library/{docs,__tests__}/**/*'],
  }),
  autoprefixer,
]).process('@tailwind base;\n@tailwind components;\n@tailwind utilities;\n' + sharedStyles, { from: undefined });
await writeFile(new URL('dist/styles.css', ui), styles.css);
