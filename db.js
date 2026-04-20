import mongoose, { mongo } from 'mongoose';

function connectDB(callback) {
    mongoose.connect("mongodb://127.0.0.1:27017/demo-backend") //esto es una promesa
        .then(() => {
            console.log("Conectado a la base de datos")
          
            callback()

        })
        .catch(() => {
            console.log("Error al conectar a la base de datos")
        
        })
}

export default connectDB