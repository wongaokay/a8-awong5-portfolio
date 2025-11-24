
import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useState } from 'react';

// import data
import products from './data/products.js';

//import components and pages
import CritterLogPage from './pages/CritterLogPage.js';
import AddCritterPage from './pages/AddCritterPage.js';
import EditCritterPage from './pages/EditCritterPage.js';

import HomePage from './pages/HomePage';
import ConceptsPage from './pages/ConceptsPage.js'
import GalleryPage from './pages/GalleryPage';
import StaffPage from './pages/StaffPage';
import OrderPage from './pages/OrderPage';
import Nav from './components/Nav';

//import styles and images
import './App.css';
import {MdComputer} from 'react-icons/md';

// function that renders the content in routes using State.
function App() {

  const [critter, setCritterToEdit] = useState([])

  return (
    <div class="App">
      <BrowserRouter>

        <header class="App-header">
          <h1><MdComputer /> Andrew Wong
            {/* <img src={logo} className="App-logo" alt="logo" /> */}
          </h1>
        </header>

        <Nav />

        <main>
          <section class="App-article">
            <Routes>
                <Route path="/log" element={<CritterLogPage setCritter={setCritterToEdit} />} />
                <Route path="/add" element={<AddCritterPage />} /> 
                <Route path="/update" element={<EditCritterPage critterToEdit={critter} />} />

                <Route path="/" element={<HomePage />} />
                <Route path="/concepts" element={<ConceptsPage />} />
                <Route path="/gallery" element={<GalleryPage />} /> 
                <Route path="/staff" element={<StaffPage />} />
                <Route path="/order" element={<OrderPage products={products} />} />

            </Routes>
          </section>
        </main>
        
        <footer>
          <p>&copy; 2023 Andrew Wong</p>
        </footer>
        
        </BrowserRouter>
      </div>
    );
  }

export default App;
