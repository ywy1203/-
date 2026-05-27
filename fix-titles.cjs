const fs = require('fs');
const path = require('path');

const dir = './src/components';
const files = fs.readdirSync(dir);

files.forEach(file => {
  if (file.endsWith('.tsx')) {
    const filePath = path.join(dir, file);
    let content = fs.readFileSync(filePath, 'utf8');
    
    if (content.includes('text-blue-700 mb-4 border-b border-blue-100')) {
      content = content.replace(/text-blue-700 mb-4 border-b border-blue-100/g, 'text-gray-800 mb-4 border-b border-gray-200');
      fs.writeFileSync(filePath, content, 'utf8');
      console.log('Fixed:', file);
    }
  }
});
