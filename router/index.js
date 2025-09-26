import {Router} from "express"
import {PostRouter} from "./post.router.js"

const MainRouter = Router()

MainRouter.use("/posts", PostRouter)

export default MainRouter