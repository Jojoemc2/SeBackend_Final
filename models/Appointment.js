const mongoose = require('mongoose');
const Hospital = require('./Hospital');

const AppointmentSchema = new mongoose.Schema({
    appData:{
        type : Date,
        Require : true
    },
    user:{
        type : mongoose.Schema.ObjectId,
        ref : 'User',
        Require : true
    },
    hospital:{
        type : mongoose.Schema.ObjectId,
        ref : 'Hospital',
        Require : true
    },
    createdAt:{
        type : Date,
        default : Date.now
    },
})

module.exports=mongoose.model('Appointment',AppointmentSchema);