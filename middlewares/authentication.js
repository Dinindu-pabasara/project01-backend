import jwt from "jsonwebtoken";

export default function authenticationUser(req,res,next){
      
      const header =req.header("Authorization")
      console.log(header)

      if(header!=null){                            //kalin log una user kenek ge request eka gana check krl baleema.

         const token=header.replace("Bearer ","")

         jwt.verify(token,"project01",          //decryption kireema
            (error,decoded)=>{
               if(decoded == null){          //request eke ewan token ek waradi nm invalid kiyl print krnn
                  res.json({
                     message:"invalid token...please login again...!!"
                  })
               }else{

                  req.user=decoded
                  next()
               }
            }
         )


      }else{
         next()               //header ek null unoth nethnam user request eke token ekk nethi unoth next() wita yuthuiii..samahara wita request eke ewanne login wenn puluwn nisaaaa
      }
   }