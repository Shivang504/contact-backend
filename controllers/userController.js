const asyncHandler = require('express-async-handler');
const User = require('../models/userModel');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');

// @desc regsite a user
//@ GET /api/users/register
//@access public

const registerUsers = asyncHandler(async (req, res) => {
  const { username, email, password } = req.body;
  if (!username || !email || !password) {
    res.status(400);
    throw new Error('All fields are mandotary');
  }
  const userAvailable = await User.findOne({ email });
  if (userAvailable) {
    res.status(400);
    throw new Error('User already register!');
  }
  //hash passowrd
  const hashedPassword = await bcrypt.hash(password, 10);
  console.log('Hashed Passowrd: ', hashedPassword);
  const user = await User.create({
    username,
    email,
    password: hashedPassword,
  });
  console.log(`user created ${user}`);
  if (user) {
    res.status(201).json({ _id: user.id, email: user.email });
  } else {
    res.status(400);
    throw new Error('User data is not valid');
  }
  res.json({ message: 'Register the user' });
});

// @desc login a user
//@ GET /api/users/login
//@access public

const loginUsers = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    res.status(400);
    throw new Error('all fields are mandatory');
  }
  const user = await User.findOne({ email });
  //compare passowrd with hashed passowrd
  if (user && (await bcrypt.compare(password, user.password))) {
    const accessToken = jwt.sign(
      {
        user: {
          username: user.username,
          email: user.email,
          id: user.id,
        },
      },
      process.env.ACCESS_TOKEN_SECRET,
      { expiresIn: '1m' }
    );
    return res.status(200).json({ accessToken });
  } else {
    res.status(401);
    throw new Error('email or password is not valid');
  }
  res.json({ message: 'login  the user' });
});

// @desc cuerrent a user
//@ GET /api/users/current
//@access public

const currentUsersInfo = asyncHandler(async (req, res) => {
  res.json({ message: 'current  the user information' });
});

module.exports = { registerUsers, loginUsers, currentUsersInfo };
