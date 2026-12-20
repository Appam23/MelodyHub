import { betterAuth } from 'better-auth';
import { mongodbAdapter } from 'better-auth/adapters/mongodb';
import { db, client } from './database.js';
import 'dotenv/config';

export const auth = betterAuth({

  appName: 'MelodyHub',

  database: mongodbAdapter(db, {
    client
  }),

  secret: process.env.BETTER_AUTH_SECRET,

  baseURL: process.env.BETTER_AUTH_URL,

  trustedOrigins: [
    process.env.CLIENT_URL,
    'http://localhost:5173',
    'https://melody-hub-six.vercel.app'
  ].filter(Boolean),

  emailAndPassword: {
    enabled: true,
    minPasswordLength: 8,
    maxPasswordLength: 128
  },

  user: {
    additionalFields: {
      role: {
        type: 'string',
        required: false,
        defaultValue: 'student',
        input: false
      }
    }
  }

});