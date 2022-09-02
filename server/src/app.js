const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const app = express();
const path = require('path');
const api = require('./route/api');
console.log(api);
app.use(cors({
    origin: 'http://localhost:3000'
    })
);
app.use(morgan('common'));
app.use(express.json());

app.use(express.static(path.join(__dirname, '..','public')));

//versioning of api.
app.use(api); 


//Now incase if you also want to relaunch a new version of api you can do by:
/**
 * const newVersionAPI = require('./route/apiV2);
 * app.use(newVersionAPI);
 *
 * Please keep in mind to change the url in front end also
*/




//the below middleware is responsible for the routes handling by the front-end
//the express try to search the routes defined here and anything apart from that
//is undefined and you will get "Cannot get/history or Cannot get/launch on the webpage.


app.get('/*', (req,res)=>{
    res.sendFile(path.join(__dirname, '..','public','index.html'));
})
module.exports = app;