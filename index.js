//instale cookie-parser con npm i cookie-parser, express-session con npm i express-session
import connectDB from './db.js'
import app from './app.js'

const PORT = 3000
//start
console.log("Conectando a la DB...")
connectDB(() => {
    app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`)
    })    
}) 