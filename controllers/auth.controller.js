import validator from "validator"
import userModel from "../models/user.model.js"
import jwt from "jsonwebtoken"
import bcrypt from "bcrypt"

const loginController = async (req, res) => {

    const email = req.body.email

    const password = req.body.password

    const isEmailValid = validator.isEmail(email)

    if (!isEmailValid) {
        return res.status(400).send("Email o contraseña no válidos")
    }

    try {
        /*         const findUsers = await userModel.find({ email: email })
                const findUser = findUsers[0] */
        const [findUser] = await userModel.find({ email: email })

        const dbPassword = findUser.password

        await bcrypt.compare(password, dbPassword)

        //req.session.usuario = "Facha" //modifica el objeto session agregando una propiedad usuario con el valor "Facha"
        const token = jwt.sign({ email: findUser.email, id: findUser._id }, "secret-key")
        
        //alguno de los siguientes: 
        //res.setHeader("nombreDelHeader", token)
        res.cookie("jwt", token)
        res.send({ token })

    } catch (err) {
        console.error("Error detallado en el login:", err)
        res.status(401).send("No autorizado")
    }
}


const signupController = async (req, res) => {
    const email = req.body.email
    const password = req.body.password

    //validator.metodo(string) => booleano
    const isEmailValid = validator.isEmail(email)

    const isPasswordValid = validator.isStrongPassword(password)

    if (!isEmailValid || !isPasswordValid) {
        //200 OK => la solicitud se ha procesado correctamente, en este caso, el usuario se ha registrado correctamente, aunque no es el caso porque la solicitud del cliente no es válida
        //400 Bad Request => el cliente envió una solicitud mal formada, en este caso, porque el email o la contraseña no cumplen con los requisitos de validación
        //404 Not Found => el recurso solicitado no existe, en este caso, no tiene sentido usarlo porque el recurso sí existe, lo que no es válido es la solicitud del cliente
        res.status(400).send("Email o contraseña no válidos")
    } else {

        //md5 - sha256 - bcrypt
        //cifrar - hashear : transformar una cadena de texto en otra cadena de texto.
        //encriptar : ponerle una clave a algo para que solo pueda ser leido por alguien que tenga la clave.

        /* //ESTA ES UNA MANERA
        const newUser = new userModel({
            email,
            password
        })
        newUser.save() //guarda el nuevo usuario en la base de datos, este método es asíncrono, por lo que devuelve una promesa, pero no estamos manejando esa promesa con async/await o .then/.catch, lo que no es recomendable porque si ocurre un error al guardar el usuario en la base de datos, no lo vamos a manejar y el servidor se va a caer */

        //ESTA ES OTRA MANERA 
        //agrego bcrypt

        /* //como callback:
        bcrypt.hash(password, 10, (err, data) => {  //10 es la cantidad de veces que se va a hashear la contraseña (salt) (normalmente de 10 a 12, mas de 18 NO)
            if (err) {
                return res.status(500).send("Hubo un error generando el hash")
            }
            console.log(data)

            userModel.create({
                email,
                password: data
            })
                .then(() => {
                    //200 Ok
                    //201 Created => la solicitud se ha procesado correctamente y se ha creado un nuevo recurso, en este caso, el usuario se ha registrado correctamente
                    res.status(201).send("Usuario registrado")
                })
                .catch((error) => {
                    //500 : Internal Server Error
                    res.status(500).send(error.message)
                })
        }) */

        //Lo mismo pero hecho como promesa:
        /* bcrypt.hash(password, 10)
            .then((data) => {
                userModel.create({
                    email,
                    password: data
                })
                    .then(() => {
                        res.status(201).send("Usuario registrado")
                    })
                    .catch((error) => {
                        res.status(500).send(error.message)
                    })
            })
            .catch((err) => {
                    return res.status(500).send("Hubo un error generando el hash")
            }) */


        try {
            const data = await bcrypt.hash(password, 10)
            const newUser = await userModel.create({
                email,
                password: data
            })
            res.status(201).send(newUser)
        } catch (err) {
            return res.status(500).send("Hubo un error generando el hash")
        }
    }
}

export { loginController, signupController }