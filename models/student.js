const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    department: {
        type: String,
        required: true
    },
    placed: {
        type: Boolean,
        default: false
    },
    company: {
        type: String,
        default: "Not Placed"
    },
    salary: {
        type: Number,
        default: 0
    }
});

module.exports = mongoose.model('Student', studentSchema);