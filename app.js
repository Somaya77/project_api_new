const express = require('express');
const morgan = require('morgan');
const cors = require('cors');
const routes = require('./routes'); 
const logger = require('./utils/logger'); 

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

app.use('/api', routes);

app.use((req, res) => {
  res.status(404).json({ message: 'Not Found' });
});

app.use((err, req, res, next) => {
  logger.error(err.stack);
  res.status(500).json({ message: 'Internal Server Error' });
});

module.exports = app;
