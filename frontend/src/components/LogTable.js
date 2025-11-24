import React from 'react';
import LogRow from './LogRow';
import { Link } from 'react-router-dom';

import { SiAddthis } from 'react-icons/si'

function LogTable({ critters, onDelete, onEdit }) {
    return (
        <table id="critters">
            <caption>Add and Edit Critters </caption>
            <thead>
                <tr>
                    <th class="createlog"><Link to="/add"><SiAddthis /></Link></th>
                    <th>Species name</th>
                    <th>Location of critter</th>
                    <th>How many?</th>
                    <th>Date</th>
                    <th>Edit</th>
                    <th>Delete</th>
                </tr>
            </thead>
            <tbody>
                {critters.map((critter, i) => 
                    <LogRow
                        critter={critter} 
                        key={i}
                        onDelete={onDelete}
                        onEdit={onEdit} 
                    />)}
            </tbody>
        </table>
    );
}

export default LogTable;