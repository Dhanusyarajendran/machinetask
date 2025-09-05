import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './Components/Header/Header.jsx'
import Home from './Components/Home/Home.jsx';
import QRpage from './Components/QRPage/Qrpage.jsx';
import Profile from './Components/Profile/Profile.jsx';
import History from './Components/History/History.jsx';
import './index.css';
import './App.css';

const App = () => {
  return (
    <Router>
      <Header />
      <div className="content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/qrpage" element={<QRpage />} />
           <Route path="/profile" element={<Profile />} /> 
       <Route path="/history" element={<History />} />
         
        </Routes>
      </div>
    </Router>
  )
}

export default App;
