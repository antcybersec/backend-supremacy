// setTimeout(()=>{
//     console.log("hello i am an global object ")
// },2000)

let count = 0 ;

const interval = setInterval(()=>{
    console.log(`interval count: ${++count}`)

    if(count===4){
        clearInterval(interval)
    }
},1000)