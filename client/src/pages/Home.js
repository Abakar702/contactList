import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import "./Home.css" 
import axios from 'axios'
import { toast } from 'react-toastify'

function Home() {
    const [data, setData] = useState([])

    const loadData = async () => {
        try {
            const response = await axios.get("http://localhost:5000/api/get")
            setData(response.data)
        } catch (err) {
            toast.error("Failed to load contacts")
            console.error(err)
        }
    }

    useEffect(() => {
        loadData()
    }, [])

    const deleteContact = async (id) => {
        if(window.confirm('Are you sure you want to delete this contact?')) {
            try {
                await axios.delete(`http://localhost:5000/api/remove/${id}`)
                toast.success('Contact deleted successfully')
                setTimeout(() => loadData(), 500)
            } catch (err) {
                toast.error('Failed to delete contact')
                console.error(err)
            }
        }
    }

    return (
        <div className="home-container">
            <div className="table-card">
                <div className="table-header">
                    <div>
                        <h2 className="table-title">Contacts</h2>
                        <p className="table-sub">Manage your contact list</p>
                    </div>
                    
                    <Link to="/addContact">
                        <button className='btn btn-add'>Add Contact</button>
                    </Link>
                </div>
                
                <table className='styled-table'>
                    <thead>
                        <tr>
                            <th style={{textAlign: "center"}}>Numero</th>
                            <th style={{textAlign: "center"}}>Name</th>
                            <th style={{textAlign: "center"}}>Email</th>
                            <th style={{textAlign: "center"}}>Contact</th>
                            <th style={{textAlign: "center"}}>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {data.map((item, index) => (
                            <tr key={item.id}>
                                <th scope='row'>{index + 1}</th>
                                <td>{item.name}</td>
                                <td>{item.email}</td>
                                <td>{item.contact}</td>
                                <td>
                                    <div className="actions">
                                        <Link to={`/update/${item.id}`}>
                                            <button className='btn btn-edit'>Edit</button>
                                        </Link>
                                        <button 
                                            className='btn btn-delete' 
                                            onClick={() => deleteContact(item.id)}
                                        >
                                            Delete
                                        </button>
                                        <Link to={`/view/${item.id}`}>
                                            <button className='btn btn-view'>View</button>
                                        </Link>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default Home