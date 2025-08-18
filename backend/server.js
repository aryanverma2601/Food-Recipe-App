const express = require("express");
const app = express();
const dotenv = require("dotenv").config();
const connectDB = require("./config/connectionDb");
const cors = require("cors");

app.use(cors());
app.use(express.urlencoded({ extended: true }));
const PORT = process.env.PORT || 3000;
connectDB();
app.use(express.json());

app.use("/recipe", require("./routes/recipe"));
app.use("/", require("./routes/user"));

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
