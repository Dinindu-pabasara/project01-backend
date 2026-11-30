import { json } from "express";
import product from "../models/product.js";
import { isAdmin } from "./userController.js";


export async function createProduct(req,res){
   if(!isAdmin(req)){
    res.status(403).json({
        message:"Acess Deinied.Admins only can create product items.....!"
    }) 
    return
   }
    try{
        const newProduct= new product({
            productId:req.body.productId,
            name:req.body.name,
            altNames:req.body.altNames,
            price:req.body.price,
            labelledPrice:req.body.labelledPrice,
            description:req.body.description,
            images:req.body.images,
            brand:req.body.brand,
            model:req.body.model,
            category:req.body.category,
            isAvailable:req.body.isAvailable,
            stock:req.body.stock
        })

        const exitingProduct = await product.findOne({
            productId:req.body.productId
        })

        if(exitingProduct != null){
            res.status(400).json({
                message:"Product with this productId already exit...!"
            })
            return
        }

        await newProduct.save()
        res.json({
            message:"Product create successfully.......!!"
        })

    }catch(error){

        res.status(500).json({
            message:"Error creating product...!"
        })
        return
    }
}


export async function getAllProducts(req,res){
    try{
        if(isAdmin(req)){                                   //admin kenek nm avalible saha avelible nowan siyalu product wla wisthr laba deema
            const products = await product.find()
            res.json(products)
        }else{                                              // admin nowan kenekun nm avalible product pamanak labaadeem
             const products = await product.find({isAvalible:true})
             res.json(products)
        }

    }catch(error){
        res.status(500).json({
            message:"Error fetching products...!!"
        })
    }
    
}

export async function deleteProduct(req,res) {
    if(!isAdmin(req)){
        res.status(403).json({
            message:"You can not access to delete product items.....!!!"
        })
        return
    }

    try{
        await product.deleteOne({
                productId:req.params.productId
            })
            res.json({
                message:"Product deleted succseesfully..............!"
            }
            )

    }catch(error){
        res.json({
            message:"Error deleting product..!!!!!!!"
        })
    }
}

export async function updateProduct(req,res) {

    if(!isAdmin(req)){
        res.status(403),json({
            message:"Access Denied!!!!..Only Admin can update the product...!!!!"
        })
        return
    }

    try{
        await product.updateOne({
            productId:req.params.productId
        },{

            name:req.body.name,
            altNames:req.body.altNames,
            price:req.body.price,
            labelledPrice:req.body.labelledPrice,
            description:req.body.description,
            images:req.body.images,
            brand:req.body.brand,
            model:req.body.model,
            category:req.body.category,
            isAvailable:req.body.isAvailable,
            stock:req.body.stock
        })
        res.json({
            messsage:"Update completed...!!"
        })


    }catch(error){
        res.json({
            message:"Error update users.......!!!!!!!!!!!!"
        })
    }
    
}
export async function getProductById(req,res){
    try{
        const product=product.findOne({
        productId:req.params.productId

    })
    if(product==null){
        res.status(404).json({
            message:"Product not found....!!!!!"
        })
    }else{
        if(product.isAvailable){
            res.json(product)
        }else{
            if(isAdmin(req)){
                res.json(product)
            }else{
                res.json({
                    message:"Access denied.....!!!!"
                })
            }
        }

    }
    }catch(error){
        res.json({
            message:"Error......!!!!!!"
        })
    }

}