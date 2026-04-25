


import jwt from "jsonwebtoken"

const getLandingController = (req, res) => {
    console.log(req.user)
    try {
        if (req.cookies && req.cookies.jwt) {
            const data = jwt.verify(req.cookies.jwt, "secret-key")
            res.send("Bienvenido " + data.email)
        } else {
            res.send('Logueate')
        }
    } catch (err) {
        res.status(500).send("Hubo un error")
    }
}
    
const getUserController = (req, res) => {
    res.send("User info")
}

export { getLandingController, getUserController }