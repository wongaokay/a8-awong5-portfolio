// Import dependencies.
import mongoose from 'mongoose';
import 'dotenv/config';

// Connect based on the .env file parameters.
mongoose.connect(
    process.env.MONGODB_CONNECT_STRING,
    { useNewUrlParser: true }
);
const db = mongoose.connection;

// Confirm that the database has connected and print a message in the console.
db.once("open", (err) => {
    if(err){
        res.status(500).json({ error: '500:Connection to the server failed.' });
    } else  {
        console.log('Successfully connected to MongoDB Critters collection using Mongoose.');
    }
});

// SCHEMA: Define the collection's schema.
const critterSchema = mongoose.Schema({
	species:    { type: String, required: true },
	location:   { type: String, required: true },
    quantity:   { type: String, required: true, default: 1},
	date:       { type: Date, required: true, default: Date.now}
});

// Compile the model from the schema.
const Critter = mongoose.model('Critter', critterSchema);


// CREATE model *****************************************
const createCritter = async (species, location, quantity, date) => {
    const critter = new Critter({ 
        species: species, 
        location: location, 
        quantity: quantity,
        date: date 
    });
    return critter.save();
}


// RETRIEVE models *****************************************
// Retrieve based on a filter and return a promise.
const retrieveCritters = async () => {
    const query = Critter.find();
    return query.exec();
}

// RETRIEVE by ID
const retrieveCritterByID = async (_id) => {
    const query = Critter.findById({_id: _id});
    return query.exec();
}

// DELETE model based on _id  *****************************************
const deleteCritterById = async (_id) => {
    const result = await Critter.deleteOne({_id: _id});
    return result.deletedCount;
};


// UPDATE model *****************************************************
const updateCritter = async (_id, species, location, quantity, date) => {
    const result = await Critter.replaceOne({_id: _id }, {
        species: species,
        location: location,
        quantity: quantity,
        date: date
    });
    return { 
        _id: _id, 
        species: species,
        location: location,
        quantity: quantity,
        date: date 
    }
}



// Export our variables for use in the controller file.
export { createCritter, retrieveCritters, retrieveCritterByID, updateCritter, deleteCritterById }