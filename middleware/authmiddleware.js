const jwt = require("jsonwebtoken");

function auth(req, res, next) {
    const token = req.header("Authorization")?.split(" ")[1];
    if(!token) res.status(401).json({message: "No token, authorization denied"});

    try{
        const verified = jwt.verify(token, process.env.JWT_SECRET);
        req.user = verified.id;
        next();
    } catch(err){
        res.status(500).json({error: err});
    }
}

module.exports = auth;