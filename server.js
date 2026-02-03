const express = require('express');
const app = express();
app.use(express.json())
const db = require('../SQL/db');

// Create -->
app.post("/users", (req, res) => {
  const { name, email, age } = req.body
  const sql = 'INSERT INTO users(name,email,age) VALUES (?,?,?)';
  db.query(sql, [name, age, email], (err, result) => {
    if (err) {
      res.status(500).json(err)
    }
    else {
      res.json({
        message: "User created",
        userId: res.insertId
      })
    }
  })
});

// Read -->
app.get('/users', (req, res) => {
  db.query("SELECT * FROM users", (err, result) => {
    if (err) {
      res.status(500).json(err)
    }
    else {
      res.json(result)
    }
  })
})

// update -->
app.put("/users/:id", (req, res) => {
  const id = req.params;
  const { name, email, age } = req.body;
  const sql = 'UPDATE users SET name=? WHERE age=? WHERE id= ?';
  db.query(sql, [name, email, age, id], (err, result) => {
    if (err) {
      res.status(500).json(err)
    }
    else {
      res.json({ Message: "User Update" });
    }
  })
})

// Delete-->
app.delete('/users/:id', (req, res) => {
  const id = req.params;
  const sql = 'DELETE FROM users WHERE id= ?';
  db.query(sql, [id], (err, result) => {
    if (err) {
      res.status(500).json(err)
    }
    else {
      res.json({ Message: 'user deleted' });
    }
  })
})

app.listen(3000, () => {
  console.log("Server is running on port 3000")
})