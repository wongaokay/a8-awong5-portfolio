import 'dotenv/config';
import express from 'express';
import * as critters from './model.mjs';

const PORT = process.env.PORT;
const app = express();
app.use(express.json());  // REST needs JSON MIME type.


// CREATE controller ******************************************
app.post ('/critters', (req,res) => { 
    critters.createCritter(
        req.body.species, 
        req.body.location, 
        req.body.quantity,
        req.body.date
        )
        .then(critter => {
            res.status(201).json(critter);
        })
        .catch(error => {
            console.log(error);
            res.status(400).json({ error: 'The document failed to be created' });
        });
});


// RETRIEVE controller ****************************************************
app.get('/critters', (req, res) => {
    critters.retrieveCritters()
        .then(critter => { 
            if (critter !== null) {
                res.json(critter);
            } else {
                res.status(404).json({ Error: 'The document cannot be found.' });
            }         
         })
        .catch(error => {
            console.log(error);
            res.status(400).json({ Error: 'The document failed to be retrieved.' });
        });
});


// RETRIEVE by ID controller
app.get('/critters/:_id', (req, res) => {
    critters.retrieveCritterByID(req.params._id)
    .then(critter => { 
        if (critter !== null) {
            res.json(critter);
        } else {
            res.status(404).json({ Error: 'The document was not found' });
        }         
     })
    .catch(error => {
        console.log(error);
        res.status(400).json({ Error: 'The document failed to be retrieved' });
    });

});


// UPDATE controller ************************************
app.put('/critters/:_id', (req, res) => {
    critters.updateCritter(
        req.params._id, 
        req.body.species, 
        req.body.location, 
        req.body.quantity,
        req.body.date
    )
    .then(critter => {
        res.json(critter);
    })
    .catch(error => {
        console.log(error);
        res.status(400).json({ error: 'document update failed' });
    });
});


// DELETE Controller ******************************
app.delete('/critters/:_id', (req, res) => {
    critters.deleteCritterById(req.params._id)
        .then(deletedCount => {
            if (deletedCount === 1) {
                res.status(204).send();
            } else {
                res.status(404).json({ Error: 'document no longer exists' });
            }
        })
        .catch(error => {
            console.error(error);
            res.send({ error: 'delete a document failed' });
        });
});


app.listen(PORT, () => {
    console.log(`Server listening on port ${PORT}...`);
});