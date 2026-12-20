import { MongoClient } from 'mongodb';
import 'dotenv/config';

const uri = process.env.MONGODB_URI;

if (!uri) {
  throw new Error('MONGODB_URI is missing from .env');
}

const client = new MongoClient(uri);

const db = client.db(process.env.DB_NAME || 'melodyhub');

async function connectDB() {
  await client.connect();

  await db.command({ ping: 1 });

  console.log('MongoDB connected successfully!');
  console.log(`Database: ${db.databaseName}`);
}

export { client, db, connectDB };