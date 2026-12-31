import express from "express";

const paymentRoute = express.Router();

paymentRoute.get("/:id", (req, res) => {
    res.json({
        message:"Payment success"
    })
})

export default paymentRoute;