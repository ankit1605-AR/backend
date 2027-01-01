import express from "express";

const productRoute = express.Router();

productRoute.get("/:id", (req, res) => {
    res.json({
        data: {
            name: "Iphone",
            price: 99999
        }
    })
})

export default productRoute;