import validator from "validator"
import jwt from "jsonwebtoken"
import bcrypt from "bcrypt"

import AuthError from "../errors/AuthError.js"
import UserDAO from "../dao/user.dao.js"
import config from "../config/config.js"

const loginController = async (req, res, next) => {

    try {
        const token = jwt.sign(
            {
                userId: req.user._id,
                role: req.user.role || "user"
            },
            process.env.JWT_SECRET || "secret-key",
            { expiresIn: "1h" }
        )

        res.cookie("authToken", token, {
            httpOnly: true,
            secure: config.environment === 'production',
            sameSite: "lax",
            maxAge: 60 * 60 * 1000
        })

        res.status(200).json({
            status: "success",
            message: "Login exitoso",
            token
        })

    } catch (err) {
        console.error("Error detallado en el login:", err)
        const custom_error = new AuthError(err.message || "No autorizado")
        next(custom_error)
    }
}

const registerController = async (req, res, next) => {
    const { email, password } = req.body

    if (!validator.isEmail(email) || !validator.isStrongPassword(password)) {
        return res.status(400).json({ status: "error", message: "Email o contraseña no válidos" })
    }

    try {
        const existingUser = await UserDAO.getUserByEmail(email)
        if (existingUser) {
            return res.status(409).json({ status: "error", message: "El usuario ya existe" })
        }

        const hashedPassword = await bcrypt.hash(password, 10)
        const newUser = await UserDAO.createUser({ email, password: hashedPassword })

        const userResponse = {
            id: newUser._id,
            email: newUser.email,
            role: newUser.role
        }

        res.status(201).json({ status: "success", data: userResponse })

    } catch (err) {
        console.log("Error detallado en el register:", err)
        next(err);
    }
}

const sessionController = (req, res) => {
    if (!req.session) {
        return res.status(401).json({
            status: "error",
            message: "No hay sesión activa"
        });
    }

    const userResponse = req.user ? {
        id: req.user._id,
        email: req.user.email,
        role: req.user.role
    } : "No autenticado en Passport";

    res.status(200).json({
        status: "success",
        session: req.session,
        user: userResponse
    });
};

export { loginController, registerController, sessionController }