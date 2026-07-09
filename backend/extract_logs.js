const fs = require('fs');
const readline = require('readline');

async function extractOriginalStudentsHtml() {
  const fileStream = fs.createReadStream('C:\\Users\\DHRANISH\\.gemini\\antigravity\\brain\\60b7f12d-209e-444b-aa26-9c37a11ad0ba\\.system_generated\\logs\\transcript_full.jsonl');
  const rl = readline.createInterface({
    input: fileStream,
    crlfDelay: Infinity
  });

  let index = 0;
  for await (const line of rl) {
    const data = JSON.parse(line);
    if (data.tool_calls) {
      for (const call of data.tool_calls) {
        if (call.name === 'write_to_file' || call.name === 'replace_file_content') {
          const args = typeof call.args === 'string' ? JSON.parse(call.args) : call.args;
          if (args.TargetFile && args.TargetFile.includes('students.html')) {
            console.log(`Step ${data.step_index} | Tool: ${call.name}`);
            console.log('--- Content ---');
            console.log(args.CodeContent || args.ReplacementContent);
            console.log('===============\n');
          }
        }
      }
    }
  }
}

extractOriginalStudentsHtml();
