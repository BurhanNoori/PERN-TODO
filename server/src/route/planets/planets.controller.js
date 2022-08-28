/***********************NOTES*********************************************************************
* Before giving response to the front end.
* Server need to ensure that it has all the habitable planets.
* As the planets data is parsed from csv data in a writable stream.
* The writing of stream into an object is async operation.
* As our node server wont wait for the completion of writing operation.
* It may start listening and send incomplete or blank planets data.
* To avoid such situation we need to make sure that all planets data must be available to the server.
* That's why an asyn function (or promise) is used in the planets.model.js (loadPlanetsData).

**************************************************************************************************/

/*----------------------------------------------------------------
we are going to use return to make 
sure that controller just sets response
only once because if you try to send res 
multiple times express will complain that 
headers is already being set. To terminate the
function and avoid sending multiple responses we
use return.
----------------------------------------------------------------*/


const {getAllPlanets} = require('../../model/planets.model.js');
async function httpGetAllPlanets (req, res){
    return res.status(200).json(await getAllPlanets());
}

module.exports = {httpGetAllPlanets};
