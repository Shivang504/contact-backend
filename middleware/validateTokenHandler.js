const asyncHandler = require('express-async-handler');
const jwt = require('jsonwebtoken');


const validateToken = asyncHandler((req,res)=>{
    let token;
    const headers = req.headers;
    if(headers.authorization && headers.authorization.startsWith('Bearer')){
        try {
            token = headers.authorization.split(' ')[1];
            const decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);
            console.log(decoded);
            req.user = decoded.user;
            next();
        } catch (error) {
            res.status(401);
            throw new Error('Not authorized');
        }
    }
    if(!token){
        res.status(401);
        throw new Error('Not authorized, no token');
    }
})

module.exports = validateToken;