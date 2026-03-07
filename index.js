const express = require('express')

const app = express()
const bodyParser = require('body-parser')
const mongoose = require('mongoose')

// listen for request
app.listen(process.env.port || 4000, function() {
    console.log("now listening to requests!!")
})

// connect to mongoDB
mongoose.connect('mongodb://localhost/taskmastergo')
        .then(() => console.log('Successfully connected to MongoDB.'))
        .catch(err => console.error('Connection error:', err));

// middleware: json parser
app.use(bodyParser.json())

// initialize routes
const routes = require('./routes/api')
app.use('/api', routes)

// error handling middleware
app.use(function(err,req, res, next){
    console.log(err.message)
    res.status(422).send(
        {error: err.message}
    )
})