import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import ScrollReveal from '../components/ScrollReveal';
import '../styles/Landing.css';

const Landing = () => {
    const { isAuthenticated } = useAuth();
    const navigate = useNavigate();

    // Redirect to dashboard if already logged in
    useEffect(() => {
        if (isAuthenticated) {
            navigate('/dashboard');
        }
    }, [isAuthenticated, navigate]);

    return (
        <div className="landing-page">
            {/* Hero Section */}
            <section className="hero">
                <div className="hero-bg-shape"></div>
                <div className="container hero-content">
                    <div className="hero-text">
                        <ScrollReveal animation="fade-up">
                            <div className="badge">
                                <i className="ri-rocket-line"></i> Next-Gen Logistics
                            </div>
                        </ScrollReveal>

                        <ScrollReveal animation="fade-up" delay={0.1}>
                            <h1>
                                Shipping Made <br />
                                <span className="gradient-text">Simple & Smart</span>
                            </h1>
                        </ScrollReveal>

                        <ScrollReveal animation="fade-up" delay={0.2}>
                            <p className="hero-subtitle">
                                Smaart cargo connects your business to the world with intelligent,
                                reliable, and sustainable logistics solutions.
                            </p>
                        </ScrollReveal>

                        <ScrollReveal animation="fade-up" delay={0.3}>
                            <div className="hero-buttons">
                                <Link to={isAuthenticated ? "/request" : "/login"} className="btn btn-primary btn-lg">
                                    Start Shipping <i className="ri-arrow-right-line"></i>
                                </Link>
                                <Link to="/services" className="btn btn-outline btn-lg">
                                    View Services
                                </Link>
                            </div>
                        </ScrollReveal>

                        <ScrollReveal animation="fade-up" delay={0.4}>
                            <div className="hero-stats">
                                <div className="stat-item">
                                    <strong>130+</strong>
                                    <span>Countries</span>
                                </div>
                                <div className="divider"></div>
                                <div className="stat-item">
                                    <strong>24/7</strong>
                                    <span>Support</span>
                                </div>
                                <div className="divider"></div>
                                <div className="stat-item">
                                    <strong>10k+</strong>
                                    <span>Deliveries</span>
                                </div>
                            </div>
                        </ScrollReveal>
                    </div>

                    <div className="hero-visual">
                        <ScrollReveal animation="zoom-in" duration={0.8}>
                            <div className="visual-container">
                                <div className="main-image"></div>

                                <div className="floating-card card-1">
                                    <div className="icon-box blue">
                                        <i className="ri-ship-line"></i>
                                    </div>
                                    <div className="card-text">
                                        <strong>Ocean Freight</strong>
                                        <span>In Transit</span>
                                    </div>
                                </div>

                                <div className="floating-card card-2">
                                    <div className="icon-box orange">
                                        <i className="ri-plane-line"></i>
                                    </div>
                                    <div className="card-text">
                                        <strong>Air Cargo</strong>
                                        <span>Arrived</span>
                                    </div>
                                </div>

                                <div className="floating-card card-3">
                                    <div className="icon-box green">
                                        <i className="ri-checkbox-circle-line"></i>
                                    </div>
                                    <div className="card-text">
                                        <strong>Delivery</strong>
                                        <span>Success</span>
                                    </div>
                                </div>
                            </div>
                        </ScrollReveal>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="features">
                <div className="container">
                    <ScrollReveal animation="fade-up">
                        <div className="section-header">
                            <h2>Why Choose Smaart cargo?</h2>
                            <p>We combine cutting-edge technology with decades of expertise.</p>
                        </div>
                    </ScrollReveal>

                    <div className="bento-grid">
                        <ScrollReveal animation="fade-up" delay={0.1} className="bento-wrapper large">
                            <div className="bento-item large">
                                <div className="bento-content">
                                    <i className="ri-global-line icon-lg"></i>
                                    <h3>Global Network</h3>
                                    <p>Seamless connections to major ports and hubs across 130+ countries worldwide.</p>
                                </div>
                                <div className="bento-bg-icon"><i className="ri-earth-line"></i></div>
                            </div>
                        </ScrollReveal>

                        <ScrollReveal animation="fade-up" delay={0.2} className="bento-wrapper">
                            <div className="bento-item">
                                <i className="ri-leaf-line icon-lg"></i>
                                <h3>Sustainability</h3>
                                <p>Committed to reducing carbon footprint with eco-friendly shipping options.</p>
                            </div>
                        </ScrollReveal>

                        <ScrollReveal animation="fade-up" delay={0.3} className="bento-wrapper">
                            <div className="bento-item">
                                <i className="ri-shield-check-line icon-lg"></i>
                                <h3>Secure & Reliable</h3>
                                <p>End-to-end tracking and comprehensive insurance for peace of mind.</p>
                            </div>
                        </ScrollReveal>

                        <ScrollReveal animation="fade-up" delay={0.4} className="bento-wrapper wide">
                            <div className="bento-item wide">
                                <div className="content">
                                    <h3>Digital First Platform</h3>
                                    <p>Manage quotes, bookings, and tracking from a single intuitive dashboard.</p>
                                    <Link to="/signup" className="link-arrow">Try it now <i className="ri-arrow-right-line"></i></Link>
                                </div>
                                <i className="ri-macbook-line icon-bg"></i>
                            </div>
                        </ScrollReveal>
                    </div>
                </div>
            </section>

            {/* Process Section */}
            <section className="process">
                <div className="container">
                    <ScrollReveal animation="fade-up">
                        <div className="section-header">
                            <h2>How It Works</h2>
                            <p>Shipping with Smaart cargo is as easy as 1-2-3.</p>
                        </div>
                    </ScrollReveal>

                    <div className="process-steps">
                        <ScrollReveal animation="slide-right" delay={0.1}>
                            <div className="step-card">
                                <div className="step-number">01</div>
                                <h3>Request a Quote</h3>
                                <p>Fill out our simple form with your shipment details to get a competitive rate instantly.</p>
                            </div>
                        </ScrollReveal>

                        <ScrollReveal animation="fade-up" delay={0.2}>
                            <div className="step-card">
                                <div className="step-number">02</div>
                                <h3>Book & Ship</h3>
                                <p>Confirm your booking and let our team handle the pickup, documentation, and transit.</p>
                            </div>
                        </ScrollReveal>

                        <ScrollReveal animation="slide-left" delay={0.3}>
                            <div className="step-card">
                                <div className="step-number">03</div>
                                <h3>Track & Receive</h3>
                                <p>Monitor your cargo in real-time until it safely reaches its final destination.</p>
                            </div>
                        </ScrollReveal>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="cta-section">
                <div className="container">
                    <ScrollReveal animation="zoom-in">
                        <div className="cta-box">
                            <div className="cta-content">
                                <h2>Ready to Move Your Business Forward?</h2>
                                <p>Join thousands of satisfied customers who trust Smaart cargo.</p>
                                <div className="cta-buttons">
                                    <Link to="/quote" className="btn btn-white btn-lg">
                                        Get a Quote
                                    </Link>
                                    <Link to="/contact" className="btn btn-outline-white btn-lg">
                                        Contact Sales
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </ScrollReveal>
                </div>
            </section>
        </div>
    );
};

export default Landing;
