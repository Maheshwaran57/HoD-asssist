const fs = require('fs');
const path = require('path');
const csv = require('c:/Users/DHRANISH/Desktop/first/backend/node_modules/csv-parser');
const mongoose = require('c:/Users/DHRANISH/Desktop/first/backend/node_modules/mongoose');

// Import Student model
const Student = require('c:/Users/DHRANISH/Desktop/first/backend/models/Student');

// Path to downloaded content.md or download directly
const csvPath = 'C:/Users/DHRANISH/.gemini/antigravity/brain/60b7f12d-209e-444b-aa26-9c37a11ad0ba/.system_generated/steps/1376/content.md';

async function run() {
  try {
    await mongoose.connect('mongodb://localhost:27017/ksrct_management');
    console.log('Connected to MongoDB.');

    // We need to skip the first 8 lines of the file which are title/description metadata
    const rawContent = fs.readFileSync(csvPath, 'utf-8');
    const lines = rawContent.split('\n');
    const csvLines = lines.slice(8).join('\n'); // skip Title, Description, Source, etc.

    const tempCsvPath = path.join(__dirname, 'temp_students.csv');
    fs.writeFileSync(tempCsvPath, csvLines);

    const studentsToInsert = [];

    fs.createReadStream(tempCsvPath)
      .pipe(csv())
      .on('data', (row) => {
        // Map row headers
        const regNo = row['Reg No'] || '';
        const name = row['Name of Student'] || '';
        const genderRaw = row['Gender'] || '';
        const gender = genderRaw.trim().toUpperCase() === 'FEMALE' ? 'Female' : 'Male';
        const email = row['Mailid'] || '';
        const phone = row['Student Mobile No'] || '';

        // If no registration number, skip
        if (!regNo || regNo.trim() === '') return;

        // Parse ID number to determine section and mock GPA
        const numPart = parseInt(regNo.replace(/[^0-9]/g, '')) || 0;
        const lastTwo = numPart % 100;
        
        // Split section
        const section = lastTwo <= 30 ? 'A' : 'B';

        // Generate realistic mock academic attributes
        // GPAs: 7.5 to 9.6
        const gpa = (7.5 + (lastTwo % 22) * 0.1).toFixed(1);
        // Attendance: 72% to 98%
        const attendance = 72 + (lastTwo % 27);
        // Arrears: mostly 0, occasionally 1 or 2
        const arrears = lastTwo % 7 === 0 ? (lastTwo % 3) : 0;

        studentsToInsert.push({
          id: regNo.trim(),
          name: name.trim(),
          gender,
          dept: 'Information Technology',
          year: 'IV Year',
          section,
          GPA: gpa.toString(),
          attendance,
          arrears,
          email: email.trim().toLowerCase() || `${regNo.trim().toLowerCase()}@college.edu`,
          phone: phone.trim() || '9876543210'
        });
      })
      .on('end', async () => {
        try {
          console.log(`Parsed ${studentsToInsert.length} students from CSV.`);
          
          if (studentsToInsert.length === 0) {
            console.log('No students found to insert. Check CSV formatting.');
            process.exit(1);
          }

          // Delete existing IV Year students
          const delRes = await Student.deleteMany({ year: 'IV Year' });
          console.log(`Deleted ${delRes.deletedCount} existing IV Year students from database.`);

          // Insert new students
          const insertRes = await Student.insertMany(studentsToInsert);
          console.log(`Inserted ${insertRes.length} new IV Year students successfully!`);

          // Clean up temp file
          if (fs.existsSync(tempCsvPath)) {
            fs.unlinkSync(tempCsvPath);
          }

          console.log('\nDatabase sync complete! 🌱');
          process.exit(0);
        } catch (err) {
          console.error('Error writing to DB:', err);
          process.exit(1);
        }
      });
  } catch (e) {
    console.error('Failed to run migration:', e);
    process.exit(1);
  }
}

run();
