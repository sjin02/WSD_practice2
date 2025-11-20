const express = require('express');
const methodOverride = require('method-override');  
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Method Override 미들웨어 설정
app.use(methodOverride('_method'));

// 응답 미들웨어 설정
app.use(require('./middlewares/response'));
app.use(require('./middlewares/log'));
// 기본 라우트
// app.get('/', (req, res) => {
//   res.send('임시');
// });

// 라우트 설정
app.use('/', require('./routes/Routes'));


module.exports = app;