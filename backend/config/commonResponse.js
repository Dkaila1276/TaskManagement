
exports.error = (res, message, statusCode = 400) => {
  const resData = {
    error: true,
    message: message,
    statusCode: statusCode,
  };
  return res.status(statusCode).json(resData);
};

exports.success = (res, statusCode = 200, data = {},message) => {
  const resData = {
    error: false,
    message: message,
    statusCode: statusCode,
    data,
  };
  return res.status(statusCode).json(resData);
};


exports.customResponse = (res, statusCode = 200, data = {}, message) => {
  const resData = {
    error: true,
    message: message,
    statusCode: statusCode,
    data,
  };
  return res.status(statusCode).json(resData);
};

exports.customErrorResponse = (res, statusCode = 501,message,errors = {}) => {
  const resData = {
    error: true,
    statusCode: statusCode,
    message: message,
    errors,
  };
  return res.status(statusCode).json(resData);
  
};




