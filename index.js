import express from "express";
import axios from "axios";

const app = express();
const port = 3000;
app.set("view engine", "ejs");

app.use(express.static("public"));

app.get("/", async (req,res) =>{
    try{
        const response = await axios.get("https://api.nasa.gov/planetary/apod?api_key=eH6FVfcm07SACvMNwPbpCepi8GPph1KToKAHLSeo");
    res.render("index", {
        apod: response.data,
    });
    }catch(error){
        console.log(error);
        res.render("error");
    }
});

app.listen(port,()=>{
    console.log(`Server started on port ${port}`);
});