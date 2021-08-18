const fs = require('fs');
const path = require('path');
const args = process.argv.slice(2);
const file = args[0] || path.join(__dirname, 'questions.json');
const questions = JSON.parse(fs.readFileSync(file, 'utf8'));
function firstReply(question) {
      if (!question.replies.length) return null;
      return (Math.min(...question.replies.map(value => Date.parse(value))) - Date.parse(question.asked)) / 3600000;
    }

function status(hours, limit) {
  if (hours === null) return 'unanswered';
  return hours <= limit ? 'within limit' : 'late';
}

const limit = args[1] === undefined ? 24 : Number(args[1]);
if (!Number.isFinite(limit) || limit <= 0) throw new Error('Use a positive hour limit');
for (const row of questions) {
  const hours = firstReply(row);
  console.log(row.id, hours, status(hours, limit));
}
