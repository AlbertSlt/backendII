import express from 'express';
import passport from 'passport';

import userRouter from './routes/api/v1/user.routes.js';
import authRouter from './routes/api/v1/auth.routes.js';
import localStrategy from './strategies/local.strategy.js';
import githubStrategy from './strategies/github.strategy.js';
import UserDAO from './dao/user.dao.js';

//middlewares
import cookieParserMiddleware from './middlewares/cookie-parser.middleware.js';
import jsonBodyMiddleware from './middlewares/json-body.middleware.js';
import sessionMiddleware from './middlewares/session.middleware.js';
import jwtStrategy from './strategies/jwt.strategy.js';

const app = express()

//middlewares de base
app.use(jsonBodyMiddleware)
app.use(cookieParserMiddleware)
app.use(sessionMiddleware)

//configuracion de passport
app.use(passport.initialize())
app.use(passport.authenticate('session'))

passport.use(githubStrategy)
passport.use(localStrategy)
passport.use('jwt', jwtStrategy)

passport.serializeUser((user, done) => {
    done(null, user._id)
})

    passport.deserializeUser(async (id, done) => {
    try {
        const user = await UserDAO.getUserById(id);
        done(null, user); 
    } catch (err) {
        done(err);
    }
});

//logica de mantenimiento
let maintenance = false;

process.stdin.on("data", (data) => {
    const input = data.toString().trim();
    if (input === "maintenance-on") {
        maintenance = true;
        console.log("modo mantenimiento activado");
        return;
    } else if (input === "maintenance-off") {
        maintenance = false;
        console.log("modo mantenimiento desactivado");
        return;
    }
})

app.use((req, res, next) => {
    if (maintenance) {
        res.status(503).send("Service Unavailable - Mantenimiento en curso");
        return;
    }
    next();
})

//landing page
app.get('/', (req, res) => {
    res.send('Servidor Online - API Híbrida en funcionamiento');
});

app.use('/api/v1/users', userRouter)
app.use('/api/v1/auth', authRouter)
app.use('/api/v1', authRouter);
app.use('/api/v1', userRouter);

//Error handler
app.use("", (error, req, res, next) => {
    res.status(error.code || 500).send(error.message || "Hubo un error general")
})

export default app