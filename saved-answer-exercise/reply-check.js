const fs = require('fs');
const path = require('path');
const args = process.argv.slice(2);
const file = args[0] || path.join(__dirname, 'questions.json');
const questions = JSON.parse(fs.readFileSync(file, 'utf8'));
function firstReply(question) {
      if (!question.replies.length) return null;
      return (Math.min(...question.replies.map(value => Date.parse(value))) - Date.parse(question.asked)) / 3600000;
    }

for (const row of questions) console.log(row.id, firstReply(row));
