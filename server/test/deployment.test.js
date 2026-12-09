const {test}=require('node:test')
const assert=require('node:assert/strict')
const fs=require('node:fs/promises')
const path=require('node:path')
const os=require('node:os')
const exists=require('node:fs').existsSync
const createApp=exists(path.join(__dirname,'../app.js')) ? require('../app') : null

test('production serves the client and deep links while keeping API and assets distinct',async()=>{
    assert.equal(typeof createApp,'function','production application is available without connecting to MongoDB')
    const root=await fs.mkdtemp(path.join(os.tmpdir(),'yt2-web-'))
    await fs.mkdir(path.join(root,'assets'))
    await fs.writeFile(path.join(root,'index.html'),'<main>cloud test client</main>')
    await fs.writeFile(path.join(root,'assets','app.js'),'window.cloudReady=true;')
    const app=createApp({production:true,clientRoot:root})
    const server=app.listen(0,'127.0.0.1')
    await new Promise(resolve=>server.once('listening',resolve))
    const base='http://127.0.0.1:'+server.address().port
    try {
        for(const route of ['/','/login','/registration']) {
            const res=await fetch(base+route)
            assert.equal(res.status,200);assert.equal(await res.text(),'<main>cloud test client</main>')
        }
        const asset=await fetch(base+'/assets/app.js')
        assert.equal(asset.status,200);assert.equal(await asset.text(),'window.cloudReady=true;')
        assert.equal((await fetch(base+'/api/files')).status,401)
        const missing=await fetch(base+'/api/missing')
        assert.equal(missing.status,404);assert.match(missing.headers.get('content-type'),/json/)
        assert.equal((await fetch(base+'/assets/missing.js')).status,404)
    } finally {await new Promise(resolve=>server.close(resolve));await fs.rm(root,{recursive:true,force:true})}
})


test('imported file and avatar routes accept authenticated requests and retain upload parsing',async()=>{
    const jwt=require('jsonwebtoken')
    const config=require('config')
    const server=createApp({production:false}).listen(0,'127.0.0.1')
    await new Promise(resolve=>server.once('listening',resolve))
    const base='http://127.0.0.1:'+server.address().port
    const headers={Authorization:'Bearer '+jwt.sign({id:'000000000000000000000001'},config.get('secretKey'))}
    try {
        for(const route of ['/api/files/upload','/api/files/avatar']) {
            const response=await fetch(base+route,{method:'POST',headers,body:new FormData()})
            assert.equal(response.status,400,route+' is routed to the imported controller')
        }
        const body=new FormData()
        body.append('file',new Blob(['not an image'],{type:'text/plain'}),'fake.png')
        const response=await fetch(base+'/api/files/avatar',{method:'POST',headers,body})
        assert.equal(response.status,400)
        assert.equal((await response.json()).message,'Поддерживаются PNG, JPEG и WebP')
    } finally {await new Promise(resolve=>server.close(resolve))}
})
