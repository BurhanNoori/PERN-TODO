const {parse} = require ('csv-parse');
const planets = require('./planets.mongo');
const path = require ('path');
const fs = require('fs');




//To find Habitable planets like earth we have some scientific parameters that should be met.
function loadPlanetsData (){
    return new Promise((resolve, reject)=>{
        function isHabitablePlanet(planet){
            return planet['koi_disposition']==='CONFIRMED' && planet['koi_prad'] < 1.6 
                && planet['koi_insol'] > 0.36 && planet['koi_insol'] < 1.11;
        }
        //fs.createReadStream is an event emitter
        fs.createReadStream(path.join(__dirname, '..' ,'data','kepler_telescope_data.csv'))
            //the pipe fn is readable stream and parse() is writable stream function
            //the source for pipe Readable stream is kepler_telescope_data.csv
            //the destination is parse Writable Stream. # readable.pipe(writable)
            .pipe(parse({
                comment : '#',     //to tell parse() to read line start with # as comment and not to parse it
                columns : true     //to tell the parse() store data as key-value pair in array rather than just value
            }))
            .on('data', (data)=>{
               
                if(isHabitablePlanet(data)){
                    // habitablePlanet.push(data);
                    // If we use create function in the loadPlanet() function, it will create the same data and add into our db each time the loadPlanet function is being called.
                    // To avoid such situation,
                    // insert + update = upsert {insert only if the part to be inserted doesn't already exist and if exist then it update the document with whatever you pass in it}
                    // await planets.create({
                    //     keplerName: data.kepler_name,
                    // });
                
                    savePlanet(data);
                }
            })
            .on('error',(err)=>{
                console.error(err);
                reject();
            })
            .on('end', async ()=>{
                const countPlanetsFound = (await getAllPlanets()).length;
                console.log(`${countPlanetsFound} Habitable Planet are found!`);
                resolve();
            });
    });
}

//You can find more about find () in mongoose docs under API section
async function getAllPlanets(){
    //return await planets.find({}); // to get the entire object as it is stored in the database.
    return await planets.find({},{
        '_id': 0 , '__v': 0                     //The second arg in the find () is projection which tells that we want to avoid key name _id and __v in our response.
    })
}

async function savePlanet(data){  
    try{

        await planets.updateOne({
            keplerName: data.kepler_name,
            }, {
            keplerName: data.kepler_name,
            }, {
            upsert: true,
        });
    } catch (err) {
        console.error(`Could not save the planet into db ${err}`);
    }

}
module.exports = {
    loadPlanetsData,
    getAllPlanets,
}
