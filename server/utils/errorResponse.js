export const sendServerError = (res, message, error) => {
  const isProd = process.env.NODE_ENV === 'production';
  return res.status(500).json({
    success: false,
    message,
    ...(isProd ? {} : { error: error?.message }),
  });
};
