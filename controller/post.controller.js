import fs from "node:fs/promises"
import path from "node:path"
const databasePath = path.join(process.cwd(), "db.json")

export async function getAllPosts( req, res ){
    const data = await fs.readFile(databasePath, "utf-8")
    const posts = JSON.parse(data)
    res.status(200).json({Posts: posts})
}

export async function getOnePost(req,res){
    const {id} = req.params
    const data = await fs.readFile(databasePath, "utf-8")
    const posts = JSON.parse(data)
    const postIndex = posts.findIndex((post)=>Number(post.id) === Number(id))
    if(postIndex === -1){
        res.status(404).json({message:`Not Found such a post Id!  ${id}`})
    }
    res.status(200).json(posts[postIndex])
}

export async function createPost(req,res){
        const {title, content, category, tags } = req.body
        const data = await fs.readFile(databasePath, "utf-8")
        const posts = JSON.parse(data)
        if(!title || !content || !category || !tags){
            res.status(400).json({message: "Bad Request, please fill the properties of a post fully!"})
        }
        const date = new Date().toISOString().slice(0,16).replace("T", " ")
        const newPost = {id: posts.length+1, title: title, content:content, category:category, tags:tags, updatedTime: date } 
        posts.push(newPost)
        await fs.writeFile(databasePath,JSON.stringify(posts))
        res.status(201).json({message:"New Product has been created successfully!"})
}

export async function updatePost(req,res){
    const {id} = req.params
    const data = await fs.readFile(databasePath, "utf-8")
    const posts = JSON.parse(data)
    const postIndex = posts.findIndex((post)=>Number(post.id) === Number(id))
    if(postIndex === -1){
        res.status(404).json({message:`Not Found such a post Id!  ${id}`})
    }
    Object.assign(posts[postIndex], req.body)
    await fs.writeFile(databasePath,JSON.stringify(posts))
    res.status(200).json({message: `${id} numbered post has been updated successfully!`})
}

export async function deletePost(req,res){
    const {id} = req.params
    const data = await fs.readFile(databasePath, "utf-8")
    const posts = JSON.parse(data)
    const postIndex = posts.findIndex((post)=>Number(post.id) === Number(id))
    if(postIndex === -1){
        res.status(404).json({message:`Not Found such a post Id!  ${id}`})
    }
    posts.splice(postIndex,1)
    await fs.writeFile(databasePath,JSON.stringify(posts))
    res.status(200).json({message: `${id} numbered post has been updated successfully!`})
}

export async function searchPost(req,res){
    const { search } = req.query
    const data = await fs.readFile(databasePath, "utf-8")
    const posts = JSON.parse(data)
    const result = posts.filter((post)=>post.title.inludes(search) || post.content.inludes(search) || post.category.includes(search))
    if(!result){
        res.status(404).json({message:"NOT FOUND SUCH A PRODUCT!"})
    }
    res.status(201).json({result})
}

