import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import axios from 'axios';
import './View.css'; // Créez ce fichier CSS avec le même style que Home.css

const View = () => {
    const [contact, setContact] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const { id } = useParams();
    const navigate = useNavigate();

    useEffect(() => {
        const fetchContact = async () => {
            try {
                const response = await axios.get(`http://localhost:5000/api/get/${id}`);
                if (response.data && response.data[0]) {
                    setContact(response.data[0]);
                } else {
                    toast.error("Contact not found");
                    navigate('/');
                }
            } catch (err) {
                toast.error("Failed to load contact");
                console.error(err);
                navigate('/');
            } finally {
                setIsLoading(false);
            }
        };

        fetchContact();
    }, [id, navigate]);

    if (isLoading) {
        return (
            <div className="view-container">
                <div className="view-card">
                    <p>Loading...</p>
                </div>
            </div>
        );
    }

    if (!contact) {
        return (
            <div className="view-container">
                <div className="view-card">
                    <p>No contact data available</p>
                    <Link to="/" className="btn btn-back">Back to Home</Link>
                </div>
            </div>
        );
    }

    return (
        <div className="view-container">
            <div className="view-card">
                <h2 className="view-title">Contact Details</h2>
                
                <div className="view-details">
                    <div className="detail-row">
                        <span className="detail-label">ID:</span>
                        <span className="detail-value">{contact.id}</span>
                    </div>
                    <div className="detail-row">
                        <span className="detail-label">Name:</span>
                        <span className="detail-value">{contact.name}</span>
                    </div>
                    <div className="detail-row">
                        <span className="detail-label">Email:</span>
                        <span className="detail-value">{contact.email}</span>
                    </div>
                    <div className="detail-row">
                        <span className="detail-label">Contact:</span>
                        <span className="detail-value">{contact.contact}</span>
                    </div>
                </div>

                <div className="view-actions">
                    <Link to="/" className="btn btn-back">Back to Home</Link>
                    <Link to={`/update/${id}`} className="btn btn-edit">Edit Contact</Link>
                </div>
            </div>
        </div>
    );
};

export default View;