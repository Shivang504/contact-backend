const express = require('express');
const errorHandler = require('./middleware/errorHandler');
const connectDb = require('./config/dbConnection');

const app = express();
const dotenv = require('dotenv').config();
connectDb();

const PORT = process.env.PORT || 5000;
app.use(express.json());
app.use('/api/contact', require('./routes/contactRoutes'));
app.use('/api/users', require('./routes/userRoutes'));
app.use(errorHandler);

// app.get('/api/contact', (req, res) => {
//   res.status(200).json({ message: 'get all contacts' });
// });

app.listen(PORT, () => {
  console.log(`server running on ${PORT}`);
});
