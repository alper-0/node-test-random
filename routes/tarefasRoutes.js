const express = require("express");
const router = express.Router();

const ToDo = require("../models/ToDo");

router.get("/", async (req, res) => {
  try {
    const tarefas = await ToDo.find();
    res.json(tarefas);
  } catch (error) {
    res.status(500).json({ erro: "Erro ao buscar tarefas." });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const tarefa = await ToDo.findById(req.params.id);
    if (!tarefa) return res.status(404).json({ erro: "Tarefa não encontrada" });
    res.json(tarefa);
  } catch (error) {
    res.status(500).json({ erro: "Erro ao buscar tarefa." });
  }
});

router.post("/", async (req, res) => {
  const { titulo, descricao } = req.body;
  if (!titulo || !descricao) {
    return res.status(400).json({ erro: "titulo e descricao são obrigatórios" });
  }

  try {
    const nova = await ToDo.create({ titulo, descricao });
    res.status(201).json(nova);
  } catch (error) {
    res.status(500).json({ erro: "Erro ao criar tarefa." });
  }
});

router.put("/:id", async (req, res) => {
  const { titulo, descricao } = req.body;

  try {
    const atualizada = await ToDo.findByIdAndUpdate(
      req.params.id,
      { titulo, descricao },
      { new: true }
    );

    if (!atualizada)
      return res.status(404).json({ erro: "Tarefa não encontrada" });

    res.json(atualizada);
  } catch (error) {
    res.status(500).json({ erro: "Erro ao atualizar tarefa." });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const deletada = await ToDo.findByIdAndDelete(req.params.id);
    if (!deletada)
      return res.status(404).json({ erro: "Tarefa não encontrada" });
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ erro: "Erro ao deletar tarefa." });
  }
});

module.exports = router;
