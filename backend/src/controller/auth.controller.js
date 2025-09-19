 const clientModel = require("../models/client.model");
 const SkillerModel = require("../models/skiller.model");
 const bcrypt = require("bcryptjs");
 const jwt = require("jsonwebtoken")

 async function registerClient(req,resp){
    const{clientName , email , password} = req.body;
    const ifClientAlredyExists = await clientModel.findOne({email})

    if(ifClientAlredyExists){
        return   resp.status(400).json({
            "message":"Client alredy Exists"
        })
    }

    const hasPassword = await bcrypt.hash(password,10);
    const client = await clientModel.create({
        clientName, 
        email,
        password: hasPassword
    })

    const token =jwt.sign({
        id: client._id, 
    },process.env.JWT_SECRET)
    resp.cookie("token",token);

    resp.status(201).json({
        "message": "Client Register Successfully",
        client:{
            _id: client._id,
            clientName: client.clientName, 
            email: client.email 
        }
    }) 

 };

 async function loginClient(req,resp) { 
    const {email,password } =req.body

    const client = await clientModel.findOne({
        email
    });
    if(!client){
        return resp.status(400).json({
            "message":"invalid email or password"
             })
    }
    const ispasswordvalid = await bcrypt.compare(password,client.password);
    if(!ispasswordvalid){
        return resp.status(400).json({
            "message":"invalid email or password"
        })
    }

    const token = jwt.sign({
        _id: client._id,
    },process.env.JWT_SECRET)
    resp.cookie("token",token)
    resp.status(200).json({
            message:"client Login successfully",
            client:{
                _id: client._id,
                email: client.email,
                clientName: client.clientName
            }
    })
 }   
  
 async function logoutClient(req,resp) {
    resp.clearCookie("token");
    resp.status(200).json({
        "message":"Client LogOut successfully"
    })
 }

async function registerSkiller(req, resp) {
    const { skillername, email, password } = req.body;

    // check already exists
    const skillerAlreadyExist = await SkillerModel.findOne({ email });
    if (skillerAlreadyExist) {
        return resp.status(400).json({
            message: "Skiller account Already Exists"
        });
    }

    // hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // create skiller
    const skiller = await SkillerModel.create({
        skillername,
        email,
        password: hashedPassword
    });

    // token generate
    const token = jwt.sign(
        { _id: skiller._id },
        process.env.JWT_SECRET
    );

    resp.cookie("token", token);

    resp.status(201).json({
        message: "Skiller registered Successfully",
        skiller: {
            _id: skiller._id,
            skillername: skiller.skillername,
            email: skiller.email
        }
    });
}

async function loginSkiller(req, res) {
    const { email, password } = req.body;

    const skiller = await SkillerModel.findOne({ email });
    if (!skiller) {
        return res.status(400).json({
            message: "Invalid email or password"
        });
    }

    const isPasswordValid = await bcrypt.compare(password, skiller.password);
    if (!isPasswordValid) {
        return res.status(400).json({
            message: "Invalid email or password"
        });
    }

    const token = jwt.sign(
        { _id: skiller._id },
        process.env.JWT_SECRET
    );

    res.cookie("token", token);

    res.status(200).json({
        message: "Skiller login successfully",
        skiller: {
            _id: skiller._id,
            email: skiller.email,
            skillername: skiller.skillername
        }
    });
}

async function logoutSkiller(req, res) {
    res.clearCookie("token");
    res.status(200).json({
        message: "Skiller logged out successfully"
    });
}



 module.exports = {
    registerClient,
loginClient,
logoutClient,
registerSkiller,
loginSkiller,
logoutSkiller
}; 