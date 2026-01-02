import User from "../models/User.js"
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'

export const login = async (req, res) => {
    try {

       const {email, password} =  req.body

       const userExist =  await User.findOne({email})

       if(!userExist)
       {
        res.json({
            status: false,
            message: "User not Found."
        })
       }

      const checkPass =  await bcrypt.compare(password, userExist.password)

      if(!checkPass)
      {
        res.json({
            status: false,
            message: "Credentials does not match"
        })
      }

        const token = jwt.sign({
            id: userExist._id.toString(),
            username : userExist.username,
            email : userExist.email,
            role : userExist.role,
            address : userExist.address,
        }, process.env.SECRET, {
            expiresIn: "10h"
        })

        const obj = {
            username : userExist.username,
            email : userExist.email,
            role : userExist.role,
            address : userExist.address,
        }

        res.json({
            status: true,
            data: {
                user: obj,
                token
            }
        })
    } catch (error) {
        res.json({
            status: false,
            message: "Server Error"
        })
    }
}

export const register = async (req, res) => {
    try {
        const {username, email, password, address, role} = req.body

      const userExist = await User.findOne({email})

      if(userExist)
      {
        res.json({
            status: false,
            message: "User already Exist with this email"
        })
      }

      const hashPassword = await bcrypt.hash(password, 10)

     await User.create({username, email, password: hashPassword, address, role })

     res.json({
        status: true,
        message: "User Successfull Created."
     })

    } catch (error) {
        res.json({
            status: false,
            message: "Server Error --- Login Route"
        })
    }
}