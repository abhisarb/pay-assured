import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import CreateClient from './pages/CreateClient';
import CreateCase from './pages/CreateCase';
import CaseDetails from './pages/CaseDetails';
import LandingPage from './pages/LandingPage';

function App() {
    return (
        <Router>
            <Routes>
                <Route path="/landing" element={<LandingPage />} />
                <Route path="/" element={<Layout />}>
                    <Route index element={<Dashboard />} />
                    <Route path="create-client" element={<CreateClient />} />
                    <Route path="create-case" element={<CreateCase />} />
                    <Route path="cases/:id" element={<CaseDetails />} />
                </Route>
            </Routes>
        </Router>
    );
}

export default App;
