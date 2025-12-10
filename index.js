const express= require("express");
const app= express();
const dbConnection = require("./config/dbconnection.config");
require("dotenv").config();
const postRoutes= require("./routes/postRouter");
app.use(express.json());
app.use(postRoutes);


dbConnection();
app.listen(process.env.port, ()=>{
    console.log("server is running on ", process.env.port);
})