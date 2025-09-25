const express = require("express");
const helmet = require("helmet");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true })); // Parses URL-encoded forms
app.use(helmet());
app.use(cors());

try{
    app.use("/users", require("./routes/userRoute"));
    console.log("User routes loaded");

     app.use("/production", require("./routes/productionRunRoute"));
    console.log("ProductionRun routes loaded");

     app.use("/blocks", require("./routes/blockRoute"));
    console.log("Block routes loaded");

    app.use("/materials", require("./routes/materialRoute"));
console.log("Material routes loaded");

app.use("/materialused", require("./routes/materialusedRoute"));
console.log("MaterialUsed routes loaded");

 app.use("/inventory", require("./routes/inventoryRoute"));
console.log("Inventory routes loaded");

app.use("/orders", require("./routes/orderRoute"));
console.log("Order routes loaded");

app.use("/orderitems", require("./routes/orderitemRoute"));
console.log("OrderItem routes loaded");

app.use("/payments", require("./routes/paymentRoute"));
console.log("Payment routes loaded");

app.use("/favourites", require("./routes/favouriteRoute"));
console.log("Favourite routes loaded");

 app.use("/cart", require("./routes/cartRoute"));
    console.log("Cart routes loaded");

    app.use("/cartItems", require("./routes/cartitemRoute"));
console.log("CartItem routes loaded");

app.use("/machines", require("./routes/machineRoute"));
console.log("Machine routes loaded");

app.use("/auth", require("./routes/authRoute"));
console.log("Auth routes loaded");

} catch (error){
  console.error("Error loading  routes:", error);  
}
app.get("/",(req,res)=>{
    res.send("Welcome to the concrete block Management API");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`server is running on http://localhost:${PORT}`);
});
