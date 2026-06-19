import mongoose from 'mongoose'
import bcrypt from 'bcryptjs'

const UserSchema = new mongoose.Schema({
    name:{type:String,required:true},
    email:{type:String,required:true,unique:true},
    password:{type:String,required:true},
    credits:{type:Number,default:20},
})


//hash password before saving
UserSchema.pre('save', async function (){
    if(!this.isModified('password')){
         return;
    }
    const salt = await bcrypt.genSalt(10)
    this.password = await bcrypt.hash(this.password,salt)

       
})

const User = mongoose.model('User',UserSchema);


export default User;