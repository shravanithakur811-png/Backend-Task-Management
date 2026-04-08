
const express = require('express')
const taskController = require('../controllers/taskController')
const {auth,admin} = require('../middleware/auth')
const upload = require('../middleware/multer')
const router = express.Router()

router.post(
    '/create',
    auth,
    admin,
    upload.single('attachment'), // 👈 multer here
    taskController.createTask
)
router.get('/getAllTasks', taskController.getAllTasks)

// update task 

router.put("/updateTaskByAdmin/:task_ID", auth, admin, taskController.updateTaskByAdmin)
router.patch("/update_my_task/:taskID", auth,taskController.update_my_task)


// delete task 

router.delete('/deleteTask/:task_ID', auth, admin, taskController.deleteTask)
// gettask by id important 
// router.get('/getTask/:ID')
router.get('/getTask/:ID', auth, taskController.getTaskById)



module.exports = router
