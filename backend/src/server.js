require('dotenv').config();
const app = require('./app');

const PORT = process.env.PORT || 5000;

console.log('Using in-memory database (no MongoDB required)');

app.listen(PORT, () => {
  console.log('Server running on port', PORT);
});
