import {Router} from "express"
import {getAllPosts, getOnePost, createPost, updatePost, deletePost, filterPost} from "./controller/post.controller.js"

const PostRouter = Router()
PostRouter.get("/", getAllPosts)
PostRouter.get("/:id", getOnePost)
PostRouter.post("/", createPost)
PostRouter.patch("/:id", updatePost)
PostRouter.delete("/:id", deletePost)
PostRouter.get("/", filterPost)

export default PostRouter
