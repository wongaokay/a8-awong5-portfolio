import React, { useState } from 'react';
import { useNavigate } from "react-router-dom";
import { TfiArrowLeft } from "react-icons/tfi"

export const AddCritterPage = () => {

    const [species, setSpecies] = useState('');
    const [location, setLocation] = useState('');
    const [quantity, setQuantity] = useState('1');
    const [date, setDate] = useState();
    
    const redirect = useNavigate();

    const addCritter = async () => {
        const newCritter = { species, location, quantity, date };
        const response = await fetch('/critters', {
            method: 'post',
            body: JSON.stringify(newCritter),
            headers: {
                'Content-Type': 'application/json',
            },
        });
        if(response.status === 201){
            alert(`Your critter entry was added`);
            redirect("/log");
        } else {
            alert(`Something went wrong! Make sure you've filled out all required fields. Your critter entry was not added: status code = ${response.status}`);
            redirect("/log");
        }
    };

    return (
        <>
            <h2>Add to Critter Log</h2>
            <section>
            <article>
            <p class="centerButton">Input information about the critter you saw.</p>
            <table id="critters">
            <caption>Which critter did you see?</caption>
            <thead>
            <tr id="addedit">
                <th><TfiArrowLeft onClick={() => redirect('/log')} /></th>
                <th>
                    <label htmlFor="species" class="required">Species name</label>
                </th>
                <th>
                    <label htmlFor="location" class="required">Where did you see it?</label>
                </th>
                <th>
                    <label htmlFor="quantity" class="required">How many did you see?</label>
                </th>
                <th>
                    <label htmlFor="date" class="required">Date</label>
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
                <button type="submit" onClick={addCritter}>Add critter entry</button>
            </p>
            </article>
            </section>
        </>
    );
}

export default AddCritterPage;