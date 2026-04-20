import mongoose, { mongo } from 'mongoose';
import validator from 'validator';

//MongoDB Models y Schemas
//El schema seria el validador de los datos que se van a guardar en la base de datos, es el que define la estructura de los documentos en la colección de usuarios
const userSchema = new mongoose.Schema({
    email: {
        type: String,
        required: true,
        unique: true,
        validate: {
            validator: (email) => {
                return validator.isEmail(email)
            },
            message: "Email no valido"
        }
    },
    password: {
        type: String,
        required: true,
        validate: {
            validator: (password) => {
                return validator.isStrongPassword(password)
            },
            message: "Contraseña incorrecta"
        }
    }

}, {
    timestamps: true
}) //agrega dos campos a cada documento, createdAt y updatedAt, que indican la fecha de creación y la fecha de última actualización del documento respectivamente)
//El modelo sería el punto de entrada a las consultas a la DB, es el que nos permite crear, leer, actualizar y eliminar documentos en la colección de usuarios
const userModel = mongoose.model("User", userSchema) //User = modelo y nombre de la coleccion + schema del modelo

export default userModel