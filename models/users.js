import mongoose from "mongoose";

const userShema = mongoose.Schema(
    {
        email : {
            type : String,
            required : true,
            unique : true
        },
        firstName : {
            type : String,
            required : true
        },
        lastName : {
            type : String,
            required : true
        },
        password : {
            type : String,
            required : true
        },
        role : {
            type : String,
            required : true,
            default : "customer"
        },
        isBlocked : {
            type : Boolean,
            required : true,
            default : false
        }//I didn't add img
    }
);

const User = mongoose.model("user",userShema);

export default User;

