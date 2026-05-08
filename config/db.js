import mongoose, { mongo } from 'mongoose';

function connectDB(callback) {
    const mongoURL = process.env.MONGO_URL
    mongoose.connect(mongoURL)
        .then(() => {
            console.log("Conectado a la base de datos MongoDB");
            callback()
        })
        .catch((error) => {
            console.log("Error al conectar a la base de datos MongoDB", error.message);
        });
}

export default connectDB;