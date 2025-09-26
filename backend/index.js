const express = require("express");
const app = express();
const cors = require("cors");
const { dbConnection } = require("./database/db");
const User = require("./database/models/User");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

dbConnection();

app.get("/", (req, res) => {
  res.send("Hello World");
});

app.post("/register", async (req, res) => {
  try {
    const { firstName, lastName, email, password } = req.body;
    if (!(firstName && lastName && email && password)) {
      return res.status(400).send("Please enter all the information");
    }
    const existingUser = await User.findOne({ email: email });
    if (existingUser) {
      return res.status(400).send("Email already exists");
    }
    const hashPassword = bcrypt.hashSync(password, 10);

    const user = await User.create({
      firstName: firstName,
      lastName: lastName,
      email: email,
      password: hashPassword,
    });

    const token = jwt.sign({ id: user._id, email }, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });
    user.token = token;
    user.password = undefined;
    res.status(200).json({
      message: "You have succesffully registerd",
      user,
    });
  } catch (error) {
    console.log(error);
    console.log("Error in registering");
  }
});

app.listen(3000, () => {
  console.log("Server is up and running at port 3000");
});
