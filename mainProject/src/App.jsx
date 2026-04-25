import './App.css';
import './bootstrap.min.css';
import { useState } from 'react';  // ✅ Import useState
import { Route, Routes } from 'react-router-dom';
import Auth from './pages/Auth';
import Dashboard from './pages/Dashboard';
import Home from './pages/Home';
import Work from './pages/Work';
import Leader from './pages/Leader';
import Gallery from './pages/Gallery';
import AdminDashboard from './pages/AdminDash';
import Header from './Components/Header';
import Footer from './Components/Footer';

function App() {
  const [workList, setWorkList] = useState([]); // ✅ Shared work state

  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Auth />} />
        <Route path="/register" element={<Auth insideRegister={true} />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/work" element={<Work workList={workList} />} />  {/* ✅ Pass workList */}
        <Route path="/community" element={<Leader />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/admindash" element={<AdminDashboard setWorkList={setWorkList} workList={workList} />} />  {/* ✅ Pass setter */}
      </Routes>
      <Footer />
    </>
  );
}

export default App;
