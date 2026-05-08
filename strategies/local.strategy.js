import bcrypt from 'bcrypt';
import { Strategy as LocalStrategy } from 'passport-local';

import UserDAO from '../dao/user.dao.js'; 
import AuthError from '../errors/AuthError.js';

const config = {
    usernameField: 'email',
    passwordField: 'password' 
};

const localStrategyCallback = async (email, password, cb) => {
    try {
        const user = await UserDAO.getUserByEmail(email);

        if (!user) {
            return cb(null, false, { message: "Credenciales inválidas" });
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);

        if (!isPasswordValid) {
            return cb(null, false, { message: "Credenciales inválidas" });
        }

        return cb(null, user);

    } catch (err) {
        console.error("Error en LocalStrategy:", err);
        const custom_error = new AuthError("Error interno durante la autenticación");
        return cb(custom_error);
    }
};

const localStrategy = new LocalStrategy(config, localStrategyCallback);

export default localStrategy;