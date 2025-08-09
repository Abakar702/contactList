import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import axios from 'axios';
import './AddEdit.css';

const initialState = {
    name: "",
    email: "",
    contact: ""
};

function AddEdit() {
    const [state, setState] = useState(initialState);
    const [isLoading, setIsLoading] = useState(false);
    const {name, email, contact} = state;
    const navigate = useNavigate();
    const {id} = useParams();

    useEffect(() => {
        if (id) {
            axios.get(`http://localhost:5000/api/get/${id}`)
                .then((resp) => {
                    if (resp.data && resp.data[0]) {
                        setState({...resp.data[0]});
                    }
                })
                .catch(err => {
                    toast.error("Failed to load contact data");
                    console.error(err);
                });
        }
    }, [id]);

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsLoading(true);
        
        if (!name || !email || !contact) {
            toast.error("Please fill in all fields");
            setIsLoading(false);
            return;
        }

        const apiCall = id 
            ? axios.put(`http://localhost:5000/api/update/${id}`, state)
            : axios.post("http://localhost:5000/api/post", state);

        apiCall.then(res => {
            toast.success(`Contact ${id ? "updated" : "added"} successfully`);
            setTimeout(() => navigate("/"), 500);
        })
        .catch(err => {
            toast.error(err.response?.data || "An error occurred");
        })
        .finally(() => {
            setIsLoading(false);
        });
    };

    const handleInputChange = (e) => {
        const {name, value} = e.target;
        setState({...state, [name]: value});
    };

    return (
        <div className="addedit-container">
            <div className="form-card">
                <h2 className="form-title">{id ? "Edit Contact" : "Add Contact"}</h2>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="name">Name</label>
                        <input 
                            type="text" 
                            id="name" 
                            name="name" 
                            placeholder="Name" 
                            value={name || ""} 
                            onChange={handleInputChange}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="email">Email</label>
                        <input 
                            type="email" 
                            id="email" 
                            name="email" 
                            placeholder="Email" 
                            value={email || ""} 
                            onChange={handleInputChange}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="contact">Contact</label>
                        <input 
                            type="text" 
                            id="contact" 
                            name="contact" 
                            placeholder="Contact" 
                            value={contact || ""} 
                            onChange={handleInputChange}
                            required
                        />
                    </div>
                    <div className="form-actions">
                        <Link to="/">
                            <button type="button" className="btn btn-cancel">Cancel</button>
                        </Link>
                        <button 
                            type="submit" 
                            className="btn btn-add"
                            disabled={isLoading}
                        >
                            {isLoading ? 'Processing...' : (id ? "Update" : "Add")}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default AddEdit;