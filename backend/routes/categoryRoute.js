import express from 'express'
import {addCategory, getAllCategories} from '../controllers/categoryController.js'
const router = express.Router();
import multer from 'multer'
import path from 'path'
import url from 'url'


const current_filename = url.fileURLToPath(import.meta.url)
const __dirname = path.dirname(current_filename)


const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.join(__dirname , "../uploads/images"))
  },
  filename: function (req, file, cb) {
    const ext = path.extname(file.originalname)
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9)
    cb(null, file.fieldname + '-' + uniqueSuffix + ext)
  }
})

const upload = multer({ storage: storage })

router.route("/add-category").post( upload.single('image'),addCategory);
router.route("/all-category").get(getAllCategories)

export default router