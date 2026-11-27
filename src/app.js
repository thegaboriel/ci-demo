const express = require('express');
const { sumar } = require('./calculadora');

const app = express();

app.get('/', (req, res) => res.json({ mensaje: 'Hola CI/CD' }));
app.get('/sumar/:a/:b', (req, res) =>
  res.json({ resultado: sumar(Number(req.params.a), Number(req.params.b)) })
);

module.exports = app;

if (require.main === module) {
  app.listen(3000, () => console.log('Servidor en puerto 3000'));
}
