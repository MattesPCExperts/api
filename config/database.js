const { Sequelize } = require('sequelize');
require('dotenv').config();

// Support both DATABASE_URL and individual variables
let sequelize;

if (process.env.DATABASE_URL) {
  // Use connection string if provided
  sequelize = new Sequelize(process.env.DATABASE_URL, {
    dialect: 'postgres',
    logging: process.env.NODE_ENV === 'development' ? console.log : false,
    pool: {
      max: 5,
      min: 0,
      acquire: 30000,
      idle: 10000
    }
  });
} else {
  // Use individual variables
  sequelize = new Sequelize(
    process.env.DB_NAME || 'ext',
    process.env.DB_USER || 'postgres',
    process.env.DB_PASSWORD || '',
    {
      host: process.env.DB_HOST || 'localhost',
      port: process.env.DB_PORT || 5432,
      dialect: 'postgres',
      logging: process.env.NODE_ENV === 'development' ? console.log : false,
      pool: {
        max: 5,
        min: 0,
        acquire: 30000,
        idle: 10000
      }
    }
  );
}

const connectDB = async () => {
  try {
    await sequelize.authenticate();
    console.log('PostgreSQL Connected Successfully');
    
    // Sync database models (creates tables if they don't exist)
    // Use alter: true in development to update schema automatically
    // In production, use migrations instead
    const syncOptions = process.env.NODE_ENV === 'production' 
      ? { alter: false }  // Don't auto-alter in production
      : { alter: true };   // Auto-alter in development
    
    await sequelize.sync(syncOptions);
    console.log('Database models synchronized');
  } catch (error) {
    console.error('Database connection error:', error.message);
    process.exit(1);
  }
};

module.exports = { sequelize, connectDB };
