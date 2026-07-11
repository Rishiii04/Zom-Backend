const Sequelize = require('sequelize');

const connectionString = process.env.DATABASE_URL || process.env.DB_URL || 'mysql://root:hVmWwVGxnZJVvFVjPpHdiyMSqQtbgxOI@mysql.railway.internal:3306/railway';

const db = new Sequelize(connectionString, {
  dialect: 'mysql',
  logging: false,
  pool: {
    max: 5,
    min: 0,
    acquire: 30000,
    idle: 10000,
  },
});

module.exports = db;