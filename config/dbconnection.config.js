const mongoose = require("mongoose");

const dbConnection = async ()=>{

    try{
        await mongoose.connect(process.env.dpPort);
        console.log("Database connected");
    }

    catch(err){
        console.log("Database connection failed");
    }
};

module.exports= dbConnection;