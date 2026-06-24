const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const userService = require('../services/user.service');
const commonResponse = require('../config/commonResponse')

const generateToken = (userId) => {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '24h',
  });
};

// exports.register = async (req, res, next) => {
//   try {
//     const { name, email, password } = req.body;

//     const existingUser = await User.findOne({ email });
//     if (existingUser) {
//       return res.status(400).json({
//         success: false,
//         message: 'Email already registered.',
//       });
//     }

//     const user = await User.create({ name, email, password });
//     const token = generateToken(user._id);

//     res.status(201).json({
//       success: true,
//       message: 'Registration successful',
//       data: {
//         user: {
//           id: user._id,
//           name: user.name,
//           email: user.email,
//         },
//         token,
//       },
//     });
//   } catch (error) {
//     next(error);
//   }
// };


 exports.register = async (req, res, next) => {
    try {
      let isExist = await userService.findUniqueUser(req.body.email);
  
      if (isExist) {
        errors.email = "This email is already added."
      }
  
      if (!isValid || !isEmpty(errors)) {
        return commonResponse.customErrorResponse(res, 422, "Invalid Data", errors);
      }
  
      const data = await userService.createUser(req.body);
      return commonResponse.success(res, 200, data, "User Created Successfully");
    } catch (error) {
      console.error(error);
      return next(error);
    }
  };

exports.login = async (req, res, next) => {
    try {
      const email = req.body.email;
      const password = req.body.password;

      const userData = await userService.login(email);
  
      if (!userData) {
        return commonResponse.customErrorResponse(res, 404, "User Not Found");
      }
  
      const passwordMatch = await bcrypt.compare(password, userData.password);
  
      if (!passwordMatch) {
        return commonResponse.customErrorResponse(res, 404, "Password does not match");
      }
  
      const payload = {
        email: userData.email,
        user_id: userData._id,
      };
  
      const token = await jwt.sign(payload, "Secret Key", { expiresIn: "24h" });
      const user = userData.toObject();
      delete user.password;
      return commonResponse.success(res, 200, { user ,token }, "Logged In Successfully");
    } catch (error) {
      console.error(error);
      return next(error);
    }
  };

