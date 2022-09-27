//const API_URL = 'http://localhost:8000/v1'; 
//when deploying the application on cloud using docker container we need to remove localhost :8000 as in API_URL
const API_URL = 'v1';


async function httpGetPlanets() {
  // TODO: Once API is ready.
  // Load planets and return as JSON.

  const response =  await fetch(`${API_URL}/planets`)
  console.log(response);
  console.log(`${API_URL}`);
    return await response.json();

  //If we send request from our front-end we will recieve a CORS error
  //because we are trying to make a request from port 3000 to 5000 and remembers 
  //What CORS is :Change of port, domain name or protocol is called CORS

}

async function httpGetLaunches() {
  // TODO: Once API is ready.
  // Load launches, sort by flight number, and return as JSON.
  const response = await fetch(`${API_URL}/launches`);
  console.log(response);
  const fetchedLaunches = await response.json();
  // Here we are trying to sort the data in ascending order of the flight numbers.
  return fetchedLaunches.sort((a,b)=>{
    return a.flightNumber - b.flightNumber;
  });
}

async function httpSubmitLaunch(launch) {
  // TODO: Once API is ready.
  // Submit given launch data to launch system.
  // The result of this function  (response.ok )is used to change the setPendingLaunch state (and success parameter in useLaunch.js to true or false)
  // But if the entire request fails due to server not responding for eg. network is down or cors issue in such cases the response.ok will not set to false.
  // And fetch function will throw an error that we need to catch it.

  try {
    return await fetch(`${API_URL}/launches`, {
      method: "post",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(launch),
    });
  } catch(err) {
    console.log('error', err);
    return {
      ok: false,
    };
  }
}

async function httpAbortLaunch(id) {
  // TODO: Once API is ready.
  // Delete launch with given ID.

  try{
    return await fetch(`${API_URL}/launches/${id}`,{
      method: "delete", 
    })

  }catch (err){
    console.log('error', err);
    return {
      ok: false
    }
  }
}

export {
  httpGetPlanets,
  httpGetLaunches,
  httpSubmitLaunch,
  httpAbortLaunch,
};