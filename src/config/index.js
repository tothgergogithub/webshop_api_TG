require('dotenv').config();

module.exports = {
    port: Number(process.env.APP_PORT) || 3000,
    database: {
        host: process.env.MYSQL_HOST || 'localhost',
        port: Number(process.env.MYSQL_PORT) || 3306,
        name: process.env.MYSQL_DATABASE || 'webshop_api',
        user: process.env.MYSQL_USER || 'root',
        password: process.env.MYSQL_PASSWORD || ''
    },
    bcryptRounds: Number(process.env.BCRYPT_ROUNDS) || 10
};