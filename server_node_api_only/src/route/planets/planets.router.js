const express = require('express');
const planetsRouter = express.Router();
const {getAllPlanets} = require('./planets.controller.js')

planetsRouter
    .route('/planets')
    .get(getAllPlanets);

module.exports = {planetsRouter};