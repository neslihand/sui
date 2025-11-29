export const validateZKLogin = (req, res, next) => {
  const { idToken } = req.body;

  if (!idToken || typeof idToken !== 'string') {
    return res.status(400).json({
      success: false,
      error: 'Geçerli ID token gerekli'
    });
  }

  next();
};

export const validateRefreshToken = (req, res, next) => {
  const { refreshToken } = req.body;

  if (!refreshToken || typeof refreshToken !== 'string') {
    return res.status(400).json({
      success: false,
      error: 'Geçerli refresh token gerekli'
    });
  }

  next();
};