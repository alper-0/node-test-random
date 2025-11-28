const express = require("express");
const cors = require("cors");
require("./db");

const tarefasRoutes = require("./routes/tarefasRoutes");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// ROTA PRINCIPAL 
app.get("/", (req, res) => {
  res.send("API ONLINE");
});

app.use("/tarefas", tarefasRoutes);

app.listen(PORT, () => {
  console.log("Servidor rodando na porta " + PORT);
});
