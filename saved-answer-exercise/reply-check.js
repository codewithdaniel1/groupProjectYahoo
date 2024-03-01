const fs = require('fs');
const path = require('path');
const args = process.argv.slice(2);
const file = args[0] || path.join(__dirname, 'questions.json');
const questions = JSON.parse(fs.readFileSync(file, 'utf8'));
function firstReply(question) {
      if (!question.replies.length) return null;
      const asked = Date.parse(question.asked);
  const answers = question.replies.map(value => Date.parse(value));
  if (!Number.isFinite(asked) || answers.some(value => !Number.isFinite(value) || value < asked)) {
    throw new Error('Check the timestamps for ' + question.id);
  }
  return (Math.min(...answers) - asked) / 3600000;
    }

function status(hours, limit) {
  if (hours === null) return 'unanswered';
  return hours <= limit ? 'within limit' : 'late';
}

const limit = args[1] === undefined ? 24 : Number(args[1]);
if (!Number.isFinite(limit) || limit <= 0) throw new Error('Use a positive hour limit');
const totals = {unanswered: 0, late: 0, 'within limit': 0};
for (const row of questions) {
  const hours = firstReply(row);
  const result = status(hours, limit);
  totals[result] += 1;
  console.log(row.id, hours, result);
}
console.log(JSON.stringify({ hours: limit, totals }));
