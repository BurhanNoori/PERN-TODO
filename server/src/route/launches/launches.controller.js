const {getAllLaunches, scheduleNewLaunch, abortLaunch} = require('../../model/launches.model');
const {getPagination} = require('../../services/query');

/**
 * This function is used to list all the launches data on the project Launch page. 
 * It will send data to browser.
 * launches.values() returns a javascript object which cannot be converted into json.
 * Therefore Array.from() is used to convert the data to array of objects(values) which can be easily converted to json by json().
 */
async function httpGetAllLaunches(req, res){
    console.log(req);
    const {skip, limit} = getPagination(req.query);
    return res.status(200).json(await getAllLaunches(skip, limit));
}

async function httpSaveLaunch(req, res){
    const launch = req.body;
    if(!launch.mission || !launch.rocket || !launch.target || !launch.launchDate) return res.status(403).json('Input data missing');
    try{
        await scheduleNewLaunch(launch);
        return res.status(201).json(launch);
    } catch(err){
        console.error(err);
        return res.status(404).json(err);
    }


}

async function existWithLaunchId(launchID){
    return (await getAllLaunches()).find((launch)=> launch.flightNumber === launchID);
}


function httpAbortLaunch(req, res){

    const flightNumber = Number(req.params.id);
    
    //If launch does not exists

    if (!existWithLaunchId(flightNumber))
     return res.status(404).json({
            error: "Flight Number does not exist",
     })
    
     //If launch exists
    const aborted = abortLaunch(flightNumber);
    //It is very important to set response code properly otherwise the page will not get
    //moved from upcoming to history instantly if you click on the red cross buttons in front of the upcoming launches
    //and you need to refresh each time after clicking on the red cross button.

    return res.status(200).json(aborted);
}

module.exports = {
    httpGetAllLaunches,
    httpSaveLaunch,
    httpAbortLaunch,
}


/*
A date object can be validated through two ways:

1. launch.launchDate.toString()==='Invalid Date'
    Here, the data object is converted into a date string but if an 'Invalid Date' is tried to convert into a date string then Invalid Date string will be returned.
    For eg:
    const date = new Date('hello');
    date.toString()
    'Invalid Date'
    But this is not a trusted approach to validate the date because:
    const date = 908098
    date.toString()
    '908098'

2. isNAN(launch.launchDate)
    if(isNaN(launch.launchDate))
    because isNaN(date) is automatically calls isNaN(date.valueOf()) which incase of a valid date returns a number
    const date = new Date();
    date.valueOf()
    1660733952509
    isNaN(1660733952509) returns false.
*/