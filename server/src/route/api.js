const api = require('express').Router();
const {planetsRouter} = require('./planets/planets.router');
const {launchesRouter} = require('./launches/launches.router');

api.use('/v1/planets/', planetsRouter);
api.use('/v1/launches/', launchesRouter);


module.exports = api;