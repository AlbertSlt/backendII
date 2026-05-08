import connectDB from './config/db.js'
import app from './app.js'
import config from './config/config.js'

const PORT = config.port || 8080; 

console.log("Conectando a la DB...")

connectDB(() => {
    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`)
    })
}) 