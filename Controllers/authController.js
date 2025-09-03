const User = require("../Models/User");
const generateToken = require("../Utils/generateToken");


// Signup
exports.signup = async (req, res) => {
    try {
        const { name, email, password, role } = req.body;

        // Prevent users from directly signing up as admin unless allowed
        let assignedRole = "user"; 

        // Allow admin creation only if ENV or first user
        if (role === "admin" && process.env.ALLOW_ADMIN_SIGNUP === "true") {
            assignedRole = "admin";
        }

        const user = await User.create({ name, email, password, role: assignedRole });

        res.status(201).json({
            success: true,
            token: generateToken(user._id, user.role),
            user
        });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};




// sign in
exports.login = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        // if user exist with email and password
        const user = await User.findOne({ email });
        if (!user) return res.status(400).json({ message: "Invalid email or password" });

        // check user password
        const isMatch = await user.comparePassword(password);
        if (!isMatch) return res.status(400).json({ message: "Invalid email or password" });

        // token
        const token = generateToken(user.id, user.role);

        res.json({ token });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};



// profile

exports.getProfile = async(req, res)=>{
    try {
        const user = await User.findById(req.user.id).select("-password");

        res.json(user);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}