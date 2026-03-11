const express = require('express');
const router = express.Router();
const Task = require('../models/task')

// Request: Get all Tasks
router.get('/tasks', function(req,res){
    Task.find({}).then(function(tasks){
        res.send(tasks)
    })
})

// Request: Post a task
router.post('/task', function(req,res,next){
    Task.create(req.body)
        .then(function(task){
            res.send(task)
        })
        .catch(next)
})

// Request: Put a task
router.put('/task/:id', function(req,res){
    Task.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    )
    .then(function(task) {
        res.send(task)
    })
})

// Request: Delete a task
router.delete('/task/:id', function(req,res){
    Task.findByIdAndDelete({_id:req.params.id})
        .then(function(task){
            res.send(task)
        })
})

module.exports = router