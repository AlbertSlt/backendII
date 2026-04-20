import express from 'express';
import cookieParser from 'cookie-parser';

import userRouter from './routes/user.routes.js'
import authRouter from './routes/auth.routes.js'

//const mi_token = jwt.sign({ email: "test@test.com" }, "secret-key")
/* function validar() {
        try {
        const valida = jwt.verify("eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJlbWFpbCI6InRlc3RAdGVzdC5jb20iLCJpYXQiOjE3NzY2NDE1NjJ9.gw0QeSeaagc-FSZnwwQ4AdlzVizR0iAX1GMs0LOaNpg", "secret-key")
    } catch (err) {
        console.error("Error al validar el token:")
    }
}
validar() */

//INICIALIZACIÓN DE LA APP
const app = express()
/* const mongoStore = MongoStore.create({
    mongoUrl: "mongodb://127.0.0.1:27017",
    dbName: "demo-backend", //nombre de la base de datos donde se guardarán las sesiones
})
 */
//MIDDLEWARES
// import mongoose, { mongo } from 'mongoose';
//parsea la cookie y la agrega a req.cookies
app.use(express.json()) //parsea el body de las peticiones (POST por ej) y lo agrega a req.body (Del REQUEST, te da el BODY... req.body)
app.use(cookieParser()) //parsea las cookies y las agrega a req.cookies, es importante que este middleware se ejecute antes de cualquier ruta que necesite acceder a las cookies

/* //tambien puede crear cookies
app.use(session({ //req.session
    secret: "123456", //es una cadena de texto que se utiliza para firmar la cookie, es importante que sea secreta y no se comparta
    saveUninitialized: false, //si es false, no se guarda la sesión si no se ha modificado, es decir, si no se ha agregado nada a la sesión
    resave: false, //si es false, no se guarda la sesión si no se ha modificado, es decir, si no se ha agregado nada a la sesión
    store: mongoStore
})) */

//routes
app.use(userRouter)
app.use(authRouter)

//manejador global de errores
app.use("", (error, req, res, next) => {
    console.log(error)
    res.status(500).send("Hubo un error general")
})

export default app