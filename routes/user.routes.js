import { Router } from "express"
import { getLandingController, getUserController } from "../controllers/user.controller.js"

//esto es una instancia de la clase Router, que nos permite crear rutas de manera modularizada
const router = Router()

router.get('/', getLandingController)
router.get('/user', getUserController)

export default router