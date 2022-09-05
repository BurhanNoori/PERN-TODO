const app = require('./app');

require('dotenv').config();

const PORT = process.env.PORT || 8000;



const http = require('http');
const {mongoConnect}= require('./services/mongo');
const {loadPlanetsData} = require('./model/planets.model');
const {loadLaunchesData} = require('./model/launches.model');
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
    
    /* await mongoose.connect(MONGO_URL, {
        * 4 parameters to pass to connect function otherwise we get deprecated error. These options 
        * are available in the mongoDB driver that mongoose uses to connect with our database.
        * The mongoDB driver is the official API that node uses to talk to mongo databases.

        useNewUrlParser: true, //determines how mongoose parse connection string set to MONGO_URL
        useFindAndModify: false, //disables the outdated way of updating mongo data using findAndModify function
        useCreateIndex: true, //CreateIndex function will be used rather than older ensureIndex function
        useUnifiedTopology: true //mongoose will use the updated way to talking to mongo cluster

     });

    
     * For Mongoose version 6 and Higher you can save above lines of code
     * Instead of connecting as above, now you can only need to pass in the URL, for eg.
     * Becuase in the version 6 and higher the 4 parameters are already taken care by driver itself.
     * 
     * 
     */
    
    await mongoConnect();
    await loadPlanetsData();
    
    //loading launchesData from SpaceXAPI so that we can have missions, customer names, flightnumber and rockets as a response from the spacex api present before our page loads. 
    await loadLaunchesData(); 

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





