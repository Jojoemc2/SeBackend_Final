const mongoose = require('mongoose');

const WorkspaceSchema = new mongoose.Schema({
    name:{
        type: String,
        required: [true,'Please add a name'],
        unique : true,
        trim : true,
        maxlength : [50,'Name can not be more than 50 characters']
    },
    address:{
        type: String,
        required : [true ,'Please add an address']
    },
    tel:{
        type: String,
        required : [true ,'Please add an telephone number']
    },
    open_time:{
        type: String,
        required : [true ,'Please add an open time'],
        // Validate HH:mm (24-hour format)
        match: [
            /^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, 
            'Please add a valid open time (HH:mm)'
        ]
    },
    close_time:{
        type: String,
        required : [true ,'Please add an close time'],
        // Validate HH:mm (24-hour format)
        match: [
            /^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, 
            'Please add a valid close time (HH:mm)'
        ]
    },
},{
    toJSON: {virtuals : true},
    toObject: {virtuals :true}
});

WorkspaceSchema.virtual('reservations',{
    ref : 'Reservation',
    localField: '_id',
    foreignField : 'workspace',
    justOne : false
});

module.exports = mongoose.model('Workspace',WorkspaceSchema);