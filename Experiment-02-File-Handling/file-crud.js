const fs = require('fs/promises');
const path = require('path');

const filePath = path.join(__dirname, 'notes.txt');

async function performFileCRUD() {
  try {
    // 1. CREATE: Write initial content to notes.txt
    await fs.writeFile(filePath, 'FSD Workshop-I\n', 'utf8');
    console.log('File created.');

    // 2. READ: Display original content
    const originalContent = await fs.readFile(filePath, 'utf8');
    console.log('Original content:');
    console.log(originalContent.trimEnd());
    console.log('');

    // 3. UPDATE: Append new text to notes.txt
    await fs.appendFile(filePath, 'Learning Node.js file system module.\n', 'utf8');

    // 4. READ AGAIN: Display updated content
    const updatedContent = await fs.readFile(filePath, 'utf8');
    console.log('Updated content:');
    console.log(updatedContent.trimEnd());
    console.log('');

    // 5. DELETE: Remove notes.txt
    await fs.unlink(filePath);
    console.log('File deleted.');
    console.log('');

    // Verify file no longer exists
    try {
      await fs.access(filePath);
      console.log('Verification: notes.txt still exists.');
    } catch {
      console.log('Verification: notes.txt is no longer present after the program completes.');
    }
  } catch (err) {
    console.error('File operation error:', err.message);
  }
}

performFileCRUD();
