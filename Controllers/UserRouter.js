const User = require("../models/User");
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const Register = async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ message: "All fields are required" });
  }

  let user= await User.findOne({ email });
  if (user) {
    return res.status(400).json({ message: "User already exists" });
  }
  const HashPassword = await bcrypt.hash(password, 10);

  user = new User({ name, email, password: HashPassword });

  res.status(201).json({ message: "User registered successfully", user });

}

const Login = async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ message: "All fields are required" });
  }

  const user = await User.findOne({ email });
  if (!user) {
    return res.status(400).json({ message: "User does not exist" });
  }
  const validPass = await bcrypt.compare(password, user.password);
  if (!validPass) {
    return res.status(400).json({ message: "Invalid password" });
  }
  
  const token = jwt.sign({userId: user._id}, process.env.JWT_SECRET, {expiresIn: '1h'});
  res.status(200).json({ message: "User logged in successfully", user,token });
}

module.exports = { Register ,Login};

