const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// @desc    Register a new user
// @route   POST /api/auth/register
// @access  Public
async function register(req, res)
{
    try
    {
        const { name, email, password } = req.body;

        if (!name || !email || !password)
        {
            return res.status(400).json({ error: "Name, email and password are required" });
        }

        const existingUser = await User.findOne({ email });
        if (existingUser)
        {
            return res.status(409).json({ error: "User already exists" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const user = new User(
        {
            name,
            email,
            password: hashedPassword,
        });

        await user.save();
        res.json({ message: "User registered successfully" });
    }
    catch (err)
    {
        res.status(500).json({ error: err.message });
    }
}

// @desc    Login user and return JWT
// @route   POST /api/auth/login
// @access  Public
async function login(req, res)
{
    try
    {
        const { email, password } = req.body;

        if (!email || !password)
        {
            return res.status(400).json({ error: "Email and password are required" });
        }

        const user = await User.findOne({ email });
        if (!user) return res.status(404).json({ error: "User not found" });

        const match = await bcrypt.compare(password, user.password);
        if (!match) return res.status(400).json({ error: "Invalid password" });

        const token = jwt.sign(
        { id: user._id },
        process.env.JWT_SECRET,
        { expiresIn: "1h" });

        res.json({ message: "Login successful", token });
    }
    catch (err)
    {
        res.status(500).json({ error: err.message });
    }
}

module.exports = {
    register,
    login,
};

