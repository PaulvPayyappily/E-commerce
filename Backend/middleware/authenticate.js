const jwt = require('jsonwebtoken')

function authenticate(req, res, next) {

    const authHeader = req.headers.authorization;
    console.log('authHeader',authHeader)

    if (authHeader) {

        let token = authHeader.split(' ')[1];
        console.log('token',token)

        try {
            const decode = jwt.verify(token, 'SECRETKEY066');
            console.log('decode',decode)

            if (decode) {
                req.email = decode.user.email;
                next();

            } else {
                return res.status(401).json({ error: 'Invalid token' });

            }

        } catch (err) {
            return res.status(401).json({ error: 'Invalid token' });

        }

    } else {
        return res.status(401).json({ error: 'Authorization header missing' });

    }
}

module.exports = authenticate;
