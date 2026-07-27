const https = require('https');
const fs = require('fs');

https.get('https://www.efletexia.com/', (res) => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    const match = data.match(/<svg[^>]*class="brand-horizontal-minimal"[^>]*>[\s\S]*?<\/svg>/);
    if (match) {
      fs.writeFileSync('c:\\Users\\Abraham Esteban\\Desktop\\Efletex\\efletex-app\\public\\logo.svg', match[0]);
      console.log('Logo saved');
    } else {
      console.log('Logo not found');
    }
  });
});
