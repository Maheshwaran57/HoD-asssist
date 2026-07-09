const mongoose = require('mongoose');
const Faculty = require('./models/Faculty');

const itCourses = [
  "Java Programming",
  "Python for Data Science",
  "Machine Learning",
  "Cyber Security & Cryptography",
  "Cloud Computing",
  "Web Development Technologies",
  "Database Management Systems",
  "Software Engineering",
  "Mobile Application Development",
  "Internet of Things (IoT)",
  "Data Structures & Algorithms",
  "Operating Systems",
  "Computer Networks",
  "Big Data Analytics",
  "Artificial Intelligence",
  "Data Mining & Warehousing"
];

const yearCombinations = [
  "I Year",
  "II Year",
  "III Year",
  "IV Year",
  "I, II Year",
  "II, III Year",
  "III, IV Year",
  "I, II, III Year",
  "II, III, IV Year",
  "I, II, III, IV Year"
];

async function run() {
  try {
    await mongoose.connect('mongodb://localhost:27017/ksrct_management');
    console.log('Connected to MongoDB.');

    const faculties = await Faculty.find({});
    console.log(`Found ${faculties.length} faculty documents to randomize.`);

    for (let i = 0; i < faculties.length; i++) {
      const f = faculties[i];
      
      // Select 1 or 2 random IT courses
      const firstCourse = itCourses[Math.floor(Math.random() * itCourses.length)];
      let chosenCourse = firstCourse;
      if (Math.random() > 0.5) {
        let secondCourse = itCourses[Math.floor(Math.random() * itCourses.length)];
        while (secondCourse === firstCourse) {
          secondCourse = itCourses[Math.floor(Math.random() * itCourses.length)];
        }
        chosenCourse = `${firstCourse}, ${secondCourse}`;
      }

      // Select random year combination
      const chosenYear = yearCombinations[Math.floor(Math.random() * yearCombinations.length)];

      f.courseHandling = chosenCourse;
      f.yearHandling = chosenYear;

      // Make sure the legacy fields subject and year are also updated/synced
      f.subject = chosenCourse;
      f.year = chosenYear;

      await f.save();
      console.log(`Updated "${f.facultyName || f.name}": Course -> "${chosenCourse}" | Year -> "${chosenYear}"`);
    }

    console.log('Successfully randomized all faculty courses and year handlings!');
    process.exit(0);
  } catch (error) {
    console.error('Failed to randomize:', error);
    process.exit(1);
  }
}

run();
