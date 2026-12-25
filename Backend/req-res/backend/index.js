const express = require("express");
const app = express();
const port = 8080;
 
app.use(express.urlencoded({extented : true}));
app.use(express.json());


app.get("/reg", (req,res)=>{
    let {name, password} = req.query;
    res.send(`${name}`);
    console.log("get");
    console.log(req.body);
 
});

app.post("/reg", (req,res)=>{
    console.log(req.body);
    let {name, password} = req.body;
    res.send(`Post req recived and welcome ${name}`);

});

app.listen(port, ()=>{
    console.log(`Sever started at ${port}.`);
});