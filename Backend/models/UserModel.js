import mongoose from "mongoose"

const userSchema = new mongoose.Schema({
    name:{type:String,required:true},
    email:{type:String,required:true,unique:true,index:true},
    password:{type:String,required:true},
    cartData:{type:Object,default:{}},
    likedFoods:{type:Object,default:{}},
    likedRestaurants:{type:Object,default:{}},
    phone:{type:String,default:""},
    bio:{type:String,default:"Food enthusiast who loves exploring new restaurants and cuisines."},
    addresses:{type:Array,default:[]},
    defaultLocation:{
      locality: { type: String, default: "Wakad" },
      city: { type: String, default: "Pune" },
      coordinates: { type: [Number], default: [73.7667, 18.5987] } // [lng, lat]
    },
    profileImage:{type:String,default:""},
    isAdmin: { type: Boolean, default: false } 
},{minimize:false, timestamps: true})

userSchema.index({ email: 1 });
userSchema.index({ "defaultLocation.locality": 1 });

const UserModel = mongoose.models.user || mongoose.model("user",userSchema);
export default UserModel;