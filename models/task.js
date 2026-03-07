const mongoose = require('mongoose');

const Schema = mongoose.Schema

// create task Schema & model
const TaskSchema = new Schema({
    title: {
        type: String,
        requires: [true, "Task title is requires "],
        trim: true,
        minlength: [1, "Task title cannot be empty"]
    },
    isCompleted: {
        type: Boolean,
        default: false
    }
})

const Task = mongoose.model('task', TaskSchema)

module.exports = Task