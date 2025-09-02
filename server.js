const exp = require("express");
const mongoose = require("mongoose");
const passport = require("passport");
const passportLocalMongoose = require("passport-local-mongoose")
const bodyparser = require("body-parser");
const LocalStartegy = require("passport-local");
const path = require("path");
const c = require("bcryptjs")

 

const app = exp();
app.use(exp.static(__dirname));
app.use(exp.urlencoded({extended:true}));







mongoose.connect('mongodb://localhost:27017/Register');
const db = mongoose.connection;
db.once('open',()=>{
    console.log("mongodb connected!!!");
})

const userSchema = new mongoose.Schema({
    Username: String,
    Email: String,
    password: String
})

const Users = mongoose.model("data",userSchema);




app.get('/',(req,res) =>{
    res.sendFile(path.join(__dirname,"register.html"))
})

 app.post('/post',async (req,res) =>{
    const {Username,Email,password} = req.body;

    const salt = await
    c.genSalt(10);

    const hashedPassword = await c.hash(password,salt);
    const user = new Users({
        Username,
        Email,
        password: hashedPassword
    });
    
  

    
    await user.save()
    console.log("User Registered:", user);
     res.sendFile(path.join(__dirname, "login.html"));
});


  

app.get("/login",  (req,res) =>{
     res.sendFile(path.join(__dirname, "login.html"));
});

// app.post("/page",async (req,res)=>{
//     const{Username,password} = req.body;

//     const user = await Users.findOne({Username,password});

//     if(user){
//         // console.log("User Logged in:",user);
//         //  res.sendFile(path.join(__dirname, "car.html"));

//         const isMatch = await c.compare(password,user.password);

//         if(isMatch){
//             console.log("User Logged in:",user);
//              res.sendFile(path.join(__dirname, "car.html"));
//         }
//          else{

//              console.log("User Not found");
//           res.sendFile(path.join(__dirname, "login.html"));
        
//     }
//     }
   
// });

app.post("/page", async (req, res) => {
    const { Username, password } = req.body;

    const user = await Users.findOne({ Username });

    if (user) {
        const isMatch = await c.compare(password, user.password); // compare plain with hashed
        if (isMatch) {
            console.log("User Logged in:", user);
            res.sendFile(path.join(__dirname, "car.html"));
        } else {
            console.log("Incorrect Password");
            res.sendFile(path.join(__dirname, "login.html"));
        }
    } else {
        console.log("User Not Found");
        res.sendFile(path.join(__dirname, "login.html"));
    }
});

app.listen(4000, () =>{
    console.log("http://localhost:4000");
})