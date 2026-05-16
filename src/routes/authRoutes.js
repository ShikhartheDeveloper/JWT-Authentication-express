import express from 'express'
import authUsers from '../controllers/authController.js'

const router = express.Router()

router.post("/register", authUsers.register)
router.post("/login",authUsers.login)


export default router