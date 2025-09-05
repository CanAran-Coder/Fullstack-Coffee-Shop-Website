import fs from "fs"
import path from "path"


function getFullImagePath(image){
    const files = fs.readdirSync(path.join(path.resolve(),"/public/images"))
    const file =  files.find((f)=> f.startsWith(image))
    return file
}


export default getFullImagePath