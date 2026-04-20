import { loginController, signupController } from "../controllers/auth.controller.js"
import { Router } from "express"

//esto es una instancia de la clase Router, que nos permite crear rutas de manera modularizada

const router = Router()

//aqui van las rutas relacionadas con la autenticación, por ejemplo, login, signup, logout, etc.

router.post("/login", loginController)
router.post("/signup", signupController)

export default router