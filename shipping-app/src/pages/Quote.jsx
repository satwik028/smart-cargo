import React, { useState } from 'react';
import '../styles/Request.css'; // Reuse existing form styles

const Quote = () => {
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
        // In a real app, this would calculate a price or send a quote request
    };

    return (
        <div className="request-page">
            <div className="card">
                <h1>Get a Shipping Quote</h1>
                <p className="subtitle">Enter your shipment details to get an estimated rate instantly.</p>

                {submitted ? (
                    <div className="success-message" style={{ textAlign: 'center', padding: '40px 0' }}>
                        <div style={{
                            width: '80px', height: '80px', background: '#ecfdf5', borderRadius: '50%',
                            display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px',
                            color: '#10b981', fontSize: '40px'
                        }}>
                            <i className="ri-price-tag-3-line"></i>
                        </div>
                        <h2 style={{ color: '#0f172a', marginBottom: '16px' }}>Estimated Cost: $450 - $520</h2>
                        <p style={{ color: '#64748b', marginBottom: '32px' }}>
                            Based on the details provided. A detailed quote has been sent to your email.
                        </p>
                        <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
                            <a href="/request" className="btn btn-primary">Book This Shipment</a>
                            <button onClick={() => setSubmitted(false)} className="btn btn-outline">New Quote</button>
                        </div>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit}>
                        <div className="row">
                            <div className="form-group">
                                <label>Origin (City/Country)</label>
                                <div className="input-wrapper">
                                    <i className="ri-map-pin-line input-icon"></i>
                                    <input type="text" placeholder="e.g. Shanghai, China" required />
                                </div>
                            </div>
                            <div className="form-group">
                                <label>Destination (City/Country)</label>
                                <div className="input-wrapper">
                                    <i className="ri-map-pin-time-line input-icon"></i>
                                    <input type="text" placeholder="e.g. Los Angeles, USA" required />
                                </div>
                            </div>
                        </div>

                        <div className="row">
                            <div className="form-group">
                                <label>Weight (kg)</label>
                                <div className="input-wrapper">
                                    <i className="ri-weight-line input-icon"></i>
                                    <input type="number" placeholder="0.00" required />
                                </div>
                            </div>
                            <div className="form-group">
                                <label>Dimensions (LxWxH cm)</label>
                                <div className="input-wrapper">
                                    <i className="ri-ruler-line input-icon"></i>
                                    <input type="text" placeholder="e.g. 100x50x50" />
                                </div>
                            </div>
                        </div>

                        <div className="row">
                            <div className="form-group">
                                <label>Service Type</label>
                                <div className="input-wrapper">
                                    <i className="ri-ship-line input-icon"></i>
                                    <select required defaultValue="">
                                        <option value="" disabled>Select Service</option>
                                        <option value="ocean">Ocean Freight</option>
                                        <option value="air">Air Freight</option>
                                        <option value="ground">Ground Transport</option>
                                    </select>
                                </div>
                            </div>
                            <div className="form-group">
                                <label>Email Address</label>
                                <div className="input-wrapper">
                                    <i className="ri-mail-line input-icon"></i>
                                    <input type="email" placeholder="For quote details" required />
                                </div>
                            </div>
                        </div>

                        <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '24px' }}>
                            Get Quote <i className="ri-arrow-right-line"></i>
                        </button>
                    </form>
                )}
            </div>
        </div>
    );
};

export default Quote;
