const mongoose = require("mongoose")

const ToDoSchema = new mongoose.Schema({
    titulo: { type: String, required: true },
    descricao: { type: String, required: true }
})

module.exports = mongoose.model("ToDo", ToDoSchema)