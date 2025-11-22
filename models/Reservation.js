const mongoose = require('mongoose');
const Workspace = require('./Workspace');

const ReservationSchema = new mongoose.Schema({
    user:{
        type : mongoose.Schema.ObjectId,
        ref : 'User',
        required : true
    },
    workspace:{
        type : mongoose.Schema.ObjectId,
        ref : 'Workspace',
        required : true
    },
    createdAt:{
        type : Date,
        default : Date.now
    },
    apptDate:{
        type : Date,
        required : true
    },
})

module.exports=mongoose.model('Reservation',ReservationSchema);