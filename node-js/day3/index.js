// !OBJECTIVE
// * CREATE A PROGRAM USING NODE-JS EVENTEMITTER THAT:

// ? LISTENS FOR MULTIPLE TYPES OF USER EVENTS (E.G LOGIN , LOGOUT , PURCHASE , AND PROFILE UPDATE)✅
// ? tRACKS HOW MANY TIMES EACH EVENT IS EMITTED.
// ? LOGS A SUMMARY OF ALL EVENTS OCCURRENCES WHEN A SPECIAL SUMMARRY EVENT IS TRIGGERED


// !REQUIREMENT

// ? create at least four custom events
// ? emit these events multiple times with different argumensts ( e.g username , item purchased)
// ? tracks and store the count of each event type.
// ? define a summary events that logs a detailed report of how many times each event was triggered

const Eventemmiter = require("events")
const fs = require("fs")
const userEmmiter = new Eventemmiter();
let eventCounts =  {
    login:0,
    logout:0,
    purchase:0,
    profile:0
}

const logfile = "eventlog.json"
if (fs.existsSync(logfile)){
    const data = fs.readFileSync(logfile)
    //object.assign is bascillay copying values from an object 
    Object.assign(eventCounts,JSON.parse(data))
}

function savecounts(){
    fs.writeFileSync(logfile, JSON.stringify(eventCounts,null,2))
}

userEmmiter.on("LOGIN" , (username)=>{
    console.log(`${username} is succesfully logged in ✔✔`)
    eventCounts.login++
    savecounts()
})

userEmmiter.on("LOGOUT" , (username)=>{
    console.log(`${username} is succesfully logged out ❌`)
    eventCounts.logout++
    savecounts()
    
})

userEmmiter.on("PURCHASE" , (username ,item )=>{
    console.log(`${username} purchased ${item}💰`)
    eventCounts.purchase++
    savecounts()
   
})

userEmmiter.on("PROFILE_UPDATE" , (username,field)=>{
    console.log(`${username} has updated his profile field : ${field} 📷`)
    eventCounts.profile++
    savecounts()
    
})

userEmmiter.on("SUMMARY" , ()=>{
    console.log("\n EVENT SUMMARY");
    console.log(`logins: ${eventCounts.login}`);
    console.log(`logout: ${eventCounts.logout}`);
    console.log(`purchase: ${eventCounts.purchase}`);
    console.log(`profile_update: ${eventCounts.profile}`);
    
    
})
//emmits events with different arguements 
userEmmiter.emit("LOGIN", "ANANT")
userEmmiter.emit("LOGOUT", "ANANT")
userEmmiter.emit("PURCHASE", "ANANT","GUUCI DA BAG ")
userEmmiter.emit("PROFILE_UPDATE", "ANANT" , "EMAIL ADDED ")

userEmmiter.emit("SUMMARY")


