/**
 * Web Atelier 2022  Retake Project
 *
 * Student: Massimo Abderhalden
 *
 * MongoDB
 * 
 * Original code from my SA3 exercises
 *
 */

const mongodb = require('mongodb');

//Connection string to the database server address URL
const mongodb_uri = 'mongodb://127.0.0.1:27017/';

/* Task 4 */
//const mongodb_uri = 'mongodb://127.0.0.1:27017/';

//Create a mongodb client object to access the database server found at the given address
const client = new mongodb.MongoClient(mongodb_uri);

//Configure the database name
const db_name = 'web-atelier-ex';

//Configure the database collection names
const collection_names = ['users'];

//Initialize the object which will be exported from this module
const model = {};

console.log("Connecting to mongodb server");

//Attempt to connect to the database
client
    .connect() /* Quiz 7 */
    .then(client => {
        console.log("Connected to mongodb server");

        //Select the logical database based on its name
        model.db = client.db(db_name);
        collection_names.forEach(c=>{
            //Create an object to access each database collection based on the previously configured names
            model[c] = model.db.collection(c);
        })

        model.Id = mongodb.ObjectId;


    }) /* Quiz 10 */
    .catch(err => console.error(err));


exports.model = model;