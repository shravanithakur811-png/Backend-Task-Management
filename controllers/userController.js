const bcryptjs = require('bcryptjs')
const jwt = require('jsonwebtoken')
require('dotenv').config()
const User = require('../models/userModel')

async function register(req, res) {
    const { name, email, password, contactNumber } = req.body
    try {

        regUser = await User.findOne({ where: { email: email } })
        console.log(regUser)
        if (regUser) {
            res.status(400).send({ msg: "email already registered" })
        } else {
            const salt = await bcryptjs.genSalt(8)
            const hashPassword = await bcryptjs.hash(password, salt)

            newUser = await User.create({
                name: name,
                email: email,
                password: hashPassword,
                contactNumber: contactNumber
            })
            res.status(200).send({ success: true, msg: "registered successfully" })
        }
    } catch (error) {
        res.status(500).send({ success: false, msg: "Server Error" })

    }
}

async function login(req, res) {
  try {

    const { email, password } = req.body

    const user = await User.findOne({
      where: { email }
    })

    console.log(user) // shows in terminal

    if (!user) {
      return res.status(404).send({
        success: false,
        msg: "User not found"
      })
    }

    res.send({
      success: true,
      msg: "Login successful",
      user
    })

  } catch (error) {
    console.log(error)
    res.status(500).send({
      success: false,
      msg: "Server Error"
    })
  }
}

async function getUserInfo(req, res) {
    try {
        const ID = req.user.ID
        const loggedUserInfo = await User.findByPk(ID, {
            attributes: {
                exclude: ["password"]
            }
        })
        res.status(200).send({ user: loggedUserInfo, success: true })
    } catch (error) {
        res.status(500).send({ success: false, msg: "Server Error" })

    }
}

async function getAllUsers(req, res) {
    try {

        const users = await User.findAll({
            attributes: ['id', 'name'] // only names (and id useful for assign)
        })

        res.status(200).send({
            success: true,
            users: users
        })

    } catch (error) {
        res.status(500).send({ success: false, msg: "Server Error" })
    }
}

function updateUser(req,res){
    try{
        res.status(200).send({success:true})
    }catch (error) {
        res.status(500).send({ success: false, msg: "Server Error" })

    }
}

module.exports = {
    register,
    login,
    getUserInfo,
    updateUser,
    getAllUsers
}


// {
//     "name":"John",
//     "email":"john@gmail.com",
//     "password":"john123",
//     "contactNumber":"1234567890"
// }
// {
//     "name":"tom",
//     "email":"tom@gmail.com",
//     "password":"tom123",
//     "contactNumber":"1234554123"
// }
// {
//     "name":"admin",
//     "email":"admin@gmail.com",
//     "password":"admin123",
//     "contactNumber":"1523649870"
// }