const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");

const connectMongo = require("./config/mongo");

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

connectMongo();

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/tasks", require("./routes/taskRoutes"));

app.use(require("./middleware/errorMiddleware"));

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});