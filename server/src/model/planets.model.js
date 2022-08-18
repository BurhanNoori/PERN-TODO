const {parse} = require ('csv-parse');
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
                if(isHabitablePlanet(data))
                    habitablePlanet.push(data);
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

module.exports = {
    planets: habitablePlanet,
    loadPlanetsData
}
