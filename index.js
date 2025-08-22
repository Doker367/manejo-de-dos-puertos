const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');
const app = express();

// Proxy para productos (puerto 3001)
app.use('/productos', createProxyMiddleware({
  target: 'http://localhost:3001',
  changeOrigin: true
}));

// Proxy para compras (puerto 3002)
app.use('/compras', createProxyMiddleware({
  target: 'http://localhost:3002',
  changeOrigin: true
}));

// Página principal del Gateway
app.get('/', (req, res) => {
  res.send(`
    <html>
      <head><title>API Gateway</title></head>
      <body>
        <h1>API Gateway</h1>
        <ul>
          <li><a href="/productos">Ir a Productos</a></li>
          <li><a href="/compras">Ir a Compras</a></li>
        </ul>
      </body>
    </html>
  `);
});

app.listen(3000, () => {
  console.log('API Gateway escuchando en http://localhost:3000');
});