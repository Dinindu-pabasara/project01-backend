import User from "../models/user.js";
import bcrypt from "bcrypt";                //libreary ekk hashing kireemt yodaganiiii
import jwt from "jsonwebtoken";             //librery ekk encryption saha decryption sadaha yoda ganiii

export async function createuser(req,res){
    
    try{


        const passwordHash=bcrypt.hashSync(req.body.password, 10)       //create user kiyl thiyana function ek kryathmaka weddiii..function ek thult req eke thiyn psw ek gniii
        const newUser = new User({                                     //10 kiyl kiynne psw ek kochchr hashing matchin walin yanawad kiyn ek
        email:req.body.email,
        firstName:req.body.firstName,
        lastName:req.body.lastName,
        isAdmin:req.body.isAdmin,
        isBlocked:req.body.isBlocked,
        isEmailVerified:req.body.isEmailVerified,
        password:passwordHash

            
    })

    await newUser.save()                                        
    res.json({
        message: "User created successfully..!"
    })
    }catch(error){
        res.json({
            message :"error while creating usser..!!!!!"
        })
    }
}

export async function logingUser(req,res) {             //user kenek login weemt adala codes tika
    try{
        const user = await User.findOne({
            email :req.body.email
        })
        console.log(user)

        if(user == null){
            res.json({
                message:"User not found"
            })
        }else{
            const isPasswordCorrect = bcrypt.compareSync(req.body.password,user.password)   //user.password kiyl kiynne ihalin findone kiyn function ek mgin hoyagththu user
            if(isPasswordCorrect){
                    const payload ={
                        email: user.email,
                        firstName: user.firstName,
                        lastName: user.lastName,
                        isAdmin: user.isAdmin,
                        isBlocked:user.isBlocked,
                        isEmailVerified:user.isEmailVerified,
                        image:user.image
                    }

                    const token=jwt.sign(payload,"project01",{
                        expiresIn:"48h"
                    })                                                                   //project01 kiynne encrypt saha decrypt krn key ekh
                    res.json({
                        token:token,
                        message:"user loging sucessfully...!"
                        
                    })

            }else{
                res.json({
                    message:"incorrect password....!"
                })
            }
        }
        
    }catch(error){
        res.json({
            message:"error loging...!!"
        })
    }
}

export function isAdmin(req){
    if(req.user == null){
        return false;
    }
    if (req.user.isAdmin){
        return true
    }else{
        return false
    }
}