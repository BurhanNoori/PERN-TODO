//In mongo we can server all the data on a single page by defining DEFAULT_PAGE_LIMIT = 0
//Incase no limit is defined in our request we are going to serve all the data on the one page.
const DEFAULT_PAGE_LIMIT = 0;
const DEFAULT_PAGE_NUMBER = 1;
function getPagination(query){
    /**
     * limit : is the amount of records you want to see on each page.
     * page: is the number of page you want to start watching your data.
     * skip: as we dont have any direct function to get to any number of page but we can achieve it through skip.
     */
    const limit = Math.abs(query.limit) || DEFAULT_PAGE_NUMBER; // returns absolute value of a number and if you pass a string it converts it into a number as well.
    const page = Math.abs(query.page) || DEFAULT_PAGE_LIMIT;
    const skip = (page - 1) * limit;
    return {
        skip,
        limit,
    }
}

module.exports = {
    getPagination,
};