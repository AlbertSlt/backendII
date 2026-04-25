import validator from 'validator';
import LocalStrategy from 'passport-local';
import LocalStrategy from 'passport-local';

import bcrypt from 'bcrypt';
import userModel from './models/user.model.js';

const config = {
    usernameField: 'email', //le decimos a passport que el campo que vamos a usar como username es "email", por defecto es "username"
    passwordField: 'password' //le decimos a passport que el campo que vamos a usar como password es "password", por defecto es "password"
}

// ARCHIVO INCOMPLETOOOO! 19.40


const localStrategyCallback = async (email, password, cb) => { }

const localStrategy = new LocalStrategy({
    usernameField: 'email', //le decimos a passport que el campo que vamos a usar como username es "email", por defecto es "username"
}, async (email, password, cb) => {
    console.log("paso por local strategy")
    console.log("🚀 ~ password:", password)
    console.log("🚀 ~ email:", email)

    try {
        const pass = password

        const isEmailValid = validator.isEmail(email)

        if (!isEmailValid) {
            return cb(null, false, { message: "Email o contraseña no válidos" });
        }

        const [findUser] = await userModel.find({ email: email })

        const dbPassword = findUser.password

        await bcrypt.compare(pass, dbPassword)

        //const token = jwt.sign({ email: findUser.email, id: findUser._id }, "secret-key")
        //res.cookie("jwt", token)
        //res.send({ token })
        return cb(null, findUser)

    } catch (err) {
        console.error("Error detallado en el login:", err)
        // res.status(401).send("No autorizado")
        const custom_error = new AuthError(err.message || "No autorizado")
        //next(custom_error) //pasamos el error al manejador global de errores, que se encargará de enviar la respuesta al cliente
        return cb(custom_error) //pasamos el error al manejador global de errores, que se encargará de enviar la respuesta al cliente

    }

})

export default localStrategy