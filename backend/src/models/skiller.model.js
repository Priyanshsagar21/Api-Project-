const mongoose = require('mongoose');



const skillerSchema=new mongoose.Schema({

    skillername: {
        type: String,
        required: true
    },
    email: {
        type:String,
        required:true,
        unique:true
    },
     password: {
        type:String
     }
    

},{
    timestamps:true
});


const SkillerModel = mongoose.model("skiller",skillerSchema);

module.exports = SkillerModel;