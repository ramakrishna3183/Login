const {defacult: mongoose} = require('mongoose');


const userSchema = new mongoose.Schema({
    username:{
        type:String,
        required:true,
    },
    email:{
        type:String,
        required:true,
        unique:true,
    },
    password:{
        type:String,
        required:true,
    },
    role:{
        type:String,
        default:"user",
    }

})

const UserModel = mongoose.model.user || mongoose.model("user",userSchema);

export default UserModel