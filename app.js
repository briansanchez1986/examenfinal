const express = require('express');
const Database = require('better-sqlite3');

const app = express();
const PORT = 3000;


const db = new Database('productos.db');


db.exec(`
  CREATE TABLE IF NOT EXISTS productos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre TEXT,
    stock INTEGER,
    precio REAL
  )
`);


const count = db.prepare('SELECT COUNT(*) as total FROM productos').get();

if (count.total === 0) {
  const insert = db.prepare(`
    INSERT INTO productos (nombre, stock, precio)
    VALUES (?, ?, ?)
  `);

  insert.run('Teclado', 10, 15000);
  insert.run('Mouse', 20, 8000);
  insert.run('Monitor', 5, 120000);

  console.log('Productos iniciales cargados');
}


app.get('/productos', (req, res) => {
  const productos = db.prepare('SELECT * FROM productos').all();
  res.json(productos);
});


app.get('/productos/:id', (req, res) => {
  const id = req.params.id;

  const producto = db.prepare('SELECT * FROM productos WHERE id = ?').get(id);

  if (!producto) {
    return res.json({ mensaje: "Producto no encontrado" });
  }

  res.json(producto);
});


app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});