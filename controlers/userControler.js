import User from "../models/users.js";
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';


export function createUser(req,res){
    if(req.body.role == "admin"){
        if(req.user != null){
            if(req.user.role != "admin"){
                 res.status(403).json({
                    massage : "You are not authorized to create an admin accounts."
                })
                return
            }

        }else{
        res.status(403).json({
                 massage : "You are not authorized to create an admin accounts. Plese login first"
            })
            return

        }
    }

    const hashedPassword = bcrypt.hashSync(req.body.password, 10)

    const user = new User(
        {
            firstName : req.body.firstName,
            lastName : req.body.lastName,
            email : req.body.email,
            password : hashedPassword,
            role : req.body.role,
            
        }
    )

    user.save().then(
        ()=>{
            res.json({
                massage : "user add successfully"
            })
        }
        ).catch(
            ()=>{
                res.json({
                    massage : "Failed to add user"
                })
            }
        )
    
}

export function loginUser(req,res){
    const email = req.body.email
    const password = req.body.password

    User.findOne({email:email}).then(
        (user)=>{
           if(user == null){
            res.status(404).json({
                massage : "User not found"
            })
           }else{
            const isPasswordCorrect = bcrypt.compareSync(password,user.password)
            if(isPasswordCorrect){

                const token = jwt.sign(
                    {
                        email : user.email,
                        firstName : user.firstName,
                        lastName : user.LastName,
                        role : user.role
                    },
                    "cbs.batchFive@2025"
                )

                res.json({
                    massge : "Login successful",
                    token : token
                })
            }else{
                res.status(401).json({
                    massage : "Invalied password"
                })
            }
           }
        }
    )
}

export function isAdmin (req,res){
    if (req.user == null){
        return false
    }if (req.user.rele != "admin"){
        return false
    }
        return true
}