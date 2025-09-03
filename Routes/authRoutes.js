const express = require("express");
const { signup, login, getProfile } = require("../Controllers/authController");
const { protect, authorize } = require("../Middleware/authMiddleware");

const router = express.Router();

router.post("/signup", signup);
router.post("/login", login);
router.get("/profile", protect, getProfile);

//  only admin can access this
router.get("/admin", protect, authorize("admin"), (req, res) => {
    res.json({ message: "Welcome Admin!" });
});


// Only users can access
router.get("/user", protect, authorize("user"), (req, res) => {
    res.json({ message: "Welcome User!" });
});

module.exports = router;
