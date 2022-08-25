const {parse} = require ('csv-parse');
const planets = require('./planets.mongo');
const path = require ('path');
const fs = require('fs');

const result = [];
const habitablePlanet = [];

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
                result.push(data);
                if(isHabitablePlanet(data)){}
                    // habitablePlanet.push(data);
                    // If we use create function in the loadPlanet() function, it will create the same data and add into our db each time the loadPlanet function is being called.
                    // To avoid such situation,
                    // insert + update = upsert {insert only if the part to be inserted doesn't already exist}
                    // await planets.create({
                    //     keplerName: data.kepler_name,
                    // });
            })
            .on('error',(err)=>{
                console.error(err);
                reject();
            })
            .on('end', ()=>{
                console.log(`${habitablePlanet.length} Habitable Planet are found!`);
                resolve();
            });
    });
}

//You can find more about find () in mongoose docs under API section
async function getAllPlanets(){
    return await planets.find({});
}

module.exports = {
    planets: habitablePlanet,
    loadPlanetsData,
    getAllPlanets,
}
