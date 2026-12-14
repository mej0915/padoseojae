import { defineConfig } from 'vite';
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';
import { createHash } from 'node:crypto';

// 홈 화면 앱(PWA): 빌드가 끝나면 결과 폴더를 훑어 서비스 워커(sw.js)를 만든다.
// 화면에 꼭 필요한 파일만 미리 보관하고, 소리(ogg·m4a 둘 중 쓰는 것만)와 글꼴은 쓰면서 보관한다.
function serviceWorker() {
  let outDir, root;
  const skip = /(^|\/)(sw\.js|work\.html|og\.jpg|\.nojekyll|[^/]+\.md|[^/]+\.txt)$|^audio\//;
  const walk = (dir) => readdirSync(dir).flatMap((n) => { const p = join(dir, n); return statSync(p).isDirectory() ? walk(p) : [p]; });
  return {
    name: 'padoseojae-sw',
    apply: 'build',
    configResolved(c) { root = c.root; outDir = resolve(c.root, c.build.outDir); },
    closeBundle() {
      const files = walk(outDir).map((p) => relative(outDir, p).split('\\').join('/')).filter((f) => !skip.test(f)).sort();
      const hash = createHash('sha256');
      for (const f of files) hash.update(f).update(readFileSync(join(outDir, f)));
      const precache = ['./', ...files.map((f) => `./${f}`)];
      const sw = readFileSync(resolve(root, 'sw.template.js'), 'utf8')
        .replace('%%VERSION%%', hash.digest('hex').slice(0, 12))
        .replace('%%PRECACHE%%', JSON.stringify(precache, null, 2));
      writeFileSync(join(outDir, 'sw.js'), sw);
    },
  };
}

export default defineConfig({ base: './', plugins: [serviceWorker()], build: { target: 'es2019', chunkSizeWarningLimit: 800 } });
