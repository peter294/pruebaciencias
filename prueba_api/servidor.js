const express = require('express');
const cors    = require('cors');
const db      = require('./db');
// const path    = require('../index.html'); 
const app     = express();

app.use(cors());
app.use(express.json());

// GET — Ver todos los resultados
app.get('/api/resultados', async (req, res) => {
  const [rows] = await db.query('SELECT * FROM resultados_prueba ORDER BY fecha DESC');
  res.json(rows);
});

// GET — Ver resultado de un estudiante específico
app.get('/api/resultados/:id', async (req, res) => {
  const [rows] = await db.query(
    'SELECT * FROM resultados_prueba WHERE id = ?', [req.params.id]
  );
  if (rows.length === 0) return res.status(404).json({ error: 'No encontrado' });
  res.json(rows[0]);
});

// POST — Guardar un nuevo resultado
app.post('/api/resultados', async (req, res) => {
  const { nombre, prueba, puntaje, total_preguntas, respuestas_correctas } = req.body;
  const [result] = await db.query(
    'INSERT INTO resultados_prueba (nombre, prueba, puntaje, total_preguntas, respuestas_correctas) VALUES (?,?,?,?,?)',
    [nombre, prueba, puntaje, total_preguntas, respuestas_correctas]
  );
  res.status(201).json({ id: result.insertId, mensaje: 'Resultado guardado' });
});

// PUT — Actualizar un resultado existente
app.put('/api/resultados/:id', async (req, res) => {
  const { puntaje, respuestas_correctas } = req.body;
  await db.query(
    'UPDATE resultados_prueba SET puntaje=?, respuestas_correctas=? WHERE id=?',
    [puntaje, respuestas_correctas, req.params.id]
  );
  res.json({ mensaje: 'Actualizado correctamente' });
});

// DELETE — Eliminar un resultado
app.delete('/api/resultados/:id', async (req, res) => {
  await db.query('DELETE FROM resultados_prueba WHERE id = ?', [req.params.id]);
  res.json({ mensaje: 'Eliminado correctamente' });
});

app.listen(3000, () => console.log('API corriendo en http://localhost:3000'));