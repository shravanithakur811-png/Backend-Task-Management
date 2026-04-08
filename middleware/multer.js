const multer = require('multer')
const path = require('path')

// storage configuration
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'uploads/')
    },

    filename: function (req, file, cb) {
        const uniqueName =
            Date.now() + '-' + file.originalname
        cb(null, uniqueName)
    }
})

// file filter (optional)
const fileFilter = (req, file, cb) => {
    const allowedTypes = /jpg|jpeg|png|pdf/

    const ext = allowedTypes.test(
        path.extname(file.originalname).toLowerCase()
    )

    if (ext) {
        cb(null, true)
    } else {
        cb("Only Images & PDF allowed")
    }
}

const upload = multer({
    storage: storage,
    fileFilter: fileFilter
})

module.exports = upload