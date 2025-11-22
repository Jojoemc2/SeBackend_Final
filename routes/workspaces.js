const express = require('express');
const {getWorkspaces,getWorkspace,createWorkspace,updateWorkspace,deleteWorkspace} = require('../controllers/workspace');

const reservationRouter = require('./reservations');
const router = express.Router();
const {protect, authorize}=require('../middleware/auth') 


router.use('/:workspaceId/reservations/',reservationRouter)
router.route('/').get(getWorkspaces).post(protect, authorize('admin') ,createWorkspace);
router.route('/:id').get(getWorkspace).put(protect,authorize('admin') , updateWorkspace).delete(protect, authorize('admin') , deleteWorkspace);


module.exports = router;