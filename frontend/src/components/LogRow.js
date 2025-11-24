import React from 'react';
import { BsPencilSquare } from 'react-icons/bs';
import { FaTrashAlt } from 'react-icons/fa';

function LogRow({ critter, onEdit, onDelete }) {
    return (
        <tr>
            <td class="createlog"></td>
            <td>{critter.species}</td>
            <td>{critter.location}</td>
            <td>{critter.quantity}</td>
            <td>{critter.date.slice(0,10)}</td>
            <td><BsPencilSquare onClick={() => onEdit(critter)} /></td>
            <td><FaTrashAlt onClick={() => onDelete(critter._id)} /></td>
        </tr>
    );
}

export default LogRow;