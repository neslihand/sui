export const successResponse = (message, data = null) => {
  return {
    success: true,
    message,
    data,
    timestamp: new Date().toISOString()
  };
};

export const errorResponse = (message) => {
  return {
    success: false,
    error: message,
    timestamp: new Date().toISOString()
  };
};