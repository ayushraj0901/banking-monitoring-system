const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'password',
    database: 'bank'
});

db.connect(err => {
    if (err) throw err;
    console.log("MySQL Connected");
});

app.post('/add-transaction', (req, res) => {
    const { account_id, amount, location } = req.body;

    db.query(
        'INSERT INTO transactions (account_id, amount, location) VALUES (?, ?, ?)',
        [account_id, amount, location],
        (err) => {
            if (err) return res.send(err);
            res.send("Transaction Added");
        }
    );
});

app.get('/fraud', (req, res) => {
    db.query(`
        SELECT * FROM transactions
        WHERE amount > (SELECT AVG(amount)*3 FROM transactions)
    `, (err, result) => {
        if (err) return res.send(err);
        res.json(result);
    });
});

app.listen(3000, () => console.log("Server running on port 3000"));
