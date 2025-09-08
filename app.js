const express = require('express')
const app = express()
const authRoutes = require('./src/routes/auth.routes')
app.get('/', (req, res) => {
    res.send('Hello World!')
})

app.use('/api/auth', authRoutes)

module.exports = app