import { createCipheriv, createDecipheriv, hkdfSync, randomBytes } from 'node:crypto';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = fileURLToPath(new URL('private/', import.meta.url));
const magic = Buffer.from('RCE1');
const files = ['stations.json', 'manifest.json', 'roll.bin'];
function derive(hex, salt) {
  if (!/^[0-9a-f]{64}$/i.test(hex)) throw Error('Expected a valid ROLL_KEY');
  return hkdfSync('sha256', Buffer.from(hex, 'hex'), salt, 'RollCheck index bundle v1', 32);
}

export function seal(parts, hex) {
  const salt = randomBytes(32), iv = randomBytes(12);
  const sizes = Buffer.alloc(8);
  sizes.writeUInt32BE(parts[0].length);
  sizes.writeUInt32BE(parts[1].length, 4);
  const cipher = createCipheriv('aes-256-gcm', derive(hex, salt), iv);
  cipher.setAAD(magic);
  const data = cipher.update(Buffer.concat([sizes, ...parts]));
  return Buffer.concat([magic, salt, iv, data, cipher.final(), cipher.getAuthTag()]);
}

export function unseal(bytes, hex) {
  if (bytes.length < 72 || !bytes.subarray(0, 4).equals(magic)) throw Error('Invalid index bundle');
  const decipher = createDecipheriv('aes-256-gcm', derive(hex, bytes.subarray(4, 36)), bytes.subarray(36, 48));
  decipher.setAAD(magic);
  decipher.setAuthTag(bytes.subarray(-16));
  const plain = Buffer.concat([decipher.update(bytes.subarray(48, -16)), decipher.final()]);
  const a = 8 + plain.readUInt32BE(0), b = a + plain.readUInt32BE(4);
  if (b >= plain.length) throw Error('Invalid index lengths');
  return [plain.subarray(8, a), plain.subarray(a, b), plain.subarray(b)];
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  if (process.argv[2] === 'pack') {
    const key = readFileSync(join(dir, 'roll.key'), 'utf8').trim();
    const parts = files.map(name => readFileSync(join(dir, name)));
    const bundle = seal(parts, key);
    if (!unseal(bundle, key).every((part, i) => part.equals(parts[i]))) throw Error('Failed round trip');
    writeFileSync(join(dir, 'index.enc'), bundle, {flag: 'wx', mode: 0o600});
    console.log('Verified all three files against the encrypted bundle.');
  } else if (process.argv[2] === 'install') {
    const url = 'https://github.com/Waquasahmad2804/roll_check/releases/download/jh-2026-12-29-v1/index.enc';
    const response = await fetch(url, {signal: AbortSignal.timeout(90000)});
    if (!response.ok || Number(response.headers.get('content-length')) > 14000000) {
      throw Error('Index download failed (HTTP ' + response.status + ')');
    }
    const parts = unseal(Buffer.from(await response.arrayBuffer()), process.env.ROLL_KEY);
    const target = process.env.ROLL_DATA_DIR || dir;
    mkdirSync(target, {recursive: true, mode: 0o700});
    files.forEach((name, i) => writeFileSync(join(target, name), parts[i], {mode: 0o600}));
  } else throw Error('Use pack or install');
}
