const jwt = require("jsonwebtoken");
const User = require("../models/User");

// =========================
// 1. PROTECT MIDDLEWARE
// =========================
exports.protect = async (req, res, next) => {
  let token;

  // Lấy token từ header Authorization
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    try {
      token = req.headers.authorization.split(" ")[1];

      // Giải mã token
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Tìm user theo ID trong token
      req.user = await User.findById(decoded.id).select("-password");

      return next();
    } catch (err) {
      return res.status(401).json({
        message: "Token không hợp lệ hoặc đã hết hạn",
      });
    }
  }

  if (!token) {
    return res
      .status(401)
      .json({ message: "Không có quyền truy cập, không tìm thấy token" });
  }
};

// =========================
// 2. AUTHORIZE MIDDLEWARE
// =========================
exports.authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res
        .status(401)
        .json({ message: "Không xác định được người dùng" });
    }

    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        message: `Vai trò '${req.user.role}' không có quyền thực hiện chức năng này`,
      });
    }

    next();
  };
};
