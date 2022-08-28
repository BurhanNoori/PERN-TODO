const express = require('express');
const planetsRouter = express.Router();
const {httpGetAllPlanets} = require('./planets.controller.js')

planetsRouter
    .route('/planets')
    .get(httpGetAllPlanets);

module.exports = {planetsRouter};