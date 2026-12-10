var express = require('express');
var router = express.Router();

var userModel = require("../databases/userDb");
const { hashSync, compareSync } = require('bcrypt');
const jwt = require("jsonwebtoken")
require("dotenv").config();
const verifyToken = require("../Middlewares/UserAuth")



/* GET users listing. */
router.get('/', function(req, res, next) {
  res.send('respond with a resource');
});


router.post("/saveuserdata", async (req, res) => {
  

  try {
    const { username, email, password } = req.body;
  const existinguser = await userModel.findOne({email :email});

  if(existinguser){
    res.send('user already exists')
    return;
  }



    const hashedPassword = hashSync(password,10);

    const userDetails = await userModel.create({
      username,
      email,
      password : hashedPassword
    });

    res.status(201).send("Account Created Successfully!");
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
});


// router.post("/user-login", async (req, res) => {
//   const { email, password } = req.body;

//   try {
//     const existinguser = await userModel.findOne({ email: email });

//     if (!existinguser) {
//       return res.status(404).send("User does not exist!");
//     }

//     const comparePass = compareSync(password, existinguser.password);

//     if (!comparePass) {
//       return res.status(401).send("Invalid password");
//     }

//     const token = jwt.sign(
//       {
//         username: existinguser.username,
//         email: existinguser.email
//       },
//       process.env.USER_TOKEN_KEY,
//       {
//         expiresIn: "1h"
//       }
//     );



//  res.cookie("token", token, {
//     httpOnly: true,
//     secure: true,
//     sameSite: "none",
//     maxAge: 60 * 60 * 1000,
//     path: "/"
// });

// return res.status(200).json({
//   message: "Login Success!"
// });

//   } catch (error) {
//     console.error(error);
//     return res.status(500).send("Internal server error");
//   }
// });


router.post("/user-login", async (req, res) => {
  const { email, password } = req.body;

  try {
    const existinguser = await userModel.findOne({ email });

    if (!existinguser) {
      return res.status(404).send("User does not exist!");
    }

    const comparePass = compareSync(password, existinguser.password);

    if (!comparePass) {
      return res.status(401).send("Invalid password");
    }

    const token = jwt.sign(
      {
        username: existinguser.username,
        email: existinguser.email
      },
      process.env.USER_TOKEN_KEY,
      {
        expiresIn: "1h"
      }
    );

    return res.cookie("token", token, {
      httpOnly: true,
      secure: true,
      sameSite: "none",
      maxAge: 60 * 60 * 1000,
      path: "/"
    }).status(200).json({
      message: "Login Success!"
    });

  } catch (error) {
    console.error(error);
    return res.status(500).send("Internal server error");
  }
});




router.get("/verify-token", verifyToken, (req, res) => {
  res.status(200).json({
    authenticated: true,
    user: req.user
  });
});




module.exports = router;