const jwt = require("jsonwebtoken");

// Simple JWT auth middleware.
// Usage example in a route:
// const { protect } = require("../middleware/authMiddleware");
// router.get("/protected", protect, controllerMethod);

function protect(req, res, next)
{
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer "))
    {
        return res.status(401).json({ error: "Not authorized, no token provided" });
    }

    const token = authHeader.split(" ")[1];

    try
    {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.userId = decoded.id;
        next();
    }
    catch (err)
    {
        return res.status(401).json({ error: "Not authorized, token failed" });
    }
}

module.exports = {
    protect,
};

