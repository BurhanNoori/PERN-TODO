
const launches = require('./launches.mongo');
const planets = require('./planets.mongo');
const DEFAULT_FLIGHT_NUMBER = 100;

async function getLatestFlightNumber(){
    const latestLaunch = await launches.findOne().sort('-flightNumber'); //If we remove - the result will be sorted in the descending order of the filght number and find one return th first record

    if(!latestLaunch) return DEFAULT_FLIGHT_NUMBER;
    return latestLaunch.flightNumber;
}

async function getAllLaunches(){
    return await launches.find({},{'_id':0,'__v':0});
}


async function saveLaunch(launch){
    const planet = await planets.findOne({
        keplerName: launch.target, 
    });
    console.log(planet);
    if(!planet) throw new Error('No matching planet found');
    
    
    await launches.updateOne({flightNumber: launch.flightNumber}, launch, {upsert: true});

}


//For post request to add each object in the map.
//Object.assign() an inbuilt function is used to append each launches with flightNumber, customer, upcoming and success.



async function scheduleNewLaunch(launch){
    const newFlightNumber = await getLatestFlightNumber() + 1;

    const newLaunch = Object.assign(launch,{
        flightNumber: newFlightNumber,
        upcoming: true,
        success: true,
        customers: ['DF', 'NASA', 'ISRO'],
    });

    await saveLaunch(newLaunch);
}

async function abortLaunch(flightNumber){
    //Insted of delete a launch we change its porperties like upcoming and success.
    //launches.delete(flightNumber);
    const aborted = await launches.findOneAndUpdate({flightNumber: flightNumber}, {
        success: false,
        upcoming: false,
    }, {
        upsert: false,
    });
    return aborted;
}

module.exports = {
    getAllLaunches,
    scheduleNewLaunch,
    abortLaunch,
}