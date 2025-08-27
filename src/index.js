import express from "express";

const app = express();
const port = 3000;

app.get("/", (req, res) => {
  res.json({ message: "¡API funcionando!" });
});

app.post("/agregar", (req, res) => {
  res.json({ message: "Datos agregados correctamente" });
});

app.put("/editar-datos", (req, res) => {
  res.json({ message: "Datos actualizados correctamente" });
});

app.patch("/editar-dato", (req, res) => {
  res.json({ message: "Datos modificados correctamente" });
});

app.delete("/eliminar", (req, res) => {
  res.json({ message: "Datos eliminados correctamente" });
});

app.listen(port, () => {
  console.log(`Servidor escuchando en http://localhost:${port}`);
});
