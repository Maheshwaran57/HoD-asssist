const fs = require('fs');
const https = require('https');

function downloadFollowRedirect(targetUrl, dest) {
  https.get(targetUrl, (response) => {
    if (response.statusCode >= 300 && response.statusCode < 400 && response.headers.location) {
      console.log('Redirecting to:', response.headers.location);
      downloadFollowRedirect(response.headers.location, dest);
    } else {
      const file = fs.createWriteStream(dest);
      response.pipe(file);
      file.on('finish', () => {
        file.close();
        console.log('Download complete.');
        const content = fs.readFileSync(dest, 'utf8');
        const lines = content.split('\n');
        console.log('Headers & First 15 rows:');
        lines.slice(0, 15).forEach((line, index) => {
          console.log(`${index}: ${line}`);
        });
      });
    }
  }).on('error', (err) => {
    console.error('Error downloading:', err);
  });
}

downloadFollowRedirect('https://docs.google.com/spreadsheets/d/1xl1XWdwSpfCYUyLMe-IUflz67ZQM63VStnhYiV0-Qrw/export?format=csv', './students_data.csv');
