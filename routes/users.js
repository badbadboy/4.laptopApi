var express = require('express');
var router = express.Router();
const UserModel = require('../models/user.model');

const path = require('path');
const nodemailer = require('nodemailer');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');


/* GET users listing. */
router.get('/', (req, res) => {
  res.send('respond with a resource');
});

router.post('/register', async (req, res) => {
  const { email, pwd } = req.body || {};
  if (!email || !pwd) {
    return res.status(400).send({ message: 'Email and password are required' });
  }
  try{
    let user = await UserModel.findOne({ email });
    if(user){
      return res.status(400).send({message: 'Email already exists'});
    }

    const verifyToken= jwt.sign({email}, process.env.JWT_SECRET, {expiresIn: '1h'});
    let newUser = new UserModel({
      email,
      pwd,
      role: 'user',
      active: false,
      verify_token: verifyToken
    });
    await newUser.save();

    //send activeation mail
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    });

    const link = `${req.protocol}://${req.get('host')}/api/users/verify/${verifyToken}`;
    await transporter.sendMail({
    from: process.env.EMAIL_USER,
    to: email,
    subject: 'Account activation',
    html: `<h2>Activation Account </h2> <p>Please click link to activate your account </p>
    <a href="${link}">Activate</a>`});
    res.status(201).send({message: 'User registered successfully, please check your email to activate account'});
  }catch(err){
    console.error(err);
    res.status(500).send({message: 'Error occurred while registering user'});

  }

});

router.get('/verify/:token', async (req, res) => {
  const  token = req.params.token;

try{
  const decoded = jwt.verify(token, process.env.JWT_SECRET);
  // console.log(decoded);
  const user = await UserModel.findOne({email: decoded.email});
  if(!user){
    return res.status(400).send({message: 'Invalid token'});
  }
  if(user.active){
    return res.status(400).send({message: 'Account already activated'});
  }
  user.active = true;
  user.verify_token = null;
  await user.save();
  return res.status(200).send({message: 'Account activated successfully'});
}catch(err){
  console.error(err);
  return res.status(500).send({message: 'Error occurred while verifying account'});
}
});

router.post('/login', async (req, res) => {
  const { email, pwd } = req.body || {};
  if (!email || !pwd) {
    return res.status(400).send({ message: 'Email and password are required' });
  }
  try{
    const user = await UserModel.findOne({email});
    if(!user){
      return res.status(400).send({message: 'Invalid email or password'});
    }

    if(!user.active){
      return res.status(400).send({message: 'Account not activated'});
    }
    
    const isMatch = await bcrypt.compare(pwd, user.pwd);
    if(!isMatch){
      return res.status(400).send({message: 'Invalid email or password'});
    }
    const token =jwt.sign(
      {id:user._id},
      process.env.JWT_SECRET,
      {expiresIn: '12h'}
    );
    res.status(200).json({message: 'Login successful', token});

  }catch(err){
    console.error(err);
    return res.status(500).send({message: 'Error occurred while logging in'});
  }
});


module.exports = router;
