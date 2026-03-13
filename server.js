//port config
const port = 3001;

const name = "Yameesha";
const batch = "24.2";

//express config
const exp = require('express');

//config the server application
const app = exp();

app.use(exp.json());
app.use(exp.static)

app.get('/',(req,res)=>{
    res.json({message:"Hello"}); 
})






app.listen(port,()=>{
    console.log(`server started At Port: ${port}\n Press CTRL+C to stop server`);
    console.log(name);
    console.log(batch);
});


// new way
//  app.listen(port);
