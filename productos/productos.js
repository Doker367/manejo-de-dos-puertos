const express = require('express');
const app = express();
app.use(express.json());

app.get('/', (req, res) => {
  res.send(`
    <html>
      <head><title>Productos</title></head>
      <body>
        <h1>Productos</h1>
        <p>Bienvenido al microservicio de productos.</p>
      </body>
    </html>
  `);
});

app.get('/productos', (req, res) => {
  res.json([
    { id: 1, nombre: 'Laptop', precio: 1000 },
    { id: 2, nombre: 'Mouse', precio: 25 }
  ]);
});

app.listen(3001, () => {
  console.log('Microservicio de productos escuchando en http://localhost:3001');
});