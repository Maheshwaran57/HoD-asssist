const fs = require('fs');
const readline = require('readline');

async function run() {
  const fileStream = fs.createReadStream('C:\\Users\\DHRANISH\\.gemini\\antigravity\\brain\\60b7f12d-209e-444b-aa26-9c37a11ad0ba\\.system_generated\\logs\\transcript_full.jsonl');
  const rl = readline.createInterface({
    input: fileStream,
    crlfDelay: Infinity
  });

  for await (const line of rl) {
    const data = JSON.parse(line);
    if (data.step_index === 1751) { // 1751 is the tool output for step 1750
      console.log('--- STEP 1751 TOOL OUTPUT ---');
      console.log(JSON.stringify(data.content));
    }
    if (data.step_index === 1753) {
      console.log('--- STEP 1753 TOOL OUTPUT ---');
      console.log(JSON.stringify(data.content));
    }
  }
}

run();
