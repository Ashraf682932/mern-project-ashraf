import express from 'express'

import AuthRoute from './authRoute.js'
import CategoryRoute from './categoryRoute.js'
import ProductRoute from './productRoute.js'

const router = express.Router()

router.use("/auth",AuthRoute)
router.use("/category",CategoryRoute)
router.use("/product",ProductRoute)


// router.use("/product",ProductRoute)
// router.use("/product",ProductRoute)
// router.use("/product",ProductRoute)
// router.use("/product",ProductRoute)
// router.use("/product",ProductRoute)
// router.use("/product",ProductRoute)



export default router

