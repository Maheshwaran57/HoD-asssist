const fs = require('fs');

function parseCsv(filePath) {
  const content = fs.readFileSync(filePath, 'utf8');
  const lines = content.split('\n');
  const students = [];
  
  // Row 0 is header, parse from Row 1
  for (let i = 1; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) continue;
    
    // Split by comma, handling potential commas inside quotes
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
    if (regNo && name && regNo !== 'Reg No') {
      students.push({ regNo, name });
    }
  }
  return students;
}

const listA = parseCsv('./students_data_a.csv');
const listB = parseCsv('./students_data_b.csv');

console.log(`Section A Students: ${listA.length}`);
console.log('Sample A:', listA.slice(0, 5));

console.log(`Section B Students: ${listB.length}`);
console.log('Sample B:', listB.slice(0, 5));
