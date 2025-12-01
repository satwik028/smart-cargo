import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Landing from './pages/Landing';
import Request from './pages/Request';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Verify from './pages/Verify';
import Services from './pages/Services';
import Contact from './pages/Contact';
import Dashboard from './pages/Dashboard';
import Quote from './pages/Quote';
import './styles/main.css';

// Simple Thank You Component
const ThankYou = () => (
    <div className="auth-container">
        <div className="auth-card" style={{ textAlign: 'center' }}>
            <div style={{
                width: '64px',
                height: '64px',
                background: '#ecfdf5',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 24px',
                color: '#10b981',
                fontSize: '32px'
            }}>
                <i className="ri-checkbox-circle-line"></i>
            </div>
            <h2>Request Received!</h2>
            <p style={{ color: '#64748b', margin: '16px 0 24px' }}>
                Thank you for your shipping request. Our team will review it and get back to you shortly.
            </p>
            <a href="/" className="btn btn-primary">Back to Home</a>
        </div>
    </div>
);

function App() {
    return (
        <AuthProvider>
            <Router>
                <div className="app">
                    <Navbar />
                    <main>
                        <Routes>
                            <Route path="/" element={<Landing />} />
                            <Route path="/request" element={<Request />} />
                            <Route path="/quote" element={<Quote />} />
                            <Route path="/login" element={<Login />} />
                            <Route path="/signup" element={<Signup />} />
                            <Route path="/verify" element={<Verify />} />
                            <Route path="/thank-you" element={<ThankYou />} />
                            <Route path="/services" element={<Services />} />
                            <Route path="/contact" element={<Contact />} />
                            <Route path="/dashboard" element={<Dashboard />} />
                        </Routes>
                    </main>
                    <Footer />
                </div>
            </Router>
        </AuthProvider>
    );
}

export default App;
