// const fs = require("fs")

// setImmediate(()=>{
//     console.log("hello from setimmediate -1 ")
// },0)

// setTimeout(()=>{
//     console.log("hello from timeout -1")
// },0)
// console.log("hello from world -1")


// //1.console
// //2.setTimeout                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 
// //3.setImmediate


//cpu intensive task --understanding thread pool workers and all 
//to incraese thread pool size run UV_THREADPOOL_SIZE=5 node arc.js(filename)
const crypto = require("crypto")

let start = Date.now()

crypto.pbkdf2("password-1","salt1",100000,1024,"sha512",()=>{
   console.log(`${Date.now() - start } ms done `)
})
crypto.pbkdf2("password-1","salt1",100000,1024,"sha512",()=>{
   console.log(`${Date.now() - start } ms done `)
})
crypto.pbkdf2("password-1","salt1",100000,1024,"sha512",()=>{
   console.log(`${Date.now() - start } ms done `)
})
crypto.pbkdf2("password-1","salt1",100000,1024,"sha512",()=>{
   console.log(`${Date.now() - start } ms done `)
})
crypto.pbkdf2("password-1","salt1",100000,1024,"sha512",()=>{
   console.log(`${Date.now() - start } ms done `)
})