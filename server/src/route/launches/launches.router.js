const express = require('express');

const {httpGetAllLaunches, httpSaveLaunch, httpAbortLaunch} = require('./launches.controller');
const launchesRouter = express.Router();
launchesRouter
    .get(httpGetAllLaunches)
    .post(httpSaveLaunch)
    .delete('/:id', httpAbortLaunch);

module.exports = {launchesRouter};



