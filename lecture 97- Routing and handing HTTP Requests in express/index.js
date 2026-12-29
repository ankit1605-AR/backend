import express from "express";
import products from "./products.json" with {type: "json"};

const server = express();
server.use(express.text())
server.use(express.json())

const students = [
    {
        id: 1,
        name: "ankit",
        age: 19,
    },
    {
        id: 2,
        name: "rahul",
        age: 21,
    },
    {
        id: 3,
        name: "shivam",
        age: 16,
    },
    {
        id: 4,
        name: "ankit3",
        age: 20,
    }
]

// server.get("/",(req,res)=>{
//     res.end("server is work get");
// })

// server.post("/",(req,res)=>{
//     res.end("server is work post");
// })

server.get("/students/:id", (req, res) => {
    console.log(req.url); // if code in node.js

    console.log(req.params); // an object of parameters

    const { id } = req.params;

    let student = students.find((std) => std.id === Number(id))
    // res.send(student)

    if (student) {
        return res.json(student);
    }

    res.status(404).json({ message: "Student not found" })
})

server.get("/products", (req, res) => {
    // res.send(products)
    // console.log(req.query);

    const { name } = req.query;

    let result = [...products];

    if (name) {
        result = result.filter((p) => p.name.toLowerCase().includes(name.toLowerCase()))
        if (result.length) {
            return res.json(result);
        }

        return res.status(404).json({ messege: "Product not found" })
    }
    res.json(result);
})

server.post("/products", (req, res) => {
    // console.log(req.body);

    const { name, category, price } = req.body;

    let newId = products.length +1;

    let newProduct={
        id : newId,
        name,
        category,
        price,
        rating:0,
    };

    products.push(newProduct);

    res.status(201).json({
        data : newProduct,
        message : "Product created Successfully"
    })
})

server.listen(5000, () => {
    console.log("Server is running on PORT :", 5000);
})