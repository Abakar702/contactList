const express = require('express')
const app = express()
const bodyParser = require('body-parser')
const cors = require('cors')
const mysql = require('mysql2')

const db = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: 'abakar',
    database: 'crud_contact',
})

app.use(cors());
app.use(express.json());
app.use(bodyParser.urlencoded({extended: true}))

// Routes
app.get('/api/get', (req, res) => {
    const sqlGet = "SELECT * FROM contact_db"
    db.query(sqlGet, (err, result) => {
        if (err) {
            console.error(err)
            return res.status(500).send("Error fetching contacts")
        }
        res.send(result)
    })
})

app.post('/api/post', (req, res) => {
    const {name, email, contact} = req.body
    const sqlInsert = "INSERT INTO contact_db (name, email, contact) VALUES (?, ?, ?)"
    db.query(sqlInsert, [name, email, contact], (err, result) => {
        if (err) {
            console.error(err)
            return res.status(500).send("Error inserting contact")
        }
        res.send("Contact added successfully")
    })
})

// Correction ici : utilisation de :id pour capturer le paramètre
app.delete('/api/remove/:id', (req, res) => {
    const {id} = req.params
    const sqlRemove = "DELETE FROM contact_db WHERE id = ?"
    
    db.query(sqlRemove, [id], (err, result) => {
        if (err) {
            console.error(err)
            return res.status(500).send("Error deleting contact")
        }
        
        if (result.affectedRows === 0) {
            return res.status(404).send("Contact not found")
        }
        
        res.send("Contact deleted successfully")
    })
})

// Get single contact
app.get('/api/get/:id', (req, res) => {
    const { id } = req.params;
    const sqlGet = "SELECT * FROM contact_db WHERE id = ?";
    db.query(sqlGet, [id], (err, result) => {
        if (err) {
            console.error(err);
            return res.status(500).send("Error fetching contact");
        }
        res.send(result);
    });
});

// Update contact
app.put('/api/update/:id', (req, res) => {
    const { id } = req.params;
    const { name, email, contact } = req.body;
    const sqlUpdate = "UPDATE contact_db SET name = ?, email = ?, contact = ? WHERE id = ?";
    db.query(sqlUpdate, [name, email, contact, id], (err, result) => {
        if (err) {
            console.error(err);
            return res.status(500).send("Error updating contact");
        }
        res.send("Contact updated successfully");
    });
});



app.listen(5000, () => {
    console.log("Server is running on port 5000")
})