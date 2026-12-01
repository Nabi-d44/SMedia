const express = require("express")
const { isAuth } = require("../middlewares/isAuth")

const upload = require("../middlewares/multer")
const { uploadStory, getStoryByUserName, viewStory, getAllStory } = require("../controllers/storyControllers")

const storyRouter = express.Router()

storyRouter.post("/upload",isAuth,upload.single("media"),uploadStory)
storyRouter.get("/getByUserName/:userName",isAuth,getStoryByUserName)
storyRouter.post("/view/:storyId",isAuth,viewStory)
storyRouter.get("/getAll",isAuth,getAllStory)

module.exports = storyRouter