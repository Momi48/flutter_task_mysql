const mysql = require("mysql2/promise")

const mysqlPool = mysql.createPool({
    host: 'localhost',
    user:'root',
    database: 'user_db',
    password: "mynameismysql80$7"
    
})
module.exports = mysqlPool