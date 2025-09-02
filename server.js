const express = require("express");
const mongoose = require("mongoose");

require("dotenv").config();

const app = express();
app.use(express.json());

// Routes
const authRoutes = require("./routes/auth");
app.use("/auth",authRoutes);

mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoD connected"))
.catch((err) => console.log("Error", err));

const PORT = process.env.PORT || 5002;
app.listen(PORT, ()=>{
    console.log(`Server is running on port: ${PORT}`);
});
