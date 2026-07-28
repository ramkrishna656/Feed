const express = require("express")
const multer = require("multer")
const { uplaodFile } = require("../services/storage.service")
const postModel = require("./models/post.model")
const cors = require("cors")

const app = express();
app.use(cors());
app.use(express.json()); // This is used to parse the JSON data from the request body

// CORS Middleware
app.use((req, res, next) => {
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS, PUT, PATCH, DELETE");
    res.setHeader("Access-Control-Allow-Headers", "X-Requested-With,content-type,Authorization");
    res.setHeader("Access-Control-Allow-Credentials", "true");
    if (req.method === "OPTIONS") {
        return res.sendStatus(200);
    }
    next();
});

// npm i multer to upload images

const upload = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: 1024 * 1024 * 5 }
})

app.post('/create-post', upload.single("image"), async (req, res) => {
    try {
        // const { caption } = req.body; 

        console.log(req.body); //{ caption: 'test' }
        console.log(req.file);// fieldname: 'image',

        if (!req.file) {
            return res.status(400).json({ error: "Image is required" });
        }

        const response = await uplaodFile(req.file.buffer)
        console.log(response);

        const newPost = await postModel.create({
            image: response.url,
            caption: req.body.caption
        })
        const posts = await postModel.find();

        res.status(201).json({
            message: "Post created successfully",
            post: newPost,
            posts: posts
        })
    } catch (error) {
        console.error("Error creating post:", error);
        res.status(500).json({ error: error.message || "Internal server error" });
    }
})

app.get("/posts", async (req, res) => {
    try {
        const posts = await postModel.find();
        res.status(200).json({
            message: "Posts fetched successfully",
            posts: posts
        })
    } catch (error) {
        console.error("Error fetching posts:", error);
        res.status(500).json({ error: error.message || "Internal server error" });
    }
})

app.delete("/posts/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const deletedPost = await postModel.findByIdAndDelete(id);
        if (!deletedPost) {
            return res.status(404).json({ error: "Post not found" });
        }
        res.status(200).json({
            message: "Post deleted successfully",
            deletedPost: deletedPost
        });
    } catch (error) {
        console.error("Error deleting post:", error);
        res.status(500).json({ error: error.message || "Internal server error" });
    }
})

module.exports = app  