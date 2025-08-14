import dotenv from 'dotenv';
dotenv.config();

export default {
  port: process.env.PORT || 3000,
  api: {
    baseUrl: process.env.API_BASE_URL || ''
  }
};
