const mysql = require('mysql2');
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'Yadav@7457',
  database: 'usecases'
});
db.connect((err) => {
  if (err) {
    console.log('Database connection failed', err)
  }
  else {
    console.log("Database created successfully");
  }
})
module.exports = db;