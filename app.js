const express = require("express")
var cors = require('cors')
const app = express()
app.use(cors())
const router = express.Router()

//start the web server...app.listen(portnumber,function)


//making an api using routes
//routes are used to handle browser requests. They look like URL's. The difference is that when a browser requests a 
//route, it is dynamically handled by using a function.
//GET or regular request when someone goes to http://localhost:3000/hello
//When using a function an a route, we almost always have a parameter or handle a response and request

router.get("/songs", function(req, res){
    const songs = [{
        title: "Thats what I like",
        artist: "Bruno Mars",
        popularity: 10,
        genre: ["funk", "boogie"]
    },
    {
        title: "Shadow of the day",
        artist: "Linkin Park",
        popularity: 10,
        genre: ["Alt", "Rock"]
    }]

    res.json(songs)
})

//all requests that usually use an api start with api. So the url would be localhost:3000/api/songs
app.use("/api", router)
app.listen(3000)