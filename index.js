import express from "express";
import dotenv from "dotenv";

dotenv.config();
const app = express();
const port = process.env.PORT || 1000;
app.get("/", (req, res) => {
  res.send(new Date().toString());
}); 
app.get("/moeed-data", (req, res) => {
  res.json( [
    { name1: "Abdul Moeed",
     age1: 15,
    email1: "moeed#123@gmail.com" },

    { name2: "Abdul Moeed",
        age2: 15,
        email2: "moeed#123@gmail.com" },

    { name3: "Abdul Moeed",
        age3: 15,
        email3: "moeed#123@gmail.com" }
  ]);
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});