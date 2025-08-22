const express = require('express');
const app = express();
app.use(express.json());

app.get('/', (req, res) => {
  res.send(`
    <html>
      <head><title>Compras</title></head>
      <body>
        <h1>Compras</h1>
        <p>Bienvenido al microservicio de compras.</p>
      </body>
    </html>
  `);
});

app.get('/compras', (req, res) => {
  res.json([
    { id: 1, producto: 'Laptop', cantidad: 2 },
    { id: 2, producto: 'Mouse', cantidad: 5 }
  ]);
});

app.listen(3002, () => {
  console.log('Microservicio de compras escuchando en http://localhost:3002');
});