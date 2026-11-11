const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");

// POST /api/auth/login
router.post("/login", async (req, res) => {
  const { username, password } = req.body;

  const validUsername = process.env.ADMIN_USERNAME || "estabrk123";
  const validPassword = process.env.ADMIN_PASSWORD || "123321";

  if (username === validUsername && password === validPassword) {
    const token = jwt.sign(
      { username: validUsername, role: "admin" },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    return res.json({
      success: true,
      token,
      username: validUsername,
    });
  }

  return res
    .status(401)
    .json({ success: false, message: "اسم المستخدم أو كلمة المرور غير صحيحة" });
});

module.exports = router;
