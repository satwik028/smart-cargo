import React, { useState } from 'react';
import '../styles/Contact.css';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });
    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Simulate form submission
        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 3000);
        setFormData({ name: '', email: '', subject: '', message: '' });
    };

    return (
        <div className="contact-page">
            <div className="contact-header">
                <div className="container">
                    <h1>Get in <span className="gradient-text">Touch</span></h1>
                    <p>Have questions about our services? Our team is here to help.</p>
                </div>
            </div>

            <div className="container contact-content">
                <div className="contact-info">
                    <div className="info-card">
                        <i className="ri-map-pin-line"></i>
                        <h3>Visit Us</h3>
                        <p>123 Logistics Way<br />New York, NY 10001<br />United States</p>
                    </div>
                    <div className="info-card">
                        <i className="ri-mail-line"></i>
                        <h3>Email Us</h3>
                        <p>support@smaartcargo.com<br />sales@smaartcargo.com</p>
                    </div>
                    <div className="info-card">
                        <i className="ri-phone-line"></i>
                        <h3>Call Us</h3>
                        <p>+1 (555) 123-4567<br />Mon-Fri, 9am - 6pm EST</p>
                    </div>
                </div>

                <div className="contact-form-container">
                    <h2>Send us a Message</h2>
                    {submitted ? (
                        <div className="success-message">
                            <i className="ri-checkbox-circle-line"></i>
                            <p>Message sent successfully! We'll get back to you soon.</p>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit}>
                            <div className="form-group">
                                <label>Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                    placeholder="Your Name"
                                />
                            </div>
                            <div className="form-group">
                                <label>Email</label>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                    placeholder="your@email.com"
                                />
                            </div>
                            <div className="form-group">
                                <label>Subject</label>
                                <input
                                    type="text"
                                    name="subject"
                                    value={formData.subject}
                                    onChange={handleChange}
                                    required
                                    placeholder="How can we help?"
                                />
                            </div>
                            <div className="form-group">
                                <label>Message</label>
                                <textarea
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                    rows="5"
                                    placeholder="Tell us more about your inquiry..."
                                ></textarea>
                            </div>
                            <button type="submit" className="btn btn-primary">Send Message</button>
                        </form>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Contact;
