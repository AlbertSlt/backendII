import session from 'express-session';
import MongoStore from 'connect-mongo';

const sessionMiddleware = session({
    store: MongoStore.create({
        mongoUrl: process.env.MONGO_URL,
        ttl: 3600
    }),
    secret: process.env.SESSION_SECRET,
    saveUninitialized: false,
    resave: false,

    cookie: {
        maxAge:  60 * 60 * 1000,
        httpOnly: true,
        sameSite: 'lax'
    }

})

export default sessionMiddleware