const express = require('express');
const postRoutes = require('./Routes/post.routes')
const cors = require('cors')



const app = express();
app.use(cors()) // it is used to share resource between two web app whose origin is different from each other.
app.use(express.json());

app.use('/', postRoutes);

module.exports = app;