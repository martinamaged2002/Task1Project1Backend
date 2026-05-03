const express = require('express')
require('./db/mongoose')

const app = express()
const authRouter = require('./routers/authRouter')

app.use(express.json())
app.use(authRouter)

app.listen(3000, () => {
    console.log('Server running on port 3000')
})