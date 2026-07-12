const mongoose = require('mongoose');
const {Schema} = mongoose;

const todoSchema = new Schema({
    task:{
        type: String,
        require: true
    },  
    status:{
        type: String,
        enum: ['pending','active','done'],
        default: 'pending'
    },
    priority:{
        type: String,
        enum: ['low','medium','high'],
        require: true
    },
    path:{
        type: String
    }
}, { 
    timestamps: true 
   }
);

module.exports = mongoose.model('Todo', todoSchema);