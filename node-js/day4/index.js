const http = require("http")
const fs = require("fs")



const server = http.createServer((req,res)=>{
//<<<-------1----->>
//     //downloading file in a bad way 
// const file = fs.readFileSync("sample.txt")

//     res.end(file)
 //downloading a file in a good way(using streams )
// const readableStream = fs.createReadStream("sample.txt")
//    readableStream.pipe(res)
//    //res.end()

//<------2---->
// const file = fs.readFileSync("sample.txt")
// fs.writeFileSync("output.txt",file)
const file = fs.readFileSync("sample.txt")
file.pipe(res)
//res.end()
})

server.listen(8080 , ()=>{
    console.log("server is connected at port , 8080")
})


//req:readable stream 
//res:writeable stream
//readable stream <----pipe ---> writeablestream 