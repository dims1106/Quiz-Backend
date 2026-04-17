const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');

const config = require('../core/config');
const logger = require('../core/logger')('app');


let connectionString = config.database.connection;

try {
  const url = new URL(connectionString);
  

  if (config.database.name) {
    url.pathname = config.database.name;
  }
  
  connectionString = url.toString();
} catch (err) {
  logger.error('Format DB_CONNECTION salah, pastikan diawali mongodb+srv://');
}

mongoose.connect(connectionString, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});


const db = mongoose.connection;
db.once('open', () => {
  logger.info('Successfully connected to MongoDB');
});

const dbExports = {};
dbExports.db = db;

const basename = path.basename(__filename);

fs.readdirSync(__dirname)
  .filter(
    (file) =>
      file.indexOf('.') !== 0 && file !== basename && file.slice(-3) === '.js'
  )
  .forEach((file) => {
    // Memuat model secara otomatis dari file di folder ini
    const model = require(path.join(__dirname, file))(mongoose);
    dbExports[model.modelName] = model;
  });

module.exports = dbExports;