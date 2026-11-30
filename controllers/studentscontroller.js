import Student from "../models/Student.js"


export function createstudent(req,res){             //user gen laben request eke tokam ekk nethnam e usert student kenek create kereemt nohakii..
    if(req.user==null){
        res.json({
            message:"Unautharized Acces...You need to login befor creating student...!!"
        })
        return
    }



    const newStudent = new Student({
        name : req.body.name,
        age : req.body.age,
        city :req.body.city
    })
    newStudent.save().then(
        ()=>{
            res.json({
                message:"saved succsessfully..........!"
            })
            
        }
    )
    console.log("post request recived successfully...!")
    
    }


   export function getstudent(req,res){
        Student.find().then(
            (student)=>{
                res.json(student)
            }
        )
    }
    