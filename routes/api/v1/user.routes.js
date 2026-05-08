import { Router } from "express";
import { getLandingController, getUserController } from "../../../controllers/user.controller.js";
import authorization from '../../../middlewares/authorization.middleware.js'
import passport from 'passport'

const router = Router()

router.get('/', getLandingController)
router.get('/user', getUserController)

router.get('/profile', (req, res, next) => {
    passport.authenticate('jwt', { session: false }, (err, user, info) => {
        if (err || !user) {
            return res.status(401).json({ 
                status: "error", 
                message: "No autenticado: Inicie sesión para continuar" 
            });
        }
        req.user = user;
        next();
    })(req, res, next);
}, getUserController);

router.get('/admin', 
    passport.authenticate('jwt', { session: false }), 
    authorization('admin'), 
    (req, res) => {
        res.json({ 
            status: "success", 
            message: "Bienvenido Administrador",
            user: {
                id: req.user._id,
                email: req.user.email,
                role: req.user.role
            }
        });
    }
);


export default router