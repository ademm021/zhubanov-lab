const mongoose = require('mongoose')
const config = require('config')
const createApp = require('./app')
const app = createApp()
const PORT = Number(process.env.PORT || config.get('serverPort'))

const start = async () => {
    try {
        await mongoose.connect(config.get('dbUrl'), {
            useNewUrlParser:true,
            useUnifiedTopology:true
        })
        app.listen(PORT, '0.0.0.0', () => console.log('Server started on port', PORT))
    } catch (e) {
        console.error(e.message)
        process.exit(1)
    }
}
start()
