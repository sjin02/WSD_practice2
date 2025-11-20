const dotenv = require('dotenv'); //환경변수
dotenv.config();

const app = require('./src/app'); // app.js 불러오기

const PORT = process.env.PORT || 8080;

app.listen(PORT, () => {
  console.log(`서버 ${PORT}에서 실행중...`);
});
