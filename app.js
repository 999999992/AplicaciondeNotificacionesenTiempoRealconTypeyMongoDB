const express = require('express');
const cors = require('cors');
const { json } = require('express');
const path = require('path'); // Importamos 'path' para rutas robustas
const userRoutes = require('./src/module/user/schema/user.route');
const { errorHandler } = require('./src/middlewares/error.middleware');
const passport = require('./src/configuration/passport');
const envs = require('./src/configuration/envs');

const app = express();

app.use(cors());
app.use(json());
app.use(passport.initialize());

// 1. Rutas de la API
app.use('/api/users', userRoutes);
app.use(express.static(path.join(__dirname, 'client')));

module.exports = app;