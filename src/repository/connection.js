import mysql from 'mysql2/promise'


let connection = await mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '09019880',
  database: 'chatDB'
})


export { connection }

