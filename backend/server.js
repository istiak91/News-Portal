const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();
const authR = require("./routes/authR");
const newsR = require("./routes/newsR");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/auth", authR);
app.use("/api/news", newsR);

const PORT = process.env.PORT || 5000;
mongoose.connect(process.env.MONGO_URI).then(()=>{
  app.listen(PORT, ()=> console.log("srv on "+PORT));
}).catch(err => console.log(err));