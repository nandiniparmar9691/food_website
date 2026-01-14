import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Header from './Components/Header';

import About from './Components/About';
import About1 from './Components/About1';
import Home from './Components/Home';
import Services from './Components/Services';
import Action from './Components/Action';
import Contact from './Components/Contact';
import Login from './Components/Login';
import Menu from './Components/menu';

function App() {
  return (
    // Single BrowserRouter with basename for GitHub Pages
    <BrowserRouter basename="/food_website">
      <Header />

      <Routes>
        <Route path="/Login" element={<Login />} />
        <Route path="/" element={<Home />} />
        <Route path="/About" element={<About />} />
        <Route path="/About1" element={<About1 />} />
        <Route path="/Services" element={<Services />} />
        <Route path="/Action" element={<Action />} />
        <Route path="/Contact" element={<Contact />} />
        <Route path="/Menu" element={<Menu />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
