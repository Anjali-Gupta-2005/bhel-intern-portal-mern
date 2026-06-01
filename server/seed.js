const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const HrUser = require('./models/HrUser');
require('dotenv').config();

async function seed() {
  await mongoose.connect(process.env.MONGO_URI);
  const passwordHash = await bcrypt.hash('bhel1234', 10);
  await HrUser.create({ name: 'HR Admin', email: 'hr@bhel.in', passwordHash });
  console.log('HR user created: hr@bhel.in / bhel1234');
  process.exit(0);
}
seed();