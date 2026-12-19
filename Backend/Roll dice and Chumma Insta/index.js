const express = require("express");
const path = require("path");
const app = express();
const port = 8080;

app.use(express.static(path.join(__dirname,"public/js")));
app.use(express.static(path.join(__dirname,"public/css")));
app.set("views",path.join(__dirname, "views"));
app.set("view engine","ejs");

app.listen(port, ()=>{
    console.log("Server is started at port : ",port);
});

app.get("/", (req,res)=>{
    res.render("home.ejs");
});

app.get("/randomDice", (req,res)=>{
    let diceValue = Math.floor(Math.random()*6)+1;
    res.render("randomDice.ejs",{diceValue})
});

app.get("/ig/:username", (req, res) => {
    let { username } = req.params;
    const instaData = require("./data.json");
    let userdata =  instaData[username];
    console.log(username);
    res.render("insta.ejs", { userdata });
});
