//const launches = require('./launches.mongo');
const launches = new Map();


//flightNumber is a unique identifier and can be handled at the server side instead of the client side.
//and we are also going to handle customer, upcoming and success from the server side.

let latestFlightNumber = 100;

const launch = {
    flightNumber: 100,
    mission: 'Kepler Exploration',
    rocket: 'Explorer IS1',
    launchDate: new Date('December 27, 2030'),
    target: 'Kepler-442 b',
    customers: ['DF', 'ISRO', 'NASA'],
    upcoming: true,
    success: true,
};

launches.set(launch.flightNumber, launch);

function getAllLaunches(){
    return Array.from(launches.values());
}

//For post request to add each object in the map.
//Object.assign() an inbuilt function is used to append each launches with flightNumber, customer, upcoming and success.
function addNewLaunch(launch){
    latestFlightNumber++;
    launches.set(latestFlightNumber, Object.assign(launch, {
        flightNumber: latestFlightNumber,
        customers: ['DF', 'ISRO', 'NASA'],
        upcoming: true,
        success: true,
    }));
}

function existWithLaunchId(launchId) {
    return launches.has(launchId);
}


function abortLaunch(flightNumber){
    //Insted of delete a launch we change its porperties like upcoming and success.
    //launches.delete(flightNumber);
    const aborted = launches.get(flightNumber);
    aborted.success = false;
    aborted.upcoming = false;
    return aborted;
}

module.exports = {
    getAllLaunches,
    abortLaunch,
    existWithLaunchId,
    addNewLaunch,
}