const mongoose = require('mongoose');
require('dotenv').config();

const MONGO_URL = process.env.MONGO_URL;



async function mongoConnect(){
//An EventEmitter to check wether our connection is up or not.

    mongoose.connection.once('open', () => console.log('MongoDB Connection is ready.')) //once for explicitly using this function only first time.
    mongoose.connection.on('error',(err)=> console.error(err));

    await mongoose.connect(MONGO_URL);
}

module.exports = {
    mongoConnect,
}


