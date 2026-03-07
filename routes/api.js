const express = require('express');
const router = express.Router();

// Request: Get all Tasks
router.get('/tasks', function(req,res){
    res.send({type: 'Get All'})
})

// Request: Post a task
router.post('/task/:id', function(req,res){
    res.send({type: 'Post'})
})

// Request: Put a task
router.put('/task/:id', function(req,res){
    res.send({type: 'Put'})
})

// Request: Delete a task
router.delete('/task/:id', function(req,res){
    res.send({type: 'Delete'})
})

module.exports = router