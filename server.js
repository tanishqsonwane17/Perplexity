require('dotenv').config()
const connectDb = require('./src/db/db')
connectDb()

const app = require('./app')

app.listen(3000, () => {
    console.log('Server is running on port 3000')
})