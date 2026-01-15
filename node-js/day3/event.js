const Eventemmiter = require("events")

const emmiter  = new Eventemmiter();


//keymethods

//on(eventname , listner )--create 
emmiter.on("GREET" , (args)=>{
    console.log(`heeloo from world ${args.username} and ${args.id}`);
    
})

//emit(eventname ,[args])--execute 

emmiter.emit("GREET", {
    username : "anant", 
    id : 12132
})