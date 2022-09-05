//In mongo we can server all the data on a single page by defining DEFAULT_PAGE_LIMIT = 0
//Incase no limit is defined in our request we are going to serve all the data on the one page.

//If we define certain limit it means we are going to serve that amount of records in our page.
// For eg limit=5 and page=3 it means each page is going to have 5 record and we want to see data of page=3. It means going to skip first 10 records.
const DEFAULT_PAGE_LIMIT = 0;
const DEFAULT_PAGE_NUMBER = 1;
function getPagination(query){
    /**
     * limit : is the amount of records you want to see on each page.
     * page: is the number of page you want to start watching your data.
     * skip: as we dont have any direct function to get to any number of page but we can achieve it through skip.
     */
    const limit = Math.abs(query.limit) || DEFAULT_PAGE_LIMIT; // returns absolute value of a number and if you pass a string it converts it into a number as well.
    const page = Math.abs(query.page) || DEFAULT_PAGE_NUMBER;
    const skip = (page - 1) * limit;
    console.log('skip', skip);
    return {
        skip,
        limit,
    }
}

module.exports = {
    getPagination,
};