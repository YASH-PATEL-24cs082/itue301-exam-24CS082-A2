require('dotenv').config();
const mongoose = require('mongoose');
const Member = require('./models/Member');
const Trainer = require('./models/Trainer');

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/fitzone_db');
    console.log('[Seed] Connected to MongoDB');

    await Member.deleteMany({});
    await Trainer.deleteMany({});

    const members = await Member.insertMany([
      { name: 'John Doe', email: 'john@example.com', membershipType: 'platinum' },
      { name: 'Alice Smith', email: 'alice@example.com', membershipType: 'premium' },
      { name: 'Bob Johnson', email: 'bob@example.com', membershipType: 'basic' }
    ]);

    const trainers = await Trainer.insertMany([
      { name: 'Alex Rivera', specialization: 'CrossFit & HIIT', available: true },
      { name: 'Elena Rostova', specialization: 'Yoga & Pilates', available: true },
      { name: 'Marcus Vance', specialization: 'Heavy Weightlifting', available: false },
      { name: 'Sarah Chen', specialization: 'Cardio & Endurance', available: true }
    ]);

    console.log('[Seed] Database populated successfully!');
    console.log(`[Seed] Inserted ${members.length} Members and ${trainers.length} Trainers.`);
    process.exit(0);
  } catch (error) {
    console.error('[Seed Error]:', error);
    process.exit(1);
  }
};

seedData();
