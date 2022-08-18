const app = require('./app');
const PORT = process.env.PORT || 8000;
const http = require('http');
const {loadPlanetsData} = require('./model/planets.model');

/*  Here we can use express with node http server by 
    just passing the app in http.createServer().
    The advantage of creating the server in this way is
    that our server can not only listen to the http request
    by also respond to other type of connection when used with 
    web sockets.

    From here we can truly see that express is nothing but a middleware
    which we can add above the built-in node http server and organize the
    request handlers by using routes and middleware.

    And here we can separate out our express functions with node functions
    and make our code much more organized.
*/

 

const server = http.createServer(app);

async function startServer(){
    await loadPlanetsData();
    server.listen(PORT, ()=>{
            console.log(`Listening on port no. ${PORT}`)
        });
    server.on('error', (err)=>{
        console.error(err);
    });
        console.log(PORT);

    }


startServer();



/*----------------------------------------------------------------


* The startServer() function is made async just to use await.
* As loadPlanetsData() is an async function and we need to await till the promise is resolved.
* To use await with the loadPlanetsData() which is called inside startServer() function, we need to
* make the startServer() async also.
* The about layout is common in nodejs servers.

----------------------------------------------------------------*/





