
var c = require("bcryptjs");

pass = "MY NATIVE";

c.genSalt(10, (err,salt) =>{
    c.hash(pass,salt,(err,hash) =>{
        if(err) return console.log(err);
        enpass = hash;
        console.log(hash);
        c.compare(pass,enpass, async function(err,match) {
            if(match){
                console.log("Decrypt:",pass);
                console.log("Encrypt:",enpass);
            }
           else{
            console.log("error");
           } 
        });
    });
});