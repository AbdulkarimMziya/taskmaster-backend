const express = require('express')

const app = express()


// listen for request
app.listen(process.env.port || 4000, function() {
    console.log("now listening to requests!!")
})

// initialize routes
const routes = require('./routes/api')
app.use('/api', routes)