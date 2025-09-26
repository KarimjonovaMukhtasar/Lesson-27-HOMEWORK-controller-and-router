import {Router} from "express"
import {getAllPosts, getOnePost, createPost, updatePost, deletePost, searchPost} from "../controller/post.controller.js"

const PostRouter = Router()
PostRouter.get("/", getAllPosts)
PostRouter.get("/:id", getOnePost)
PostRouter.post("/", createPost)
PostRouter.patch("/:id", updatePost)
PostRouter.delete("/:id", deletePost)
PostRouter.get("/", searchPost)

export default PostRouter
