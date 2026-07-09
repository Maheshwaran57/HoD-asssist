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
    if (data.tool_calls) {
      for (const call of data.tool_calls) {
        if (call.name === 'view_file' && call.args) {
          const args = typeof call.args === 'string' ? JSON.parse(call.args) : call.args;
          if (args.AbsolutePath && args.AbsolutePath.includes('students.html')) {
            console.log(`Step ${data.step_index} viewed students.html:`, args);
          }
        }
      }
    }
  }
}

run();
