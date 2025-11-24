import React, { useState } from 'react';
import { useNavigate } from "react-router-dom";
import { TfiArrowLeft } from "react-icons/tfi"

export const EditCritterPage = ({ critterToEdit }) => {

    const [species, setSpecies] = useState(critterToEdit.species);
    const [location, setLocation] = useState(critterToEdit.location);
    const [quantity, setQuantity] = useState(critterToEdit.quantity);
    const [date, setDate] = useState(critterToEdit.date.slice(0,10));
    
    const redirect = useNavigate();

    const editCritter = async () => {
        const response = await fetch(`/critters/${critterToEdit._id}`, {
            method: 'PUT',
            body: JSON.stringify({
                species: species,
                location: location,
                quantity: quantity,
                date: date
            }),
            headers: {
                'Content-Type': 'application/json',
            },
        });

        if (response.status === 200) {
            alert(`Critter entry was successfully edited`);
            redirect("/log");
        } else {
            const errMessage = await response.json();
            alert(`Critter failed to save changes; status ${response.status}. ${errMessage.Error}`);
            redirect("/log");
        }
        
    }

    return (
        <>
        <h2>Edit the Critter Log</h2>
            <section>
            <article>
            <p class="centerButton">This page allows you to edit a past critter entry.</p>
            <table id="critters">
            <caption>Edit critter entry</caption>
            <thead>
            <tr id="addedit">
                <th><TfiArrowLeft onClick={() => redirect('/log')} /></th>
                <th>
                    <label for="species" class="required">Species name</label>
                </th>
                <th>
                    <label for="location" class="required">Where did you see it?</label>
                </th>
                <th>
                    <label for="quantity" class="required">How many did you see?</label>
                </th>
                <th>
                    <label for="date" class="required">Date</label>
                </th>
            </tr>
            </thead>
            <tbody>
                <tr>
                <td class="createlog"></td>
                <td>
                    <input
                    type="text"
                    class="centerButton"
                    placeholder="Name of the species"
                    value={species}
                    onChange={(e) => setSpecies(e.target.value)}
                    id="species"
                    />
                </td>
                <td>
                    <input
                    type="text"
                    class="centerButton"
                    placeholder="Location of the species"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    id="location"
                    />
                </td>
                <td>
                    <input
                    type="number"
                    class="centerButton"
                    placeholder="Input a number"
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    id="quantity"
                    />
                </td>
                <td>
                    <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    id="date"
                    />
                </td>
                </tr>
            </tbody>
            </table>
            <p class="centerButton">
                <button type="submit" onClick={editCritter}>Save changes</button>
            </p>
            </article>
            </section>
        </>
    );
}

export default EditCritterPage;