import fs from 'node:fs';
import { deflateSync } from 'node:zlib';

// Generate a self-contained, antialiased app icon without external image tools.
const size = 256;
const sample = 3;
const pixels = Buffer.alloc((size * 4 + 1) * size);
const paths = [ [[68,87],[128,57],[188,87],[128,117],[68,87]], [[68,128],[128,158],[188,128]], [[68,169],[128,199],[188,169]] ];
function distance(x, y, a, b) {
  const [ax, ay] = a, [bx, by] = b;
  const t = Math.max(0, Math.min(1, ((x-ax)*(bx-ax)+(y-ay)*(by-ay))/((bx-ax)**2+(by-ay)**2)));
  return Math.hypot(x-ax-t*(bx-ax),y-ay-t*(by-ay));
}
for (let y = 0; y < size; y++) {
  for (let x = 0; x < size; x++) {
    const color = [0, 0, 0, 0];
    for (let sy = 0; sy < sample; sy++) for (let sx = 0; sx < sample; sx++) {
      const px = x + (sx+.5)/sample, py = y + (sy+.5)/sample;
      const qx = Math.max(46-px, 0, px-210), qy = Math.max(46-py, 0, py-210);
      if (Math.hypot(qx,qy) > 43) continue;
      let white = false;
      for (const path of paths) for (let i=1;i<path.length;i++) if (distance(px,py,path[i-1],path[i])<6) white=true;
      const rgb = white ? [255, 254, 250] : [112, 83, 180];
      for (let c=0;c<3;c++) color[c]+=rgb[c];
      color[3]+=255;
    }
    const offset = y*(size*4+1)+1+x*4;
    const coverage = color[3]/255;
    if (coverage) for (let c=0;c<3;c++) pixels[offset+c]=Math.round(color[c]/coverage);
    pixels[offset+3]=Math.round(color[3]/(sample*sample));
  }
}
function crc32(buffer) {
  let crc=0xffffffff;
  for (const byte of buffer) { crc^=byte; for(let i=0;i<8;i++) crc=(crc>>>1)^((crc&1)?0xedb88320:0); }
  return (crc^0xffffffff)>>>0;
}
function chunk(type,data) {
  const name=Buffer.from(type), length=Buffer.alloc(4), checksum=Buffer.alloc(4);
  length.writeUInt32BE(data.length); checksum.writeUInt32BE(crc32(Buffer.concat([name,data])));
  return Buffer.concat([length,name,data,checksum]);
}
const header=Buffer.alloc(13); header.writeUInt32BE(size,0);header.writeUInt32BE(size,4);header[8]=8;header[9]=6;
const png=Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),chunk('IHDR',header),chunk('IDAT',deflateSync(pixels)),chunk('IEND',Buffer.alloc(0))]);
fs.mkdirSync('assets',{recursive:true});
fs.writeFileSync('assets/icon.png',png);
const icoHeader=Buffer.alloc(22);icoHeader.writeUInt16LE(1,2);icoHeader.writeUInt16LE(1,4);icoHeader.writeUInt16LE(1,10);icoHeader.writeUInt16LE(32,12);icoHeader.writeUInt32LE(png.length,14);icoHeader.writeUInt32LE(22,18);
fs.writeFileSync('assets/icon.ico',Buffer.concat([icoHeader,png]));
console.log('Created assets/icon.png and assets/icon.ico');
