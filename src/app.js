const express = require('express');
const cors = require('cors');
const app = express();
const router = require('./routes');

const connectDB = require('./configs/db/mongo');



app.use(express.json());
app.use(cors());

// Connect to MongoDB
connectDB();


app.use('/api/v1', router);

module.exports = app;