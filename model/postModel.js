const mongoose = require("mongoose");

const postSchema = mongoose.Schema({

    title: String,
    content: String,
   

});

const post = new mongoose.model("post", postSchema );
module.exports= post;