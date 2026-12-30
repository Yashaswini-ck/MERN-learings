const express = require("express");
const app = express();
const port = 8080;
const path = require("path");

app.use(express.urlencoded({extended:true}));
app.use(express.static(path.join(__dirname,"public")));

app.set("view engine", "ejs" );
app.set("views", path.join(__dirname,"views"));
let posts =[{
    "username":"yash",
    "content" : "She like drawing."
},
{
    "username":"krish",
    "content" : "He like reading."
},

{
    "username":"Ram",
    "content" : "He like playing"
}
];
app.get("/posts",(req,res)=>{
    res.render("index.ejs", {posts});
});
app.get("/posts/new",(req,res)=>{
 res.render("new.ejs");
});
app.post("/posts",(req,res)=>{
 let {username, content} = req.body;
 posts.push({username,content});
 res.redirect("/posts");
 console.log(req.body);
});
app.listen(port,  ()=>{
    console.log("Sever successfully started at : ",port)
});