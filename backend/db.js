import mysql from 'mysql2/promise';

const pool = mysql.createPool({
  host: '139.196.18.21',
  user: 'root',
  password: 'admin1234',
  database: 'szjc',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

export default pool;