import validator from "validator"
import userModel from "../models/user.model.js"
import jwt from "jsonwebtoken"
import bcrypt from "bcrypt"
import AuthError from "../errors/AuthError.js"
import UserDAO from "../dao/user.dao.js"

const loginController = async (req, res, next) => {

    console.log(req.user)

    try {
        /* TODO LO ANTERIOR SE MOVIO A APP.JS, PORQUE PASSPORT LO MANEJA COMO UNA ESTRATEGIA, Y NO QUEREMOS QUE EL CONTROLADOR SE ENCARGUE DE LA AUTENTICACIÓN, SINO QUE PASSPORT LO HAGA ANTES DE LLEGAR AL CONTROLADOR, Y SI LA AUTENTICACIÓN FALLA, PASSPORT SE ENCARGA DE ENVIAR LA RESPUESTA DE ERROR, Y SI LA AUTENTICACIÓN ES EXITOSA, PASSPORT PASA EL CONTROL AL CONTROLADOR, QUE EN ESTE CASO SOLO SE ENCARGA DE GENERAR EL TOKEN Y ENVIARLO EN LA RESPUESTA */
        const token = jwt.sign({ email: req.user.email, id: req.user._id }, "secret-key")

        res.cookie("jwt", token)
        res.send({ token })

    } catch (err) {
        console.error("Error detallado en el login:", err)
        // res.status(401).send("No autorizado")
        const custom_error = new AuthError(err.message || "No autorizado")
        next(custom_error) //pasamos el error al manejador global de errores, que se encargará de enviar la respuesta al cliente
    }
}

const signupController = async (req, res) => {
    const email = req.body.email
    const password = req.body.password

    //validator.metodo(string) => booleano
    const isEmailValid = validator.isEmail(email)

    const isPasswordValid = validator.isStrongPassword(password)

    if (!isEmailValid || !isPasswordValid) {
        res.status(400).send("Email o contraseña no válidos")
    } else {

        try {
            const data = await bcrypt.hash(password, 10)
            const newUser = await UserDAOAO.createUser({
                email,
                password: data
            })
            res.status(201).send(newUser)
        } catch (err) {
            return res.status(500).send("Hubo un error generando el hash")
        }
    }
}

export { loginController, signupController }