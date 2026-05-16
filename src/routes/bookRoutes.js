import getBook from "../controllers/bookController.js";
import express from 'express'
import Protect from "../middleware/authMiddleware.js";
import roleBased from "../middleware/rolebasedMiddleware.js";

const router = express.Router()

router.get("/books",Protect,roleBased("admin"),getBook)

const brouter = router
export default brouter