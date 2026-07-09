const mongoose = require('mongoose');
const Faculty = require('./models/Faculty');

async function run() {
  try {
    await mongoose.connect('mongodb://localhost:27017/ksrct_management');
    console.log('Connected to MongoDB.');

    const faculties = await Faculty.find({});
    console.log(`Found ${faculties.length} faculty documents.`);

    let updated = 0;
    for (const f of faculties) {
      if (f.profileImage && f.profileImage.startsWith('assets/')) {
        const oldImage = f.profileImage;
        f.profileImage = `https://ksrct.ac.in/${oldImage}`;
        await f.save();
        console.log(`Updated "${f.facultyName || f.name}": ${oldImage} -> ${f.profileImage}`);
        updated++;
      } else if (f.profileImage && f.profileImage.startsWith('./assets/')) {
        const oldImage = f.profileImage;
        f.profileImage = `https://ksrct.ac.in/${oldImage.substring(2)}`;
        await f.save();
        console.log(`Updated "${f.facultyName || f.name}": ${oldImage} -> ${f.profileImage}`);
        updated++;
      }
    }

    console.log(`Successfully updated ${updated} faculty profile image paths to absolute URLs!`);
    process.exit(0);
  } catch (error) {
    console.error('Migration failed:', error);
    process.exit(1);
  }
}

run();
