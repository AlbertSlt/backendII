import { Router } from "express"
import passport from 'passport';

import { loginController, signupController } from "../controllers/auth.controller.js"

const router = Router()

router.post("/login", passport.authenticate('local', {
    session: false, //no queremos que passport cree una sesión, porque vamos a usar JWT, que es stateless
}), loginController) //el controlador propio no es necesario
router.post("/signup", signupController)

export default router