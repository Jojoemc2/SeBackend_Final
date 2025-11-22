const Workspace = require('../models/Workspace');
const Reservation = require('../models/Reservation');

exports.getWorkspaces= async (req,res,next) => {
    let query;

    const reqQuery ={...req.query};

    const removeFields =['select','sort','page','limit'];

    removeFields.forEach(param=> delete reqQuery[param])

    console.log(reqQuery);

    let queryStr=JSON.stringify(reqQuery);
    queryStr =queryStr.replace(/\b(gt|gte|lt|lte|in)\b/g,match =>`$${match}`);

    query = Workspace.find(JSON.parse(queryStr)).populate('reservations');

    if(req.query.select){
        const fields=req.query.select.split(',').join(' ');
        query = query.select(fields);
    }

    if(req.query.sort){
        const sortBy=req.query.sort.split(',').join(' ');
        query = query.select(sortBy);
    } else {
        query = query.sort('-createdAt');
    }

    const page = parseInt(req.query.page,10)|| 1;
    const limit =parseInt(req.query.limit,10)|| 25;
    const startIndex=(page-1)*limit;
    const endIndex = page*limit;

    try {
        const total = await Workspace.countDocuments();
        query = query.skip(startIndex).limit(limit);

        const workspaces = await query;

        const pagination = {};
        if (endIndex<total){
            pagination.next={
                page:page+1,
                limit
            }
        }
        if (startIndex>0){
            pagination.prev={
                page:page-1,
                limit
            }
        }

        res.status(200).json({
            success:true,
            count : workspaces.length,
            data : workspaces
        })
    } catch (error) {
        res.status(400).json({success:false})
    }
}

exports.getWorkspace= async (req,res,next) => {
    try {
        const workspace = await Workspace.findById(req.params.id)
        if(!workspace){
            return res.status(400).json({success:false})
        }
        res.status(200).json({success : true , data : workspace})
    } catch (error) {
        res.status(400).json({success:false})
    }
}

exports.createWorkspace= async (req,res,next) => {
    const workspace = await Workspace.create(req.body);
    res.status(201).json({
        success: true,
        data: workspace
    });
}

exports.updateWorkspace=async (req,res,next) => {
    try {
        const workspace = await Workspace.findByIdAndUpdate(req.params.id , req.body,{
            new : true,
            runValidators :true
        });
        if(!workspace){
            return res.status(400).json({success:false})
        }
        res.status(200).json({success : true , data : workspace})
    } catch (error) {
        res.status(400).json({success:false})
    }
}

exports.deleteWorkspace= async (req,res,next) => {
    try {
        const workspace = await Workspace.findById(req.params.id);
        if(!workspace){
            return res.status(404).json({success:false, message:`Workspace not found with id of ${req.params.id}`});
        }
        await Reservation.deleteMany({workspace : req.params.id});
        await Workspace.deleteOne({ _id : req.params.id});
        res.status(200).json({success : true , data : {}})
    } catch (error) {
        res.status(400).json({success:false})
    }
}