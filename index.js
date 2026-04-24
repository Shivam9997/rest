const express = require("express")
const app = express()
const port = 8000;
const path = require("path")
const methodOverride = require("method-override");

app.use(express.urlencoded({extended: true}))
app.use(methodOverride('_method'));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"))
app.use(express.static(path.join(__dirname,"public")))

let posts = [
    {
        id : "1a",
        username : "shivam",
        content:  "I Love Codding"
    },
    {
        id : "2a",
        username : "gopal",
        content:  "I am succes my life for many times for "
    },
    {
        id : "3a",
        username : "Akash rathore",
        content:  "Last night many times for nay time last rides "
    },
]

app.get("/posts", (req,res)=>{
    res.render("index.ejs", {posts})
})

app.get("/posts/new",(req,res) =>{
    res.render("new.ejs")
})
app.post("/posts",(req, res)=>{
    let{ username , content} = req.body;
    posts.push({username, content})
    res.redirect("/posts")
})
app.get("/posts/:id",(req, res)=>{
  let{id} = req.params
  let post = posts.find((p) => id ===p.id);
   res.render("show.ejs" ,{ post});
})

app.patch("/posts/:id", (req,res)=>{
    let {id} = req.params;
    let newcontent = req.body.content;
    let post = posts.find((p) => id ===p.id);
    post.content = newcontent;
    console.log(post);
    res.redirect("/posts");
})

app.get("/posts/:id/edit" ,(req, res) =>{
      let {id} = req.params;
      let post = posts.find((p) => id ===p.id);
      res.render("edit.ejs" , {post})

}) 

app.delete("/posts/:id" , (req, res) =>{
    let {id} = req.params;
     posts  = posts.filter((p) => id !==p.id);
     res.render("edit.ejs" , {post})

})

app.listen(port , () =>{
    console.log(`listening to port  : ${port}`)
})