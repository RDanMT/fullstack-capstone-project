const { MongoClient } = require('mongodb');
require('dotenv').config();

const url = process.env.MONGO_URL;
let dbInstance = null;
const dbName = "giftdb";

async function connectToDatabase() {
    if (dbInstance){
        return dbInstance;
    }

    const client = new MongoClient(url);      

    // Task 4: Use await client.connect()
    await client.connect();

    dbInstance = client.db(dbName);
    console.log("Connected successfully to server");

    return dbInstance;
}

module.exports = connectToDatabase;
