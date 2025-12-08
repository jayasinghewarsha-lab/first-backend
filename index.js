import express from 'express';
import bodyparser from 'body-parser';
import mongoose from 'mongoose';
import productRouter from './routers/productrouter.js';
import userRouter from './routers/userrouter.js';
import jwt, { decode } from 'jsonwebtoken';

//mongodb+srv://admin:123@cluster0.xmwaq9c.mongodb.net/?appName=Cluster0

const app = express();

app.use(bodyparser.json());

app.use(
    (req,res,next)=>{
        const tokenString = req.header("Authorization")
        if(tokenString!=null){
            const token = tokenString.replace("Bearer ","")
            
            jwt.verify(token,"cbs.batchFive@2025",
                (err,decoded)=>{
                    if(decoded != null){
                        req.user = decoded
                        next()
                    }else{
                        res.status(403).json({
                            massege : "Invalied token"
                        })
                    }
                }
            )
        }else{
            next()
        }
        
    }
)


mongoose.connect("mongodb+srv://admin:123@cluster0.xmwaq9c.mongodb.net/?appName=Cluster0")
.then(()=>{
    console.log("Connect to the database")
}).catch(()=>{
    console.log("Database conection failed")
});

app.use("/product",productRouter);
app.use("/user",userRouter);

app.listen(3000,()=>{
    console.log("hello world")
    }
); 