let mongoose = require('mongoose');
let passportLocalMongoose = require('passport-local-mongoose').default;

let User = mongoose.Schema({
    username: {
        type: String,
        default: "",
        trim:true,
        required: "Username Required"   
    },
    email: {
        type: String,
        default: "",
        trim: true,
        required: "Email Address Required"      
    },
    displayName: {
        type: String,
        default: "",
        trim: true,
        required: "Display Name Required"      
    },
},
{
    Collection: "users"
});

User.plugin(passportLocalMongoose) 
module.exports = mongoose.model("User", User) // Export the mongoose schema