import mongoose, { mongo } from 'mongoose';
import validator from 'validator';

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
        required: false, //porque el usuario puede registrarse con github y no tener contraseña
    },
    role: {
        type: String,
        enum: ["admin", "user"],
        default: "user"
    },
    authMethod: {
        type: String,
        enum: ["local", "github"],
        default: "local"
    }
}, {
    timestamps: true
})
const userModel = mongoose.model("User", userSchema)

export default userModel