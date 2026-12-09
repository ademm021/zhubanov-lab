const fs = require('fs/promises')
const path = require('path')
const config = require('config')

class FileService {
    async createDir(file) {
        const root = path.resolve(__dirname, '..', config.get('filePath'))
        const userRoot = path.join(root, String(file.user))
        await fs.mkdir(userRoot, {recursive: true})
        if (!file.path) return
        await fs.mkdir(path.join(userRoot, file.path))
    }
}
module.exports = new FileService()
