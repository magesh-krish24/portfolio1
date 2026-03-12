const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(express.json());
app.use(cors());
app.use(express.static("public"));

// MongoDB connection
mongoose.connect("mongodb+srv://MagUser:Magesh24@cluster0.hm9dwoi.mongodb.net/?appName=Cluster0")
.then(()=> console.log("MongoDB Connected"))
.catch(err => console.log(err));

// Contact schema
const Contact = mongoose.model("Contact",{
    name:String,
    email:String,
    message:String
});

// API route
app.post("/contact", async(req,res)=>{

    const newMessage = new Contact(req.body);

    await newMessage.save();

    res.send("Message Saved Successfully");

});

// server
app.listen(3000, ()=>{
    console.log("Server running on port 3000");
    console.log("Follow http://localhost:3000")
});

const Feedback = mongoose.model("Feedback", {
  name: String,
  feedback: String
});

app.post("/feedback", async (req, res) => {
  const newFeedback = new Feedback(req.body);
  await newFeedback.save();
  res.send("Feedback Saved Successfully");
});