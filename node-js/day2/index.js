const http = require("http")
const fs = require("fs")

const PORT = 3000

const myServer = http.createServer((request,response)=>{
    const log = `${Date.now()}: & From ${request.url} New request received \n`;
    fs.appendFile("log.txt", log ,(err)=>{
        if(err){
            console.log("error writing to teh file ",err);
            response.statusCode = 500
            response.end("internal server error")
            return ;
        }
        response.end("haaalo from server ")
       
    })
})

myServer.listen(PORT , ()=>{
    console.log(`server is connectded at ${PORT}`)
})