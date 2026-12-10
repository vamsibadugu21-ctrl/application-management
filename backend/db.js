const { MongoClient } = require("mongodb");
const uri = process.env.MONGODB_URI;
const client = new MongoClient(uri, {
    authSource: "admin"
});

async function connectDB() {
    await client.connect();

    console.log("MongoDB connected successfully");
    return client.db("application_management");
}

module.exports = connectDB;