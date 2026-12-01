import {inflateSync,deflateSync} from 'node:zlib';
function crc32(bytes){let crc=0xffffffff;for(const byte of bytes){crc^=byte;for(let i=0;i<8;i++)crc=(crc>>>1)^((crc&1)?0xedb88320:0);}return (crc^0xffffffff)>>>0;}
export function losslessPng(input){
 try{
  if(input.subarray(0,8).toString('hex')!=='89504e470d0a1a0a')return input;
  const chunks=[];for(let pos=8;pos<input.length;){const length=input.readUInt32BE(pos);const type=input.toString('ascii',pos+4,pos+8);const end=pos+12+length;if(end>input.length)return input;chunks.push({type,raw:input.subarray(pos,end),data:input.subarray(pos+8,end-4)});pos=end;}
  if(chunks.some(c=>c.type==='acTL'))return input; // Animated PNG stays byte-for-byte unchanged.
  const ids=chunks.filter(c=>c.type==='IDAT');if(!ids.length)return input;
  const original=Buffer.concat(ids.map(c=>c.data));const pixels=inflateSync(original);const packed=deflateSync(pixels,{level:9});if(packed.length>=original.length)return input;
  if(!inflateSync(packed).equals(pixels))throw Error('PNG lossless verification failed');
  const header=Buffer.alloc(8);header.writeUInt32BE(packed.length);header.write('IDAT',4);const crc=Buffer.alloc(4);crc.writeUInt32BE(crc32(Buffer.concat([header.subarray(4),packed])));
  let written=false;const output=[input.subarray(0,8)];for(const c of chunks){if(c.type==='IDAT'){if(!written)output.push(header,packed,crc);written=true;}else output.push(c.raw);}return Buffer.concat(output);
 }catch{return input;}
}
