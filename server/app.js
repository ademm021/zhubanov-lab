const express = require('express')
const path = require('path')
const config = require('config')
const fileUpload = require('express-fileupload')
const corsMiddleware = require('./middleware/cors.middleware')
const authRouter = require('./routes/auth.routes')
const fileRouter = require('./routes/file.routes')

module.exports = function createApp({production = process.env.NODE_ENV === 'production', clientRoot = path.resolve(__dirname, '../client/dist')} = {}) {
    const app = express()
    app.use(corsMiddleware)
    app.use(express.json())
    app.use(fileUpload({limits:{fileSize:100*1024*1024},abortOnLimit:true,responseOnLimit:'Файл больше 100 МБ',defParamCharset:'utf8'}))
    app.use('/static', express.static(path.resolve(__dirname, config.get('staticPath')), {setHeaders:res=>res.setHeader('X-Content-Type-Options','nosniff')}))
    app.use('/api/auth', authRouter)
    app.use('/api/files', fileRouter)
    app.use('/api', (req, res) => res.status(404).json({message:'Маршрут API не найден'}))
    if (production) {
        app.use(express.static(clientRoot))
        app.get('*', (req, res) => {
            if (path.extname(req.path) || req.path.startsWith('/assets/') || req.path.startsWith('/static/')) return res.sendStatus(404)
            return res.sendFile(path.join(clientRoot, 'index.html'))
        })
    }
    return app
}
