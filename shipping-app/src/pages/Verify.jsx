import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/Auth.css';

const Verify = () => {
    return (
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
                    <i className="ri-mail-check-line"></i>
                </div>

                <div className="auth-header">
                    <h2>Check your email</h2>
                    <p>We've sent a verification link to your email address. Please click the link to verify your account.</p>
                </div>

                <div className="auth-form">
                    <Link to="/login" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                        Back to Login
                    </Link>

                    <button className="btn btn-outline" style={{ width: '100%', justifyContent: 'center', border: 'none' }}>
                        Resend Email
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Verify;
