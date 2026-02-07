const postSchema = require('../models/post');

const createPost = async (req, res) => {
    try {
        const newPost = new postSchema(req.body);
        await newPost.save();
        res.status(201).json(newPost);
    } catch (error) {
        res.status(500).json({ message: 'Error creating post', error });
    }
};

module.exports = {
    createPost
};