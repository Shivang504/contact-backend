const express = require('express');
const { registerUsers, loginUsers, currentUsersInfo } = require('../controllers/userController');
const validateToken = require('../middleware/validateTokenHandler');

const router = express.Router();

router.post('/register', registerUsers);

router.post('/login', loginUsers);

router.get('/current', validateToken, currentUsersInfo);

module.exports = router;
