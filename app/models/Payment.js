import mongoose from "mongoose";
const PaymentSchema = new mongoose.Schema({
    userId:{
        type:String,
    
    },
    amount:{
        type:Number,
        
    },
    to_user:{
        type:String,
        
    },
    createdOn:{
        type:Date,
        default:Date.now

    },
    oid:{
        type:String,
        

    },

    done:{
        type:Boolean,
        default:false,
    }
});


export default mongoose.models.Payment || mongoose.model("Payment",PaymentSchema);