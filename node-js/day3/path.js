const path = require("path")

console.log(__dirname,__filename);

const filepath = path.join("folder", "file ", "data.txt ")

console.log(filepath);

const parsedpath = path.parse(filepath)
const resolvedpath = path.resolve(filepath)
const extname = path.extname(filepath)
const basename = path.basename(filepath)
const dirname = path.dirname(filepath)

console.log({
    parsedpath,
    resolvedpath,
    extname,
    dirname,
    basename
    
})