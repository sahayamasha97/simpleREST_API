const postModel= require("../model/postModel");

//add post

const createPost = async(req, res)=>{

    const {title, content} = req.body;

    try{

        if(!title || ! content){
            res.status(400).json({message:"All feilds are required"});
        }

        const newPost= new postModel({title, content});
        await newPost.save();
        res.status(201).json({message:"Post created"});

    }
    catch(err){
        res.status(500).json({message:"Post creation is failed"});
    }

}

// get all post

const getPosts=async(req, res)=>{

    try{
        const allPosts = await postModel.find();
        res.status(200).json(allPosts);
    }
    catch(err){
        res.status(500).json({message:"Error at fetching time"});
    }

}

// get post by id

const getSinglePost = async(req, res)=>{

    const {id} = req.params;

    try{
         const post = await postModel.findById(id);

         if(!post){
            res.status(404).json({message:"post not found"});
         }

         res.status(200).json(post);
    }
    catch(err){
        res.status(500).json({message:"Post fecthing failed!"});
    }

}


// patch post (update)


const updatePost = async(req, res)=>{

    const {id} = req.params;

   try{
     const updatePost = await postModel.findByIdAndUpdate(id, req.body, {new:true});
    res.status(200).json({message:"updated"});
   }
   catch(err){
    res.status(500).json({message:"failed"});
   }


}

// delete Post 

const deletePost=async(req,res)=>{

    const {id}= req.params;

    try{
const deleteProduct= await postModel.findByIdAndDelete(id);
res.status(200).json({message:"Deleted"});
    }

    catch(err){
        res.status(500).json({message:"Post deleted failed"});
    }

}



module.exports= {createPost, getPosts, getSinglePost, updatePost,deletePost};