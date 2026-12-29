

// const fs = require("fs") // CommonJS tarika to load module in a file

const fsP = require("fs/promises")// only promise based

const path = require("node:path")

const os = require("node:os");

//synchronous

// fs.writeFileSync("hello.txt","Hii, I am Ankit.")

// callback based asynchronous


// fs.writeFile("hello.txt","welcome",(err)=>{
//     if(err){
//         console.log("error aa gaya");
//     }
//     console.log("data right ho gaya");
// })

// promise based asynchronous

async function writeFile(data) {
    try {
        const data = await fsP.writeFile("welcome.txt", "kaise ho app");
        console.log("data write ho  gaya");
    } catch (error) {

    }
}

// writeFile()

async function readFile(params) {
    try {
        const data = await fsP.readFile("welcome.txt", "utf8");
        console.log(data);
    } catch (error) {
        console.log(error);
    }
}

// readFile()

let student = {
    name: "ankit",
    age: 19,
    gender: "male"
};

async function writeJSON() {
    try {
        await fsP.writeFile("student.json", JSON.stringify(student, null, 2))
    } catch (error) {
        console.log(error.message);
    }
}
// writeJSON()

async function readFile() {
    try {
        const data = await fsP.readFile("student.json","utf8");
        console.log(JSON.parse(data));
    } catch (error) {
        console.log(error.message);
    }
}
// readFile()



async function appendFile() {
    try {
        // await fsP.appendFile("student.json", JSON.stringify(student, null, 2))
        await fsP.appendFile("welcome.txt","Hello \n")
    } catch (error) {
        console.log(error.message);
    }
}

appendFile()


async function deleteFile() {
    try {
        // await fsP.appendFile("student.json", JSON.stringify(student, null, 2))
        await fsP.unlink("welcome.txt")
    } catch (error) {
        console.log(error.message);
    }
}
// deleteFile()


async function createFolder() {
    try {
        // await fsP.mkdir("ankit")

        await fsP.mkdir("media/photo/2026",{
            recursive:true
        })

        // await fsP.writeFile("media/photo/2026/img.png", "photo")
    } catch (error) {
        console.log(error.message);
    }
}
// createFolder()

async function readFolder() {
    try {
        // const data = await fsP.readdir("media",{
        //     recursive:true
        // })
        // const data = await fsP.readdir(__dirname)
        const data = await fsP.readdir(".")
        console.log(data);
    } catch (error) {
        console.log(error.message);
    }
}
// readFolder()


// console.log(__dirname);
// console.log(__filename);

async function readUsers(params) {
    try {
        // const data = await fsP.readFile("data/users.json","utf8");
        const data = await fsP.readFile(path.join("data","users.json"),"utf8");
        console.log(data);
    } catch (error) {
        console.log(error.message);
    }
}
// readUsers()

// console.log(path.join("data","users.json"));
// console.log(path.resolve("data","users.json"));

// console.log(path.basename("module/media/photo/img.png"));
// console.log(path.extname("module/media/photo/img.png"));
// console.log(path.isAbsolute(__dirname));
// console.log(path.parse("module/media/photo/img.png"));


// console.log(os.arch());
// console.log(os.availableParallelism());
// console.log(os.cpus().length);
// console.log(os.version());

// console.log(os.userInfo());
// console.log(os.uptime());
console.log(os.platform());
console.log(os.totalmem());
console.log(os.freemem());
console.log(os.release());



