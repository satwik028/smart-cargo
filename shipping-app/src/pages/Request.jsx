import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/Request.css';

const Request = () => {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const iframeRef = useRef(null);
    const navigate = useNavigate();

    const handleSubmit = () => {
        setIsSubmitting(true);
    };

    const handleIframeLoad = () => {
        if (isSubmitting) {
            // Submission complete
            setTimeout(() => {
                navigate('/thank-you'); // We'll create a simple Thank You route or component
            }, 800);
        }
    };

    return (
        <div className="request-page">
            <div className="card">
                <h1>Create Shipping Request</h1>
                <p className="subtitle">Fill in the details below to schedule your pickup</p>

                <form
                    action="https://webto.salesforce.com/servlet/servlet.WebToLead?encoding=UTF-8&orgId=00DdM00000h1bHi"
                    method="POST"
                    target="hidden_iframe"
                    onSubmit={handleSubmit}
                >
                    <input type="hidden" name="oid" value="00DdM00000h1bHi" />
                    <input type="hidden" name="retURL" value="http://localhost:5173/thank-you" /> {/* Updated for Vite default port */}
                    <input type="hidden" name="assign" value="1" />
                    <input type="hidden" id="00NdM00001lkU80" name="00NdM00001lkU80" value="Web-to-Lead" />

                    <div className="row">
                        <div className="form-group">
                            <label htmlFor="first_name">First Name</label>
                            <div className="input-wrapper">
                                <i className="ri-user-line input-icon"></i>
                                <input id="first_name" maxLength="40" name="first_name" type="text" placeholder="John" required />
                            </div>
                        </div>
                        <div className="form-group">
                            <label htmlFor="last_name">Last Name</label>
                            <div className="input-wrapper">
                                <i className="ri-user-smile-line input-icon"></i>
                                <input id="last_name" maxLength="80" name="last_name" type="text" placeholder="Doe" required />
                            </div>
                        </div>
                    </div>

                    <div className="row">
                        <div className="form-group">
                            <label htmlFor="email">Email</label>
                            <div className="input-wrapper">
                                <i className="ri-mail-line input-icon"></i>
                                <input id="email" maxLength="80" name="email" type="email" placeholder="john@example.com" required />
                            </div>
                        </div>
                        <div className="form-group">
                            <label htmlFor="phone">Phone</label>
                            <div className="input-wrapper">
                                <i className="ri-phone-line input-icon"></i>
                                <input id="phone" maxLength="40" name="phone" type="text" placeholder="+1 234 567 8900" />
                            </div>
                        </div>
                    </div>

                    <div className="row">
                        <div className="form-group">
                            <label htmlFor="company">Company</label>
                            <div className="input-wrapper">
                                <i className="ri-building-line input-icon"></i>
                                <input id="company" maxLength="40" name="company" type="text" placeholder="Acme Corp" />
                            </div>
                        </div>
                        <div className="form-group">
                            <label htmlFor="state">State/Province</label>
                            <div className="input-wrapper">
                                <i className="ri-map-pin-line input-icon"></i>
                                <input id="state" maxLength="20" name="state" type="text" placeholder="NY" />
                            </div>
                        </div>
                    </div>

                    <div className="form-group">
                        <label htmlFor="pickup_address">Pickup Address</label>
                        <textarea id="00NdM00001lkger" name="00NdM00001lkger" rows="3" wrap="soft" placeholder="Enter full pickup address..."></textarea>
                    </div>

                    <div className="row">
                        <div className="form-group">
                            <label htmlFor="shipment_type">Shipment Type</label>
                            <div className="input-wrapper">
                                <i className="ri-box-3-line input-icon"></i>
                                <select id="00NdM00001lkjyj" name="00NdM00001lkjyj" title="Shipment Type" defaultValue="">
                                    <option value="">-- Select Type --</option>
                                    <option value="General">General</option>
                                    <option value="Electronics">Electronics</option>
                                    <option value="Fragile">Fragile</option>
                                    <option value="Hazardous">Hazardous</option>
                                </select>
                            </div>
                        </div>
                        <div className="form-group">
                            <label htmlFor="estimated_weight">Weight (kg)</label>
                            <div className="input-wrapper">
                                <i className="ri-weight-line input-icon"></i>
                                <input id="00NdM00001lkpiH" name="00NdM00001lkpiH" type="number" step="0.01" placeholder="0.00" />
                            </div>
                        </div>
                    </div>

                    <div className="row">
                        <div className="form-group">
                            <label htmlFor="priority">Priority</label>
                            <div className="input-wrapper">
                                <i className="ri-speed-line input-icon"></i>
                                <select id="00NdM00001lkll8" name="00NdM00001lkll8" title="Preferred Shipment Priority" defaultValue="">
                                    <option value="">-- Select Priority --</option>
                                    <option value="Normal">Normal</option>
                                    <option value="Express">Express</option>
                                </select>
                            </div>
                        </div>
                        <div className="form-group">
                            <label htmlFor="estimated_value">Value (INR)</label>
                            <div className="input-wrapper">
                                <i className="ri-money-dollar-circle-line input-icon"></i>
                                <input id="00NdM00001lkqMb" name="00NdM00001lkqMb" type="number" step="0.01" placeholder="0.00" />
                            </div>
                        </div>
                    </div>

                    <div className="form-group">
                        <label htmlFor="delivery_address">Delivery Address</label>
                        <textarea id="00NdM00001lklYF" name="00NdM00001lklYF" rows="3" wrap="soft" placeholder="Enter full delivery address..."></textarea>
                    </div>

                    <button type="submit" id="submit_btn" disabled={isSubmitting}>
                        <span className="btn-text">{isSubmitting ? 'Processing...' : 'Submit Request'}</span>
                        {!isSubmitting && <i className="ri-send-plane-fill btn-icon"></i>}
                        {isSubmitting && <div className="spinner"></div>}
                    </button>
                </form>
            </div>

            {/* Hidden iframe */}
            <iframe
                name="hidden_iframe"
                id="hidden_iframe"
                style={{ display: 'none' }}
                ref={iframeRef}
                onLoad={handleIframeLoad}
            ></iframe>
        </div>
    );
};

export default Request;
