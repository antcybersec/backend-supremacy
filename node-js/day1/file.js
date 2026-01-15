
const fs = require("fs")
//sync code --> blocking code async code --> non blocking code 

//write 
fs.writeFileSync("text.txt","hey this is a sync again  writing ")

// fs.writeFile("./test.txt","hi this is an async writing", (err)=>{
//     console.log(err)
    
// })

//read 
// const res = fs.readFileSync("./text.txt", "utf-8")
// console.log(res)

//async read 
// fs.readFile("./text.txt","utf-8", (error,response)=>{
//     if(error){
//         console.log(error);
        
//     }
//     else{
//         console.log(response);
        
//     }
// })

//update // append

// fs.appendFileSync("./text.txt", new Date().toDateString())

// fs.appendFile("./log.txt",`hi i am logged at ${new Date().toDateString()}`,(error,response)=>{
//     if(error){
//         console.log(error)
//     }
//     else{
//         console.log(response)
//     }
// })

//cpsync
//unlinksync
//statsync
//mkdirsync

