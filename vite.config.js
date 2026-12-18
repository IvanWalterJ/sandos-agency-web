import fs from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import zlib from 'node:zlib';
import { defineConfig } from 'vite';

const __dirname = dirname(fileURLToPath(import.meta.url));

const PREVIEW_FONT_ROUTES = {
  '/Agrandir-GrandHeavy.otf': {
    zip: 'Agrandir-Font-Family.zip',
    entry: 'Agrandir - Free For Personal Use/Agrandir-GrandHeavy.otf',
  },
  '/AeonikTRIAL-Regular.otf': {
    zip: 'aeonik-trial.zip',
    entry: 'New Aeonik Trials/AeonikTRIAL-Regular.otf',
  },
  '/AeonikTRIAL-Bold.otf': {
    zip: 'aeonik-trial.zip',
    entry: 'New Aeonik Trials/AeonikTRIAL-Bold.otf',
  },
};

function hasPreviewArchives() {
  return (
    fs.existsSync(resolve(__dirname, 'Agrandir-Font-Family.zip')) &&
    fs.existsSync(resolve(__dirname, 'aeonik-trial.zip'))
  );
}

function readZipEntry(zipPath, targetName) {
  const buf = fs.readFileSync(zipPath);
  let eocdOffset = -1;
  for (let i = buf.length - 22; i >= Math.max(0, buf.length - 65557); i -= 1) {
    if (buf.readUInt32LE(i) === 0x06054b50) {
      eocdOffset = i;
      break;
    }
  }
  if (eocdOffset === -1) {
    throw new Error(`EOCD not found in ${zipPath}`);
  }
  const cdOffset = buf.readUInt32LE(eocdOffset + 16);
  const totalEntries = buf.readUInt16LE(eocdOffset + 10);

  let offset = cdOffset;
  for (let i = 0; i < totalEntries; i += 1) {
    if (buf.readUInt32LE(offset) !== 0x02014b50) {
      throw new Error(`Invalid ZIP central directory in ${zipPath}`);
    }
    const method = buf.readUInt16LE(offset + 10);
    const compressedSize = buf.readUInt32LE(offset + 20);
    const nameLen = buf.readUInt16LE(offset + 28);
    const extraLen = buf.readUInt16LE(offset + 30);
    const commentLen = buf.readUInt16LE(offset + 32);
    const localHeaderOffset = buf.readUInt32LE(offset + 42);
    const name = buf.subarray(offset + 46, offset + 46 + nameLen).toString('utf8');

    if (name === targetName) {
      if (buf.readUInt32LE(localHeaderOffset) !== 0x04034b50) {
        throw new Error(`Invalid local header for ${name} in ${zipPath}`);
      }
      const lNameLen = buf.readUInt16LE(localHeaderOffset + 26);
      const lExtraLen = buf.readUInt16LE(localHeaderOffset + 28);
      const dataStart = localHeaderOffset + 30 + lNameLen + lExtraLen;
      const compressed = buf.subarray(dataStart, dataStart + compressedSize);
      if (method === 0) return compressed;
      if (method === 8) return zlib.inflateRawSync(compressed);
      throw new Error(`Unsupported ZIP method ${method} for ${name}`);
    }

    offset += 46 + nameLen + extraLen + commentLen;
  }
  throw new Error(`Entry ${targetName} not found in ${zipPath}`);
}

function brandFontPreviewPlugin() {
  const fontCache = new Map();

  return {
    name: 'sandos-brand-font-preview',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use('/__brand-fonts', (req, res, next) => {
        const cleanPath = (req.url || '').split('?')[0];
        const spec = PREVIEW_FONT_ROUTES[cleanPath];
        if (!spec) {
          next();
          return;
        }
        try {
          let bytes = fontCache.get(cleanPath);
          if (!bytes) {
            const zipPath = resolve(__dirname, spec.zip);
            if (!fs.existsSync(zipPath)) {
              res.statusCode = 404;
              res.end('Preview font archive not found');
              return;
            }
            bytes = readZipEntry(zipPath, spec.entry);
            fontCache.set(cleanPath, bytes);
          }
          res.statusCode = 200;
          res.setHeader('Content-Type', 'font/otf');
          res.setHeader('Content-Length', String(bytes.length));
          res.setHeader('Cache-Control', 'no-store');
          res.end(bytes);
        } catch (error) {
          next(error);
        }
      });
    },
    transformIndexHtml(html, ctx) {
      if (!hasPreviewArchives()) return html;
      if (
        ctx?.path?.includes('nueva') ||
        ctx?.path?.includes('clasica') ||
        ctx?.path?.includes('institucional')
      ) return html;
      return html.replace(
        '</head>',
        '    <link rel="stylesheet" href="/src/brand-preview.css" />\n  </head>',
      );
    },
  };
}

export default defineConfig(({ command }) => {
  const enableBrandPreview = command === 'serve' && hasPreviewArchives();

  return {
    define: {
      __BRAND_FONT_PREVIEW__: JSON.stringify(enableBrandPreview),
    },
    plugins: [brandFontPreviewPlugin()],
    build: {
      rollupOptions: {
        input: {
          main: resolve(__dirname, 'index.html'),
          clasica: resolve(__dirname, 'clasica.html'),
          nueva: resolve(__dirname, 'nueva.html'),
          institucionalClasica: resolve(__dirname, 'institucional-clasica.html'),
          institucionalNueva: resolve(__dirname, 'institucional-nueva.html'),
        },
      },
    },
  };
});
