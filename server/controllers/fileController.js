const path = require('path')
const mongoose = require('mongoose')
const fileService = require('../services/fileService')
const File = require('../models/File')

class FileController {
    async createDir(req, res) {
        try {
            const {name, type, parent} = req.body
            if (typeof name !== 'string' || !name.trim() || name.length > 100 || /[\\/<>:"|?*\x00-\x1f]/.test(name) || ['.', '..'].includes(name.trim()) || /[. ]$/.test(name)) {
                return res.status(400).json({message: 'Введите корректное имя папки (до 100 символов)'})
            }
            if (type !== 'dir' || (parent && !mongoose.isValidObjectId(parent))) {
                return res.status(400).json({message: 'Некорректные параметры папки'})
            }
            let parentFile = null
            if (parent) {
                parentFile = await File.findOne({_id: parent, user: req.user.id, type: 'dir'})
                if (!parentFile) return res.status(404).json({message: 'Родительская папка не найдена'})
            }
            const file = new File({name: name.trim(), type: 'dir', parent: parent || null, user: req.user.id})
            file.path = parentFile ? path.join(parentFile.path, file.name) : file.name
            await fileService.createDir(file)
            await file.save()
            if (parentFile) {
                parentFile.childs.push(file._id)
                await parentFile.save()
            }
            return res.json(file)
        } catch (e) {
            return res.status(400).json({message: e.code === 'EEXIST' ? 'Папка уже существует' : 'Не удалось создать папку'})
        }
    }
    async getFiles(req, res) {
        try {
            const parent = req.query.parent || null
            if (parent && !mongoose.isValidObjectId(parent)) return res.status(400).json({message: 'Некорректная папка'})
            return res.json(await File.find({user: req.user.id, parent}))
        } catch (e) {
            return res.status(500).json({message: 'Не удалось получить список папок'})
        }
    }
}
module.exports = new FileController()
