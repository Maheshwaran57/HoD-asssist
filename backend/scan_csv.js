const fs = require('fs');

const content = fs.readFileSync('./students_data.csv', 'utf8');
const lines = content.split('\n');

console.log(`Total lines in CSV: ${lines.length}`);

lines.forEach((line, index) => {
  if (line.toLowerCase().includes('section') || line.toLowerCase().includes('class') || line.toLowerCase().includes('sec-b') || line.toLowerCase().includes('sec b') || line.trim() === '') {
    // print context
    console.log(`Line ${index}: ${line.substring(0, 100)}`);
  }
});
