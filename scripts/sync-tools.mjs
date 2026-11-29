#!/usr/bin/env node
// Копирует лендинг Mom's Tool Toys (~/projects/moms-tool-toys/docs) в tools/ этого сайта и подгоняет его под CV:
// только en/ru, английский по умолчанию (как на главной), ссылка «← CV» в шапке, canonical.
// Запуск: node scripts/sync-tools.mjs [путь к docs]. Каждая правка обязана сработать — иначе ошибка,
// значит лендинг поменялся и скрипт надо поправить.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const src = process.argv[2] || path.join(os.homedir(), 'projects/moms-tool-toys/docs');
const dst = path.join(path.dirname(new URL(import.meta.url).pathname), '..', 'tools');

let html = fs.readFileSync(path.join(src, 'index.html'), 'utf8');
const patch = (what, from, to) => {
  if (!(typeof from === 'string' ? html.includes(from) : from.test(html))) throw new Error(`не нашлось: ${what}`);
  html = html.replace(from, to);
};

patch('LANGS', /const LANGS = \{[^}]*\};/, "const LANGS = {en: 'English', ru: 'Русский'};");
patch('язык по умолчанию', "(navigator.languages || [navigator.language]).map(pick).find(Boolean) || 'ru'", "'en'");
patch('canonical', '<link rel="icon"', '<link rel="canonical" href="https://kitarasenka.github.io/cv/tools/">\n<link rel="icon"');
patch('стиль шапки', '.topbar{display:flex;justify-content:flex-end;', '.topbar{display:flex;justify-content:space-between;align-items:center;gap:12px;');
patch('ссылка на CV', '<div class="topbar"><select', '<div class="topbar"><a class="cv-back" id="cvBack" href="../">← CV</a><select');
patch('скрипт ссылки', '</body>', `<style>.cv-back{color:var(--ink2);text-decoration:none;font-size:14px}.cv-back:hover{color:var(--accent)}</style>
<script>
(() => {
  const a = document.getElementById('cvBack');
  a.textContent = LANG === 'ru' ? '← Кирилл Тарасенко · CV' : '← Kiryl Tarasenka · CV';
  if (LANG === 'ru') a.href = '../?lang=ru';
})();
</script>
</body>`);

fs.rmSync(dst, { recursive: true, force: true });
fs.mkdirSync(dst, { recursive: true });
fs.writeFileSync(path.join(dst, 'index.html'), html);
for (const dir of ['img', 'i18n']) {
  fs.mkdirSync(path.join(dst, dir));
  for (const f of fs.readdirSync(path.join(src, dir))) {
    if (dir === 'i18n' && !['en.js'].includes(f)) continue;
    if (f.startsWith('.')) continue;
    fs.copyFileSync(path.join(src, dir, f), path.join(dst, dir, f));
  }
}
console.log(`tools/ ← ${src}`);
