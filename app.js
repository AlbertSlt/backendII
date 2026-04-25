import express from 'express';
import cookieParser from 'cookie-parser';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import validator from 'validator';

import passport from 'passport';
import LocalStrategy from 'passport-local';

import userRouter from './routes/user.routes.js'
import authRouter from './routes/auth.routes.js'
import userModel from './models/user.model.js';
import AuthError from './errors/AuthError.js';
import session from 'express-session';
import localStrategy from './strategies/local.strategy.js';

//Init
const app = express()

/* const localStrategy = new LocalStrategy({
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

}) */

//Middlewares
app.use(express.json())

app.use(cookieParser()) 
app.use(session({
    secret: "123456", 
    saveUninitialized: false, 
    resave: false, 
/*     store: mongoStore
 */}))


// 1. NUEVO: Inicializamos Passport en Express
app.use(passport.initialize())
passport.use(localStrategy)

passport.serializeUser((user, done) => {
    done(null, user._id) 
})

//endeserialize el primer parametro id viene ed lo que se guardo en serializeuser
passport.deserializeUser((id, done) => { 
    console.log("deserializeUser con id:", id)
    done(null, { _id: id }) //en este caso, solo guardamos el ID en la sesión, pero podríamos guardar más información si quisiéramos, null es para el error, si no hay error, se pone null
})

//Routes
app.use(userRouter)
app.use(authRouter)

//Error handler
app.use("", (error, req, res, next) => {
    res.status(error.code || 500).send(error.message || "Hubo un error general")
})

console.log ("hola cola")
export default app