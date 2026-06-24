const router = require("express").Router();
const userRoute = require('./authRoutes');
const taskRoute = require('./taskRoutes')

router.use('/auth',userRoute);
router.use("/tasks",taskRoute);

module.exports = router;