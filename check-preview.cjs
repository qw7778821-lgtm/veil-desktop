// Exercise an edit while PNG encoding is pending without reading user images.
const {chromium}=require('playwright')
const {pathToFileURL}=require('node:url')
const assert=require('node:assert/strict')
;(async()=>{
 const browser=await chromium.launch(process.env.VEIL_CHROME?{channel:'chrome'}:{})
 try{
  const page=await browser.newPage()
  await page.goto(pathToFileURL(process.argv[2]||__dirname+'/Veil.html').href)
  const stale=await page.evaluate(async()=>{
   $('try').click()
   change([{i:0,x0:.1,x1:.95,y0:.1,y1:.95}])
   const encode=area.toBlob.bind(area)
   let release,encoded
   area.toBlob=(done,type)=>{encoded=new Promise(resolve=>encode(blob=>{release=()=>done(blob);resolve()},type))}
   $('reviewBtn').click()
   $('apply').click()
   await encoded;release()
   area.toBlob=encode
   return [masks.length,$('review').hidden,output===null,busy]
  })
  assert.deepEqual(stale,[2,true,true,false])
  await page.click('#reviewBtn')
  await page.waitForFunction(()=>output && preview.naturalWidth>0)
  const colors=await page.evaluate(async()=>{
   const image=await createImageBitmap(output)
   const proof=document.createElement('canvas')
   proof.width=image.width;proof.height=image.height
   const c=proof.getContext('2d')
   c.drawImage(image,0,0);image.close()
   return boxes.map(r=>Array.from(c.getImageData(r.x+350,r.y+200,1,1).data))
  })
  assert.deepEqual(colors,[[18,19,23,255],[18,19,23,255]])
  console.log('PASS delayed export discarded, fresh PNG contains both masks')
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
