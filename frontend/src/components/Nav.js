//Navigate from page to page

import React from 'react';
import { Link } from 'react-router-dom';

//icons
import {AiFillHome, AiFillPicture, AiOutlineShoppingCart} from 'react-icons/ai';
import {BsFillPersonFill} from 'react-icons/bs'
import {LuBird} from 'react-icons/lu'
import {IoMdBulb} from 'react-icons/io'

function Nav() {
  return (
    <nav className="App-nav">
        <Link to="/"><AiFillHome /> Home</Link>
        <Link to="../concepts"><IoMdBulb />Concepts</Link>
        <Link to="../gallery"><AiFillPicture /> Gallery</Link>
        <Link to="../staff"><BsFillPersonFill /> Staff</Link>
        <Link to="../order"><AiOutlineShoppingCart /> Order</Link>
        <Link to="../log"><LuBird /> Log</Link>
        
    </nav>
  );
}

export default Nav;
