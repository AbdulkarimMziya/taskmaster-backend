const express = require('express')

const app = express()


// listen for request
app.listen(process.env.port || 4000, function() {
    console.log("now listening to requests!!")
})

app.use('/', function(req, res) {
    res.send({ type: 'Ge' }); 
});