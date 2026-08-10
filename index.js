const express = require('express');
const app = express();
const port = process.env.PORT || 3002;

app.get('/', (req, res) => {
  res.send('Hello World from Application 2!');
});

app.listen(port, () => {
  console.log(`Application 2 listening on port ${port}`);
});
