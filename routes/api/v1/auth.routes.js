import { Router } from "express"
import passport from 'passport';

import { loginController, registerController, sessionController } from "../../../controllers/auth.controller.js"

const router = Router()

/* router.post("/login", passport.authenticate('local', {
    session: true,
}), loginController) */

router.post("/login", (req, res, next) => {
    // Invocamos a passport.authenticate manualmente para interceptar el resultado
    passport.authenticate('local', { session: true }, (err, user, info) => {
        // 1. Error interno del servidor o de la estrategia
        if (err) {
            return next(err);
        }

        // 2. Fallo de autenticación (Aquí capturamos el 401 personalizado)
        if (!user) {
            return res.status(401).json({
                status: "error",
                message: info?.message || "Credenciales inválidas"
            });
        }

        // 3. Si el usuario existe, establecemos la sesión manualmente
        req.logIn(user, (err) => {
            if (err) return next(err);

            // 4. Una vez logueado en Passport, saltamos al controlador para generar el JWT
            return loginController(req, res, next);
        });
    })(req, res, next); // ¡Importante! Invocación inmediata del middleware
});

router.get("/login", (req, res) => {
    res.status(401).json({
        status: "error",
        message: "Se requiere autenticación mediante POST o la sesión ha expirado"
    });
});

router.post("/register", registerController)

router.get('/session', sessionController);

router.get('/github',
    passport.authenticate('github', { scope: ['user:email'] }));

router.get('/github/callback',
    passport.authenticate('github', { failureRedirect: '/api/v1/auth/login' }),
    (req, res, next) => {
        return loginController(req, res, next); // Reutilizamos el controlador de login para generar el JWT
    }
);

router.get('/current', (req, res) => {
    if (!req.user) {
        return res.status(401).json({ status: "error", message: "No hay una sesión activa" });
    }

    res.json({
        status: "success",
        user: {
            id: req.user._id,
            email: req.user.email,
            role: req.user.role
        }
    });
});

// Endpoint de Logout 
router.get('/logout', (req, res) => {
    req.logout((err) => {
        if (err) return res.status(500).json({ status: "error", message: "Error al cerrar sesión" });

        req.session.destroy((err) => {
            if (err) return res.status(500).json({ status: "error", message: "Error al destruir la sesión" });

            res.clearCookie('connect.sid'); // Limpiar cookie de sesión
            res.clearCookie('authToken');

            res.json({
                status: "success",
                message: "Sesión cerrada correctamente"
            });
        });
    });
});

export default router