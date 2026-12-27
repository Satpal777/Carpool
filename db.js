const mongoose = require('mongoose');
require('dotenv').config()
const mongoURI = process.env.URIMONGODB

const connectToDb = () => {
    mongoose.connect(mongoURI)
        .then(() => {
            console.log("connected Successfully")
        })
        .catch((err) => {
            console.log(err)
        })
}
module.exports = connectToDb
