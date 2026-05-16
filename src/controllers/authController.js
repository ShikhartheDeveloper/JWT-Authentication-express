import User from "../model/userModel.js"
import bcrypt from "bcryptjs"
import jwt from 'jsonwebtoken'

const register = async (req,res) =>{
    const {username , password , role} = req.body
    if(!username || !password || !role){
        res.status(401).json({
            message: "Please fill all required details"
        })
    }
    // if user already exist
    const alreadyExist = await User.findOne({username})
    if(alreadyExist){
        res.status(402).json({
            message: "User already exits"
        })
    }

    const salt = await bcrypt.genSalt(10)
    const hashedPassword = await bcrypt.hash(password, salt)

    const newUser = await User.create({username , password : hashedPassword , role})

    if(!newUser){
        res.status(401).json({
            message : "Failed to create user"
        })
    }

    res.status(200).json({
        username : username,
        role : role,
        message : "User created Successfully"
    })
}

const login = async (req,res) =>{
    const {username , password} = req.body
    if(!username || !password){
        res.status(401).json({
            message : "Fill all the details"
        })
    }
    const existUser = await User.findOne({username})
    if(!existUser){
        res.status(404).json({
            message : "User not found"
        })
    }
    const comparePassword = await bcrypt.compare(password, existUser.password)
    if(!comparePassword){
        res.status(401).json({
            message : "invalid credintials"
        })
    }
    const token = jwt.sign(
        {id : existUser._id , role : existUser.role},
        process.env.JWT_SECRET,
        {expiresIn : "1h"}

    )
    res.status(200).json({
        username : username,
        token : token
    })
    
}

const authUsers = {register,login}

export default authUsers