const app = require('./src/app'); // app.js 불러오기
const dotenv = require('dotenv');
dotenv.config();

const PORT = process.env.PORT || 8080;

app.listen(PORT, () => {
  console.log(`서버 ${PORT}에서 실행중...`);
});
