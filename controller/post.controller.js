import fs from "node:fs/promises"
import path from "node:path"
const databasePath = path.join(process.cwd(), "db.json")

export async function getAllPosts( req, res ){
    const posts = await fs.readfile(databasePath, "utf-8")
    res.status(200).json({Posts: posts})
}

export async function getOnePost(req,res){
    const {id} = String(req.params)
    const postIndex = posts.findIndex((post)=>post.id === id)
    if(postIndex === -1){
        res.status(404).json({message:`Not Found such a post Id!  ${id}`})
    }
    const posts = await fs.readFile(databasePath, "utf-8")
    res.status(200).json(posts[postIndex])
}

export async function createPost(req,res){
        
}

export default {getAllPosts, getOnePost, createPost, updatePost, deletePost, filterPost}
