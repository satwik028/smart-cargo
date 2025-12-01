import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../styles/Dashboard.css';

const Dashboard = () => {
    const { user } = useAuth();

    // Mock data for shipments
    const shipments = [
        { id: 'SHP-2025-001', origin: 'Shanghai, CN', destination: 'Los Angeles, US', status: 'In Transit', eta: 'Dec 15, 2025' },
        { id: 'SHP-2025-002', origin: 'Hamburg, DE', destination: 'New York, US', status: 'Customs', eta: 'Dec 10, 2025' },
        { id: 'SHP-2025-003', origin: 'Mumbai, IN', destination: 'London, UK', status: 'Delivered', eta: 'Nov 28, 2025' },
    ];

    return (
        <div className="dashboard-page">
            <div className="container">
                <div className="dashboard-header">
                    <div>
                        <h1>Welcome back, {user?.name || 'User'}!</h1>
                        <p>Here's what's happening with your shipments today.</p>
                    </div>
                    <Link to="/request" className="btn btn-primary">
                        <i className="ri-add-line"></i> New Shipment
                    </Link>
                </div>

                {/* Stats Grid */}
                <div className="stats-grid">
                    <div className="stat-card">
                        <div className="stat-icon blue">
                            <i className="ri-ship-line"></i>
                        </div>
                        <div className="stat-info">
                            <h3>12</h3>
                            <p>Active Shipments</p>
                        </div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-icon orange">
                            <i className="ri-time-line"></i>
                        </div>
                        <div className="stat-info">
                            <h3>3</h3>
                            <p>Pending Action</p>
                        </div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-icon green">
                            <i className="ri-checkbox-circle-line"></i>
                        </div>
                        <div className="stat-info">
                            <h3>128</h3>
                            <p>Completed</p>
                        </div>
                    </div>
                </div>

                {/* Recent Shipments */}
                <div className="dashboard-section">
                    <h2>Recent Shipments</h2>
                    <div className="shipment-table-container">
                        <table className="shipment-table">
                            <thead>
                                <tr>
                                    <th>Tracking ID</th>
                                    <th>Origin</th>
                                    <th>Destination</th>
                                    <th>Status</th>
                                    <th>ETA</th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {shipments.map((shipment) => (
                                    <tr key={shipment.id}>
                                        <td className="font-medium">{shipment.id}</td>
                                        <td>{shipment.origin}</td>
                                        <td>{shipment.destination}</td>
                                        <td>
                                            <span className={`status-badge ${shipment.status.toLowerCase().replace(' ', '-')}`}>
                                                {shipment.status}
                                            </span>
                                        </td>
                                        <td>{shipment.eta}</td>
                                        <td>
                                            <button className="btn-icon-only"><i className="ri-eye-line"></i></button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
