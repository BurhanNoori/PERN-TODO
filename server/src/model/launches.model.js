
const launches = require('./launches.mongo');
const planets = require('./planets.mongo');
const axios = require('axios');
const DEFAULT_FLIGHT_NUMBER = 100;


// a data model eg. of our launches
const launch = {
    flightNumber: 100, //going to map with flight_number getting in response from SPACEX_API_URL
    mission: 'Kepler Exploration X', //going to map with name 
    rocket: 'Explorer IS1', // going to map with rocket.name
    launchDate: new Date('December 27, 2030'), // date_local
    target: 'Kepler-442 b', //not available
    customers: ['DF', 'ISRO', 'NASA'], //payloads.customers for each payload
    upcoming: true, //upcoming
    success: true, //success
}




const SPACEX_API_URL = 'https://api.spacexdata.com/v4/launches/query'; //trying to fetch launches data from this API endpoint.

async function findLaunchInDatabase(filter){
    //TODO: To search for the filter(object) in the database,
    return await launches.findOne(filter);
}

async function existsLaunchWithId(launchId){
    return await findLaunch({
        flightName: launchId,
    });
}

async function populateData(){
    console.log('Downloading data from SPACEX API...')
    //This is what we call running search queries in the api like in the query endpoint we get to the different endpoints like rocket and payloads and fetching specific data according to our requirement like name and customers.
    const response = await axios.post(SPACEX_API_URL, {
        query:{}, //it is the endpoint
        options: {
            pagination: false, //most of the APIs are paginated to server only a page to customer otherwise it will take a long time to load the all data in once. By pagination : false we wants to load entire data in once.
            populate: [ // it helps to extract and populate specific data (eg.name and customers) from different endpoints (eg path:{rocket and payload})
                {
                    path: 'rocket',
                    select: {
                        'name': 1,
                    }
                },
                {
                    path: 'payloads',
                    select: {
                        'customers': 1,  // 1 means true
                    }
                }
            ]
        }

    });

    if(response.status !== 200){
        console.error('Problem in downloading launches from the spacex api server');
        throw new Error('Launch Data download failed'); //throwing an error will terminate the further execution of the function.
    }

    const launchDocs = response.data.docs; //the axios fn stores the response body in response.data

    
    
    for(const launchDoc of launchDocs){
        //The challenge is to fetch data of customer for payloads endpoint to do it:
        const payloads = launchDoc['payloads'];    
        //console.log('payloads', payloads);
        /* 
        the flatMap function removes the array inside arrray.
        [[1,5,6],[2,7,3],[3]].flatMap(n=>n);
        result => [1, 5, 6, 2, 7, 3, 3]
        */
        const customers = payloads.flatMap(payload => payload['customers']);
        
        //console.log('customers', customers);
        const launch = {
            flightNumber: launchDoc.flight_number,
            mission: launchDoc['name'],
            rocket: launchDoc['rocket']['name'],
            launchDate: launchDoc['date_local'],
            customers,
            upcoming: launchDoc['upcoming'],
            success: launchDoc['success'],

        }
        console.log(`${launch.flightNumber} ${launch.mission} ${launch.rocket} ${launch.customers}`);
        //TODO: populate data from spacex api 
        await saveLaunch(launch);
    }

}

async function loadLaunchesData(){

   const launch = await findLaunchInDatabase({
        flightNumber: 1,
        mission: 'FalconSat',
        rocket: 'Falcon 1'
    });
   if(launch){
        console.log('Launch data already loaded (exists in database)!');
   } else{
        await populateData();
   }
}

async function getLatestFlightNumber(){
    const latestLaunch = await launches.findOne().sort('-flightNumber'); //If we remove '-' the result will be sorted in the descending order of the filght number and find one return th first record

    if(!latestLaunch) return DEFAULT_FLIGHT_NUMBER;
    return latestLaunch.flightNumber;
}


async function getAllLaunches(skip, limit){
     return await launches
     .find({},{'_id':0,'__v':0})
     .sort({
        flightNumber: 1 // flightNumber: -1 will sort in descending order;
     })
     .skip(skip)
     .limit(limit);
}


async function saveLaunch(launch){
    // planet validation not required if the launches are fetched from spacex api thus shifted it to the scheduleNewLaunch().
    
    
    await launches.updateOne({flightNumber: launch.flightNumber}, launch, {upsert: true});

}


//For post request to add each object in the map.
//Object.assign() an inbuilt function is used to append each launches with flightNumber, customer, upcoming and success.



async function scheduleNewLaunch(launch){
    
    //validation to launch going to be scheduled must have a valid planet.
    const planet = await planets.findOne({
        keplerName: launch.target, 
    });
    console.log(planet);
    if(!planet) throw new Error('No matching planet found');
    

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
    loadLaunchesData,
    getAllLaunches,
    scheduleNewLaunch,
    abortLaunch,
}