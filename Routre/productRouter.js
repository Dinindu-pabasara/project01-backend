import express from "express"
import { createProduct, deleteProduct, getAllProducts, getProductById, updateProduct } from "../controllers/productController.js"

const productRouter=express.Router()

productRouter.get("/",getAllProducts)
productRouter.post("/",createProduct)
productRouter.delete("/:productId",deleteProduct)               //product id ek request eke body ek thula json widihata nethuw 
productRouter.put("/:productId",updateProduct)
productRouter.get("/:productid",getProductById)
export default productRouter                           //productid ek link ekenm genn ganeemt : bhawitha we..
                                                       //: pasuwa aththe parameter ekk bawa danweemt : bhawitha kri