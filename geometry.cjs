// No DOM needed. Use the production function from the standalone file.
const fs=require('node:fs'), assert=require('node:assert/strict')
const src=fs.readFileSync(__dirname+'/Veil.html','utf8')
const layout=new Function(src.slice(src.indexOf('function arrangement('),src.indexOf('function normalized('))+';return arrangement')()
let count=0
function check(images,row,pad){
 const {rects,width,height}=layout(images,row,pad)
 const detail=JSON.stringify({images,row,pad,rects,width,height})
 let edge=0
 for(const {x,y,w,h} of rects){
   assert.ok(w>=1&&h>=1&&x>=0&&y>=0&&x+w<=width&&y+h<=height,detail)
   assert.ok(pad?(row?x:y)>=edge:(row?x:y)===edge,detail)
   edge=row?x+w:y+h
 }
 if(!pad)assert.equal(edge,row?width:height,detail)
 assert.ok(width<=12000&&height<=12000,detail)
 count++
}
let seed=1234
function random(n){seed=(seed*16807)%2147483647;return seed%n+1}
for(let i=0;i<2000;i++){
 const images=Array.from({length:random(5)+1},()=>({width:random(1050),height:random(11000)}))
 if(i%8===0)images[1]={width:1,height:1}
 for(const row of [false,true])for(const pad of [false,true])check(images,row,pad)
}
console.log('PASS',count,'layouts')
