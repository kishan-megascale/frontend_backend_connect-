const express = require("express") ;
const app = express() ;
const cors = require("cors")
const dotenv = require("dotenv") ;
dotenv.config()



const PORT = process.env.PORT || 3000 ;

const jokesData = [

    {

        id : 1,
        title : "joke 1",
        content : "joke 1 content"


    },

    {

        id : 2,
        title : "joke 2",
        content : "joke 2 content"


    },

    {

        id : 3,
        title : "joke 3",
        content : "joke 3 content"


    },

]

app.use(cors({

    origin : "*",
    credentials : true

}))


app.get("/" , (req,res) => {

    res.send("<h1>hello kishan</h1>")

} )

app.get("/login" , (req,res) => {

    res.send("login again")

} )


// get 5 jokes

app.get("/api/jokes" , (req,res) => {

    res.json(jokesData)

} )


app.listen(PORT, () => {

    console.log(`server listening at http://localhost:${PORT}`);
    

} )





