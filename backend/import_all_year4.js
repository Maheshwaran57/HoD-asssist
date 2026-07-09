const fs = require('fs');
const path = require('path');
const csv = require('c:/Users/DHRANISH/Desktop/first/backend/node_modules/csv-parser');
const mongoose = require('c:/Users/DHRANISH/Desktop/first/backend/node_modules/mongoose');

// Import Student model
const Student = require('c:/Users/DHRANISH/Desktop/first/backend/models/Student');

// File paths for downloaded CSV dumps
const csvPathA = 'C:/Users/DHRANISH/.gemini/antigravity/brain/60b7f12d-209e-444b-aa26-9c37a11ad0ba/.system_generated/steps/1376/content.md';
const csvPathB = 'C:/Users/DHRANISH/.gemini/antigravity/brain/60b7f12d-209e-444b-aa26-9c37a11ad0ba/.system_generated/steps/1460/content.md';

function parseCsv(csvPath, sectionName) {
  return new Promise((resolve, reject) => {
    const rawContent = fs.readFileSync(csvPath, 'utf-8');
    const lines = rawContent.split('\n');
    const csvLines = lines.slice(8).join('\n'); // skip metadata lines

    const tempCsvPath = path.join(__dirname, `temp_students_${sectionName}.csv`);
    fs.writeFileSync(tempCsvPath, csvLines);

    const list = [];
    fs.createReadStream(tempCsvPath)
      .pipe(csv())
      .on('data', (row) => {
        const regNo = row['Reg No'] || '';
        const name = row['Name of Student'] || '';
        const genderRaw = row['Gender'] || '';
        const gender = genderRaw.trim().toUpperCase() === 'FEMALE' ? 'Female' : 'Male';
        const email = row['Mailid'] || '';
        const phone = row['Student Mobile No'] || '';

        if (!regNo || regNo.trim() === '') return;

        // Parse numerical part to generate mock GPAs/attendance
        const numPart = parseInt(regNo.replace(/[^0-9]/g, '')) || 0;
        const lastTwo = numPart % 100;

        const gpa = (7.5 + (lastTwo % 22) * 0.1).toFixed(1);
        const attendance = 72 + (lastTwo % 27);
        const arrears = lastTwo % 7 === 0 ? (lastTwo % 3) : 0;

        list.push({
          id: regNo.trim(),
          name: name.trim(),
          gender,
          dept: 'Information Technology',
          year: 'IV Year',
          section: sectionName,
          GPA: gpa.toString(),
          attendance,
          arrears,
          email: email.trim().toLowerCase() || `${regNo.trim().toLowerCase()}@college.edu`,
          phone: phone.trim() || '9876543210',
          dob: row['DOB'] || '',
          dayscholarHosteller: row['Dayscholar/Hosteller'] || '',
          nationality: row['Nationality'] || '',
          community: row['Community'] || '',
          caste: row['Caste'] || '',
          modeOfAdmission: row['Mode of Admission'] || '',
          firstGraduate: row['First Graduate (Yes/No)'] || '',
          scholarship: row['Any Scholarship received from College'] || '',
          cutoff: row['Engineering Cutoff'] || '',
          twelfthMark: row['12th mark'] || '',
          twelfthPercentage: row['12th Percentage'] || '',
          tenthSchool: row['10th Schoolname with address'] || '',
          twelfthSchool: row['12th Schoolname with address'] || '',
          fatherName: row['Father Name'] || '',
          fatherOccupation: row['Father Occupation'] || '',
          motherName: row['Mother Name'] || '',
          motherOccupation: row['Mother Occupation'] || '',
          fatherPhone: row['Father Mobile No'] || '',
          motherPhone: row['Mother Mobile No'] || '',
          address: row['Permanent Address '] || row['Communication Address '] || ''
        });
      })
      .on('end', () => {
        if (fs.existsSync(tempCsvPath)) {
          fs.unlinkSync(tempCsvPath);
        }
        resolve(list);
      })
      .on('error', (err) => {
        reject(err);
      });
  });
}

async function run() {
  try {
    await mongoose.connect('mongodb://localhost:27017/ksrct_management');
    console.log('Connected to MongoDB.');

    console.log('Parsing Section A CSV...');
    const studentsA = await parseCsv(csvPathA, 'A');
    console.log(`Parsed ${studentsA.length} students from Section A.`);

    console.log('Parsing Section B CSV...');
    const studentsB = await parseCsv(csvPathB, 'B');
    console.log(`Parsed ${studentsB.length} students from Section B.`);

    const allStudents = [...studentsA, ...studentsB];
    console.log(`Total 4th Year students to insert: ${allStudents.length}`);

    // Delete existing IV Year students
    const delRes = await Student.deleteMany({ year: 'IV Year' });
    console.log(`Deleted ${delRes.deletedCount} existing IV Year students from database.`);

    // Insert new students
    const insertRes = await Student.insertMany(allStudents);
    console.log(`Inserted ${insertRes.length} new IV Year students successfully into MongoDB!`);

    console.log('\nDatabase sync complete! 🌱');
    process.exit(0);
  } catch (e) {
    console.error('Failed to run migration:', e);
    process.exit(1);
  }
}

run();
