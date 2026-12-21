const express = require("express");
const app = express();
const port = 8080;

app.listen(port, ()=>{
    console.log(`Sever started at ${port}.`);
});

app.get("/reg", (req,res)=>{
    let {name, password} = req.query;
    res.send(`${name}`);
 
});

app.post("/reg", (req,res)=>{
    res.send("Post req recived");
});