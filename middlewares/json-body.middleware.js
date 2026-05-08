import express from 'express';

const jsonBodyMiddleware = express.json() //parsea el body de las peticiones (POST por ej) y lo agrega a req.body (Del REQUEST, te da el BODY... req.body)

export default jsonBodyMiddleware