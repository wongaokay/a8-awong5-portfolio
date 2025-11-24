import { React, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

import LogTable from '../components/LogTable';

function CritterLogPage({ setCritter }) {
    // Use the navigate for redirection
    const redirect = useNavigate();

    // Use state to bring in the data
    const [critters, setCritters] = useState([]);

    // RETRIEVE the entire list of critters
    const loadCritters = async () => {
        const response = await fetch('/critters');
        const critters = await response.json();
        setCritters(critters);
    } 

    // UPDATE a single critter
    const onEditCritter = async critter => {
        setCritter(critter);
        redirect("/update");
    }

    // DELETE a single critter 
    const onDeleteCritter = async _id => {
        const response = await fetch(`/critters/${_id}`, { method: 'DELETE' });
        if (response.status === 204) {
            const getResponse = await fetch('/critters');
            const critters = await getResponse.json();
            setCritters(critters);
        } else {
            console.error(`Failed to delete critter with _id = ${_id}, status code = ${response.status}`)
        }
    }

    // LOAD all the critters
    useEffect(() => {
        loadCritters();
    }, []);

    // DISPLAY the critters
    return (
        <>
            <h2>Critter Photography Log</h2>
                <section>
                <article>
                    <p class="centerButton">This page contains a list of all the critters I've photographed, including information about the species, location, how many I saw, and what date I saw them.</p>
                </article>
                <LogTable
                    critters={critters} 
                    onEdit={onEditCritter} 
                    onDelete={onDeleteCritter} 
                />
                </section>
        </>

    );
}

export default CritterLogPage;
