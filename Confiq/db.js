const Sequelize = require('sequelize');

const connectionString = process.env.DATABASE_URL || process.env.DB_URL || 'mysql://root:vgUgNGhZghpMVpHTKavCmbBMzeLfFuSq@tokaido.proxy.rlwy.net:39524/railway';

const db = new Sequelize(connectionString, {
  dialect: 'mysql',
 
  pool: {
    max: 5,
    min: 0,
    acquire: 30000,
    idle: 10000,
  },
});

module.exports = db;