import { Strategy as GitHubStrategy } from 'passport-github2';
import config from '../config/config.js';
import UserDAO from '../dao/user.dao.js';

const githubStrategy = new GitHubStrategy({
    clientID: config.github_client_id,
    clientSecret: config.github_client_secret,
    callbackURL: config.github_callback_url
}, async (accessToken, refreshToken, profile, done) => {
    try {
        const email = profile._json.email;
        let user = await UserDAO.getUserByEmail(profile._json.email);

        if (!user) {
            user = await UserDAO.createUser({
                email,
                password: null,
                authMethod: 'github'
            });
            console.log("Usuario creado con éxito");
        }

        return done(null, user);
    } catch (error) {
        return done(error);
    }
});

export default githubStrategy;