const {createCanvas}=require('@napi-rs/canvas'),fs=require('fs')
const c=createCanvas(1024,1024),g=c.getContext('2d')
g.shadowColor='#0b174720';g.shadowBlur=36;g.shadowOffsetY=14
const tile=g.createLinearGradient(0,112,0,916);tile.addColorStop(0,'#fff');tile.addColorStop(1,'#e4e7ed')
g.fillStyle=tile;g.beginPath();g.roundRect(99,99,826,826,190);g.fill()
g.translate(512,512);g.rotate(-.34)
for(let k=0;k<2;k++){
 const y=k?106:-106,x=k?-38:38
 const tone=g.createLinearGradient(x-280,y-88,x+280,y+88)
 tone.addColorStop(0,k?'#74b4ff':'#414649');tone.addColorStop(1,k?'#223ada':'#0b0b0f')
 g.fillStyle=tone;g.shadowColor=k?'#1b39c858':'#01010140';g.shadowBlur=26;g.shadowOffsetY=15
 g.beginPath();g.roundRect(x-277,y-89,554,178,89);g.fill()
}
fs.writeFileSync('Veil.png',c.toBuffer('image/png'))
let png=[16,32,48,64,128,256].map(n=>{const a=createCanvas(n,n);a.getContext('2d').drawImage(c,0,0,n,n);return a.toBuffer('image/png')})
let h=Buffer.alloc(6+16*png.length),offset=h.length;h[2]=1;h[4]=png.length
png.forEach((p,i)=>{let j=6+16*i;h[j]=h[j+1]=[16,32,48,64,128,0][i];h[j+4]=1;h[j+6]=32;h.writeUInt32LE(p.length,j+8);h.writeUInt32LE(offset,j+12);offset+=p.length})
fs.writeFileSync('Veil.ico',Buffer.concat([h,...png]))
