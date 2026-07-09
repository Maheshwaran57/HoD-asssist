const fs = require('fs');
const mongoose = require('mongoose');

// Define Schema
const StudentSchema = new mongoose.Schema({
  id: String,
  name: String,
  section: String,
  email: String,
  year: String
});

const Student = mongoose.model('Student', StudentSchema);

function parseCsv(filePath) {
  const content = fs.readFileSync(filePath, 'utf8');
  const lines = content.split('\n');
  const students = [];
  
  // Row 0 is header
  for (let i = 1; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) continue;
    
    const cols = [];
    let current = '';
    let inQuotes = false;
    for (let c = 0; c < line.length; c++) {
      const char = line[c];
      if (char === '"') {
        inQuotes = !inQuotes;
      } else if (char === ',' && !inQuotes) {
        cols.push(current.trim());
        current = '';
      } else {
        current += char;
      }
    }
    cols.push(current.trim());
    
    const regNo = cols[1];
    const name = cols[2];
    const email = cols[cols.length - 1]; // last column is Mailid
    
    if (regNo && name && regNo !== 'Reg No') {
      students.push({
        regNo: regNo.trim(),
        name: name.trim(),
        email: email ? email.trim() : ''
      });
    }
  }
  return students;
}

async function run() {
  try {
    await mongoose.connect('mongodb://localhost:27017/ksrct_management');
    console.log('Connected to MongoDB.');

    const listA = parseCsv('./students_data_a.csv');
    const listB = parseCsv('./students_data_b.csv');

    console.log(`Parsed Section A: ${listA.length} students`);
    console.log(`Parsed Section B: ${listB.length} students`);

    let updatedA = 0;
    let updatedB = 0;
    let notFound = 0;

    // Process Section A
    for (const student of listA) {
      // Find in DB
      let dbStudent = await Student.findOne({
        $or: [
          { name: new RegExp('^' + escapeRegExp(student.name) + '$', 'i') },
          { email: new RegExp('^' + escapeRegExp(student.email) + '$', 'i') }
        ]
      });

      if (dbStudent) {
        dbStudent.section = 'A';
        await dbStudent.save();
        updatedA++;
      } else {
        // Fallback: search by partial name
        dbStudent = await Student.findOne({ name: new RegExp(escapeRegExp(student.name.substring(0, 10)), 'i') });
        if (dbStudent) {
          dbStudent.section = 'A';
          await dbStudent.save();
          updatedA++;
        } else {
          console.log(`[Warning] Section A student not found in DB: ${student.name} (${student.email})`);
          notFound++;
        }
      }
    }

    // Process Section B
    for (const student of listB) {
      // Find in DB
      let dbStudent = await Student.findOne({
        $or: [
          { name: new RegExp('^' + escapeRegExp(student.name) + '$', 'i') },
          { email: new RegExp('^' + escapeRegExp(student.email) + '$', 'i') }
        ]
      });

      if (dbStudent) {
        dbStudent.section = 'B';
        await dbStudent.save();
        updatedB++;
      } else {
        // Fallback: search by partial name
        dbStudent = await Student.findOne({ name: new RegExp(escapeRegExp(student.name.substring(0, 10)), 'i') });
        if (dbStudent) {
          dbStudent.section = 'B';
          await dbStudent.save();
          updatedB++;
        } else {
          console.log(`[Warning] Section B student not found in DB: ${student.name} (${student.email})`);
          notFound++;
        }
      }
    }

    console.log('\n--- Update Summary ---');
    console.log(`Successfully assigned to Section A: ${updatedA} students`);
    console.log(`Successfully assigned to Section B: ${updatedB} students`);
    console.log(`Not found in DB: ${notFound} students`);

    process.exit(0);
  } catch (error) {
    console.error('Failed to run update:', error);
    process.exit(1);
  }
}

function escapeRegExp(string) {
  return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

run();
