const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    username:{
        type:String,
        require:true,
        unique:true
    },
    email:{
       type:String,
       require:true,
       unique:true
    },
    password:{
        type:String,
    },
    fullName:{
        firstName:{
            type:String,
            require:true
        },
        lastName:{
            type:String,
            require:true
        }
    },
    role:{
        type:String,
        enum:["user","plus"],
        default:"user"
    }
})


module.exports = mongoose.model("user",userSchema)