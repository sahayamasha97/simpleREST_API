const express= require("express");
const router= express.Router();

const {createPost, getPosts, getSinglePost, updatePost, deletePost}= require("../controller/post.controller");


router.post("/addPosts", createPost );    // http://localhost:8081/addPosts
router.get("/getPosts", getPosts);
router.get("/:id", getSinglePost);
router.patch("/post/:id", updatePost);
router.delete("/delete/:id", deletePost);

module.exports= router;