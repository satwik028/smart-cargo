import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/Services.css';

const Services = () => {
    return (
        <div className="services-page">
            {/* Header */}
            <section className="services-hero">
                <div className="container">
                    <h1>Our Logistics <span className="gradient-text">Solutions</span></h1>
                    <p>Comprehensive shipping services tailored to your global supply chain needs.</p>
                </div>
            </section>

            {/* Service Cards */}
            <section className="services-grid">
                <div className="container">
                    {/* Ocean Freight */}
                    <div className="service-card">
                        <div className="service-icon">
                            <i className="ri-ship-2-line"></i>
                        </div>
                        <div className="service-content">
                            <h2>Ocean Freight</h2>
                            <p>Reliable and cost-effective container shipping for large volumes. We connect major ports worldwide with our extensive carrier network.</p>
                            <ul className="service-features">
                                <li><i className="ri-checkbox-circle-fill"></i> FCL (Full Container Load)</li>
                                <li><i className="ri-checkbox-circle-fill"></i> LCL (Less than Container Load)</li>
                                <li><i className="ri-checkbox-circle-fill"></i> Temperature Controlled</li>
                            </ul>
                            <Link to="/request" className="btn btn-outline">Book Ocean Freight</Link>
                        </div>
                    </div>

                    {/* Air Freight */}
                    <div className="service-card reverse">
                        <div className="service-icon">
                            <i className="ri-plane-line"></i>
                        </div>
                        <div className="service-content">
                            <h2>Air Freight</h2>
                            <p>Fast and secure air cargo solutions for time-sensitive shipments. When speed is critical, our air freight services deliver.</p>
                            <ul className="service-features">
                                <li><i className="ri-checkbox-circle-fill"></i> Express Delivery</li>
                                <li><i className="ri-checkbox-circle-fill"></i> Door-to-Door Service</li>
                                <li><i className="ri-checkbox-circle-fill"></i> High-Value Cargo Handling</li>
                            </ul>
                            <Link to="/request" className="btn btn-outline">Book Air Freight</Link>
                        </div>
                    </div>

                    {/* Ground Transport */}
                    <div className="service-card">
                        <div className="service-icon">
                            <i className="ri-truck-line"></i>
                        </div>
                        <div className="service-content">
                            <h2>Ground Transport</h2>
                            <p>Flexible road and rail transport for domestic and cross-border logistics. The backbone of your last-mile delivery strategy.</p>
                            <ul className="service-features">
                                <li><i className="ri-checkbox-circle-fill"></i> FTL & LTL Trucking</li>
                                <li><i className="ri-checkbox-circle-fill"></i> Intermodal Rail Solutions</li>
                                <li><i className="ri-checkbox-circle-fill"></i> Real-time GPS Tracking</li>
                            </ul>
                            <Link to="/request" className="btn btn-outline">Book Ground Transport</Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="services-cta">
                <div className="container">
                    <h2>Ready to optimize your supply chain?</h2>
                    <p>Get a competitive quote for your next shipment today.</p>
                    <Link to="/request" className="btn btn-primary btn-lg">
                        Start Shipping Now <i className="ri-arrow-right-line"></i>
                    </Link>
                </div>
            </section>
        </div>
    );
};

export default Services;
