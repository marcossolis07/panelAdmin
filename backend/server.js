const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send({ message: "Backend funcionando 🚀" });
});

app.listen(4000, () => console.log("Servidor backend en http://localhost:4000"));
