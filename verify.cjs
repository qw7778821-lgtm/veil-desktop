const fs=require('node:fs'),assert=require('node:assert/strict'),{createCanvas}=require('@napi-rs/canvas')
const html=fs.readFileSync(__dirname+'/Veil.html','utf8'),src=html.split('<script>')[1].split('</script>')[0]
const list={},el=id=>list[id]??=(Object.assign(createCanvas(4,4),{id,style:{},setAttribute(){},firstElementChild:{},setPointerCapture(){},getBoundingClientRect(){return {left:19,top:26,width:this.width*.333,height:this.height*.333}},focus(){},click(){this.onclick?.()}}))
const document={getElementById:el,querySelectorAll:()=>[],createElement:()=>createCanvas(1,1)}
const run=new Function('document','window','matchMedia','setTimeout','assert',src+`
$('try').click();assert.equal(boxes.length,2)
const event=(x,y)=>({clientX:19+x*.333,clientY:26+y*.333,button:0,pointerId:5})
const box=boxes[0]
area.onpointerdown(event(box.x+670,box.y+240));area.onpointerup(event(box.x+240,box.y+164))
assert.equal(masks.length,1);$('apply').click();assert.equal(masks.length,2)
const masked=[18,19,23,255]
function check(){
 for(const r of boxes) {
 const px=ctx.getImageData(r.x+245,r.y+167,418,68).data
 for(let i=0;i<px.length;i++)if(px[i]!==masked[i%4])throw Error('exposed pixel')
 assert.deepEqual([...ctx.getImageData(r.x+900,r.y+8,1,1).data],[255,255,255,255])
 }}
check();$('horiz').click();check();$('plain').click();check();$('vert').click();check()
$('undo').click();assert.equal(masks.length,1);$('redo').click();check()
$('apply').click();assert.equal(masks.length,2)
let shape=arrangement(Array(6).fill({width:5400,height:1200}),true,true)
assert.ok(shape.width<=12000&&shape.width*shape.height<=22020000)
const cross=normalized({x:500,y:210},{x:-500,y:-700},{x:0,y:0,w:400,h:205},0)
assert.deepEqual([cross.x0,cross.y0,cross.x1,cross.y1],[0,0,1,1])
return area.toBuffer('image/png')
`)
;(async()=>{const {loadImage}=require('@napi-rs/canvas')
 const png=run(document,{},()=>({matches:true}),()=>0,assert)
 const bitmap=await loadImage(png),proof=createCanvas(bitmap.width,bitmap.height),c=proof.getContext('2d')
 c.drawImage(bitmap,0,0);assert.equal(bitmap.height,676)
 for(let y of [200,538])assert.deepEqual([...c.getImageData(346,y,1,1).data],[18,19,23,255])
 assert.ok(!png.includes('example.org'))
 if(process.argv[2])fs.writeFileSync(process.argv[2],png)
 console.log('PASS raster, reverse drag, repeated masks, history, orientation, pixel bounds, PNG decode')})()
