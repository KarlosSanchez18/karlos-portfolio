import sharp from 'sharp';
import { stat } from 'node:fs/promises';

// Format compression of supplied assets only. Originals remain untouched.
for (const [name, options] of [
  ['utmzap-overview', { quality: 88, effort: 6 }],
  ['sophie-call', { lossless: true, effort: 6 }],
]) {
  const source = 'public/images/' + name + '.png';
  const destination = 'public/images/' + name + '.webp';
  await sharp(source).webp(options).toFile(destination);
  console.log(name + ': ' + (await stat(source)).size + ' → ' + (await stat(destination)).size + ' bytes');
}
