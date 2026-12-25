/** Actualiza contactos e URL nos ficheiros públicos, sem dependências. */
import { readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const readJson = async path => JSON.parse((await readFile(path, 'utf8')).replace(/^\uFEFF/, ''));
const config = await readJson(join(root, 'site.config.json'));
if (!/^https:\/\/[^\s]+\/$/.test(config.url) || !/^\+\d{8,15}$/.test(config.phone) || !/^\d{8,15}$/.test(config.whatsapp) || !/^[+\d ]+$/.test(config.phoneDisplay)) throw new Error('URL ou contactos inválidos.');
const statePath = join(root, 'scripts/site-state.json');
const previous = await readJson(statePath);
for (const file of ['index.html', 'privacidade.html', '404.html', 'robots.txt', 'sitemap.xml', 'assets/js/main.js']) {
 const path = join(root, file);
 let content = await readFile(path, 'utf8');
 content = content.replaceAll(previous.url, config.url)
  .replace(/https:\/\/wa\.me\/\d+/g, 'https://wa.me/' + config.whatsapp)
  .replace(/tel:\+\d+/g, 'tel:' + config.phone)
  .replaceAll(previous.phoneDisplay.replaceAll(' ', '&nbsp;'), config.phoneDisplay.replaceAll(' ', '&nbsp;'))
  .replaceAll(previous.phoneDisplay, config.phoneDisplay)
  .replace(/"telephone":"\+\d+"/g, '"telephone":' + JSON.stringify(config.phone));
 await writeFile(path, content);
}
await writeFile(statePath, JSON.stringify({ url: config.url, phoneDisplay: config.phoneDisplay }, null, 2) + '\n');
console.log('Contactos e URL sincronizados. Novos canais requerem acrescentar os elementos HTML correspondentes e rever a política de privacidade.');
