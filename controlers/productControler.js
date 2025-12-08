import Product from "../models/products.js";
import { isAdmin } from "./userControler.js";

export async function getProducts(req,res){
    try{
        if (isAdmin(req)){
            const products = await Product.find()
            res.json(products)
        }else{
            const products = await Product.find({isavailable : true})
            res.json(products)
        }

    }catch(err) {
        res.jason({
            massage : "Failed to get products",
            error : err
        })
    }
}

export function saveProducts(req,res){
    if (!isAdmin(req)){
        res.status(403).json({
            massage : "you are not authorized to add a product"
        })
        return
    }
    
    console.log(req.body)

    const product = new Product(
        req.body
    );
    
    product.save().then(()=>{
        res.json({
            massage : "Product added successfully"
        });
    }).catch(()=>{
        res.json({
            massage : "Failed save product"
        })
    });
}

export async function deleteProduct(req,res){
    if(!isAdmin(req)){
        res.status(403).json({
            massage : "You are not authorized to delete a product"
        })
        return
    }
    try{

    await Product.deleteOne({productId:req.params.productId})
    res.json({
        massage : "Product deleted successfuly"
    })
    }catch(err){
        res.json({
            massage : "Failed to delete product",
            error : err
        })
    }
}