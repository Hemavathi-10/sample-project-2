const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const FoodOrder = require("./models/foodorder");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

mongoose.connect(process.env.MONGO_URI)
.then(() => {
    console.log("MongoDB Connected");
})
.catch((err) => {
    console.log("MongoDB Error:", err);
});

// Test Route
app.get("/", (req, res) => {
    res.sendFile(__dirname + "/public/index.html");
});

// Save Order
app.post("/order", async (req, res) => {
    try {
        console.log("Received:", req.body);

        const order = new FoodOrder({
            foodName: req.body.foodName,
            quantity: req.body.quantity,
            location: req.body.location,
            price: req.body.price
        });

        await order.save();

        console.log("Saved Successfully");

        res.status(200).json({
            success: true,
            message: "Order Saved Successfully"
        });

    } catch (err) {
        console.log("Save Error:", err);

        res.status(500).json({
            success: false,
            error: err.message
        });
    }
});

// View Orders
app.get("/orders", async (req, res) => {
    try {
        const orders = await FoodOrder.find();
        res.json(orders);
    } catch (err) {
        res.status(500).json(err);
    }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server Running On Port ${PORT}`);
});