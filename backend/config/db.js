const mongoose = require('mongoose');

const autoSeed = async () => {
  const Member = require('../models/Member');
  const Trainer = require('../models/Trainer');

  const trainerCount = await Trainer.countDocuments();
  if (trainerCount === 0) {
    console.log('[Auto-Seed] Seeding initial database records...');
    await Member.insertMany([
      { name: 'John Doe', email: 'john@example.com', membershipType: 'platinum' },
      { name: 'Alice Smith', email: 'alice@example.com', membershipType: 'premium' },
      { name: 'Bob Johnson', email: 'bob@example.com', membershipType: 'basic' }
    ]);

    await Trainer.insertMany([
      { name: 'Alex Rivera', specialization: 'CrossFit & HIIT', available: true },
      { name: 'Elena Rostova', specialization: 'Yoga & Pilates', available: true },
      { name: 'Marcus Vance', specialization: 'Heavy Weightlifting', available: false },
      { name: 'Sarah Chen', specialization: 'Cardio & Endurance', available: true }
    ]);
    console.log('[Auto-Seed] 3 Members and 4 Trainers seeded successfully!');
  }
};

const connectDB = async () => {
  const targetUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/fitzone_db';

  try {
    // Attempt standard connection with 2.5s server selection timeout
    await mongoose.connect(targetUri, { serverSelectionTimeoutMS: 2500 });
    console.log(`[MongoDB] Connected to local database at ${targetUri}`);
    await autoSeed();
  } catch (error) {
    console.warn(`[MongoDB Warning] Could not connect to local MongoDB (${error.message}).`);
    console.log('[MongoDB] Starting automatic In-Memory MongoDB server...');

    try {
      const { MongoMemoryServer } = require('mongodb-memory-server');
      const mongoServer = await MongoMemoryServer.create();
      const inMemoryUri = mongoServer.getUri();

      await mongoose.connect(inMemoryUri);
      console.log(`[MongoDB Memory Server] In-Memory database connected successfully at ${inMemoryUri}!`);
      console.log('[MongoDB Memory Server] No local MongoDB installation required!');
      await autoSeed();
    } catch (memErr) {
      console.error(`[MongoDB Error] In-Memory Server failed: ${memErr.message}`);
      process.exit(1);
    }
  }
};

module.exports = connectDB;
