const port = 3001;

const exp = require('express');

const app = exp();

app.use(exp.urlencoded({extended:true}));

app.get("/",(req,res)=>{
 res.sendFile(__dirname + "/index.html");
});

app.post("/submit",(req,res)=>{

 const username = req.body.username;

 res.redirect("/hello?name="+username);

});

app.get("/hello",(req,res)=>{

 const name = req.query.name;

 res.send("<h1>Hello, "+name+"!</h1><a href='/'>Go Back</a>");

});

app.listen(port,()=>{
 console.log(`server started At Port: ${port}`);
});
