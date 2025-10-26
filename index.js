const express = require('express');
const app = express();

app.get('/', (req, res) => {
  // Tomamos los números que vienen en la URL
  const num1 = Number(req.query.num1);
  const num2 = Number(req.query.num2);

  // Si falta alguno o no son números
  if (isNaN(num1) || isNaN(num2)) {
    return res.send('Por favor manda num1 y num2, ejemplo: /?num1=5&num2=10');
  }

  // Enviamos la suma
  res.json({ resultado: num1 + num2 });
});

app.listen(3000, () => console.log('Servidor en http://localhost:3000'));
