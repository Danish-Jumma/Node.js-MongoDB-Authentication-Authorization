const mongoose = require("mongoose");
const bcrypt = require("bcrypt");


// User schema
const userSchmena = new mongoose.Schema({
    // name
    name: {
        type : String,
        required : true
    },
    // email
    email : {
        type : String,
        required : true,
        unique : true
    },
    // Password
    password : {
        type : String,
        required : true,
        minlength: 6
    },
    // role
    role : { 
        type : String,
        enum : ["user", "admin"],
        default : "user"
    }
});


// Hash password before saving
userSchmena.pre("save", async function(next){
    if(!this.isModified("password")) return next();
    this.password = await bcrypt.hash(this.password, 10);
    next();
})

// Compare password
userSchmena.methods.comparePassword = function(candidatePassword){
    return bcrypt.compare(candidatePassword, this.password);
}

module.exports = mongoose.model("User", userSchmena);