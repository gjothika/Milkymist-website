const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");


const app = express();


app.use(cors());
app.use(express.json());


mongoose
  .connect("mongodb+srv://jothika:jothika@cluster0.uyxgqyk.mongodb.net/simpleFormDB")
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));


const StudentSchema = new mongoose.Schema({
  firstname: String,
  lastname: String,
  email: String,
  mobile: String,
  location: String,
  productname: String,
  others: String
});


const Student = mongoose.model("Student", StudentSchema);


app.post("/submit", async (req, res) => {
  try {
    const { firstname, lastname, email,mobile, location,productname,others } = req.body;

    await Student.create({
      firstname,
      lastname,
      email,
      location,
      mobile,
      productname,
      others
    });

    res.status(201).json({ message: "Data saved successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error saving data" });
  }
});


app.get("/getdata", async (req, res) => {
  console.log("✅ GET /getdata HIT");
  const students = await Student.find({});
  res.json(students);
});

app.get("/StudentList", async (req, res) => {
  const students = await Student.find();
  res.json(students);

});




app.get("/test", (req, res) => {
  res.send("TESTING OK");
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});