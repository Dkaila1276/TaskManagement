const express = require('express');
const { body } = require('express-validator');
const userController = require('../controllers/authController');
const validate = require('../middleware/validate');

const router = express.Router();

router.post(
  '/register',
  userController.register
);

router.post(
  '/login',userController.login
);

module.exports = router;
