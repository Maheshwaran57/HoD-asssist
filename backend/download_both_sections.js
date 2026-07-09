const fs = require('fs');
const https = require('https');

function downloadFollowRedirect(targetUrl, dest, callback) {
  https.get(targetUrl, (response) => {
    if (response.statusCode >= 300 && response.statusCode < 400 && response.headers.location) {
      downloadFollowRedirect(response.headers.location, dest, callback);
    } else {
      const file = fs.createWriteStream(dest);
      response.pipe(file);
      file.on('finish', () => {
        file.close();
        console.log(`Download finished: ${dest}`);
        if (callback) callback();
      });
    }
  }).on('error', (err) => {
    console.error(`Error downloading ${dest}:`, err);
  });
}

console.log('Downloading Section A...');
downloadFollowRedirect(
  'https://docs.google.com/spreadsheets/d/1xl1XWdwSpfCYUyLMe-IUflz67ZQM63VStnhYiV0-Qrw/export?format=csv&gid=0',
  './students_data_a.csv',
  () => {
    console.log('Downloading Section B...');
    downloadFollowRedirect(
      'https://docs.google.com/spreadsheets/d/1xl1XWdwSpfCYUyLMe-IUflz67ZQM63VStnhYiV0-Qrw/export?format=csv&gid=252605041',
      './students_data_b.csv',
      () => {
        console.log('\n--- Section A Head ---');
        console.log(fs.readFileSync('./students_data_a.csv', 'utf8').split('\n').slice(0, 5).join('\n'));
        console.log('\n--- Section B Head ---');
        console.log(fs.readFileSync('./students_data_b.csv', 'utf8').split('\n').slice(0, 5).join('\n'));
      }
    );
  }
);
