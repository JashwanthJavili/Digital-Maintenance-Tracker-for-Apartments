import { Sequelize } from 'sequelize';
import dotenv from 'dotenv';
import { initUserModel, User, associateUser } from './User.sequelize';
import { initRequestModel, Request, associateRequest } from './Request.sequelize';

dotenv.config();

// Sequelize instance
const sequelize = new Sequelize(
  process.env.DB_NAME || '',
  process.env.DB_USER || '',
  process.env.DB_PASSWORD || '',
  {
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '3306', 10),
    dialect: 'mysql',
    logging: process.env.NODE_ENV === 'development' ? console.log : false,
    pool: {
      max: parseInt(process.env.DB_CONNECTION_LIMIT || '10', 10),
      min: 0,
      acquire: 30000,
      idle: 10000,
    },
  }
);

// Initialize models
const models = {
  User: initUserModel(sequelize),
  Request: initRequestModel(sequelize),
};

// Set up associations
associateUser(models);
associateRequest(models);

// Test connection
export const testSequelizeConnection = async (): Promise<void> => {
  try {
    await sequelize.authenticate();
    console.log('✅ Sequelize database connection established successfully');
  } catch (error) {
    console.error('❌ Sequelize database connection failed:', error);
    throw error;
  }
};

// Sync database (use with caution in production)
export const syncDatabase = async (force: boolean = false): Promise<void> => {
  try {
    await sequelize.sync({ force });
    console.log('✅ Database synchronized');
  } catch (error) {
    console.error('❌ Database synchronization failed:', error);
    throw error;
  }
};

export { sequelize, User, Request };
export default sequelize;

