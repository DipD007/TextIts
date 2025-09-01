import React, { useState } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import About from './components/About';
import Textform from './components/Textform';
import {
  BrowserRouter as Router,
  Route,
  Routes,  // Use Routes instead of Switch
} from "react-router-dom";

function App() {
  const [mode, setMode] = useState('light');

  const toggleMode = () => {
    if (mode === 'light') {
      setMode('dark');
      document.body.style.backgroundColor = '#313a43';
    } else {
      setMode('light');
      document.body.style.backgroundColor = 'white';
    }
  };

  return (
    <>
     <Router>
      <Navbar mode={mode} toggleMode={toggleMode} />
      <Routes> {/* Use Routes here instead of Switch */}
        <Route path="/about" element={<About mode={mode} />} /> {/* Use element prop */}
        <Route path="/" element={<Textform mode={mode} heading="Enter the text to analyze" />} /> {/* Use element prop */}
      </Routes>
      </Router>
    </>
  );
}

export default App;
