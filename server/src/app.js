const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const app = express();
const path = require('path');
const {planetsRouter} = require('./route/planets/planets.router');
const {launchesRouter} = require('./route/launches/launches.router');


app.use(cors({
    origin: 'http://localhost:3000'
    })
);
app.use(morgan('common'));
app.use(express.json());

app.use(express.static(path.join(__dirname, '..','public')));
app.use(planetsRouter);
app.use('/launches', launchesRouter);
//the below middleware is responsible for the routes handling by the front-end
//the express try to search the routes defined here and anything apart from that
//is undefined and you will get "Cannot get/history or Cannot get/launch on the webpage."
app.get('/*', (req,res)=>{
    res.sendFile(path.join(__dirname, '..','public','index.html'));
})
module.exports = app;
