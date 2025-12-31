import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import User from '../models/user.model.js'

const signup = async (req, res) => {
  try {
    const { name, email, password } = req.body;


    if (!email || !password) {
      return res.status(400).json({ message: 'Required missing email password' })
    }
    const existingUser = await User.findOne({ email })

    if (existingUser) {
      return res.status(409).json({ message: "user already exists" })
    }

    const hashedPassword = await bcrypt.hash(password, 10)



    const user = new User({ name, email, password: hashedPassword })

    await user.save()
    res.status(201).json({ message: "Signup successfully", user })
  }
  catch (error) {
    res.status(500).json({ error: "Failed to signup", err: error.message })
  }
};


const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required"
      });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({
        message: "USER NOT FOUND !"
      });
    }

    const isValid = await bcrypt.compare(password, user.password);
    if (!isValid) {
      return res.status(401).json({
        message: "Invalid  password"
      });
    }


    await user.save();

    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: "1h" });

    res.status(200).json({
      message: "Login successful",
      token
    });

  } catch (err) {
    res.status(500).json({
      error: err.message
    });
  }
};
export default {
  signup,
  login
}
