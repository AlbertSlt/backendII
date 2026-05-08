import { Strategy as JwtStrategy } from 'passport-jwt';
import AuthError from '../errors/AuthError.js';

const cookieExtractor = (req) => {
    let token = null;
    if (req && req.cookies) {
        token = req.cookies['authToken'];
    }
    return token;
};

const config = {
    jwtFromRequest: cookieExtractor,
    secretOrKey: process.env.JWT_SECRET || 'secret_para_desarrollo' 
};

const jwtStrategyCallback = async (jwt_payload, cb) => {
    try {
        if (!jwt_payload) {
            return cb(new AuthError("Token inválido"), false);
        }
        return cb(null, jwt_payload);
    } catch (err) {
        return cb(err, false);
    }
};

const jwtStrategy = new JwtStrategy(config, jwtStrategyCallback);

export default jwtStrategy;