import express from "express"
import mongoose from "mongoose"
import StudentRouter from "./Routre/studentRouter.js"
import userRouetr from "./Routre/userRouter.js"
import jwt from "jsonwebtoken";
import authenticationUser from "./middlewares/authentication.js";
import product from "./models/product.js";
import productRouter from "./Routre/productRouter.js";

 const app = express()

 const url="mongodb://admin:1234@ac-3isdtrp-shard-00-00.wohyk4c.mongodb.net:27017,ac-3isdtrp-shard-00-01.wohyk4c.mongodb.net:27017,ac-3isdtrp-shard-00-02.wohyk4c.mongodb.net:27017/project01?ssl=true&replicaSet=atlas-htxwjh-shard-0&authSource=admin"
 mongoose.connect(url).then(
    ()=>{
       console.log("conected to mongodb......!")
    }
 )

app.listen(3000,()=>{console.log("server is running on port 3000.....! ")})
app.use(express.json())                //Request ek 
app.use(authenticationUser)

app.use("/students",StudentRouter)
app.use("/users",userRouetr)
app.use("/products",productRouter)


