const sendResponse = (res, statusCode, message, data, meta) => {
  const response = {
    success: statusCode >= 200 && statusCode < 300,
    message,
  };

  // Only add data if exists
  if (data !== undefined) {
    response.data = data;
  }

  // Only add meta if exists
  if (meta !== undefined) {
    response.meta = meta;
  }

  return res.status(statusCode).json(response);
};

module.exports = sendResponse;