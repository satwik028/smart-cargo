import { Link } from 'react-router-dom';
import '../styles/Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-content">
                    <div className="footer-brand">
                        <div className="logo">
                            <i className="ri-ship-2-fill"></i>
                            <span>Smaart cargo</span>
                        </div>
                        <p>Connecting the world through seamless logistics solutions.</p>
                    </div>

                    <div className="footer-links">
                        <div>
                            <h4>Company</h4>
                            <ul>
                                <li><a href="#">About Us</a></li>
                                <li><a href="#">Careers</a></li>
                                <li><a href="#">Sustainability</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4>Services</h4>
                            <ul>
                                <li><Link to="/services">Ocean Freight</Link></li>
                                <li><Link to="/services">Air Freight</Link></li>
                                <li><Link to="/services">Inland Services</Link></li>
                            </ul>
                        </div>
                        <div>
                            <h4>Support</h4>
                            <ul>
                                <li><Link to="/contact">Contact Us</Link></li>
                                <li><a href="#">Help Center</a></li>
                                <li><a href="#">Track Shipment</a></li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div className="footer-bottom">
                    <p>&copy; 2025 Smaart cargo Logistics. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
