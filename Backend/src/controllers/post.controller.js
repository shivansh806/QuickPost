const postModel = require('../models/post.model')

module.exports.createPost = async (req,res)=>{
    const {imageUrl,caption} = req.body;

    const post = await postModel.create({
        imageUrl,
        caption
    })

    res.status(201).json({
        message:"Post created",
        post
    })
}

module.exports.posts = async (req,res)=>{
    const post = await postModel.find();

    res.status(200).json({
        message:"Data fetched successfully..",
        post
    })
}

