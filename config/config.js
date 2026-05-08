import dotenv from 'dotenv';
import { Command } from 'commander';

const program = new Command();

program
    .option('-p, --port <port>', 'Puerto del servidor', 5000)
    .option('--mode <mode>', 'Modo de trabajo', 'development');
program.parse();

const { mode } = program.opts();

dotenv.config({
    path: mode === 'production' ? './.env.production' : './.env'
});

export default {
    port: program.opts().port || process.env.PORT || 8080,
    mongo_url: process.env.MONGO_URL,
    jwt_secret: process.env.JWT_SECRET,
    session_secret: process.env.SESSION_SECRET,
    github_client_id: process.env.GITHUB_CLIENT_ID,
    github_client_secret: process.env.GITHUB_CLIENT_SECRET,
    github_callback_url: process.env.GITHUB_CALLBACK_URL,
    environment: mode || process.env.NODE_ENV || 'development'
};